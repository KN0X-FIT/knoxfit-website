import { saveCoachRequest } from '../../lib/coach-request.mjs';

export default async function handler(request) {
  const headers = { 'Cache-Control': 'no-store' };
  if (request.method !== 'POST') {
    return Response.json({ saved: false }, { status: 405, headers: { ...headers, Allow: 'POST' } });
  }
  if (request.headers.get('sec-fetch-site') === 'cross-site' ||
      !/^application\/json(?:;|$)/i.test(request.headers.get('content-type') || '')) {
    return Response.json({ saved: false }, { status: 400, headers });
  }
  const status = await saveCoachRequest(await request.json().catch(() => null));
  return Response.json({ saved: status === 200 }, { status, headers });
}
