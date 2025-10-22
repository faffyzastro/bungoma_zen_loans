import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "How to Get a Logbook Loan in Bungoma in 3 Simple Steps",
      excerpt: "Getting a logbook loan doesn't have to be complicated. Learn the simple three-step process to secure cash using your car as collateral.",
      category: "Logbook Loans",
      date: "January 15, 2025",
      readTime: "5 min read",
      image: "/placeholder.svg",
    },
    {
      id: 2,
      title: "Title Deed Loans: What Bungoma Landowners Should Know",
      excerpt: "If you own land in Bungoma, your title deed could unlock significant financing. Here's everything you need to know about title deed loans.",
      category: "Title Deed Loans",
      date: "January 10, 2025",
      readTime: "7 min read",
      image: "/placeholder.svg",
    },
    {
      id: 3,
      title: "Common Mistakes to Avoid When Applying for a Loan",
      excerpt: "Don't let simple mistakes derail your loan application. We break down the most common pitfalls and how to avoid them.",
      category: "Loan Tips",
      date: "January 5, 2025",
      readTime: "6 min read",
      image: "/placeholder.svg",
    },
    {
      id: 4,
      title: "5 Ways to Improve Your Chances of Loan Approval",
      excerpt: "Want to maximize your chances of getting approved? Follow these five expert tips to strengthen your loan application.",
      category: "Loan Tips",
      date: "December 28, 2024",
      readTime: "5 min read",
      image: "/placeholder.svg",
    },
    {
      id: 5,
      title: "Understanding Interest Rates: A Simple Guide for Borrowers",
      excerpt: "Interest rates can be confusing. This guide breaks down everything you need to know about loan interest in simple terms.",
      category: "Financial Education",
      date: "December 20, 2024",
      readTime: "8 min read",
      image: "/placeholder.svg",
    },
    {
      id: 6,
      title: "How Small Businesses in Bungoma Can Access Growth Capital",
      excerpt: "Growing your business requires capital. Learn about the different financing options available for SMEs in Bungoma.",
      category: "Business Loans",
      date: "December 15, 2024",
      readTime: "6 min read",
      image: "/placeholder.svg",
    },
  ];

  const categories = ["All", "Logbook Loans", "Title Deed Loans", "Business Loans", "Loan Tips", "Financial Education"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">
            Financial <span className="text-primary">Insights</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-secondary-foreground/90">
            Expert tips, guides, and advice on loans and financial management in Bungoma
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-xl transition-all overflow-hidden">
                <div className="h-48 bg-muted overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="group-hover:text-primary">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">
            Stay Updated with Financial Tips
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Subscribe to our newsletter for weekly insights on loans, financial management, and business growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary-foreground"
            />
            <Button variant="secondary" size="lg">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
