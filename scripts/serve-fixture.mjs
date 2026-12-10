// Local calendar server for manual and end-to-end checks.
//   node scripts/serve-fixture.mjs [port]
// Serves an .ics whose deadlines are relative to "now", with ETag support so
// the conditional-GET path (304) can be exercised too. /page.html and /my/ answer as a plain web page,
// /forbidden.ics as 403 and /gone.ics as 404.

import http from 'node:http'
import crypto from 'node:crypto'

const port = Number(process.argv[2]) || 8765
const H = 3600 * 1000

const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

function buildIcs () {
  const now = Date.now()
  const events = [
    ['t1', 'Problem Set 4 is due', 'CS101 Algorithms', now + 3 * H + 14 * 60 * 1000],
    ['t2', 'Quiz 3 closes', 'MA201 Linear Algebra', now + 30 * H],
    ['t3', 'Lab report is due', 'PH110 Physics Lab', now + 4 * 24 * H],
    ['t4', 'Essay draft is due', 'EN150 Writing', now - 5 * H],
    ['t5', 'Project proposal is due', 'Basis Data', now + 11 * 24 * H]
  ]
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Deadline Notch fixture//EN']
  for (const [uid, summary, course, due] of events) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${uid}@fixture.local`,
      `SUMMARY:${summary}`,
      `DTSTART:${stamp(due)}`,
      `CATEGORIES:${course}`,
      `URL:https://example.edu/mod/assign/view.php?id=${uid}`,
      'END:VEVENT'
    )
  }
  lines.push('END:VCALENDAR')
  return `${lines.join('\r\n')}\r\n`
}

let requests = 0
http.createServer((req, res) => {
  requests += 1
  // The update file the settings check is tried against.
  // The same with the installer's hash, so the settings page offers to install it (the e2e run does not press that).
  if (req.url === '/latest-hash.json') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ version: '9.9.9', url: 'https://example.org/Blink-9.9.9-setup.exe', sha256: 'a'.repeat(64), notes: 'A test release.' }))
    return
  }
  if (req.url === '/latest.json') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ version: '9.9.9', url: 'https://example.org/Blink-9.9.9-setup.exe', notes: 'A test release.' }))
    return
  }
  // Links that do not work, for the setup error checks: a web page (a campus dashboard too) and a campus system that refuses.
  const route = req.url.split('?')[0] // a link may carry a token, as a real export link does
  if (route === '/page.html' || route === '/my/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end('<!doctype html><title>Dashboard</title><p>Welcome back.</p>')
    return
  }
  if (route === '/forbidden.ics' || route === '/gone.ics') {
    res.writeHead(route === '/forbidden.ics' ? 403 : 404, { 'Content-Type': 'text/plain' })
    res.end('refused')
    return
  }
  const body = buildIcs()
  // Stable per hour so "not modified" is reachable.
  const etag = `"${crypto.createHash('md5').update(body.replace(/DTSTART:\d{8}T\d{6}Z/g, '')).digest('hex')}"`
  if (req.headers['if-none-match'] === etag) {
    res.writeHead(304, { ETag: etag })
    res.end()
    console.log(`${new Date().toISOString()} #${requests} ${req.method} -> 304`)
    return
  }
  res.writeHead(200, { 'Content-Type': 'text/calendar; charset=utf-8', ETag: etag })
  res.end(body)
  console.log(`${new Date().toISOString()} #${requests} ${req.method} -> 200`)
}).listen(port, '127.0.0.1', () => console.log(`fixture calendar on http://127.0.0.1:${port}/cal.ics`))
