import { ArrowRight, Sparkles } from 'lucide-react';
import { discountPercent, elitePlan, formatINR } from '../../data/programs';

export function Hero() {
  const list = elitePlan.referencePriceVerified && elitePlan.referencePrice;
  return (
    <section className="new-year-hero" id="home" aria-labelledby="new-year-title">
      <div className="new-year-copy">
        <p className="new-year-kicker"><Sparkles size={18} aria-hidden="true" /> New Year coaching</p>
        <h1 id="new-year-title">Start 2027<br /><em>strong.</em></h1>
        <p className="new-year-intro">
          With <strong>{elitePlan.title}</strong>, your coach plans your workouts and meals,
          checks in daily and reviews your progress every week.
        </p>
        <div className="new-year-price">
          <strong>₹{formatINR(elitePlan.price)}</strong>
          {list && <>
            <del aria-label={`List price ₹${formatINR(list)}`}>₹{formatINR(list)}</del>
            <span>{discountPercent(list, elitePlan.price)}% off</span>
          </>}
        </div>
        <p className="new-year-term">One payment for all three months</p>
        <div className="new-year-actions">
          <a className="new-year-primary" href={elitePlan.href}>Explore Elite coaching <ArrowRight size={18} aria-hidden="true" /></a>
          <a className="new-year-secondary" href="/plan-finder/">Find my plan in 5 questions</a>
        </div>
      </div>
      <div className="new-year-picture">
        <img src="/total-transformation.webp" width="2258" height="1500" alt="Two athletes training with battle ropes" />
      </div>
    </section>
  );
}
