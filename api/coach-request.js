import { saveCoachRequest } from '../lib/coach-request.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ saved: false });
  }
  if (req.headers['sec-fetch-site'] === 'cross-site' ||
      !/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) {
    return res.status(400).json({ saved: false });
  }
  const status = await saveCoachRequest(req.body);
  return res.status(status).json({ saved: status === 200 });
}
