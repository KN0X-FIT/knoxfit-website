import { Hero } from '../components/sections/hero';
import { Programs } from '../components/sections/programs';
import { Features } from '../components/sections/features';
import { FAQ, faqData } from '../components/sections/faq';
import { Contact } from '../components/sections/contact';
import { HowItWorks } from '../components/sections/how-it-works';
import { Testimonials } from '../components/sections/testimonials';
import { Gallery } from '../components/sections/gallery';
import { SEOHead } from '../components/SEOHead';
import { StructuredData } from '../components/StructuredData';

export function Home() {
  return (
    <>
      <SEOHead
        title="Online Fitness Coaching & Diet Plans | KN0X-FIT"
        description="Choose a workout plan, a diet plan or both. Compare three months of online fitness coaching, with options for home and gym training."
        keywords="online fitness coaching, personalized workout plans, diet coaching, home workouts, strength training, body recomposition"
        canonical="https://kn0x.fit/"
        ogImage="https://kn0x.fit/hero-image.webp"
        structuredData={{
          "@context": "https://schema.org", "@type": "WebPage",
          "@id": "https://kn0x.fit/#page", "url": "https://kn0x.fit/",
          "name": "Online Fitness Coaching & Diet Plans", "dateModified": "2027-01-02",
          "about": { "@id": "https://kn0x.fit/#organization" },
          "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#coaching-summary", "#coaching-explained"] }
        }}
      />
      <StructuredData type="website" />
      <StructuredData type="service" />
      <script type="application/ld+json" data-faq="structured-data" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "url": "https://kn0x.fit/#faq",
          "description": "Answers about coaching, home workouts, food, fees and trainer support.",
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
      <main id="main-content" tabIndex={-1} className="flex-grow">
        <Hero />
        <HowItWorks />
        <Programs />
        <Features />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
        <p className="bg-white pb-6 text-center text-sm text-gray-600">Coaching details updated <time dateTime="2027-01-02">2 January 2027</time></p>
      </main>
    </>
  );
}