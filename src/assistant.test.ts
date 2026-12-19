import { afterEach, describe, expect, it, vi } from 'vitest'
import { askAssistant, ollamaHeaders, ollamaModels } from './assistant'

const ok = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status })
afterEach(() => vi.unstubAllGlobals())

describe('Ollama API key', () => {
  it('is optional: no Authorization header without a key', async () => {
    const f = vi.fn(async () => ok({ message: { content: 'Hello' } })); vi.stubGlobal('fetch', f)
    await askAssistant({ provider: 'ollama', baseUrl: '', apiKey: 'sk-ant-SECRET', model: 'llama3', ollamaKey: '' }, { task: 'summarize', pageText: 'text' })
    const init = (f.mock.calls[0] as unknown as [URL, RequestInit])[1]
    expect(JSON.stringify(init.headers)).not.toMatch(/authorization/i)
  })
  it('sends the key as a Bearer token, and never the Anthropic key', async () => {
    const f = vi.fn(async () => ok({ message: { content: 'Hello' } })); vi.stubGlobal('fetch', f)
    await askAssistant({ provider: 'ollama', baseUrl: 'https://ollama.example', apiKey: 'sk-ant-SECRET', model: 'llama3', ollamaKey: '  abc123 ' }, { task: 'summarize', pageText: 'text' })
    const [url, init] = f.mock.calls[0] as unknown as [URL, RequestInit]
    expect(String(url)).toBe('https://ollama.example/api/chat')
    expect((init.headers as Record<string, string>).authorization).toBe('Bearer abc123')
    expect(JSON.stringify(init)).not.toContain('sk-ant-SECRET')
  })
  it('uses the key when listing models', async () => {
    const f = vi.fn(async () => ok({ models: [{ name: 'llama3' }] })); vi.stubGlobal('fetch', f)
    expect(await ollamaModels('https://ollama.example', 'k')).toEqual(['llama3'])
    expect(((f.mock.calls[0] as unknown as [URL, RequestInit])[1].headers as Record<string, string>).authorization).toBe('Bearer k')
  })
  it('explains a rejected key', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ok({ error: 'unauthorized' }, 401)))
    await expect(askAssistant({ provider: 'ollama', baseUrl: 'https://o.example', apiKey: '', model: 'm', ollamaKey: 'bad' }, { task: 'summarize', pageText: 'x' })).rejects.toThrow(/needs a valid API key/)
  })
  it('builds no header for blank keys', () => {
    expect(ollamaHeaders('  ')).toEqual({})
    expect(ollamaHeaders(undefined)).toEqual({})
  })
})

describe('Ollama has no time limit', () => {
  it('passes only the reader\'s own signal, and Stop gives a clear message', async () => {
    const f = vi.fn((_u: unknown, init: RequestInit) => new Promise<Response>((_r, rej) => init.signal?.addEventListener('abort', () => rej(new DOMException('x', 'AbortError')))))
    vi.stubGlobal('fetch', f)
    const c = new AbortController()
    const p = askAssistant({ provider: 'ollama', baseUrl: '', apiKey: '', model: 'm' }, { task: 'summarize', pageText: 'x' }, c.signal)
    c.abort()
    await expect(p).rejects.toThrow('Stopped.')
    const none = vi.fn(async () => ok({ message: { content: 'hi' } })); vi.stubGlobal('fetch', none)
    await askAssistant({ provider: 'ollama', baseUrl: '', apiKey: '', model: 'm' }, { task: 'summarize', pageText: 'x' })
    expect((none.mock.calls[0] as unknown as [URL, RequestInit])[1].signal).toBeUndefined()
  })
})
