const signupUrl = 'https://script.google.com/macros/s/AKfycbwgeSwQ6Yvz3tDeH2NAiVAUxeiJ9TpYpGixn1V2cwCzwOVgzNROR2yleQ89yNhE2VUn_Q/exec';

function confirmsSave(text) {
  const reply = text.trim();
  if (/^success$/i.test(reply)) return true;

  try {
    const data = JSON.parse(reply);
    if (!data || data.error || data.success === false || data.ok === false) return false;
    if ([data.result, data.status].some(value => /^(error|failed|failure)$/i.test(value))) return false;
    return data.success === true || data.ok === true ||
      data.result === 'success' || data.status === 'success';
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ saved: false });
  }

  const { name, email, phone } = req.body || {};
  if (typeof name !== 'string' || !name.trim() ||
      typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof phone !== 'string' || !/^\d{10,15}$/.test(phone)) {
    return res.status(400).json({ saved: false });
  }

  try {
    const response = await fetch(signupUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim(), email: email.trim(), phone }),
      signal: AbortSignal.timeout(15000)
    });
    if (response.ok && confirmsSave(await response.text())) {
      return res.status(200).json({ saved: true });
    }
  } catch {
    // A timeout or network failure cannot confirm a saved signup.
  }
  return res.status(502).json({ saved: false });
}
