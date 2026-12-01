// Provider chain for server-side AI: Gemini, then Groq, then OpenAI. Keys stay on the server.
// Transient errors (503 high demand, 429 rate limits) are retried with backoff. Unavailable model names fall through to the next one.
// Files starting with an underscore are not exposed as routes by Vercel.
const post = async (url, headers, body) => { const c = new AbortController(); const t = setTimeout(() => c.abort(), 20000); try { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body), signal: c.signal }); let j = null; try { j = await r.json(); } catch (e) {} return { status: r.status, j }; } finally { clearTimeout(t); } };
const sleep = ms => new Promise(ok => setTimeout(ok, ms));
const clean = s => String(s || '').split(' ').map(w => (w.indexOf('sk-') === 0 || w.length > 40 ? '[hidden]' : w)).join(' ').slice(0, 160);
const msgOf = r => clean(r.j && r.j.error && r.j.error.message);
const transient = r => [429, 500, 502, 503, 504].includes(r.status) && msgOf(r).toLowerCase().indexOf('credit') < 0 && msgOf(r).toLowerCase().indexOf('quota') < 0;
export const llmReady = () => !!(process.env.GEMINI_API_KEY || process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY);
const list = (a, b) => [a].concat(b).filter((x, i, arr) => x && arr.indexOf(x) === i);
const GEM = ['gemini-3.5-flash', 'gemini-3.1-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.7-flash', 'gemini-3.8-flash', 'gemini-2.5-flash'];
const gem = async (model, parts, json, trace) => {
  const body = { contents: [{ parts }] }; if (json) body.generationConfig = { responseMimeType: 'application/json' };
  for (let a = 0; a < 2; a++) {
    try {
      const r = await post('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', { 'x-goog-api-key': process.env.GEMINI_API_KEY }, body);
      const p = r.j && r.j.candidates && r.j.candidates[0] && r.j.candidates[0].content && r.j.candidates[0].content.parts;
      const t = p && p.map(x => x.text || '').join('');
      if (t) return t;
      trace.push('gemini ' + model + ' ' + r.status + ': ' + msgOf(r));
      if (!transient(r)) break;
    } catch (e) { trace.push('gemini ' + model + ': ' + clean(e && e.message)); }
    await sleep(900);
  }
  return null;
};
const chat = async (tag, url, key, model, text, json, trace) => {
  const body = { model, messages: [{ role: 'user', content: text }] }; if (json) body.response_format = { type: 'json_object' };
  for (let a = 0; a < 2; a++) {
    try {
      const r = await post(url, { Authorization: 'Bearer ' + key }, body);
      const t = r.j && r.j.choices && r.j.choices[0] && r.j.choices[0].message && r.j.choices[0].message.content;
      if (t) return t;
      trace.push(tag + ' ' + model + ' ' + r.status + ': ' + msgOf(r));
      if (!transient(r)) break;
    } catch (e) { trace.push(tag + ' ' + model + ': ' + clean(e && e.message)); }
    await sleep(900);
  }
  return null;
};
export const askLLM = async ({ text, json, file }, trace) => {
  const tr = trace || [];
  if (process.env.GEMINI_API_KEY) { const parts = []; if (file) parts.push({ inlineData: { mimeType: file.mime, data: file.data } }); parts.push({ text }); for (const m of list(process.env.GEMINI_MODEL, GEM)) { const t = await gem(m, parts, json, tr); if (t) return { text: t, via: 'gemini', model: m }; } }
  if (!file && process.env.GROQ_API_KEY) { for (const m of list(process.env.GROQ_MODEL, ['llama-3.3-70b-versatile'])) { const t = await chat('groq', 'https://api.groq.com/openai/v1/chat/completions', process.env.GROQ_API_KEY, m, text, json, tr); if (t) return { text: t, via: 'groq', model: m }; } }
  if (!file && process.env.OPENAI_API_KEY) { for (const m of list(process.env.OPENAI_MODEL, ['gpt-4o-mini', 'gpt-4.1-mini'])) { const t = await chat('openai', 'https://api.openai.com/v1/chat/completions', process.env.OPENAI_API_KEY, m, text, json, tr); if (t) return { text: t, via: 'openai', model: m }; } }
  return null;
};
