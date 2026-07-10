import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import {
  Building2,
  Shield,
  Phone,
  Monitor,
  Cloud,
  Lock,
  FileCheck,
  CheckCircle,
  ArrowRight,
  Users,
} from "lucide-react";

export default function IndustryFinancial() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 relative">
        <NetworkPulseBackground className="opacity-30" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal/10 border border-teal/20 text-teal text-xs font-medium mb-6">
                <Building2 className="w-3.5 h-3.5" />
                Financial Services IT Specialists
              </div>
              <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 leading-tight">
                AFSL-compliant IT for Perth financial services.
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Managed IT, cybersecurity, and Essential Eight compliance for financial planners, wealth advisers, mortgage brokers, accountants, and investment firms across Perth. We understand your regulatory obligations and build IT systems that meet them.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-teal text-navy-deep font-semibold hover:bg-teal/90 active:scale-[0.97] transition-transform duration-150" asChild>
                  <Link href="/contact">Book free IT assessment</Link>
                </Button>
                <Button size="lg" variant="outline" className="border-foreground/20 text-foreground" asChild>
                  <a href="tel:1300744908">
                    <Phone className="w-4 h-4 mr-2" />
                    1300 744 908
                  </a>
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-card border border-border rounded-2xl p-8 space-y-4">
                <h3 className="font-display font-semibold text-white text-lg mb-4">We support</h3>
                {[
                  "Financial Planners & Advisers (AFSL)",
                  "Wealth Management Firms",
                  "Mortgage Brokers (ACL)",
                  "Accounting & Tax Practices",
                  "Insurance Brokers",
                  "Investment Firms & Fund Managers",
                  "Superannuation Administrators",
                  "Fintech Startups",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-foreground/80">
                    <CheckCircle className="w-4 h-4 text-teal shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Financial Services Needs Specialist IT */}
      <section className="py-16 bg-navy-surface/30">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display font-bold text-3xl text-white mb-4">
              Why financial services need specialist IT
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              ASIC, APRA, and the Privacy Act impose strict obligations on how financial services firms handle client data, maintain systems, and respond to breaches. A single compliance failure can mean licence conditions, enforceable undertakings, or worse. Your IT partner needs to understand these stakes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                stat: "RG 104",
                label: "ASIC's licensing requirements mandate adequate IT systems & controls",
              },
              {
                stat: "CPS 234",
                label: "APRA's information security standard for regulated entities",
              },
              {
                stat: "72hrs",
                label: "Maximum time to notify OAIC of an eligible data breach",
              },
            ].map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="font-display font-bold text-3xl text-teal mb-2">{item.stat}</div>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services for Financial */}
      <section className="py-16">
        <div className="container">
          <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-10">
            Financial Services IT Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "Essential Eight & Cyber Security",
                desc: "Comprehensive cybersecurity aligned with the Essential Eight framework — the baseline your licensee, dealer group, or insurer increasingly requires. We assess, implement, and maintain all eight controls.",
                features: ["Essential Eight maturity assessment", "Application whitelisting", "MFA enforcement across all systems", "Automated patch management", "Incident response planning"],
              },
              {
                icon: FileCheck,
                title: "AFSL & ACL Compliance",
                desc: "IT systems designed to meet ASIC's expectations under RG 104 and your licence conditions. We document controls, maintain audit trails, and ensure your technology supports — not undermines — your compliance obligations.",
                features: ["RG 104 IT system adequacy", "Audit trail & logging", "Document retention policies", "Access control documentation", "Compliance reporting for licensees"],
              },
              {
                icon: Cloud,
                title: "Backup & Disaster Recovery",
                desc: "Veeam-powered backup protecting your client data, financial records, and advice documents. Tested recovery plans ensure you can meet business continuity obligations under your AFSL conditions.",
                features: ["Veeam backup & replication", "Automated daily backups", "Offsite & cloud copies", "Quarterly DR testing", "RPO/RTO aligned to licence requirements"],
              },
              {
                icon: Lock,
                title: "Data Protection & Encryption",
                desc: "Protect sensitive client financial information with enterprise-grade encryption, secure file sharing, and data loss prevention. Meet your obligations under the Privacy Act and your professional indemnity requirements.",
                features: ["End-to-end encryption", "Secure client portal setup", "Data loss prevention (DLP)", "Email encryption & rights management", "Secure document destruction"],
              },
              {
                icon: Monitor,
                title: "Platform & Software Support",
                desc: "We support the platforms financial services firms rely on daily — Xplan, Midwinter, Coin, Class Super, BGL, MYOB, Xero, and more. Installations, updates, integrations, and troubleshooting.",
                features: ["Xplan & Midwinter support", "Class Super & BGL", "MYOB & Xero integration", "CRM systems (Salesforce, HubSpot)", "Document management (NetDocuments, SharePoint)"],
              },
              {
                icon: Users,
                title: "Remote & Hybrid Workforce",
                desc: "Secure remote access for advisers working from home, on the road, or across multiple offices. Zero-trust architecture ensures client data stays protected regardless of where your team works.",
                features: ["Splashtop secure remote access", "Zero-trust network architecture", "Intune device management", "Conditional access policies", "Secure BYOD frameworks"],
              },
            ].map((service, i) => (
              <div
                key={i}
                className="group bg-card border border-border rounded-xl p-7 hover:border-teal/40 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1"
              >
                <service.icon className="w-9 h-9 text-teal mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-display font-semibold text-lg text-white mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{service.desc}</p>
                <ul className="space-y-2">
                  {service.features.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-2 text-sm text-foreground/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dealer Group / Licensee Section */}
      <section className="py-16 bg-navy-surface/30">
        <div className="container">
          <h2 className="font-display font-bold text-2xl text-white mb-10">
            Working with your dealer group & licensee
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-white text-lg">We understand the chain</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Many financial advisers operate under a dealer group or licensee that sets minimum IT and cybersecurity standards. We work with your licensee's requirements — whether that's specific Essential Eight maturity levels, approved software lists, or mandatory security controls — and ensure your practice meets or exceeds them.
              </p>
              <ul className="space-y-2">
                {["Licensee IT policy compliance", "Annual cyber attestation support", "Security control evidence packs", "Approved software deployment", "Dealer group reporting integration"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground/70">
                    <CheckCircle className="w-3.5 h-3.5 text-teal shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-white text-lg">Cyber insurance readiness</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Cyber insurance premiums are rising and insurers are asking harder questions. We help you demonstrate the controls that keep your premiums down and ensure you can actually claim if the worst happens.
              </p>
              <ul className="space-y-2">
                {["MFA evidence for insurance applications", "Backup & recovery documentation", "Endpoint protection verification", "Security awareness training records", "Incident response plan documentation"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground/70">
                    <CheckCircle className="w-3.5 h-3.5 text-teal shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container max-w-3xl">
          <h2 className="font-display font-bold text-2xl text-white mb-10 text-center">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "Do you support Xplan and other financial planning platforms?",
                a: "Yes. We support Xplan (Iress), Midwinter, Coin, AdviserLogic, and other financial planning platforms. We handle installations, updates, integrations with data feeds, and troubleshooting. We also support Class Super, BGL, and other SMSF administration tools.",
              },
              {
                q: "What Essential Eight maturity level do we need?",
                a: "Most dealer groups and licensees now require at minimum Maturity Level 1, with many moving toward Level 2. We assess your current state, identify gaps, and implement controls progressively — prioritising the highest-risk areas first. We provide documentation your licensee can review.",
              },
              {
                q: "Can you help with our annual cyber attestation?",
                a: "Absolutely. We prepare the evidence packs, control documentation, and technical reports that demonstrate your compliance. Whether your licensee uses a self-assessment questionnaire or requires third-party verification, we ensure you have everything needed.",
              },
              {
                q: "How do you handle multi-office or remote adviser setups?",
                a: "We deploy zero-trust architecture with Intune device management and Splashtop secure remote access. Your advisers can work securely from any location while client data remains protected. Conditional access policies ensure only compliant devices can access sensitive systems.",
              },
              {
                q: "What about secure client document sharing?",
                a: "We set up encrypted client portals, configure SharePoint with appropriate permissions, and implement email encryption for sensitive communications. We can also integrate with platforms like Sharesight, Class, and your CRM for seamless document workflows.",
              },
            ].map((faq, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6">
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
            Protect your clients. Protect your licence.
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join Perth financial services firms that trust Kinnex IT Group to keep their systems compliant, secure, and performing — so they can focus on their clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-teal text-navy-deep font-semibold hover:bg-teal/90 active:scale-[0.97] transition-transform duration-150" asChild>
              <Link href="/contact">Get started today</Link>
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
