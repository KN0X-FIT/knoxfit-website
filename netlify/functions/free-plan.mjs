import { saveSignup } from '../../lib/free-plan.mjs';

export default async function handler(request) {
  const headers = { 'Cache-Control': 'no-store' };
  if (request.method !== 'POST') {
    return Response.json({ saved: false }, { status: 405, headers: { ...headers, Allow: 'POST' } });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ saved: false }, { status: 400, headers });
  }
  const status = await saveSignup(body);
  return Response.json({ saved: status === 200 }, { status, headers });
}
