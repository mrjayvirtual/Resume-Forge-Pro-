// Feedback intake. With an AI provider it writes a personal reply and rates urgency.
// Urgent items and waitlist signups are pushed through NOTIFY_NTFY_TOPIC (free ntfy app) and/or NOTIFY_WEBHOOK_URL.
import { askLLM } from './_llm.js';
const cut = (v, n) => String(v == null ? '' : v).slice(0, n);
const HOT = ['error', 'bug', 'crash', 'broken', 'payment', 'charged', 'refund', 'urgent', 'hack', 'lost my', 'cannot', 'cant', 'not working', 'stolen'];
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const name = cut(b.name, 40), msg = cut(b.message, 1500), cat = cut(b.category, 20), mail = cut(b.email, 80), rate = Number(b.rating) || 0;
    let reply = 'Thank you' + (name ? ', ' + name : '') + '. Your note about ' + (cat || 'the app') + ' is saved and a human will read it.', urgency = 'normal', summary = msg.slice(0, 120);
    const low = msg.toLowerCase();
    if (cat === 'bug' || HOT.some(k => low.includes(k))) urgency = 'urgent'; else if (rate && rate <= 2) urgency = 'urgent';
    if (cat !== 'waitlist') {
      try {
        const p = 'You are the warm, human support voice of Resume Forge Pro, built by MrJayVirtual. Read the user feedback and write a specific 2 to 3 sentence reply that refers to what they actually said, never generic. Do not promise features or refunds. Then judge urgency as low, normal or urgent (urgent means broken functionality, payment trouble, data loss or a very unhappy user). Return only a JSON object with keys reply, urgency, summary. User name: ' + name + '. Rating: ' + rate + '. Category: ' + cat + '. Message: ' + msg;
        const out = await askLLM({ text: p, json: true });
        if (out) { const t = out.text, o = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); if (o.reply) reply = cut(o.reply, 600); if (['low', 'normal', 'urgent'].includes(o.urgency)) urgency = o.urgency; if (o.summary) summary = cut(o.summary, 200); }
      } catch (e) {}
    }
    if (urgency === 'urgent' || cat === 'waitlist') {
      const text = (cat === 'waitlist' ? 'Pro waitlist signup: ' : 'URGENT feedback: ') + summary + ' | from ' + (name || 'anonymous') + ' ' + mail + ' | rating ' + rate;
      const topic = process.env.NOTIFY_NTFY_TOPIC, hook = process.env.NOTIFY_WEBHOOK_URL;
      if (topic) { try { await fetch('https://ntfy.sh/' + encodeURIComponent(topic), { method: 'POST', headers: { Title: 'Resume Forge Pro feedback', Priority: urgency === 'urgent' ? 'high' : 'default' }, body: text }); } catch (e) {} }
      if (hook) { try { await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: text, text }) }); } catch (e) {} }
    }
    return res.status(200).json({ reply, urgent: urgency === 'urgent' });
  } catch (e) {
    return res.status(500).json({ error: 'failed' });
  }
}
