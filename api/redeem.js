// Grants Pro access for 31 days when a valid code from the PRO_CODES environment variable is entered.
export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  let b = {};
  try { b = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {}); } catch (e) {}
  const codes = (process.env.PRO_CODES || '').split(',').map(x => x.trim()).filter(Boolean);
  const ok = !!b.code && codes.includes(String(b.code).trim());
  return res.status(200).json({ ok, days: 31 });
}
