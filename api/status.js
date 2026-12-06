// Reports whether an AI provider is configured. Never reveals keys or runs paid calls.
import { llmReady } from './_llm.js';
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({ ai: llmReady() });
}
