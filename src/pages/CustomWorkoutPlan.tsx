import { StructuredData } from '../components/StructuredData';
import { ProgramHero } from '../components/ProgramHero';
import { PlanPrice } from '../components/PlanPrice';
import { workoutPlan } from '../data/programs';
import { SEOHead } from '../components/SEOHead';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { TestimonialStrip } from '../components/TestimonialStrip';

export function CustomWorkoutPlan() {
  return (
    <>
      <SEOHead
        title="Custom Workout Plans for Home or Gym | KN0X-FIT"
        description="Train at home or in the gym with a plan built around your goals, equipment and schedule. Pay ₹6,999 once for three months of workouts."
        keywords="custom workout plan, personalized fitness routine, home workouts, progressive strength training"
        canonical="https://kn0x.fit/custom-workout-plan/"
      />
      <StructuredData type="service" data={{ plan: workoutPlan }} />
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-white">
      {/* Slogan Section */}
      <div className="text-center py-1 bg-knox-black">
        <div className="text-knox-red font-knockout text-sm tracking-widest uppercase animate-blink">
          BUILT FOR CHANGE - DESIGNED FOR YOU
        </div>
      </div>
      
      {/* Hero Section */}
      <ProgramHero program="workout" className="py-12">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 id="custom-workout-plan-for-all-levels" className="text-5xl md:text-6xl font-bold font-knockout mb-6">
              Custom Workout Plan for <span className="text-knox-red">All Levels</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Get a personalized workout plan designed specifically for your fitness level, goals, and lifestyle. 
              No generic routines - just science-backed exercises that deliver real results.
            </p>
            <PlanPrice plan={workoutPlan} />
            <a 
              href="https://wa.me/919380422603?text=Hi%21%20I%27m%20interested%20in%20the%20%E2%82%B96%2C999%203-month%20custom%20workout%20plan.%20What%27s%20included%20and%20how%20does%20it%20work%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg py-6 px-8 block text-center"
            >
              Enquire about the Workout Plan
            </a>
          </div>
        </div>
      </ProgramHero>

      {/* Features Section */}
      <section className="py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 id="whats-included-in-your-custom-workout-plan" className="text-4xl font-bold text-center mb-16">What's Included in Your Custom Workout Plan</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-knox-red rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    Personalized Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Complete fitness assessment based on your current level, goals, and available equipment.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-knox-red rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    Progressive Training
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Structured progression plan that grows with your strength and endurance improvements.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-knox-red rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    Flexible Scheduling
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Workout plans that fit your schedule - whether you have 30 minutes or 2 hours per day.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-knox-red rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    Expert Guidance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    One session with Expert Trainer to review your plan and ensure proper form.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Workout Types */}
            <div className="mb-16">
              <h3 id="workout-types-we-specialize-in" className="text-3xl font-bold text-center mb-12">Workout Types We Specialize In</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <h4 id="strength-training-for-beginners" className="text-xl font-bold mb-4">Strength Training for Beginners</h4>
                  <p className="text-gray-600">
                    Build lean muscle mass with progressive resistance training designed for beginners.
                  </p>
                </div>
                <div className="text-center">
                  <h4 id="home-workout-routines" className="text-xl font-bold mb-4">Home Workout Routines</h4>
                  <p className="text-gray-600">
                    Effective bodyweight and minimal equipment workouts you can do from home.
                  </p>
                </div>
                <div className="text-center">
                  <h4 id="fat-loss-workouts" className="text-xl font-bold mb-4">Fat Loss Workouts</h4>
                  <p className="text-gray-600">
                    High-intensity interval training and cardio routines for maximum fat burn.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gray-50 p-4 rounded-2xl text-center">
              <h3 id="ready-to-start-your-fitness-journey" className="text-3xl font-bold mb-2">Ready to Start Your Fitness Journey?</h3>
              <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
                Get your personalized workout plan today and start seeing results in just 2-3 weeks. 
                Our Expert Trainers will create a plan that's perfect for your fitness level and goals.
              </p>
              <a 
                href="https://wa.me/919380422603?text=Hi%21%20I%20want%20to%20get%20started%20with%20the%20%E2%82%B96%2C999%203-month%20custom%20workout%20plan.%20I%27m%20ready%20to%20begin%20my%20fitness%20journey%21"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-lg py-4 px-6 block text-center"
              >
                Get Started Now - ₹6,999 for 3 Months
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Strip */}
      <TestimonialStrip />
      </main>
    </>
  );
}
