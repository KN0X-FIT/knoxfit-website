import { saveSignup } from './free-plan.mjs';

// The existing registration sheet accepts just name, email and phone.
// Label requests in the name column so a download alone never implies permission to contact.
export async function saveCoachRequest(body) {
  if (!body || body.consent !== true || !['website', 'tools'].includes(body.source)) return 400;
  const { name, email, phone } = body;
  if (typeof name !== 'string' || !name.trim() || name.length > 70 ||
      /[\u0000-\u001f\u007f]/u.test(name) ||
      typeof email !== 'string' || email.length > 254 || !/^[^=+@\s-][^\s@]*@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof phone !== 'string' || !/^\+?[\d ().-]{7,30}$/.test(phone.trim())) return 400;
  const digits = phone.replace(/\D/g, '');
  if (!/^[1-9]\d{9,14}$/.test(digits)) return 400;

  const label = body.source === 'tools' ? 'Tools' : 'Website';
  return saveSignup({
    name: '[Coach request - ' + label + '] ' + name.trim(),
    email: email.trim(),
    phone: digits,
  });
}
