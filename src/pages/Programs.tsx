import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { dietPlan, discountPercent, elitePlan, formatINR, generalFitness, workoutPlan } from '../data/programs';
import './Programs.css';

const cards = [
  {
    plan: elitePlan,
    name: 'Elite Program',
    description: 'Bring training and nutrition together with one-to-one coaching, weekly consultations and daily follow-ups.',
    image: '/trainer-image.jpeg',
    alt: 'A trainer coaching a kettlebell session',
    enquiry: 'https://wa.me/919380422603?text=Hi%21%20I%20want%20to%20join%20the%20KN0X%20Elite%20Program%20for%20the%203-month%20transformation%20at%20%E2%82%B918%2C999.%20I%27m%20committed%20to%20my%20transformation%21',
  },
  {
    plan: generalFitness,
    name: 'General Fitness',
    description: 'Build a routine you can keep. Get a balanced diet and workout plan, plus a consultation with your trainer.',
    image: '/blog-home-workout-hero.jpg',
    alt: 'An athlete doing a bodyweight squat at home',
    enquiry: 'https://wa.me/919380422603?text=Hi%21%20I%27m%20interested%20in%20the%20General%20Fitness%20Plan%20at%20%E2%82%B99%2C999%20for%203%20months.%20What%27s%20included%20in%20the%20plan%3F',
  },
  {
    plan: workoutPlan,
    name: 'Custom Workout Plan',
    description: 'Know what to train and how to progress with a workout routine tailored to your goals and experience.',
    image: '/workout paln page.jpg',
    alt: 'A lifter gripping a barbell for a deadlift',
    enquiry: 'https://wa.me/919380422603?text=Hi%21%20I%27m%20interested%20in%20the%20%E2%82%B97%2C999%203-month%20custom%20workout%20plan.%20What%27s%20included%20and%20how%20does%20it%20work%3F',
  },
  {
    plan: dietPlan,
    name: 'Diet Guide',
    description: 'Plan everyday meals around your goals with personalised nutrition guidance and a focus on whole foods.',
    image: '/blog-sustainable-diet.jpg',
    alt: 'A balanced plate with grilled chicken, grains and vegetables',
    enquiry: 'https://wa.me/919380422603?text=Hi%21%20I%27m%20interested%20in%20the%20%E2%82%B97%2C999%203-month%20diet%20guide.%20What%27s%20included%20and%20how%20does%20it%20work%3F',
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
              <p className="catalog-kicker">Personalised online coaching</p>
              <h1 id="catalog-title">Your next<br /><em>three months.</em></h1>
              <p className="catalog-lead">
                Build strength, plan your meals, or work on both with a coach. Choose a program built around your goals, from <strong>₹{formatINR(workoutPlan.price)}.</strong>
              </p>
              <div className="catalog-actions">
                <a className="catalog-button" href="#compare-plans">Compare plans <ArrowDown aria-hidden="true" size={18} /></a>
                <a className="catalog-text-link" href="/free-plan/">Try 5 days free <ArrowRight aria-hidden="true" size={17} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="compare-plans" className="catalog-compare catalog-wrap" aria-labelledby="compare-title">
          <div className="catalog-heading">
            <h2 id="compare-title">Find your perfect fit<span aria-hidden="true">.</span></h2>
            <p>One payment covers the full three months. <br />All prices are in Indian rupees.</p>
          </div>
          <div className="catalog-grid">
            {cards.map(({ plan, name, description, image, alt, enquiry }) => (
              <article className="catalog-card" key={plan.id}>
                <div className="catalog-card-media">
                  <img src={image} alt={alt} loading="lazy" decoding="async" />
                  {plan.recommended && <span className="catalog-featured">Recommended</span>}
                </div>
                <div className="catalog-card-body">
                  <h3><a href={plan.href}>{name}<ArrowUpRight aria-hidden="true" size={18} /></a></h3>
                  <p>{description}</p>
                  <div className="catalog-card-footer">
                    <div className="catalog-price">
                      <strong>₹{formatINR(plan.price)}</strong>
                      {plan.referencePriceVerified && plan.referencePrice && (
                        <>
                          <del aria-label={`Original price ₹${formatINR(plan.referencePrice)}`}>₹{formatINR(plan.referencePrice)}</del>
                          <span>{discountPercent(plan.referencePrice, plan.price)}% off</span>
                        </>
                      )}
                    </div>
                    <a className="catalog-enquire" href={enquiry} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${name} on WhatsApp`}>
                      <MessageCircle aria-hidden="true" size={17} /> Enquire on WhatsApp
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
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
