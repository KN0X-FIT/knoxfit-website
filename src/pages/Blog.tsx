import { SEOHead } from '../components/SEOHead';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

import { blogPosts } from '../data/blogPosts';

export function Blog() {
  return (
    <>
      <SEOHead
        title="KN0X-FIT Blog: Workout Tips, Diet Advice & Fitness Motivation"
        description="Get expert workout tips for beginners, sustainable diet advice without supplements, and fitness motivation. Transform your body with proven strategies from KN0X-FIT Expert Trainers."
        keywords="workout tips for beginners, sustainable diet advice, fitness motivation, body transformation, home workouts, healthy eating, fitness blog, exercise routines"
        canonical="https://kn0x.fit/blog/"
        ogImage="https://kn0x.fit/blog-home-workout-hero.jpg"
      />
      <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-knox-black text-white py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            {/* Brand Slogan */}
            <div className="text-knox-red font-knockout text-lg tracking-widest uppercase mb-4 animate-pulse">
              BUILT FOR CHANGE - DESIGNED FOR YOU
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold font-knockout mb-6">
              Fitness <span className="text-knox-red">Knowledge Hub</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Expert insights, proven strategies, and practical tips to help you achieve your fitness goals. 
              No fluff, just actionable advice from Expert Trainers and nutritionists.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-24">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-knox-red text-white px-3 py-1 rounded-full text-sm font-bold">
                      {post.category}
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                      <span>{post.author}</span>
                      <span>•</span>
                      <span>{new Date(post.date).toLocaleDateString('en-US', { timeZone: 'UTC' })}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <CardTitle className="text-xl font-bold line-clamp-2 hover:text-knox-red transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    <Button 
                      asChild
                      variant="outline" 
                      className="w-full"
                    >
                      <a href={`/blog/${post.slug}/`} aria-label={`Read ${post.title}`}>Read article</a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Paid coaching */}
      <section className="bg-knox-black text-white py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Put your plan into practice</h2>
            <p className="text-gray-300 mb-8">
              Get three months of personalised workouts and meals, daily check-ins and a weekly review with your coach.
            </p>
            <a 
              href="/elite-program/"
              className="btn-primary block text-center"
            >
              Explore Complete Transformation
            </a>
            <a href="/plan-finder/" className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              Build a sample week around my schedule
            </a>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
