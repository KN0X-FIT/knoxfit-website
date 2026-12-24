import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { dietPlan, discountPercent, elitePlan, formatINR, generalFitness, workoutPlan } from '../data/programs';
import './Programs.css';

const cards = [
  {
    plan: elitePlan,
    description: 'Personalised diet and workouts, daily check-ins and a weekly one-to-one review with your coach.',
    image: '/trainer-image.jpeg',
    alt: 'A trainer coaching a kettlebell session',
  },
  {
    plan: generalFitness,
    description: 'A balanced diet and workout routine, with one trainer consultation to help you get started.',
    image: '/blog-home-workout-hero.jpg',
    alt: 'An athlete doing a bodyweight squat at home',
  },
  {
    plan: workoutPlan,
    description: 'A progressive workout routine tailored to your goals, equipment and training experience.',
    image: '/workout paln page.jpg',
    alt: 'A lifter gripping a barbell for a deadlift',
  },
  {
    plan: dietPlan,
    description: 'Personalised nutrition guidance to help you plan everyday meals around whole foods.',
    image: '/blog-sustainable-diet.jpg',
    alt: 'A balanced plate with grilled chicken, grains and vegetables',
  },
];

export function Programs() {
  return (
    <>
      <SEOHead
        title="Online Fitness Coaching Plans & Prices | KN0X-FIT"
        description="Compare three-month online coaching plans for all fitness levels. Explore workout, diet and Complete Transformation options, with prices in Indian rupees (INR)."
        keywords="fitness programs, workout plans, diet guides, personalized fitness, custom workout plans, elite fitness program, general fitness plan"
        canonical="https://kn0x.fit/programs/"
        ogImage="https://kn0x.fit/total-transformation.webp"
      />
      <main className="coaching-catalog">
        <section className="catalog-hero" aria-labelledby="catalog-title">
          <img className="catalog-hero-photo" src="/total-transformation.webp" alt="Two athletes training with battle ropes" />
          <div className="catalog-wrap catalog-hero-inner">
            <div className="catalog-intro">
              <p className="catalog-kicker">Christmas coaching offer</p>
              <h1 id="catalog-title">Your next<br /><em>three months.</em></h1>
              <p className="catalog-lead">
                Build strength, plan your meals, or work on both with a coach. Choose a program built around your goals, from <strong>₹{formatINR(workoutPlan.price)}.</strong>
              </p>
              <div className="catalog-actions">
                <a className="catalog-button" href="/programs/#compare-plans">Compare plans <ArrowDown aria-hidden="true" size={18} /></a>
                <a className="catalog-text-link" href={elitePlan.href}>Complete Transformation <ArrowRight aria-hidden="true" size={17} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="compare-plans" className="catalog-compare catalog-wrap" aria-labelledby="compare-title">
          <div className="catalog-heading">
            <h2 id="compare-title">Find your perfect fit<span aria-hidden="true">.</span></h2>
            <p>Christmas prices are 50% off the list price for all three months. <br />One payment, in Indian rupees.<br />
              <a className="inline-flex min-h-11 items-center font-bold underline underline-offset-4 text-[#96213a]" href="/plan-finder/">Help me choose in 5 questions</a>
            </p>
          </div>
          <div className="catalog-grid">
            {cards.map(({ plan, description, image, alt }) => (
              <article className={plan.recommended ? 'catalog-card catalog-elite' : 'catalog-card'} key={plan.id}>
                <div className="catalog-card-media">
                  <img src={image} alt={alt} loading="lazy" decoding="async" />
                  {plan.recommended && <span className="catalog-featured">Recommended · Elite coaching</span>}
                </div>
                <div className="catalog-card-body">
                  <h3><a href={plan.href}>{plan.title}<ArrowUpRight aria-hidden="true" size={18} /></a></h3>
                  <p>{description}</p>
                  <div className="catalog-card-footer">
                    <div className="catalog-price">
                      <strong>₹{formatINR(plan.price)}</strong>
                      {plan.referencePriceVerified && plan.referencePrice && (
                        <>
                          <del aria-label={`List price ₹${formatINR(plan.referencePrice)}`}>₹{formatINR(plan.referencePrice)}</del>
                          <span>{discountPercent(plan.referencePrice, plan.price)}% off</span>
                        </>
                      )}
                    </div>
                    <a className="catalog-enquire" href={`https://wa.me/919380422603?text=${encodeURIComponent(`Hi! I'm interested in ${plan.title} at ₹${formatINR(plan.price)} for 3 months. Could you tell me more?`)}`} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${plan.title} on WhatsApp`}>
                      <MessageCircle aria-hidden="true" size={17} /> {plan.recommended ? 'Talk to an Elite coach' : 'Enquire on WhatsApp'}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="catalog-proof" aria-label="Client stories and coaching advice">
          <div className="catalog-wrap catalog-proof-inner">
            <figure className="catalog-story">
              <blockquote>“I finally feel confident in my own body and motivated to keep going!”</blockquote>
              <figcaption>
                <img src="/testimonials/profile/rohit-r-parser.jpg" alt="" width="44" height="44" loading="lazy" />
                <div><strong>Rohit R Parser</strong><span>Total Transformation member</span></div>
              </figcaption>
              <a className="catalog-text-link" href="/testimonials/">Read client stories <ArrowRight aria-hidden="true" size={17} /></a>
            </figure>
            <div className="catalog-advice">
              <h2>Which plan fits your goals?</h2>
              <p>Tell us what you want to work on. A coach can help you choose your next step.</p>
              <a className="catalog-button" href="https://wa.me/919380422603?text=Hi%21%20I%27m%20interested%20in%20learning%20more%20about%20your%20fitness%20programs.%20Can%20you%20help%20me%20choose%20the%20right%20one%3F" target="_blank" rel="noopener noreferrer">Chat with a coach <ArrowUpRight aria-hidden="true" size={18} /></a>
              <p className="mt-4"><a className="catalog-text-link" href="https://docs.google.com/forms/d/e/1FAIpQLSete64Jstrmxzhc05D3BYd0g45XGHrYo52EIfaViQhBelxezg/viewform" target="_blank" rel="noopener noreferrer">Ready to join? Open the coaching intake form <ArrowUpRight aria-hidden="true" size={16} /></a></p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
