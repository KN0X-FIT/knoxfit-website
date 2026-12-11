import { useState } from 'react';
import { trackLeadEvent } from '../lib/leadEvents';
import { SEOHead } from '../components/SEOHead';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

export function FreePlan() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    // Remove all non-digit characters for validation
    const digitsOnly = phone.replace(/\D/g, '');
    // Must be exactly 10-15 digits
    return digitsOnly.length >= 10 && digitsOnly.length <= 15;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      setError('Full name is required');
      return;
    }
    
    if (!validateEmail(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }
    
    if (!validatePhone(formData.phone)) {
      setError('Please enter a valid phone number (10-15 digits only)');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/free-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.replace(/\D/g, '') // Keep only digits
        })
      });

      if (!response.ok || (await response.json()).saved !== true) {
        throw new Error('Signup was not confirmed');
      }
      setIsSubmitted(true);
      trackLeadEvent('generate_lead', 'free_plan_signup');
      
    } catch (err) {
      console.error('Submission error:', err);
      setError('We couldn’t confirm your signup. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    setError('');
    setIsSubmitted(false);
    setIsSubmitting(false);
    // Keep form data so user doesn't have to re-enter
  };

  return (
    <>
      <SEOHead
        title="Free 5-Day Fitness Plan PDF | Indian Meals & Workouts"
        description="Preview Indian meals and workout schedules for fat loss, muscle gain or body recomposition. Sign up to download the free 10-page KN0X-FIT fitness plan PDF."
        keywords="free fitness plan, 5-day workout plan, free exercise program, beginner fitness guide, KN0X-FIT free plan"
        canonical="https://kn0x.fit/free-plan/"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-knox-black via-gray-900 to-knox-red/20 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-[500px] mx-auto">
            
            {/* Header Section */}
            <div className="text-center mb-12">
              {/* Brand Slogan */}
              <div className="text-knox-red font-knockout text-lg tracking-widest uppercase mb-4 animate-pulse">
                BUILT FOR CHANGE - DESIGNED FOR YOU
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold font-knockout text-white mb-4">
                <span className="text-knox-red">Free</span> 5-Day Fitness Plan PDF
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                See how KN0X-FIT plans meals and training for fat loss, muscle gain and body recomposition. The 10-page sample includes Indian breakfast and lunch ideas, a balanced-plate guide and sample workout sessions.
              </p>
            </div>

            {/* Form Section */}
            {!isSubmitted ? (
              <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl rounded-2xl overflow-hidden animate-fade-in">
                <CardHeader className="bg-gradient-to-r from-knox-red to-red-600 text-white text-center py-8">
                  <CardTitle className="text-2xl font-bold">
                    🎯 Claim Your Free Plan
                  </CardTitle>
                  <p className="text-red-100 mt-2">
                    Sign up below to open the PDF download on this page.
                  </p>
                </CardHeader>
                
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-700 font-medium">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className="h-12 border-gray-300 focus:border-knox-red focus:ring-knox-red transition-all duration-200"
                        disabled={isSubmitting}
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-700 font-medium">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        className="h-12 border-gray-300 focus:border-knox-red focus:ring-knox-red transition-all duration-200"
                        disabled={isSubmitting}
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-700 font-medium">
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          // Accept international formatting and normalise before saving.
                          const value = e.target.value.replace(/[^\d+()\s-]/g, '');
                          setFormData(prev => ({ ...prev, phone: value }));
                          if (error) setError('');
                        }}
                        placeholder="Include your country code"
                        className="h-12 border-gray-300 focus:border-knox-red focus:ring-knox-red transition-all duration-200"
                        disabled={isSubmitting}
                        required
                      />
                    </div>

                    {/* Error Message */}
                    {error && (
                      <div role="alert" className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg animate-shake">
                        <div className="flex items-center">
                          <div className="flex-1">
                            <p className="font-medium">{error}</p>
                          </div>
                        </div>
                        <Button
                          type="button"
                          onClick={handleRetry}
                          variant="ghost"
                          className="mt-2 text-red-600 hover:text-red-800 p-0 h-auto font-medium"
                        >
                          🔄 Try Again
                        </Button>
                      </div>
                    )}

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 bg-gradient-to-r from-knox-red to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Submitting...
                        </div>
                      ) : (
                        <>
                          🚀 Get My Free Plan Now
                        </>
                      )}
                    </Button>

                    <p className="text-sm text-gray-500 text-center">
                      We use these details to register your free download. <a href="/privacy-policy/" className="underline">Privacy policy</a>
                    </p>
                  </form>
                </CardContent>
              </Card>
            ) : (
              /* Thank You Section */
              <Card className="bg-white border-0 shadow-2xl rounded-2xl overflow-hidden animate-fade-in">
                <CardContent className="text-center p-12">
                  {/* Success Animation */}
                  <div className="mb-8">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-success-bounce">
                      <svg className="w-10 h-10 text-green-600 animate-check-mark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">
                      ✅ Thanks for signing up!
                    </h2>
                    <p className="text-xl text-gray-600 mb-8">
                      Your 5-Day Free Plan is ready and waiting for you.
                    </p>
                  </div>

                  <Button
                    asChild
                    className="w-full h-16 bg-gradient-to-r from-knox-red to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                  >
                    <a href="/files/5-day-plan.pdf?v=71379c55" download="KN0X-FIT-5-Day-Preview-Plan.pdf">
                      <span className="mr-3" aria-hidden="true">⬇️</span>
                      Download PDF
                    </a>
                  </Button>

                  <div className="mt-8 border-t border-gray-200 pt-6">
                    <h3 className="text-xl font-bold text-gray-800">Ready for day six?</h3>
                    <p className="mt-2 text-gray-600">
                      Get a personalised workout or diet plan built around your goals, starting at just{' '}
                      <strong className="text-gray-800">₹6,999 for the full 3 months.</strong>
                    </p>
                    <a
                      href="/programs/"
                      className="mt-2 inline-flex min-h-[44px] items-center font-semibold text-knox-red underline underline-offset-4 hover:text-knox-darkred"
                    >
                      Explore 3-month plans
                    </a>
                    <a href="https://wa.me/919380422603?text=Hi%20KN0X-FIT%2C%20I%20downloaded%20the%205-day%20sample.%20Can%20you%20help%20me%20choose%20a%20three-month%20plan%3F"
                      className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-knox-black px-4 font-semibold text-white">
                      Ask a coach which plan fits me
                    </a>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="mt-8 text-center">
              <a className="inline-flex min-h-[44px] items-center px-2 text-sm text-gray-200 underline"
                href={`https://wa.me/?text=${encodeURIComponent('Here’s the free KN0X-FIT fitness plan preview with Indian meals and sample workouts: https://kn0x.fit/free-plan/?utm_source=whatsapp&utm_medium=referral&utm_campaign=free_preview')}`}>
                Share the free sample with a friend
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
