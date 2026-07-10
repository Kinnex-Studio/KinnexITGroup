import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { blogPosts } from "@/lib/blogData";

export default function Blog() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 relative">
        <NetworkPulseBackground className="opacity-20" />
        <div className="container relative z-10">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Insights & Resources
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Practical IT advice, cybersecurity updates, and technology insights for Perth businesses. Written by our team with 20+ years of hands-on experience.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="pb-12">
        <div className="container">
          <Link
            href={`/blog/${featured.slug}`}
            className="group block bg-card border border-border rounded-2xl overflow-hidden hover:border-teal/40 transition-all duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-teal/20 via-navy-surface to-navy-deep flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-2xl bg-teal/10 border border-teal/30 flex items-center justify-center mx-auto mb-4">
                    <featured.icon className="w-10 h-10 text-teal" />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-teal font-medium">Featured Article</span>
                </div>
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal/10 text-teal text-xs font-medium">
                    <Tag className="w-3 h-3" />
                    {featured.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {featured.date}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-3 group-hover:text-teal transition-colors duration-300">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-2 text-teal font-medium text-sm">
                  Read full article
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* More Posts */}
      {rest.length > 0 && (
        <section className="pb-20">
          <div className="container">
            <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-8">
              More Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post, i) => (
                <Link
                  key={i}
                  href={`/blog/${post.slug}`}
                  className="group bg-card border border-border rounded-xl overflow-hidden hover:border-teal/40 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-video bg-gradient-to-br from-teal/10 via-navy-surface to-navy-deep flex items-center justify-center">
                    <post.icon className="w-10 h-10 text-teal/60 group-hover:text-teal transition-colors duration-300" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal/10 text-teal text-[10px] font-medium">
                        {post.category}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{post.readTime}</span>
                    </div>
                    <h3 className="font-display font-semibold text-white mb-2 group-hover:text-teal transition-colors duration-300">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 flex items-center gap-1 text-teal text-xs font-medium">
                      Read more <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
