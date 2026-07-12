import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import { CheckCircle, X, ArrowRight, Phone, Info, Zap } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "Kinnex Essential",
    price: "$110",
    period: "per user / month",
    description: "For small businesses that need reliable IT support without the complexity.",
    target: "Best for: 1-10 staff",
    features: [
      "Unlimited remote helpdesk (8am-6pm)",
      "24/7 system monitoring",
      "Patch management",
      "Basic EDR & antivirus",
      "Email filtering & spam protection",
      "Monthly health reports",
      "Vendor liaison",
      "Microsoft 365 license management",
      "Cloud file backup (1TB)",
      "Basic router monitoring",
      "Annual IT review",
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
      "Next-Gen EDR endpoint protection",
      "DNS filtering & web protection",
      "Security awareness training",
      "Scheduled onsite visits",
      "Quarterly business reviews (QBR)",
      "vCIO strategic planning",
      "M365 backup + server backup (Veeam)",
      "Advanced network & WiFi management",
      "Mobile device management",
      "Priority response SLA (< 1 hour)",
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
      "24/7 SOC monitoring & MDR",
      "SIEM log management",
      "Compliance reporting (ISO, ACSC)",
      "Annual penetration testing",
      "Dedicated account manager",
      "4-hour onsite SLA",
      "Dark web monitoring",
      "Cyber insurance support",
      "Immutable air-gapped backups",
      "Zero-trust network access",
      "Microsoft 365 Business Premium included",
    ],
    highlight: false,
  },
];

const comparisonFeatures = [
  {
    category: "Support & Helpdesk",
    features: [
      { name: "Remote Helpdesk", essential: "Unlimited (8am-6pm)", complete: "Unlimited (8am-6pm)", secure: "24/7 Unlimited" },
      { name: "Onsite Support", essential: "Ad-hoc ($165/hr)", complete: "Scheduled visits included", secure: "4-hour SLA guaranteed" },
      { name: "Response Time SLA", essential: "< 4 hours", complete: "< 1 hour", secure: "< 30 minutes" },
      { name: "Dedicated Account Manager", essential: false, complete: false, secure: true },
    ],
  },
  {
    category: "Device & Endpoint Management",
    features: [
      { name: "PC/Mac Monitoring & Patching", essential: true, complete: true, secure: true },
      { name: "Mobile Device Management", essential: false, complete: true, secure: true },
      { name: "Advanced Endpoint Control", essential: false, complete: false, secure: true },
      { name: "Hardware Lifecycle Management", essential: false, complete: true, secure: true },
    ],
  },
  {
    category: "Cybersecurity",
    features: [
      { name: "Basic EDR & Antivirus", essential: true, complete: true, secure: true },
      { name: "Next-Gen EDR (SentinelOne)", essential: false, complete: true, secure: true },
      { name: "DNS Filtering & Web Protection", essential: false, complete: true, secure: true },
      { name: "Essential Eight Alignment", essential: false, complete: true, secure: true },
      { name: "Security Awareness Training", essential: false, complete: true, secure: true },
      { name: "24/7 SOC & MDR", essential: false, complete: false, secure: true },
      { name: "SIEM Log Management", essential: false, complete: false, secure: true },
      { name: "Dark Web Monitoring", essential: false, complete: false, secure: true },
      { name: "Annual Penetration Testing", essential: false, complete: false, secure: true },
    ],
  },
  {
    category: "Backup & Disaster Recovery",
    features: [
      { name: "Cloud File Backup (1TB)", essential: true, complete: true, secure: true },
      { name: "Microsoft 365 Backup (Veeam)", essential: false, complete: true, secure: true },
      { name: "Server Backup (Veeam)", essential: false, complete: true, secure: true },
      { name: "Immutable Air-Gapped Backups", essential: false, complete: false, secure: true },
      { name: "Monthly Test Restores", essential: false, complete: true, secure: true },
    ],
  },
  {
    category: "Network & Infrastructure",
    features: [
      { name: "Basic Router Monitoring", essential: true, complete: true, secure: true },
      { name: "Advanced Network & WiFi Mgmt", essential: false, complete: true, secure: true },
      { name: "Zero-Trust Network Access", essential: false, complete: false, secure: true },
      { name: "Firewall Management", essential: false, complete: true, secure: true },
    ],
  },
  {
    category: "Microsoft 365",
    features: [
      { name: "License Management", essential: true, complete: true, secure: true },
      { name: "M365 Business Standard Included", essential: false, complete: true, secure: true },
      { name: "M365 Business Premium Included", essential: false, complete: false, secure: true },
    ],
  },
  {
    category: "Strategic IT",
    features: [
      { name: "Annual IT Review", essential: true, complete: true, secure: true },
      { name: "Quarterly Business Reviews", essential: false, complete: true, secure: true },
      { name: "Virtual CIO (vCIO) Services", essential: false, complete: true, secure: true },
      { name: "Compliance Reporting (ISO, ACSC)", essential: false, complete: false, secure: true },
      { name: "Cyber Insurance Support", essential: false, complete: false, secure: true },
    ],
  },
];

