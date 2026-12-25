import { dietPlan, elitePlan, formatINR, generalFitness, workoutPlan } from '../data/programs';
import { weeks } from '../data/trainingWeeks';

const goals = [
  { label: 'Lose fat', action: 'Start with one familiar meal. Keep the foods you like and add a protein source and vegetables to make it more filling.' },
  { label: 'Build muscle', action: 'Pick two lifts you can repeat next week. Note the weight and reps, then add a rep when the last set feels controlled.' },
  { label: 'Get stronger', action: 'Practise one main lift first in each session. Record your sets and compare them next week at the same weight.' },
  { label: 'Stay consistent', action: 'Put your first workout in the calendar with a time and place. Choose a backup slot now in case plans change.' },
];

const obstacles = [
  { label: 'My week gets busy', fix: 'Keep a short version ready. When time runs out, warm up and do just the first two exercises.' },
  { label: 'I struggle with meals', fix: 'Pick one fallback meal for busy days. For example, keep rice, frozen vegetables and eggs or tofu on hand.' },
  { label: 'I never know what to train', fix: 'For your next full-body session, pick a squat, a push and a row you already know. Repeat them before switching exercises.' },
  { label: 'I lose motivation', fix: 'Ask a friend to check in after your next session. Send a quick “done” even if you only managed a short workout.' },
];

const support = [
  { label: 'Daily check-ins and weekly coaching', plan: elitePlan, reason: 'Your coach adjusts your training and meals with daily check-ins and a weekly one-to-one review.' },
  { label: 'Workouts and meals with one consultation', plan: generalFitness, reason: 'You get a workout routine, a meal plan and one trainer consultation to help you run both on your own.' },
  { label: 'Just a workout plan', plan: workoutPlan, reason: 'You get a progressive routine based on your experience, goals and equipment, with one trainer session.' },
  { label: 'Just a meal plan', plan: dietPlan, reason: 'You get a nutrition consultation and meals built around everyday foods. No supplements required.' },
];

const timing = [
  { label: 'This week', question: 'Can we get started this week?' },
  { label: 'Within a month', question: 'What should I prepare to start within a month?' },
  { label: 'Just exploring', question: 'Could you explain what the first week would look like before I decide?' },
];

export const questions = [
  { title: 'What’s your main goal for the next 90 days?', options: goals.map(item => item.label) },
  { title: 'How often can you train in a typical week?', options: weeks.map(({ days }) => days + (days === '1' ? ' day' : ' days')) },
  { title: 'What usually gets in the way?', options: obstacles.map(item => item.label) },
  { title: 'What kind of support would help most?', options: support.map(item => item.label) },
  { title: 'When would you like to start coaching?', options: timing.map(item => item.label) },
];

const channels = new Map([
  ['instagram', 'Instagram'], ['ig', 'Instagram'], ['facebook', 'Facebook'], ['fb', 'Facebook'],
  ['whatsapp', 'WhatsApp'], ['youtube', 'YouTube'], ['google', 'Google'], ['email', 'Email'],
]);

// Only known labels can appear in the draft or in events. Never copy raw query values.
export function finderSource(search: string, referrer: string, origin: string) {
  const tag = new URLSearchParams(search).get('utm_source')?.toLowerCase();
  if (tag && channels.has(tag)) return channels.get(tag)!;
  if (referrer) {
    try {
      const url = new URL(referrer);
      if (url.origin === origin) {
        if (url.pathname === '/') return 'Home';
        if (url.pathname.startsWith('/tools/')) return 'Fitness tools';
        if (url.pathname.startsWith('/blog/')) return 'Blog';
        if (url.pathname.startsWith('/programs/')) return 'Programs';
        return 'Website';
      }
      for (const domain of ['instagram', 'facebook', 'youtube', 'google']) {
        if (url.hostname === domain + '.com' || url.hostname.endsWith('.' + domain + '.com')) {
          return channels.get(domain)!;
        }
      }
    } catch { /* Missing or invalid referrer */ }
  }
  return 'Direct or unknown';
}

export function buildMatch(picks: number[], source: string) {
  if (picks.length !== questions.length ||
    questions.some((q, i) => !q.options[picks[i]])) return null;

  const [goal, week, obstacle, coaching, start] = picks;
  const { plan, reason } = support[coaching];
  const price = '₹' + formatINR(plan.price);
  const days = questions[1].options[week];
  const message = [
    'Hi KN0X-FIT! I tried the plan finder and I’m interested in ' + plan.title + ' (' + price + ' for three months).',
    'Goal: ' + goals[goal].label + '. I can train ' + days + ' a week.',
    'Main challenge: ' + obstacles[obstacle].label + '.',
    timing[start].question,
    'Plan finder · ' + source,
  ].join('\n');
  return {
    plan, reason, price, days, week: weeks[week].example, goal: goals[goal].label,
    action: goals[goal].action, fix: obstacles[obstacle].fix, exploring: start === 2,
    message, whatsapp: 'https://wa.me/919380422603?text=' + encodeURIComponent(message),
  };
}
