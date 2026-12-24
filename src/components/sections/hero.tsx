import { ArrowRight, Sparkles } from 'lucide-react';
import { elitePlan, formatINR } from '../../data/programs';

export function Hero() {
  return (
    <section className="christmas-hero" id="home" aria-labelledby="christmas-title">
      <div className="christmas-copy">
        <p className="christmas-eyebrow"><Sparkles size={17} aria-hidden="true" /> Christmas at KN0X-FIT</p>
        <h1 id="christmas-title">Unwrap a<br /><em>stronger you.</em></h1>
        <p className="christmas-intro">
          Complete Transformation pairs personalised workouts and meals with
          daily check-ins and a weekly review with your coach.
          {' '}<strong>₹{formatINR(elitePlan.price)} for all three months</strong>, paid once.
        </p>
        <div className="christmas-actions">
          <a className="christmas-primary" href={elitePlan.href}>Explore Complete Transformation <ArrowRight size={18} aria-hidden="true" /></a>
          <a className="christmas-secondary" href="/plan-finder/">Find my plan in 5 questions</a>
        </div>
      </div>
      <div className="christmas-picture">
        <img src="https://images.unsplash.com/photo-1512474932049-78ac69ede12c?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w1Mzc1fDB8MXxzZWFyY2h8Mnx8Q2hyaXN0bWFzJTIwdHJlZSUyMGJyYW5jaGVzJTIwcmVkJTIwYmF1YmxlcyUyMHdhcm0lMjBnb2xkZW4lMjBsaWdodHMlMjBkYXJrJTIwZ3JlZW4lMjBjbG9zZSUyMHVwfGVufDB8MHx8fDE3OTY4MzEyNjN8MA&amp;ixlib=rb-4.1.0&amp;q=80&amp;w=1080" width="1080" height="720" onError={event => {
          if (!event.currentTarget.src.endsWith('/hero-image.webp')) {
            event.currentTarget.alt = 'Athletes training together';
            event.currentTarget.src = '/hero-image.webp';
          }
        }} alt="A red Christmas ornament painted with gold trees, hanging among pine needles and warm lights" />
        <a className="christmas-gift" href="/elite-program/">
          <span>Complete Transformation</span>
          <strong>50% off</strong>
          <span>Explore Elite coaching <ArrowRight size={14} aria-hidden="true" /></span>
        </a>
      </div>
    </section>
  );
}
