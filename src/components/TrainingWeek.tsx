import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { elitePlan, formatINR } from '../data/programs';

const weeks = [
  { days: '1', example: 'Saturday for a full-body workout, with short walks during the week.' },
  { days: '2', example: 'Full-body workouts on Tuesday and Friday, with time to recover in between.' },
  { days: '3', example: 'Upper body on Monday, lower body on Wednesday and a full-body session on Saturday.' },
  { days: '4', example: 'Upper body on Monday and Thursday, lower body on Tuesday and Saturday.' },
  { days: '5+', example: 'Three strength sessions on Monday, Wednesday and Friday, plus easy cardio on Tuesday and Saturday.' },
];

export function TrainingWeek({ source }: { source: 'elite' | 'preview' }) {
  const [choice, setChoice] = useState<typeof weeks[number]>();
  const intro = source === 'elite'
    ? `I’m interested in ${elitePlan.title} at ₹${formatINR(elitePlan.price)} for three months.`
    : 'I’ve signed up for the free 5-day plan.';
  const availability = choice
    ? ` I can train ${choice.days} ${choice.days === '1' ? 'day' : 'days'} a week.`
    : '';
  const question = source === 'elite'
    ? 'How do I enrol?'
    : 'Which three-month plan would fit my week?';
  const message = `Hi KN0X-FIT! ${source === 'elite' ? 'COACH' : 'PLAN'} — ${intro}${availability} ${question}`;

  return (
    <div className="mx-auto max-w-md text-center">
      <fieldset>
        <legend className="mx-auto text-base font-semibold">How many days can you train each week?</legend>
        <div className="mt-3 flex justify-center gap-1.5 sm:gap-3">
          {weeks.map(week => (
            <button type="button" key={week.days}
              aria-label={`${week.days} ${week.days === '1' ? 'day' : 'days'} per week`}
              aria-pressed={choice === week}
              onClick={() => setChoice(choice === week ? undefined : week)}
              className={`min-h-11 w-11 rounded-lg border font-bold focus-visible:outline focus-visible:outline-offset-2 ${choice === week ? 'bg-amber-100 text-[#0c2b25] border-amber-400' : 'border-current hover:underline'}`}>
              {week.days}
            </button>
          ))}
        </div>
      </fieldset>
      <p className="my-3 text-sm leading-5" aria-live="polite">
        {choice ? <><strong>Sample week</strong> · {choice.example}</> : 'Pick a number for a sample week, or ask a coach directly.'}
      </p>
      <a href={`https://wa.me/919380422603?text=${encodeURIComponent(message)}`}
        target="_blank" rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#a9233d] px-4 py-3 font-bold text-white hover:bg-[#861b31] focus-visible:outline focus-visible:outline-offset-2">
        <MessageCircle size={18} aria-hidden="true" /> {source === 'elite' ? 'Join via WhatsApp' : 'Ask a coach on WhatsApp'}
      </a>
      <p className="mt-2 text-sm">You can edit the message before sending.</p>
    </div>
  );
}
