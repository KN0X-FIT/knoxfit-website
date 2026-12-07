const signupUrl = 'https://script.google.com/macros/s/AKfycbwgeSwQ6Yvz3tDeH2NAiVAUxeiJ9TpYpGixn1V2cwCzwOVgzNROR2yleQ89yNhE2VUn_Q/exec';

function confirmsSave(text) {
  const reply = text.trim();
  if (/^success$/i.test(reply)) return true;

  try {
    const data = JSON.parse(reply);
    if (!data || data.saved === false || data.error || data.success === false || data.ok === false) return false;
    if ([data.result, data.status].some(value => /^(error|failed|failure)$/i.test(value))) return false;
    return data.saved === true || data.success === true || data.ok === true ||
      data.result === 'success' || data.status === 'success';
  } catch {
    return false;
  }
}

export async function saveSignup(body) {
  const { name, email, phone } = body || {};
  if (typeof name !== 'string' || !name.trim() ||
      typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof phone !== 'string' || !/^\d{10,15}$/.test(phone)) {
    return 400;
  }

  try {
    const response = await fetch(signupUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim(), email: email.trim(), phone }),
      signal: AbortSignal.timeout(15000)
    });
    if (response.ok && confirmsSave(await response.text())) {
      return 200;
    }
  } catch {
    // A timeout or network failure cannot confirm a saved signup.
  }
  return 502;
}
