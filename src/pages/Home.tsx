import { Hero } from '../components/sections/hero';
import { Programs } from '../components/sections/programs';
import { Features } from '../components/sections/features';
import { FAQ } from '../components/sections/faq';
import { Contact } from '../components/sections/contact';
import { HowItWorks } from '../components/sections/how-it-works';
import { Testimonials } from '../components/sections/testimonials';
import { Gallery } from '../components/sections/gallery';
import { SEOHead } from '../components/SEOHead';
import { StructuredData } from '../components/StructuredData';

export function Home() {
  // FAQ data for structured data
  const faqData = [
    {
      question: "How do custom plans work?",
      answer: "Our custom plans are created by Expert Trainers based on your fitness level, goals, and lifestyle. After signing up, you'll complete a detailed assessment, and we'll design a personalized workout and diet plan specifically for you."
    },
    {
      question: "Do I need equipment?",
      answer: "No! Many of our workout plans can be done at home with minimal or no equipment. We focus on bodyweight exercises and movements that can be performed in any space, making fitness accessible regardless of your location or budget."
    },
    {
      question: "How quickly will I see results?",
      answer: "Most clients start seeing initial changes within 2-3 weeks, with significant results visible after 6-8 weeks of consistent following. Results vary based on individual goals, starting fitness level, and adherence to the program."
    },
    {
      question: "Are your programs suitable for beginners?",
      answer: "Absolutely! If you’re new to training, your plan starts with basic movements. If you already train, your coach builds on your current routine. Each program includes detailed instructions and modifications for different fitness levels."
    },
    {
      question: "Do I need supplements?",
      answer: "No! All our programs are designed to deliver results using whole foods and proper nutrition. We believe in sustainable fitness that doesn't rely on expensive supplements. Our diet guides focus on balanced nutrition using easily available ingredients."
    }
  ];

  return (
    <>
      <SEOHead
        title="Online Fitness Coaching | KN0X-FIT"
        description="Get online fitness coaching for every experience level. Explore personalized workout and diet plans, compare three-month programs, or try the free five-day starter plan."
        keywords="custom workout plan for beginners, sustainable diet without supplements, affordable fitness coaching, personal trainer online, home workout for beginners with no equipment, best workout plan for desk job people, diet plan weight loss, workout routine home, fitness transformation, body recomposition plan"
        canonical="https://kn0x.fit/"
        ogImage="https://kn0x.fit/hero-image.webp"
        breadcrumb={[
          { name: "Home", url: "https://kn0x.fit/" }
        ]}
      />
      <StructuredData
        type="organization"
        data={{
          image: [
            "https://kn0x.fit/hero-image.webp",
            "https://kn0x.fit/diet-plan.jpeg",
            "https://kn0x.fit/workout-plan.avif"
          ]
        }}
      />
      <StructuredData
        type="website"
        data={{}}
      />
      <StructuredData
        type="service"
        data={{
          "offers": {
            "@type": "Offer",
            "name": "Custom Workout & Diet Plans",
            "description": "Personalized fitness programs for all experience levels with sustainable diet plans and custom workout routines without supplements. Each plan covers a 3-month duration for a one-time payment.",
            "price": "7999",
            "priceCurrency": "INR"
          }
        }}
      />
      {/* FAQ Structured Data */}
      <script type="application/ld+json" data-faq="structured-data" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqData.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        }).replace(/</g, '\\u003c')
      }} />
      <main className="flex-grow">
        <Hero />
        <HowItWorks />
        <Programs />
        <Features />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
    </>
  );
}