// Fetches a public job page and returns readable text. Blocks private addresses.
const NL = String.fromCharCode(10);
const blocked = h => { const x = String(h || '').toLowerCase(); return !x || x === 'localhost' || x.startsWith('127.') || x.startsWith('10.') || x.startsWith('192.168.') || x.startsWith('169.254.') || x.startsWith('0.') || x.startsWith('[') || x.endsWith('.local') || x.endsWith('.internal') || (x.startsWith('172.') && Number(x.split('.')[1]) >= 16 && Number(x.split('.')[1]) <= 31); };
const cutBlock = (s, a, b) => { let o = s; for (let i = 0; i < 300; i++) { const low = o.toLowerCase(), x = low.indexOf(a); if (x < 0) break; const y = low.indexOf(b, x); if (y < 0) { o = o.slice(0, x); break; } o = o.slice(0, x) + ' ' + o.slice(y + b.length); } return o; };
const strip = s => { let out = '', inTag = false; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === '<') { inTag = true; out += ' '; } else if (c === '>') { inTag = false; } else if (!inTag) out += c; } return out; };
const ENT = [['&nbsp;', ' '], ['&amp;', '&'], ['&quot;', ' '], ['&#39;', ' '], ['&lt;', ' '], ['&gt;', ' ']];
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    let u = new URL(String(b.url || '').trim());
    let resp = null;
    for (let hop = 0; hop < 4; hop++) {
      if (!['http:', 'https:'].includes(u.protocol) || blocked(u.hostname)) return res.status(400).json({ error: 'blocked' });
      const c = new AbortController(); const t = setTimeout(() => c.abort(), 8000);
      resp = await fetch(u.toString(), { redirect: 'manual', signal: c.signal, headers: { 'User-Agent': 'Mozilla/5.0 ResumeForgeAI', Accept: 'text/html,application/xhtml+xml' } });
      clearTimeout(t);
      if (resp.status >= 300 && resp.status < 400 && resp.headers.get('location')) { u = new URL(resp.headers.get('location'), u); continue; }
      break;
    }
    if (!resp || !resp.ok) return res.status(502).json({ error: 'unreachable' });
    let html = (await resp.text()).slice(0, 700000);
    const tl = html.toLowerCase(), ts = tl.indexOf('<title'), te = tl.indexOf('</title>');
    const title = ts >= 0 && te > ts ? strip(html.slice(ts, te)).trim().slice(0, 140) : '';
    html = cutBlock(cutBlock(cutBlock(html, '<script', '</script>'), '<style', '</style>'), '<nav', '</nav>');
    let text = strip(html);
    ENT.forEach(e => { text = text.split(e[0]).join(e[1]); });
    text = text.split(NL).join(' ').split(String.fromCharCode(13)).join(' ').split(String.fromCharCode(9)).join(' ');
    while (text.indexOf('  ') >= 0) text = text.split('  ').join(' ');
    text = text.trim();
    if (text.length < 80) return res.status(422).json({ error: 'empty' });
    return res.status(200).json({ title, text: text.slice(0, 6000) });
  } catch (e) {
    return res.status(500).json({ error: 'failed' });
  }
}
