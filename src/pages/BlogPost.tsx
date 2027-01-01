import { useParams, Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { StructuredData } from '../components/StructuredData';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { blogPosts } from '../data/blogPosts';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 id="post-not-found" className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Link to="/blog/" className="text-knox-red hover:underline">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={`${post.title} | KN0X-FIT`}
        description={post.excerpt}
        ogImage={`https://kn0x.fit${post.image}`}
        ogType="article"
        canonical={`https://kn0x.fit/blog/${slug}/`}
      />
      <StructuredData
        type="article"
        data={{
          title: post.title,
          description: post.excerpt,
          author: post.author,
          datePublished: post.date,
          url: `https://kn0x.fit/blog/${slug}/`,
          image: `https://kn0x.fit${post.image}`
        }}
      />
      
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b">
          <div className="container py-8">
            <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-600">
              <Link to="/" className="underline">Home</Link> / <Link to="/blog/" className="underline">Fitness blog</Link> / <span aria-current="page">{post.title}</span>
            </nav>
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
              <span className="bg-knox-red text-white px-3 py-1 rounded-full font-bold">
                {post.category}
              </span>
              <span>{post.author}</span>
              <span>•</span>
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { timeZone: 'UTC' })}</time>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <h1 id={post.slug} className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {post.title}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              {post.excerpt}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="container py-12">
          <div className="max-w-4xl mx-auto">
            <div 
              className="bg-white rounded-lg shadow-lg p-8"
              dangerouslySetInnerHTML={{ __html: post.content || '<p>Content coming soon...</p>' }}
            />
            
            {/* CTA Section */}
            <Card className="mt-12 bg-knox-black text-white">
              <CardContent className="p-8 text-center">
                <h2 id="article-coaching" className="text-2xl font-bold mb-4">Get help with {post.category.toLowerCase()}</h2>
                <p className="text-gray-300 mb-6">
                  Your coach plans workouts and meals around your routine, checks in daily and reviews your progress each week.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild className="btn-primary">
                    <a href="/elite-program/">Complete Transformation</a>
                  </Button>
                  <Button asChild className="btn-outline border-white text-white hover:bg-white hover:text-knox-black">
                    <a href="/plan-finder/">Build my sample week</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
