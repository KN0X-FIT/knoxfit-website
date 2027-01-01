import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronRight, MessageCircle, RotateCcw } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { buildMatch, finderSource, questions } from '../lib/planFinder';
import { trackLeadEvent } from '../lib/leadEvents';
import './PlanFinder.css';

export function PlanFinder() {
  const [picks, setPicks] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [source, setSource] = useState('Direct or unknown');
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const finished = useRef(false);
  const question = questions[step];
  const result = question ? null : buildMatch(picks, source);

  useEffect(() => {
    setSource(finderSource(window.location.search, document.referrer, window.location.origin));
  }, []);

  useEffect(() => {
    if (!started.current) return;
    const target = heading.current;
    target?.focus({ preventScroll: true });
    if (target && (target.getBoundingClientRect().top < 90 || target.getBoundingClientRect().top > 220)) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [step]);

  function choose(index: number) {
    if (!started.current) {
      started.current = true;
      trackLeadEvent('plan_finder_start', 'plan_finder', source);
    }
    const next = [...picks];
    next[step] = index;
    setPicks(next);
    if (step === questions.length - 1 && !finished.current) {
      finished.current = true;
      trackLeadEvent('plan_finder_complete', 'plan_finder', source);
    }
    setStep(step + 1);
  }

  return (
    <>
      <SEOHead
        title="Fitness Plan Finder & Sample Week | KN0X-FIT"
        canonical="https://kn0x.fit/plan-finder/"
        description="Answer five questions to build a sample training week. See a plan that fits your schedule and a practical way around your biggest obstacle."
        ogImage="https://kn0x.fit/media/total-transformation.webp"
        breadcrumb={[{ name: 'Home', url: 'https://kn0x.fit/' }, { name: 'Fitness plan finder', url: 'https://kn0x.fit/plan-finder/' }]}
      />
      <main id="main-content" tabIndex={-1} className="finder">
        <div className="finder-grid">
          {question && (
            <>
              <div className="finder-copy">
                <p className="finder-label"><CalendarDays size={18} aria-hidden="true" /> KN0X-FIT plan finder</p>
                <h1 id="find-your-fitness-plan">Find your <em>fitness plan.</em></h1>
                <p>Build a week you can repeat. Get a sample schedule, a way around your biggest obstacle and a coaching plan that fits.</p>
              </div>
              <section className="finder-card" aria-labelledby="finder-question">
                <div className="finder-line">
                  <p className="finder-label">Question {step + 1} of {questions.length}</p>
                  {step > 0 && <button className="finder-link" type="button" onClick={() => setStep(step - 1)}><ArrowLeft size={16} aria-hidden="true" /> Back</button>}
                </div>
                <div className="finder-bars" aria-hidden="true">{questions.map((q, i) =>
                  <span key={q.title} className={i <= step ? 'filled' : ''} />)}</div>
                <h2 id="finder-question" ref={heading} tabIndex={-1}>{question.title}</h2>
                <p className="finder-note">Choose one to {step === questions.length - 1 ? 'see your result' : 'continue'}.</p>
                <div className="finder-options" key={step}>
                  {question.options.map((option, i) => (
                    <button type="button" key={option} aria-pressed={picks[step] === i} onClick={() => choose(i)}>
                      {option}{picks[step] === i ? <Check size={18} aria-hidden="true" /> : <ChevronRight size={18} aria-hidden="true" />}
                    </button>
                  ))}
                </div>
                <p className="finder-note finder-privacy">Free to use. No sign-up. Your answers stay on this page until you choose to share them.</p>
                <noscript>Enable JavaScript for your result or <a href="/programs/">compare all coaching plans</a>.</noscript>
              </section>
            </>
          )}
          {result && (
            <>
              <section className="finder-copy finder-result" aria-labelledby="week-heading">
                <p className="finder-label"><CalendarDays size={18} aria-hidden="true" /> Your sample week · {result.days}</p>
                <h1 id="week-heading" ref={heading} tabIndex={-1}>{result.goal}<em>.</em></h1>
                <dl>
                  <dt>Book your training time</dt><dd>{result.week}</dd>
                  <dt>Your first step</dt><dd>{result.action}</dd>
                  <dt>When things get in the way</dt><dd>{result.fix}</dd>
                </dl>
              </section>
              <section className="finder-card" aria-labelledby="match-heading">
                <p className="finder-label">Your coaching match</p>
                <h2 id="match-heading">{result.plan.title}</h2>
                <p>{result.reason}</p>
                <p className="finder-price"><strong>{result.price}</strong> · One payment for three months</p>
                <button className="finder-cta" type="button" onClick={() => {
                  // Keep answers out of analytics providers' automatic outbound link tracking.
                  window.open(result.whatsapp, '_blank', 'noopener,noreferrer');
                  trackLeadEvent('coaching_enquiry_click', 'whatsapp', source);
                }}>
                  <MessageCircle size={19} aria-hidden="true" />
                  {result.exploring ? 'Ask about week one on WhatsApp' : 'Discuss my plan on WhatsApp'}
                </button>
                <details>
                  <summary>Preview your WhatsApp message</summary>
                  <p>{result.message}</p>
                </details>
                <p className="finder-note">WhatsApp opens a draft with your answers. You can edit it before sending.</p>
                <div className="finder-links">
                  <a className="finder-link" href={result.plan.href}>See plan details <ArrowRight size={15} aria-hidden="true" /></a>
                  {result.exploring
                    ? <a className="finder-link" href="/free-plan/" onClick={() => trackLeadEvent('plan_finder_preview', 'plan_finder', source)}>Try the free 5-day preview</a>
                    : <a className="finder-link" href="https://docs.google.com/forms/d/e/1FAIpQLSete64Jstrmxzhc05D3BYd0g45XGHrYo52EIfaViQhBelxezg/viewform" target="_blank" rel="noopener noreferrer">Use the coaching form</a>}
                </div>
                <div className="finder-line">
                  <button type="button" className="finder-link" onClick={() => setStep(step - 1)}><ArrowLeft size={15} aria-hidden="true" /> Edit answers</button>
                  <button type="button" className="finder-link" onClick={() => {
                    setPicks([]);
                    setStep(0);
                  }}><RotateCcw size={15} aria-hidden="true" /> Start over</button>
                </div>
              </section>
            </>
          )}
        </div>
        {question && (
          <section className="finder-foot" aria-labelledby="sample-week">
            <h2 id="sample-week" className="text-xl font-bold">What does a sample week look like?</h2>
            <div className="space-y-3">
              <p>Say you can train twice and work late on Thursdays. You might pick Monday and Saturday for full-body workouts. If you miss Monday, use Tuesday as a backup. A short session with a squat, a push and a row can still fit a busy day.</p>
              <p>The five questions cover your goal, training days, biggest obstacle, preferred support and start date. You can change your answers to compare weeks before talking to a coach. Try a schedule you could keep even in a busy week, then add a training day if you have time to recover between sessions.</p>
              <a className="inline-block underline" href="/blog/2-3-4-day-workout-split/">Compare two, three and four training days</a>
            </div>
          </section>
        )}
        <div className="finder-foot">
          <span>KN0X-FIT matches you by the support you choose. Your coach personalises the full plan after enrolment.</span>
          <a href="/programs/#compare-plans">Compare all plans <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </main>
    </>
  );
}
