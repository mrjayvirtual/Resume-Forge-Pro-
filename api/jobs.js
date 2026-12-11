// Live job leads from free public job boards (Remotive, Jobicy, Arbeitnow). No API key needed.
const sig = ms => { const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal; };
export default async function handler(req, res) {
  const qs = req.query || {};
  const q = String(qs.q || 'developer').slice(0, 60), loc = String(qs.loc || '').toLowerCase().slice(0, 40), remoteOnly = qs.remote === '1';
  const words = q.toLowerCase().split(' ').filter(x => x.length > 2);
  const rel = t => words.length === 0 || words.some(k => String(t).toLowerCase().includes(k));
  const rem = fetch('https://remotive.com/api/remote-jobs?limit=40&search=' + encodeURIComponent(q), { signal: sig(7000) }).then(r => r.json()).then(j => (j.jobs || []).map(x => ({ title: x.title, company: x.company_name, location: x.candidate_required_location || 'Remote', url: x.url, source: 'Remotive', date: x.publication_date, remote: true })));
  const jic = fetch('https://jobicy.com/api/v2/remote-jobs?count=30&tag=' + encodeURIComponent(words[0] || q), { signal: sig(7000) }).then(r => r.json()).then(j => (j.jobs || []).map(x => ({ title: x.jobTitle, company: x.companyName, location: x.jobGeo || 'Remote', url: x.url, source: 'Jobicy', date: x.pubDate, remote: true })));
  const arb = fetch('https://www.arbeitnow.com/api/job-board-api', { signal: sig(7000) }).then(r => r.json()).then(j => (j.data || []).map(x => ({ title: x.title, company: x.company_name, location: x.location || 'Europe', url: x.url, source: 'Arbeitnow', date: x.created_at ? new Date(x.created_at * 1000).toISOString() : '', remote: !!x.remote })));
  const r = await Promise.allSettled([rem, jic, arb]);
  const lists = r.map(x => (x.status === 'fulfilled' ? x.value : []));
  let all = [];
  for (let i = 0; i < 12; i++) lists.forEach(l => { if (l[i]) all.push(l[i]); });
  all = all.filter(j => j.url && rel(j.title + ' ' + (j.company || '')));
  if (remoteOnly) all = all.filter(j => j.remote);
  if (loc) all = all.filter(j => j.remote || String(j.location).toLowerCase().includes(loc));
  const seen = {};
  all = all.filter(j => { const k = (j.title + '|' + j.company).toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; });
  all.sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
  res.setHeader('Cache-Control', 's-maxage=600');
  return res.status(200).json({ jobs: all.slice(0, 10) });
}
