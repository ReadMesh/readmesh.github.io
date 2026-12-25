// Builds the body of an answer-first guide page from structured fields, so every guide follows the same standard:
// question + 40-60 word answer, the problem, how ReadMesh helps, real steps, examples, an honest comparison, limits, FAQ, sources.
// The build throws when the answer is not 40-60 words, so the standard cannot drift. Text fields are plain text (escaped here);
// fields named *Html may contain links.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const words = (s) => s.trim().split(/\s+/).length

export function guide(g) {
  const n = words(g.answer)
  if (n < 40 || n > 60) throw new Error(`guide "${g.q}": answer is ${n} words (must be 40-60)`)
  const para = (p) => `<p>${g.html ? p : esc(p)}</p>`
  const out = []
  out.push(`<h2>${esc(g.q)}</h2>\n<p class="answer">${esc(g.answer)}</p>`)
  out.push(`<h2>${esc(g.problemTitle ?? 'The problem')}</h2>\n${g.problem.map(para).join('\n')}`)
  out.push(`<h2>${esc(g.helpTitle ?? 'How ReadMesh helps')}</h2>\n${g.help.map(para).join('\n')}`)
  out.push(`<h2>${esc(g.stepsTitle)}</h2>\n<ol>${g.steps.map((s) => `<li>${g.html ? s : esc(s)}</li>`).join('')}</ol>`)
  out.push(`<h2>Examples</h2>\n<p><i>These scenarios are illustrations, not customer stories.</i></p>\n${g.examples.map(([t, x]) => `<h3>${esc(t)}</h3>\n${para(x)}`).join('\n')}`)
  if (g.table) out.push(`<h2>${esc(g.table.title)}</h2>\n<div class="tablewrap"><table><thead><tr>${g.table.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${g.table.rows.map(([a, ...r]) => `<tr><th scope="row">${esc(a)}</th>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${g.table.note ? `\n<p><small>${esc(g.table.note)}</small></p>` : ''}`)
  out.push(`<h2>Limits to know before you start</h2>\n<ul>${g.limits.map((l) => `<li>${g.html ? l : esc(l)}</li>`).join('')}</ul>`)
  if (g.faq?.length) out.push(`<h2>Common questions</h2>\n${g.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join('\n')}`)
  if (g.extraHtml) out.push(g.extraHtml)
  if (g.sources?.length) out.push(`<h2>Sources and further reading</h2>\n<ul class="sources">${g.sources.map(([t, u, note]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a>${note ? `: ${esc(note)}` : ''}</li>`).join('')}</ul>`)
  return { body: out.join('\n'), gqa: g.faq ?? [] }
}
