import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import { Shield, Users, Clock, Award, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SEO
        title="About Us"
        description="Meet the team behind Kinnex IT Group. 20+ years of hands-on IT experience serving Perth businesses with transparent, reliable managed IT support."
        canonical="/about"
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative">
        <NetworkPulseBackground className="opacity-40" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
              20 years of keeping businesses running
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Kinnex IT Group was founded on a simple idea: small and mid-sized businesses deserve the same quality IT support that enterprises get — without the enterprise price tag or the corporate runaround.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="pb-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              <p>
                With over two decades of hands-on experience across every corner of IT — from pulling cables under desks to architecting cloud infrastructure for growing companies — we've seen what works and what doesn't.
              </p>
              <p>
                What doesn't work: reactive support that only shows up when things break. Opaque pricing that hides fees in the fine print. Offshore helpdesks where nobody knows your name or your systems.
              </p>
              <p>
                What does work: a proactive, local team that treats your business like their own. Transparent pricing you can budget around. Security built in from day one, not bolted on as an afterthought. And one phone number that gets you help with anything — IT, phones, websites, security, the lot.
              </p>
              <p>
                That's what we built Kinnex IT Group to be. Part of the broader Kinnex Group of companies, we bring together managed IT services, communications, and digital development under one roof. Whether you're a five-person startup or a 200-seat operation, we scale with you.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Clock, title: "20+ Years", desc: "Of hands-on IT experience across every industry" },
                { icon: Users, title: "Local Perth Team", desc: "Senior engineers who know your name and your systems" },
                { icon: Shield, title: "Security-First", desc: "Essential Eight aligned from day one — not an add-on" },
                { icon: Award, title: "No Lock-In", desc: "Month-to-month agreements. We earn your business every month." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-6 bg-card border border-border rounded-lg">
                  <item.icon className="w-8 h-8 text-teal shrink-0" />
                  <div>
                    <h3 className="font-display font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Kinnex Group */}
      <section className="py-20 bg-navy-surface/30 border-y border-border">
        <div className="container">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-10">
            The Kinnex Group
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-teal/30 rounded-lg p-8">
              <h3 className="font-display font-semibold text-xl text-teal mb-2">Kinnex IT Group</h3>
              <p className="text-muted-foreground text-sm">Managed IT services, cybersecurity, 3CX, network infrastructure, and cloud solutions.</p>
              <p className="text-xs text-muted-foreground mt-4">kinnexitgroup.com.au</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-8">
              <h3 className="font-display font-semibold text-xl text-white mb-2">Kinnex Studio</h3>
              <p className="text-muted-foreground text-sm">Web development, software development, UI/UX design, and digital solutions.</p>
              <p className="text-xs text-muted-foreground mt-4">kinnexstudio.com.au</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-8">
              <h3 className="font-display font-semibold text-xl text-white mb-2">Kinnex Group</h3>
              <p className="text-muted-foreground text-sm">The parent company bringing together technology, development, and innovation.</p>
              <p className="text-xs text-muted-foreground mt-4">ABN 69 695 934 742</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-4">
            Let's have a conversation
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            No sales pitch. Just a straight conversation about your IT and how we might help.
          </p>
          <Button size="lg" className="bg-teal text-navy-deep font-semibold hover:bg-teal/90" asChild>
            <Link href="/contact">
              Get in touch
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
