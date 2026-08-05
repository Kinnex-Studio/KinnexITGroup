import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO, { localBusinessSchema, organizationSchema } from "@/components/SEO";
import { NetworkPulseHero, NetworkPulseBackground } from "@/components/NetworkPulse";
import {
  Shield,
  Monitor,
  Phone,
  Wifi,
  Globe,
  Server,
  Clock,
  Users,
  Award,
  ArrowRight,
  CheckCircle,
  ChevronDown,
} from "lucide-react";
const faqs = [
  {
    question: "How quickly can you respond to IT issues?",
    answer: "Our managed clients on the Complete and Secure plans receive priority SLA response times of under 1 hour and 30 minutes respectively. Essential plan clients receive responses within 4 hours. For emergencies outside business hours, our 24/7 monitoring detects critical issues and escalates automatically.",
  },
  {
    question: "Do you lock clients into long-term contracts?",
    answer: "No. All our managed IT plans are month-to-month with no lock-in contracts. We believe in earning your business every month through reliable service — not trapping you with fine print. You can scale up, scale down, or leave with 30 days' notice.",
  },
  {
    question: "What areas in Perth do you service?",
    answer: "We provide onsite support across the entire Perth metropolitan area, from Joondalup to Mandurah and east to Midland. Remote support is available Australia-wide. For regional WA clients, we offer scheduled site visits and priority remote assistance.",
  },
  {
    question: "Can you help us meet Essential Eight compliance?",
    answer: "Absolutely. Essential Eight alignment is built into our Complete and Secure plans. We assess your current maturity level across all eight controls, implement the required changes (MFA, patching, application control, backups, etc.), and provide ongoing compliance reporting for auditors and cyber insurance applications.",
  },
  {
    question: "What happens during onboarding?",
    answer: "Onboarding typically takes 2-4 weeks. We audit your current environment, document all systems and credentials, deploy our monitoring and security tools, configure backups, and set up your team with our helpdesk. You'll receive a welcome pack with emergency contacts, support procedures, and your dedicated account details.",
  },
  {
    question: "Do you support Mac and Linux, or just Windows?",
    answer: "We support all three. Our monitoring and management tools cover Windows, macOS, and Linux endpoints. Whether your team uses MacBooks, Windows PCs, or a mix of both, we manage them all under one plan with consistent security policies.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`opacity-0 translate-y-6 transition-all duration-700 ease-out [&.animate-in]:opacity-100 [&.animate-in]:translate-y-0 ${className}`}>
      {children}
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [answer]);

  return (
    <div
      className={`border rounded-lg overflow-hidden transition-all duration-300 ${
        open
          ? "border-teal/30 bg-navy-surface/50 shadow-lg shadow-teal/5"
          : "border-border/50 bg-navy-surface/30 hover:border-teal/20"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
        aria-expanded={open}
      >
        <span className={`font-medium pr-4 transition-colors duration-200 ${open ? "text-teal" : "text-white group-hover:text-teal/80"}`}>
          {question}
        </span>
        <span className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-300 ${open ? "bg-teal/20 rotate-180" : "bg-white/5 group-hover:bg-teal/10"}`}>
          <ChevronDown className="w-4 h-4 text-teal" />
        </span>
      </button>
      <div
        style={{ height: open ? `${height}px` : "0px" }}
        className="overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
      >
        <div ref={contentRef}>
          <p className="px-6 pb-5 text-muted-foreground leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        canonical="/"
      jsonLd={{
        "@context": "https://schema.org",
        "@graph": [localBusinessSchema, organizationSchema, faqSchema],
      }}
      />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/manus-storage/hero-bg_09e9583e.png"
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/50" />
        </div>
        <NetworkPulseHero />

        <div className="container relative z-10 pt-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal/30 bg-teal/5 mb-8">
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
              <span className="text-teal text-sm font-medium">Perth's One-Stop IT Partner</span>
            </div>

            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-white mb-6">
              Your IT. Sorted.{" "}
              <span className="text-teal">For good.</span>
            </h1>

            <p className="text-lg md:text-xl text-foreground/70 leading-relaxed max-w-2xl mb-10">
              Managed IT support, cybersecurity, 3CX phone systems, network infrastructure, and web development — all from one team with 20 years of hands-on experience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-teal text-navy-deep font-semibold text-base px-8 hover:bg-teal/90 active:scale-[0.97] transition-all duration-200"
                asChild
              >
                <Link href="/pricing">
                  See what's included
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-foreground/20 text-foreground hover:bg-foreground/5 font-medium text-base px-8"
                asChild
              >
                <Link href="/contact">Talk to our team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 -mt-16">
        <div className="container">
          <div className="bg-navy-surface/80 backdrop-blur-xl border border-border rounded-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Clock, value: "20+", label: "Years Experience" },
              { icon: Users, value: "100+", label: "Businesses Supported" },
              { icon: Shield, value: "99.9%", label: "Uptime SLA" },
              { icon: Award, value: "24/7", label: "Monitoring" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="w-6 h-6 text-teal mx-auto mb-2" />
                <div className="font-display font-bold text-2xl md:text-3xl text-white">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 md:py-32 relative">
        <NetworkPulseBackground />
        <div className="container relative z-10">
          <AnimatedSection>
            <div className="max-w-2xl mb-16">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
                Everything your business needs. <span className="text-teal">One phone call.</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                From setting up a brand-new office to managing enterprise infrastructure — we handle it all so you can focus on growing your business.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Monitor,
                title: "Managed IT Support",
                desc: "Proactive monitoring, helpdesk, and onsite support. We become your IT department.",
                image: "/manus-storage/services-cybersecurity_7776ff70.png",
              },
              {
                icon: Shield,
                title: "Cybersecurity",
                desc: "Essential Eight aligned protection. EDR, email security, staff training, and incident response.",
                image: null,
              },
              {
                icon: Phone,
                title: "3CX Phone Systems",
                desc: "Enterprise VoIP without the enterprise price. Setup, hosting, and ongoing management.",
                image: "/manus-storage/services-voip_81658111.png",
              },
              {
                icon: Wifi,
                title: "Network & WiFi",
                desc: "Site surveys, structured cabling, Ubiquiti/Meraki deployments, and ongoing management.",
                image: "/manus-storage/services-network_8fe1e218.png",
              },
              {
                icon: Globe,
                title: "Domain & Email Setup",
                desc: "Microsoft 365, domain registration, DNS, SPF/DKIM/DMARC — properly configured from day one.",
                image: null,
              },
              {
                icon: Server,
                title: "Cloud & Infrastructure",
                desc: "Azure, AWS, or hybrid — we design, migrate, and manage your cloud environment.",
                image: null,
              },
            ].map((service, i) => (
              <AnimatedSection key={i} className={`delay-${i * 100}`}>
                <div className="group relative bg-card border border-border rounded-lg overflow-hidden hover:border-teal/50 transition-all duration-300 hover:-translate-y-1 h-full">
                  {service.image && (
                    <div className="h-40 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <service.icon className="w-8 h-8 text-teal mb-4" />
                    <h3 className="font-display font-semibold text-lg text-white mb-2">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-12 text-center">
            <Button variant="outline" className="border-teal/30 text-teal hover:bg-teal/10" asChild>
              <Link href="/services">
                View all services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Kinnex Studio CTA */}
      <section className="py-16 bg-navy-surface/40 backdrop-blur-sm border-y border-teal/10">
        <div className="container">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="font-display font-bold text-2xl text-white mb-2">
                  Need a website or custom software?
                </h3>
                <p className="text-muted-foreground">
                  Our sister company <span className="text-teal font-medium">Kinnex Studio</span> builds websites, web apps, and bespoke software for businesses of all sizes.
                </p>
              </div>
              <Button
                className="bg-teal/10 border border-teal/30 text-teal hover:bg-teal/20 whitespace-nowrap"
                asChild
              >
                <a href="https://kinnexstudio.com.au" target="_blank" rel="noopener noreferrer">
                  Visit Kinnex Studio
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Kinnex */}
      <section className="py-24 md:py-32 relative">
        <NetworkPulseBackground className="opacity-50" />
        <div className="container relative z-10">
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-6">
                  Why Perth businesses choose Kinnex
                </h2>
                <p className="text-muted-foreground text-lg mb-8">
                  We're not a faceless call centre. We're a local team of senior engineers who know your name, your systems, and your business goals.
                </p>
                <ul className="space-y-4">
                  {[
                    "20+ years hands-on IT experience",
                    "Transparent pricing — no hidden fees, no lock-in contracts",
                    "Essential Eight cybersecurity alignment built in",
                    "One phone number for everything: IT, phones, web, security",
                    "Local Perth team with onsite support within the hour",
                    "Part of the Kinnex Group — IT, Studio, and more",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-teal mt-0.5 shrink-0" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="bg-card/70 backdrop-blur-xl border border-teal/20 rounded-xl p-8 shadow-xl shadow-teal/5">
                  <div className="text-center">
                    <div className="font-display font-bold text-5xl text-teal mb-2">$110</div>
                    <div className="text-muted-foreground text-sm mb-6">per user / month — starting from</div>
                    <div className="space-y-3 text-left text-sm">
                      {[
                        "Unlimited remote support",
                        "24/7 system monitoring",
                        "Patch management",
                        "Antivirus & email filtering",
                        "Monthly reporting",
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-foreground/70">
                          <CheckCircle className="w-4 h-4 text-teal shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                    <Button className="w-full mt-6 bg-teal text-navy-deep font-semibold hover:bg-teal/90" asChild>
                      <Link href="/pricing">View all plans</Link>
                    </Button>
                  </div>
                </div>
                {/* Decorative glow */}
                <div className="absolute -inset-4 bg-teal/5 rounded-2xl blur-xl -z-10" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Partners & Technology */}
      <section className="py-20 border-t border-teal/10">
        <div className="container">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-3">
                Technology Partners
              </h2>
              <p className="text-muted-foreground text-base max-w-xl mx-auto">
                We partner with industry leaders to deliver enterprise-grade solutions at SMB-friendly prices.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center">
              {[
                { name: "Veeam", role: "Backup & Recovery Partner", logo: "/images/partner-veeam.png", url: "https://www.veeam.com" },
                { name: "Synergy Wholesale", role: "Domain & Hosting", logo: "/images/partner-synergy.png", url: "https://synergywholesale.com" },
                { name: "Microsoft", role: "365 & Azure", logo: null, url: "https://www.microsoft.com" },
                { name: "3CX", role: "Phone Systems", logo: "/images/partner-3cx.png", url: "https://www.3cx.com" },
                { name: "Ubiquiti", role: "Network Infrastructure", logo: "/images/partner-ubiquiti.png", url: "https://www.ui.com" },
                { name: "SentinelOne", role: "Endpoint Security", logo: "/images/partner-sentinelone.png", url: "https://www.sentinelone.com" },
                { name: "Splashtop", role: "Remote Support", logo: "/images/partner-splashtop.png", url: "https://www.splashtop.com" },
              ].map((partner, i) => (
                <a
                  key={i}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-3 p-5 rounded-xl border border-transparent hover:border-teal/20 hover:bg-navy-surface/60 backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:shadow-[0_8px_30px_-12px_rgba(0,210,211,0.15)] w-full"
                >
                  <div className="w-20 h-20 rounded-xl bg-white/5 border border-white/10 group-hover:border-teal/30 group-hover:bg-white/10 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden p-3">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        className="w-full h-full object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300 grayscale group-hover:grayscale-0"
                      />
                    ) : (
                      <svg viewBox="0 0 23 23" className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                        <path fill="#f25022" d="M1 1h10v10H1z"/>
                        <path fill="#00a4ef" d="M1 12h10v10H1z"/>
                        <path fill="#7fba00" d="M12 1h10v10H12z"/>
                        <path fill="#ffb900" d="M12 12h10v10H12z"/>
                      </svg>
                    )}
                  </div>
                  <div className="text-center">
                    <span className="block text-xs font-medium text-white/80 group-hover:text-white transition-colors duration-300">{partner.name}</span>
                    <span className="block text-[10px] text-muted-foreground mt-0.5">{partner.role}</span>
                  </div>
                </a>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-navy-surface/20">
        <div className="container">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="text-teal text-sm font-semibold uppercase tracking-wider">Common Questions</span>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-white mt-3 mb-4">
                  Frequently asked questions
                </h2>
                <p className="text-muted-foreground text-lg">
                  Straight answers to the questions we hear most from Perth businesses.
                </p>
              </div>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <FAQItem key={i} question={faq.question} answer={faq.answer} />
                ))}
              </div>
              <div className="text-center mt-10">
                <p className="text-muted-foreground text-sm mb-4">Still have questions?</p>
                <Button variant="outline" className="border-teal/30 text-teal hover:bg-teal/10" asChild>
                  <Link href="/contact">
                    Talk to our team
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-navy-surface to-navy-deep border-t border-border">
        <div className="container text-center">
          <AnimatedSection>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Ready to sort your IT?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Book a free 30-minute consultation. We'll review your setup and show you exactly how we can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-teal text-navy-deep font-semibold text-base px-8 hover:bg-teal/90 active:scale-[0.97]"
                asChild
              >
                <Link href="/contact">Book a free consultation</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-foreground/20 text-foreground hover:bg-foreground/5"
                asChild
              >
                <a href="tel:1300744908">
                  <Phone className="w-4 h-4 mr-2" />
                  1300 744 908
                </a>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