const addons = [
  { name: "3CX Phone System", price: "From $15/ext/month", setup: "Setup: $500-$1,500", desc: "Hosted 3CX with full setup, IVR, call flows, and SIP trunk provisioning included." },
  { name: "Network & WiFi Installation", price: "$150/hour + hardware", setup: "Ongoing: From $250/month", desc: "Enterprise-grade wireless (Ubiquiti/Meraki/Aruba) with site surveys and heat mapping." },
  { name: "Cloud Backup (Server)", price: "From $150/server/month", setup: "Veeam-powered", desc: "Offsite backup with verified restores and immutable storage options." },
  { name: "New Office IT Fit-Out", price: "$2,500 - $10,000+", setup: "Project-based", desc: "Full IT setup for new premises — cabling, rack, WiFi, phones, desks configured." },
  { name: "Ad-Hoc Support (Break-Fix)", price: "$165/hour", setup: "After-hours: $250/hr", desc: "For businesses without a managed plan. Minimum 1-hour charge." },
  { name: "Web & Software Development", price: "From $3,500", setup: "Via Kinnex Studio", desc: "Websites, web apps, e-commerce, and custom software. Dev rate: $160-$180/hr." },
  { name: "Domain & DNS Setup", price: "$250 flat fee", setup: "Via Synergy Wholesale", desc: "Domain registration, SPF/DKIM/DMARC, Microsoft 365 tenant configuration." },
  { name: "IT Audit & Consulting", price: "$1,500 flat fee", setup: "Comprehensive", desc: "Full network and security audit — often used as a stepping stone to managed services." },
  { name: "Server Management", price: "$150-$250/server/month", setup: "Physical or virtual", desc: "Monitoring, patching, and maintenance for on-premise or cloud servers." },
];

function FeatureCell({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-xs text-foreground/80">{value}</span>;
  }
  if (value) {
    return <CheckCircle className="w-4 h-4 text-teal mx-auto" />;
  }
  return <X className="w-4 h-4 text-foreground/20 mx-auto" />;
}

