import { saveSignup } from '../lib/free-plan.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ saved: false });
  }
  const status = await saveSignup(req.body);
  return res.status(status).json({ saved: status === 200 });
}
