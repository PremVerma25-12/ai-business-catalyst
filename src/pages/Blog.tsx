import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/motion/Card";
import { Button } from "@/components/ui/button";
import { BlogCover } from "@/components/BlogCover";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const Blog = () => {
  const posts = [
    {
      title: "How AI is Transforming Business Operations in 2026",
      excerpt: "Discover the latest trends in business AI automation and how companies are leveraging artificial intelligence to streamline operations, reduce costs, and accelerate growth.",
      date: "November 18, 2026",
      readTime: "8 min read",
      category: "AI Trends",
      image: "bg-gradient-to-br from-blue-500 to-blue-700",
    },
    {
      title: "The Future of Automation: What to Expect",
      excerpt: "Explore upcoming innovations in automation technology, from hyper-automation to intelligent process automation, and what it means for your business strategy.",
      date: "November 4, 2026",
      readTime: "6 min read",
      category: "Automation",
      image: "bg-gradient-to-br from-purple-500 to-purple-700",
    },
    {
      title: "AI for Small Businesses: A Practical Guide",
      excerpt: "Learn how small and medium-sized businesses can leverage AI tools without breaking the bank. Practical tips, real examples, and implementation strategies included.",
      date: "October 21, 2026",
      readTime: "10 min read",
      category: "Small Business",
      image: "bg-gradient-to-br from-green-500 to-green-700",
    },
    {
      title: "Understanding Predictive Analytics and Its Impact",
      excerpt: "Deep dive into predictive analytics: how it works, why it matters, and examples of where it helps and how to start small.",
      date: "October 6, 2026",
      readTime: "7 min read",
      category: "Analytics",
      image: "bg-gradient-to-br from-orange-500 to-orange-700",
    },
  ];

  const categories = ["All Posts", "AI Trends", "Automation", "Small Business", "Analytics", "Case Studies"];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <PageHeader title="AI Insights & Updates" text="Stay informed with the latest trends, tips, and best practices in AI and business automation" />

      {/* Categories */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden hover:shadow-elegant transition-shadow">
            <div className="grid md:grid-cols-2 gap-0">
              <BlogCover category={posts[0].category} className="h-64 md:h-auto" />
              <div className="p-8 flex flex-col justify-center">
                <span className="text-primary font-semibold text-sm mb-2">
                  Featured Post
                </span>
                <h2 className="text-3xl font-bold mb-4">{posts[0].title}</h2>
                <p className="text-muted-foreground mb-6">{posts[0].excerpt}</p>
                <div className="flex items-center text-sm text-muted-foreground mb-6">
                  <Calendar size={16} className="mr-2" />
                  <span className="mr-4">{posts[0].date}</span>
                  <Clock size={16} className="mr-2" />
                  <span>{posts[0].readTime}</span>
                </div>
                <Button className="w-fit">
                  Read Full Article <ArrowRight className="ml-2" size={18} />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((post, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-elegant transition-shadow hover:-translate-y-1 transition-transform duration-300">
                <BlogCover category={post.category} className="h-48" />
                <CardHeader>
                  <span className="text-primary font-semibold text-sm">
                    {post.category}
                  </span>
                  <CardTitle className="text-xl">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{post.excerpt}</CardDescription>
                  <div className="flex items-center text-sm text-muted-foreground mb-4">
                    <Calendar size={14} className="mr-2" />
                    <span className="mr-4">{post.date}</span>
                    <Clock size={14} className="mr-2" />
                    <span>{post.readTime}</span>
                  </div>
                  <Button variant="ghost" className="w-full">
                    Read More <ArrowRight className="ml-2" size={16} />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Never Miss an Update</h2>
          <p className="text-xl mb-8 opacity-90">
            Subscribe to our newsletter for AI insights delivered to your inbox
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-slate-900 bg-white"
            />
            <Button variant="outline" className="bg-white text-slate-900 hover:bg-gray-100">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
