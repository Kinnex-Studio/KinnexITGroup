import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO, { serviceSchema } from "@/components/SEO";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import {
  Shield,
  Monitor,
  Phone,
  Wifi,
  Globe,
  Server,
  HardDrive,
  Cloud,
  Code,
  ArrowRight,
  Lock,
  Mail,
  Smartphone,
  Cpu,
  Wrench,
  Printer,
  Database,
  Bot,
  Cog,
  Search,
  Home,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

const services = [
  {
    category: "Security & Infrastructure",
    description: "Protect your business and keep your systems running reliably.",
    items: [
      {
        icon: Shield,
        title: "Cybersecurity",
        desc: "Multi-layered defence aligned with the Australian Government's Essential Eight framework. We assess your current security posture, implement MFA, application control, patching strategies, and backup hardening — always aiming to exceed Essential 8 maturity levels for your business.",
        features: ["Essential Eight alignment", "MFA implementation", "Phishing protection & email security", "Security audits & penetration testing", "Proactive threat defence & incident response"],
      },
      {
        icon: ShieldCheck,
        title: "Essential 8 Compliance & Audits",
        desc: "Comprehensive assessment and implementation of the Essential Eight security framework. We audit your current posture across all eight controls and provide actionable recommendations aligned with your target maturity level.",
        features: ["Full Essential 8 maturity assessment", "Application control & whitelisting", "Patch management strategy", "Backup hardening & verification", "Compliance reporting & documentation"],
      },
      {
        icon: Server,
        title: "Infrastructure & Servers",
        desc: "Networks, cloud, monitoring, and overall IT reliability uplift for your business. Server health checks, backup verification, cloud migration planning, and performance monitoring to keep everything running smoothly.",
        features: ["Server procurement & deployment", "Hyper-V / VMware virtualisation", "Storage & SAN solutions", "UPS & power management", "Hardware lifecycle management"],
      },
      {
        icon: Wifi,
        title: "Networking & Connectivity",
        desc: "Reliable connectivity, WiFi optimisation, and internal network performance. We diagnose slow connections, configure routers and switches, set up VLANs, and ensure your office network is fast and stable.",
        features: ["Site surveys & WiFi heat mapping", "Structured cabling (Cat6/6A)", "Ubiquiti / Meraki / Aruba", "VLAN & firewall configuration", "Router & switch management"],
      },
    ],
  },
  {
    category: "Cloud & Productivity",
    description: "Set up, manage, and optimise the tools your team uses every day.",
    items: [
      {
        icon: Cloud,
        title: "Microsoft 365 (Veeam Partner)",
        desc: "Full tenant setup, security baselines, licensing, and identity configuration. We handle migrations, user provisioning, conditional access policies, and ongoing administration. As a Veeam Partner, your M365 data is backed up and recoverable.",
        features: ["Tenant setup & security baselines", "User provisioning & licensing", "Conditional access policies", "Veeam M365 backup & recovery", "Ongoing administration & support"],
      },
      {
        icon: RefreshCw,
        title: "Google to Microsoft 365 Migration",
        desc: "Seamless, zero-downtime migration from Google Workspace to Microsoft 365. Email, calendar, contacts, and Drive files — all transferred securely with full user provisioning and training included.",
        features: ["Zero-downtime migration", "Email, calendar & contacts", "Google Drive to OneDrive/SharePoint", "User training & onboarding", "DNS cutover & verification"],
      },
      {
        icon: Mail,
        title: "Email Support & Deliverability",
        desc: "Outlook, Gmail, DNS, and deliverability — set up correctly and working reliably. SPF, DKIM, DMARC configuration, platform migrations, troubleshooting delivery issues, and ongoing mailflow monitoring.",
        features: ["SPF / DKIM / DMARC configuration", "Email migration between platforms", "Deliverability troubleshooting", "Anti-spam & anti-phishing", "Mailflow monitoring"],
      },
      {
        icon: Smartphone,
        title: "Intune & Mobile Device Management",
        desc: "Device compliance, app deployment, and full endpoint control for your team. Enrol company and BYOD devices, enforce security policies, push apps, and manage updates remotely across your fleet.",
        features: ["Device enrolment (company & BYOD)", "Security policy enforcement", "Remote app deployment", "Automated update management", "Compliance reporting"],
      },
      {
        icon: Globe,
        title: "Google Workspace",
        desc: "Gmail, Drive, Meet, and full Google Workspace admin setup and ongoing support. Domain verification, DNS records, user management, shared drives, and security settings configured properly from day one.",
        features: ["Domain verification & DNS setup", "User & group management", "Shared drives configuration", "Security settings & 2FA", "Ongoing admin support"],
      },
    ],
  },
  {
    category: "Support & Maintenance",
    description: "Hands-on help when something breaks or needs setting up.",
    items: [
      {
        icon: Monitor,
        title: "Managed IT Support",
        desc: "We become your IT department. Proactive monitoring, unlimited remote helpdesk powered by Splashtop, scheduled onsite visits, and strategic IT planning — all included in one predictable monthly fee.",
        features: ["Unlimited remote support (Splashtop)", "24/7 system monitoring", "Scheduled onsite visits", "Monthly health reports", "Vendor management & liaison"],
      },
      {
        icon: Wrench,
        title: "Ad-Hoc & Emergency Support",
        desc: "On-demand help when technology lets you down — fast. Instant remote support via Splashtop session code — no pre-installed software needed. Same-day response across metro Perth.",
        features: ["No contract required", "Same-day response", "$165/hr (business hours)", "$250/hr (after-hours/emergency)", "Remote or onsite"],
      },
      {
        icon: Database,
        title: "Data Recovery & Migration",
        desc: "Deleted files or failed drives? We recover critical data quickly and securely. Moving to a new device or cloud platform? We ensure a seamless, secure transfer with zero data loss.",
        features: ["Failed drive recovery", "Deleted file restoration", "Email & file migrations", "Cloud platform transitions", "Backup strategy consulting"],
      },
      {
        icon: Cpu,
        title: "PC & Hardware Support",
        desc: "Performance issues, crashes, slow computers, and hardware failures. We clean up bloatware, optimise startup, update drivers, resolve blue screens, and handle the full hardware lifecycle for your team.",
        features: ["Performance optimisation", "Hardware troubleshooting & repair", "Fleet upgrades & procurement", "New device setup & deployment", "Driver & BIOS updates"],
      },
      {
        icon: Printer,
        title: "Printer & Peripheral Support",
        desc: "From paper jams to driver issues — we handle printer problems so you don't have to. Network printer setup, scanning configuration, and multi-device print management.",
        features: ["Network printer setup", "Scanning & workflow config", "Driver troubleshooting", "Multi-device print management", "Peripheral connectivity"],
      },
    ],
  },
  {
    category: "Communications",
    description: "Enterprise-grade phone systems and unified communications.",
    items: [
      {
        icon: Phone,
        title: "3CX Phone Systems",
        desc: "Enterprise-grade VoIP without the enterprise price tag. We handle everything from system design to deployment to ongoing management — hosted or on-premise.",
        features: ["3CX system design & setup", "Hosted or on-premise options", "Mobile & desktop softphones", "Call recording & analytics", "SIP trunk provisioning"],
      },
      {
        icon: Globe,
        title: "Domain & Email Setup (Synergy Wholesale)",
        desc: "Domain registration through Synergy Wholesale, DNS configuration, Microsoft 365 tenant setup, and email security — properly configured from day one with Australia's trusted wholesale registrar.",
        features: ["Domain registration via Synergy Wholesale", "SPF / DKIM / DMARC", "Microsoft 365 tenant setup", "Email migration", "DNS management & records"],
      },
    ],
  },
  {
    category: "Automation & Specialist Services",
    description: "Save time, build smarter, and get expert help for niche needs.",
    items: [
      {
        icon: Code,
        title: "Web & Software Development",
        desc: "Through our sister company Kinnex Studio, we build fast, secure, mobile-first websites and custom web applications — designed, built, and maintained by senior engineers.",
        features: ["Business websites (WordPress & custom)", "Web applications & portals", "E-commerce solutions", "SEO & performance optimisation", "Ongoing hosting & maintenance"],
        link: "https://kinnexstudio.com.au",
      },
      {
        icon: Bot,
        title: "AI & Automation",
        desc: "Set up and integrate AI tools — Copilot, ChatGPT, and custom workflows — to save your team real time every day. We handle setup, training, and custom prompt engineering for immediate value.",
        features: ["Microsoft Copilot deployment", "ChatGPT integration", "Custom AI workflows", "Staff training & adoption", "Prompt engineering"],
      },
      {
        icon: Cog,
        title: "Business Automation",
        desc: "Automate repetitive tasks, integrate your tools, and reclaim hours every week. We build workflows connecting your CRM, email, invoicing, and other systems so data flows automatically.",
        features: ["Power Automate / Zapier workflows", "CRM & invoicing integration", "Custom scripts & macros", "Process mapping & optimisation", "Reporting automation"],
      },
      {
        icon: Search,
        title: "SEO & Local Search",
        desc: "Get found by local Perth customers. Google Business Profile optimisation, technical SEO audits, on-page content, and ethical link building — with transparent monthly reporting tied to real conversions.",
        features: ["Google Business Profile setup", "Technical SEO audits", "On-page content optimisation", "Local search strategy", "Monthly reporting (GA4 & Search Console)"],
      },
      {
        icon: Home,
        title: "Smart Home & Parental Controls",
        desc: "Setup and configuration for smart home devices, WiFi, and home automation. Plus simple, effective parental controls that give families real peace of mind.",
        features: ["Smart device configuration", "Home WiFi optimisation", "Security camera setup", "Screen time & content filtering", "Age-appropriate device settings"],
      },
    ],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SEO
        title="IT Services"
        description="Comprehensive managed IT services for Perth businesses. Cybersecurity, 3CX phone systems, network infrastructure, cloud solutions, and 24/7 support."
        canonical="/services"
        jsonLd={serviceSchema("Managed IT Services", "Comprehensive managed IT services including cybersecurity, phone systems, network infrastructure, and cloud solutions for Perth businesses.")}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative">
        <NetworkPulseBackground className="opacity-40" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
              IT services for Perth businesses.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From emergency fixes to long-term IT management — we cover everything your business needs. One team, one phone number, no finger-pointing between vendors.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      {services.map((category, ci) => (
        <section key={ci} className={`py-16 ${ci % 2 === 1 ? "bg-navy-surface/30" : ""}`}>
          <div className="container">
            <div className="mb-10">
              <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-2">
                {category.category}
              </h2>
              <p className="text-muted-foreground text-sm">{category.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items.map((service, si) => (
                <div
                  key={si}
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
                  {service.link && (
                    <a
                      href={service.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-teal text-sm font-medium mt-5 hover:underline"
                    >
                      Visit Kinnex Studio <ArrowRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20 border-t border-border">
        <div className="container text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-4">Not sure what you need?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Book a free IT assessment and we'll review your setup, security, and compliance obligations — then give you a clear plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-teal text-navy-deep font-semibold hover:bg-teal/90 active:scale-[0.97] transition-transform duration-150" asChild>
              <Link href="/contact">Book a free assessment</Link>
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