export default function Pricing() {
  const [showComparison, setShowComparison] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SEO
        title="Pricing"
        description="Transparent IT support pricing for Perth businesses. Plans from $110/user/month. No hidden fees, no lock-in contracts. Managed IT, cybersecurity, and phone systems."
        canonical="/pricing"
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative">
        <NetworkPulseBackground className="opacity-40" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
              Transparent pricing. No surprises.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Fixed monthly fee per user. No lock-in contracts. No hidden charges. Just reliable IT support that scales with your business.
            </p>
            <div className="flex items-center gap-2 text-sm text-teal/80 bg-teal/5 border border-teal/20 rounded-lg px-4 py-2.5 w-fit">
              <Info className="w-4 h-4 shrink-0" />
              <span>Perth market pricing — competitive with local MSPs, backed by 20+ years experience.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-xl p-8 border transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 ${
                  plan.highlight
                    ? "bg-card border-teal/50 shadow-lg shadow-teal/5"
                    : "bg-card border-border hover:border-teal/20"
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
                  className={`w-full font-semibold active:scale-[0.97] transition-transform duration-150 ${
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

          {/* Toggle comparison table */}
          <div className="text-center mt-10">
            <button
              onClick={() => setShowComparison(!showComparison)}
              className="inline-flex items-center gap-2 text-teal text-sm font-medium hover:underline transition-colors"
            >
              <Zap className="w-4 h-4" />
              {showComparison ? "Hide detailed comparison" : "View detailed feature comparison"}
              <ArrowRight className={`w-3 h-3 transition-transform duration-300 ${showComparison ? "rotate-90" : ""}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Detailed Comparison Table */}
      {showComparison && (
        <section className="pb-20 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="container">
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-display font-semibold text-white w-[40%]">Feature</th>
                    <th className="text-center p-4 font-display font-semibold text-white">
                      <div>Essential</div>
                      <div className="text-teal text-xs font-normal mt-1">$110/user</div>
                    </th>
                    <th className="text-center p-4 font-display font-semibold text-teal bg-teal/5">
                      <div>Complete</div>
                      <div className="text-teal/80 text-xs font-normal mt-1">$165/user</div>
                    </th>
                    <th className="text-center p-4 font-display font-semibold text-white">
                      <div>Secure</div>
                      <div className="text-teal text-xs font-normal mt-1">$225/user</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((category, ci) => (
                    <>
                      <tr key={`cat-${ci}`} className="bg-navy-surface/40">
                        <td colSpan={4} className="px-4 py-3 font-display font-semibold text-xs uppercase tracking-wider text-teal">
                          {category.category}
                        </td>
                      </tr>
                      {category.features.map((feature, fi) => (
                        <tr key={`${ci}-${fi}`} className="border-b border-border/50 hover:bg-navy-surface/20 transition-colors">
                          <td className="p-4 text-foreground/80">{feature.name}</td>
                          <td className="p-4 text-center">
                            <FeatureCell value={feature.essential} />
                          </td>
                          <td className="p-4 text-center bg-teal/5">
                            <FeatureCell value={feature.complete} />
                          </td>
                          <td className="p-4 text-center">
                            <FeatureCell value={feature.secure} />
                          </td>
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-4">
              All prices in AUD. Server management billed separately at $150-$250/server/month. One-time onboarding fee: $50-$75/user.
            </p>
          </div>
        </section>
      )}

      {/* Add-ons */}
      <section className="py-20 bg-navy-surface/30 border-y border-border">
        <div className="container">
          <div className="mb-10">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-3">
              Add-on services & project work
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Extend your managed plan with specialist services, or engage us for one-off projects. All pricing below is indicative — we'll provide a fixed quote before any work begins.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addons.map((addon, i) => (
              <div
                key={i}
                className="group bg-card border border-border rounded-xl p-6 hover:border-teal/30 hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                <h3 className="font-display font-semibold text-white mb-1 group-hover:text-teal transition-colors duration-300">{addon.name}</h3>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-teal font-medium text-sm">{addon.price}</span>
                  <span className="text-[11px] text-muted-foreground bg-navy-surface/60 px-2 py-0.5 rounded">{addon.setup}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{addon.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perth Market Context */}
      <section className="py-16 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display font-bold text-2xl text-white mb-4">
                How we compare in Perth
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Our pricing sits in the competitive sweet spot of the Perth managed services market — above budget break-fix operators but well below premium enterprise providers. You get senior-level expertise at mid-market rates.
              </p>
              <div className="space-y-3">
                {[
                  "No lock-in contracts — month-to-month agreements",
                  "No hidden fees — what you see is what you pay",
                  "One-time onboarding fee ($50-$75/user) covers full documentation",
                  "Mix tiers across your team — Essential for general staff, Secure for finance",
                  "Scale up or down as your business changes",
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                    <CheckCircle className="w-4 h-4 text-teal mt-0.5 shrink-0" />
                    {point}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-5">
                Perth MSP Market Pricing (2026)
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Budget operators", range: "$80-$110/user", position: "15%" },
                  { label: "Kinnex IT Group", range: "$110-$225/user", position: "45%", highlight: true },
                  { label: "Mid-market MSPs", range: "$150-$200/user", position: "60%" },
                  { label: "Premium / Enterprise", range: "$220-$300+/user", position: "85%" },
                ].map((tier, i) => (
                  <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${tier.highlight ? "bg-teal/10 border border-teal/30" : "bg-navy-surface/40"}`}>
                    <span className={`text-sm font-medium ${tier.highlight ? "text-teal" : "text-foreground/70"}`}>{tier.label}</span>
                    <span className={`text-sm font-mono ${tier.highlight ? "text-teal font-semibold" : "text-muted-foreground"}`}>{tier.range}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-muted-foreground mt-4">
                Source: Perth market research, July 2026. Pricing per user/month (AUD).
              </p>
            </div>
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
              {
                q: "What about servers?",
                a: "Server management is billed separately at $150-$250 per server/month depending on complexity. This covers monitoring, patching, backup verification, and proactive maintenance.",
              },
              {
                q: "How does the 3CX phone system pricing work?",
                a: "There's a one-time setup fee ($500-$1,500 depending on complexity), then ongoing hosting and SIP trunks from $80-$150/month base plus call usage. Extensions are $15/ext/month.",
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
            <Button size="lg" className="bg-teal text-navy-deep font-semibold hover:bg-teal/90 active:scale-[0.97] transition-transform duration-150" asChild>
              <Link href="/contact">Request a quote</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-foreground/20 text-foreground" asChild>
              <a href="tel:1300744908">
                <Phone className="w-4 h-4 mr-2" />
                1300 744 908
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
