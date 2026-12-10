// Server-side AI tasks. Provider keys live in Vercel environment variables, never in the browser.
import { askLLM } from './_llm.js';
const NL = String.fromCharCode(10);
const P = {
  summary: 'Write a polished professional summary of 40 to 60 words for this candidate. No pronouns, no cliches. Do not invent facts.',
  bullets: 'Rewrite these resume bullet points. Start each with a strong past-tense verb, keep each under 22 words, add measurable impact only where the text implies it, and use [X%] or [N] as a placeholder when a number is missing. Return one bullet per line with no symbols.',
  resume: 'Rewrite the candidate summary (40 to 60 words) and improve their five weakest bullets for the target role. Use placeholders like [X%] where a number is missing. Never invent employers, titles or degrees.',
  letter: 'Write a tailored cover letter of 220 to 300 words from this candidate to the named company and role. Three short paragraphs: why this role, the two most relevant proof points from their experience, and a confident close. No cliches. Do not invent facts.',
  interview: 'Act as a hiring manager. Ask 6 realistic interview questions for the role, mixing behavioral and technical. After each question give a one-line hint on what a strong answer includes.',
  linkedin: 'Rewrite this person’s LinkedIn About section in 120 to 160 words. Warm, professional, first person, with one clear call to action. Do not invent facts.',
  company: 'Write a short company brief for a job applicant: what the company likely does, culture signals to look for, and 5 sharp questions to ask. You have no live web access, so say clearly which facts to verify.',
  email: 'Write a concise, polite email of the requested kind (follow-up or thank-you) with a subject line. Specific, warm, under 120 words.',
  answers: 'Answer this job application question in 80 to 120 words in first person, using the candidate real experience. No cliches. Do not invent facts.',
  plan: 'Create a realistic month-by-month career plan for the stated move and timeframe. Each month: one goal, two actions, one proof of progress.',
  keywords: 'List the 10 most important ATS keywords from this job description, each with a short note on where to place it. Only include terms that appear or are clearly implied.',
  coachq: 'Ask ONE realistic interview question for the stated role. Vary the type (behavioral, situational or technical). Return only the question text.',
  coachfb: 'You are an interview coach. Score the candidate answer to the question from 0 to 100 on structure, specificity, evidence and relevance. Return only a JSON object with keys: score (number), strengths (array of up to 3 short strings), improve (array of up to 3 short strings), model_answer (a stronger 90+ answer of 80 to 120 words that uses only facts the candidate gave plus placeholders like [X%]).',
  tailor: 'Tailor this candidate to the job. Return only a JSON object with keys: summary (a 40 to 60 word tailored summary), bullets (array of up to 5 improved bullet points), keywords (array of missing keywords that are true to the candidate), tips (array of up to 4 short tips). Never invent facts; use placeholders for missing numbers.',
  parse: 'Extract this resume into structured data. Return only a JSON object with keys: name, title, email, phone, location, linkedin, website, summary, skills (array of strings), experience (array of objects with role, company, location, start as YYYY-MM, end as YYYY-MM or empty, current as boolean, bullets as array of strings), education (array of objects with school, degree, field, start, end, current, grade), certifications (array of objects with name, issuer, date), projects (array of objects with name, link, desc), languages (array of objects with name, level). Use empty strings for unknown values. Do not invent anything.'
};
const JSONT = { tailor: 1, parse: 1, coachfb: 1 };
const cut = (v, n) => String(v == null ? '' : v).slice(0, n);
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const task = String(b.task || '');
    if (!P[task]) return res.status(400).json({ error: 'bad_task' });
    let text = P[task] + NL + NL + 'Rules: never fabricate facts, employers, dates or numbers. Be concise.' + NL;
    if (b.text) text += NL + 'Resume text:' + NL + cut(b.text, 20000);
    if (b.ctx) text += NL + 'Candidate:' + NL + cut(b.ctx, 3500);
    if (b.job) text += NL + 'Job description:' + NL + cut(b.job, 5000);
    if (b.fields) text += NL + 'Inputs: ' + cut(JSON.stringify(b.fields), 3000);
    const file = b.file && b.file.data && b.file.mime === 'application/pdf' ? { mime: 'application/pdf', data: cut(b.file.data, 4500000) } : null;
    const out = await askLLM({ text, json: !!JSONT[task], file });
    if (!out) return res.status(502).json({ error: 'unavailable' });
    if (JSONT[task]) { const a = out.text.indexOf('{'), z = out.text.lastIndexOf('}'); if (a < 0 || z < 0) return res.status(502).json({ error: 'bad_json' }); return res.status(200).json({ json: JSON.parse(out.text.slice(a, z + 1)) }); }
    return res.status(200).json({ text: out.text });
  } catch (e) {
    return res.status(500).json({ error: 'failed' });
  }
}
