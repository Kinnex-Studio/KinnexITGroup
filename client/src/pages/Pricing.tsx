import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import { CheckCircle, ArrowRight, Phone } from "lucide-react";

const plans = [
  {
    name: "Kinnex Essential",
    price: "$110",
    period: "per user / month",
    description: "For small businesses that need reliable IT support without the complexity.",
    target: "Best for: 1-10 staff",
    features: [
      "Unlimited remote helpdesk",
      "24/7 system monitoring",
      "Patch management",
      "Antivirus & email filtering",
      "Monthly health reports",
      "Vendor liaison",
      "Microsoft 365 basic management",
    ],
    highlight: false,
  },
  {
    name: "Kinnex Complete",
    price: "$165",
    period: "per user / month",
    description: "Full managed IT with cybersecurity and strategic planning built in.",
    target: "Best for: 10-50 staff",
    features: [
      "Everything in Essential, plus:",
      "Essential Eight security alignment",
      "EDR endpoint protection",
      "Security awareness training",
      "Scheduled onsite visits",
      "Quarterly business reviews",
      "vCIO strategic planning",
      "Backup & disaster recovery",
      "Priority response SLA",
    ],
    highlight: true,
  },
  {
    name: "Kinnex Secure",
    price: "$225",
    period: "per user / month",
    description: "Enterprise-grade security and compliance for regulated industries.",
    target: "Best for: 20-200 staff",
    features: [
      "Everything in Complete, plus:",
      "Advanced threat detection (SOC)",
      "SIEM log management",
      "Compliance reporting (ISO, ACSC)",
      "Penetration testing (annual)",
      "Dedicated account manager",
      "4-hour onsite SLA",
      "Dark web monitoring",
      "Cyber insurance support",
    ],
    highlight: false,
  },
];

const addons = [
  { name: "3CX Phone System", price: "From $15/ext/month", desc: "Hosted 3CX with setup included" },
  { name: "Network & WiFi Management", price: "From $250/month", desc: "Ongoing monitoring & maintenance" },
  { name: "Cloud Backup (Server)", price: "From $150/month", desc: "Offsite backup with test restores" },
  { name: "New Office Fit-Out", price: "Project-based", desc: "Full IT setup for new premises" },
  { name: "Ad-Hoc Support (Break-Fix)", price: "$165/hour", desc: "For businesses without a managed plan" },
  { name: "Web & Software Development", price: "Project-based", desc: "Via Kinnex Studio" },
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative">
        <NetworkPulseBackground className="opacity-40" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
              Transparent pricing. No surprises.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Fixed monthly fee per user. No lock-in contracts. No hidden charges. Just reliable IT support that scales with your business.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-xl p-8 border transition-all duration-300 hover:-translate-y-1 ${
                  plan.highlight
                    ? "bg-card border-teal/50 shadow-lg shadow-teal/5"
                    : "bg-card border-border"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-8 px-3 py-1 bg-teal text-navy-deep text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-display font-semibold text-lg text-white mb-1">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.target}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-4xl text-teal">{plan.price}</span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-sm text-foreground/80">
                      <CheckCircle className="w-4 h-4 text-teal mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full font-semibold ${
                    plan.highlight
                      ? "bg-teal text-navy-deep hover:bg-teal/90"
                      : "bg-navy-surface border border-border text-foreground hover:bg-navy-surface/80"
                  }`}
                  asChild
                >
                  <Link href="/contact">Get a quote</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-navy-surface/30 border-y border-border">
        <div className="container">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-10">
            Add-on services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addons.map((addon, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-display font-semibold text-white mb-1">{addon.name}</h3>
                <p className="text-teal font-medium text-sm mb-2">{addon.price}</p>
                <p className="text-muted-foreground text-sm">{addon.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-style section */}
      <section className="py-20">
        <div className="container max-w-3xl">
          <h2 className="font-display font-bold text-2xl text-white mb-10 text-center">
            How our pricing works
          </h2>
          <div className="space-y-8">
            {[
              {
                q: "What's included in 'per user'?",
                a: "Each user includes support for all their devices — laptop, desktop, phone, tablet. Plus access to our helpdesk, monitoring, and all services listed in their plan tier.",
              },
              {
                q: "Are there lock-in contracts?",
                a: "No. We operate on month-to-month agreements with a 30-day notice period. We earn your business every month.",
              },
              {
                q: "What about onboarding costs?",
                a: "We charge a one-time onboarding fee (typically $50-$75 per user) to document your environment, configure monitoring, and set up your account. No ongoing surprises.",
              },
              {
                q: "Can I mix tiers for different staff?",
                a: "Absolutely. Many clients put their general staff on Essential and their leadership or finance team on Secure. We'll help you find the right mix.",
              },
            ].map((faq, i) => (
              <div key={i} className="border-b border-border pb-6">
                <h3 className="font-display font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-border">
        <div className="container text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-4">
            Let's build your custom quote
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Every business is different. Tell us about yours and we'll put together a tailored proposal within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-teal text-navy-deep font-semibold hover:bg-teal/90" asChild>
              <Link href="/contact">Request a quote</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-foreground/20 text-foreground" asChild>
              <a href="tel:1300KINNEX">
                <Phone className="w-4 h-4 mr-2" />
                1300 KINNEX
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
