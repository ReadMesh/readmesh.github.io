// Optional Google Analytics 4 tag (gtag.js) for the static information pages only (never loaded by the app or a reading room).
// Nothing from Google is requested until the visitor presses Accept. Do Not Track and Global Privacy Control count as Decline.
(function () {
  var ID = 'G-4YFWWM3GTC', KEY = 'readmesh.analytics'
  if (location.hash.indexOf('~') > -1) return // an invite link: never track
  var nav = navigator
  var optedOut = nav.globalPrivacyControl === true || nav.doNotTrack === '1' || window.doNotTrack === '1'
  var store = { get: function () { try { return localStorage.getItem(KEY) } catch (e) { return null } }, set: function (v) { try { localStorage.setItem(KEY, v) } catch (e) {} } }

  function load() {
    if (window.__rmTag) return
    window.__rmTag = true
    window.dataLayer = window.dataLayer || []
    window.gtag = function () { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', ID, { page_location: location.origin + location.pathname }) // never send a hash or query
    var s = document.createElement('script')
    s.async = true
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID
    document.head.appendChild(s)
  }
  function clearCookies() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim()
      if (/^_ga|^_gid|^_gat/.test(n)) {
        var host = location.hostname.split('.')
        for (var i = 0; i < host.length - 1; i++) document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.' + host.slice(i).join('.')
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
      }
    })
  }
  function banner() {
    var old = document.getElementById('rm-consent'); if (old) old.remove()
    var d = document.createElement('div')
    d.id = 'rm-consent'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Analytics choice')
    d.innerHTML = '<p><b>Analytics on these pages?</b> These information pages can use Google Analytics to count visits. The reading app itself never does. Your choice is saved on this device. <a href="/privacy/#analytics">Details</a></p>' +
      '<div><button type="button" data-v="denied">Decline</button><button type="button" data-v="granted">Accept</button></div>'
    d.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v')
      if (!v) return
      var was = store.get(); store.set(v); d.remove()
      if (v === 'granted') load()
      else if (was === 'granted') { clearCookies(); location.reload() }
    })
    document.body.appendChild(d)
  }

  document.addEventListener('click', function (e) {
    var t = e.target
    if (t && t.closest && t.closest('[data-analytics-choice]')) { e.preventDefault(); banner() }
  })
  if (optedOut) return
  var v = store.get()
  if (v === 'granted') load()
  else if (v === null) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner() }
})()
