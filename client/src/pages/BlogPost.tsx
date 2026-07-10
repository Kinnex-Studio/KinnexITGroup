import { Link, useParams } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import { Calendar, Clock, ArrowLeft, Tag, Share2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/lib/blogData";
import type { BlogPost as BlogPostType } from "@/lib/blogData";
import { Streamdown } from "streamdown";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container pt-40 text-center">
          <h1 className="font-display font-bold text-3xl text-white mb-4">Post not found</h1>
          <Button asChild>
            <Link href="/blog">Back to blog</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 relative">
        <NetworkPulseBackground className="opacity-20" />
        <div className="container relative z-10 max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-teal transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to blog
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal/10 text-teal text-xs font-medium">
              <Tag className="w-3 h-3" />
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {post.date}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20">
        <div className="container max-w-4xl">
          <article className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-foreground/80 prose-a:text-teal prose-strong:text-white prose-li:text-foreground/80">
            <Streamdown>{post.content}</Streamdown>
          </article>

          {/* Author & CTA */}
          <div className="mt-16 pt-8 border-t border-border">
            <div className="bg-card border border-teal/20 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div>
                  <h3 className="font-display font-semibold text-white text-lg mb-2">
                    Need help implementing this?
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Kinnex IT Group helps Perth businesses implement the Essential Eight and other cybersecurity frameworks. Book a free assessment to see where you stand.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
                  <Button className="bg-teal text-navy-deep font-semibold hover:bg-teal/90" asChild>
                    <Link href="/contact">Book free assessment</Link>
                  </Button>
                  <Button variant="outline" className="border-foreground/20 text-foreground" asChild>
                    <a href="tel:1300744908">1300 744 908</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          {blogPosts.filter((p: BlogPostType) => p.slug !== slug).length > 0 && (
            <div className="mt-16">
              <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-6">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogPosts
                  .filter((p: BlogPostType) => p.slug !== slug)
                  .slice(0, 2)
                  .map((relatedPost: BlogPostType, i: number) => (
                    <Link
                      key={i}
                      href={`/blog/${relatedPost.slug}`}
                      className="group bg-card border border-border rounded-xl p-6 hover:border-teal/40 transition-all duration-300"
                    >
                      <span className="text-[10px] uppercase tracking-wider text-teal font-medium">{relatedPost.category}</span>
                      <h3 className="font-display font-semibold text-white mt-2 mb-2 group-hover:text-teal transition-colors">
                        {relatedPost.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2">{relatedPost.excerpt}</p>
                    </Link>
                  ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
