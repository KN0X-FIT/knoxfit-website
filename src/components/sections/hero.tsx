import { ArrowRight, Sparkles } from 'lucide-react';
import { discountPercent, elitePlan, formatINR } from '../../data/programs';

export function Hero() {
  const list = elitePlan.referencePriceVerified && elitePlan.referencePrice;
  return (
    <section className="new-year-hero" id="home" aria-labelledby="new-year-title">
      <div className="new-year-copy">
        <div className="new-year-kicker"><Sparkles size={18} aria-hidden="true" /> Start 2027 strong</div>
        <h1 id="new-year-title">Online fitness <br /><em>coaching</em></h1>
        <p id="coaching-summary" className="new-year-intro">
          Get a workout plan and meals that fit your week. With <strong>{elitePlan.title}</strong>, your coach checks in daily and reviews your progress with you every week.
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
        <img src="/media/total-transformation.webp" width="1440" height="956" loading="eager" alt="Two athletes training with battle ropes" />
      </div>
    </section>
  );
}
