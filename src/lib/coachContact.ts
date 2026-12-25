import { trackLeadEvent } from './leadEvents';

// Only fixed prompts are allowed in outgoing links. Calculator values stay in the page.
export const coachTopics = {
  website: {
    title: 'Which plan fits your week?',
    question: 'Could you help me choose a coaching plan that fits my schedule?',
  },
  tools: {
    title: 'Unsure where to start?',
    question: 'I found your fitness tools. Which one should I start with for my goal?',
  },
  'calorie-calculator': {
    title: 'What would a day of eating look like?',
    question: 'I tried the calorie calculator. How could I plan a day of meals around my target?',
  },
  'protein-calculator': {
    title: 'Can you hit your target without supplements?',
    question: 'I tried the protein calculator. How can I reach my target with everyday foods?',
  },
  'body-recomposition': {
    title: 'How do you fit lifting into a busy week?',
    question: 'I tried the body recomposition calculator. Can you help me fit lifting and recovery into my week?',
  },
  'bmi-ffmi-calculator': {
    title: 'What should you track besides weight?',
    question: 'I tried the BMI and FFMI calculator. What can I track to see if my training is working?',
  },
} as const;

export type CoachTopic = keyof typeof coachTopics;
export type ContactSource = 'website' | 'tools';

export function coachLink(topic: CoachTopic) {
  const message = 'Hi KN0X-FIT! ' + coachTopics[topic].question;
  return 'https://wa.me/919380422603?text=' + encodeURIComponent(message);
}

export async function requestReply(fields: FormData, source: ContactSource) {
  const consent = fields.get('consent') === 'yes';
  const name = String(fields.get('name') ?? '').trim();
  const email = String(fields.get('email') ?? '').trim();
  const phone = String(fields.get('phone') ?? '').trim();
  if (!consent || !name || !email || !phone) return false;
  try {
    const response = await fetch('/api/coach-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      referrerPolicy: 'no-referrer',
      body: JSON.stringify({ name, email, phone, source, consent }),
      signal: AbortSignal.timeout?.(20000),
    });
    if (!response.ok || (await response.json()).saved !== true) return false;
    trackLeadEvent('generate_lead', 'coach_request', source);
    return true;
  } catch {
    return false;
  }
}
