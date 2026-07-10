import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
  Headphones,
  ArrowRight,
  Network,
  Lock,
} from "lucide-react";

const services = [
  {
    category: "Core Managed Services",
    items: [
      {
        icon: Monitor,
        title: "Managed IT Support",
        desc: "We become your IT department. Proactive monitoring, unlimited remote helpdesk, scheduled onsite visits, and strategic IT planning. All included in one predictable monthly fee.",
        features: ["Unlimited remote support", "Proactive monitoring 24/7", "Onsite support within the hour", "Monthly health reports", "Vendor management"],
      },
      {
        icon: Shield,
        title: "Cybersecurity",
        desc: "Essential Eight aligned protection that keeps your business safe from modern threats. We don't just install antivirus — we build a complete security posture.",
        features: ["Essential Eight alignment", "EDR / endpoint protection", "Email security & phishing defence", "Security awareness training", "Incident response planning"],
      },
      {
      icon: Cloud,
        title: "Cloud & Backup (Veeam Partner)",
        desc: "Microsoft 365, Azure, AWS — we design, migrate, and manage your cloud environment. As a Veeam Partner, we deliver bulletproof backup and disaster recovery with industry-leading technology.",
        features: ["Veeam backup & replication", "Microsoft 365 management", "Azure / AWS infrastructure", "Cloud migration planning", "Automated backup & DR with verified restores"],
      },
    ],
  },
  {
    category: "Communications & Infrastructure",
    items: [
      {
        icon: Phone,
        title: "3CX Phone Systems",
        desc: "Enterprise-grade VoIP without the enterprise price tag. We handle everything from design to deployment to ongoing management.",
        features: ["3CX system design & setup", "Hosted or on-premise options", "Mobile & desktop apps", "Call recording & analytics", "SIP trunk provisioning"],
      },
      {
        icon: Wifi,
        title: "Network & WiFi",
        desc: "From site surveys to structured cabling to enterprise WiFi — we build networks that perform reliably under real-world conditions.",
        features: ["Site surveys & heat mapping", "Structured cabling (Cat6/6A)", "Ubiquiti / Meraki / Aruba", "VLAN & firewall configuration", "Ongoing network monitoring"],
      },
      {
      icon: Globe,
        title: "Domain & Email Setup (Synergy Wholesale)",
        desc: "Domain registration through Synergy Wholesale, DNS configuration, Microsoft 365 setup, and email security — properly configured from day one with Australia's trusted wholesale registrar.",
        features: ["Domain registration via Synergy Wholesale", "SPF / DKIM / DMARC", "Microsoft 365 tenant setup", "Email migration", "Anti-spam & anti-phishing"],
      },
    ],
  },
  {
    category: "Specialist Services",
    items: [
      {
        icon: HardDrive,
        title: "New Office IT Fit-Out",
        desc: "Setting up a new office? We handle everything — from internet connection to desks configured and ready for staff on day one.",
        features: ["Internet & ISP coordination", "Network & WiFi installation", "Workstation procurement & setup", "Phone system deployment", "Printer & peripheral setup"],
      },
      {
        icon: Server,
        title: "Server & Infrastructure",
        desc: "On-premise servers, hypervisors, storage — we design, deploy, and maintain the infrastructure that runs your business.",
        features: ["Server procurement & build", "Hyper-V / VMware", "Storage & SAN solutions", "UPS & power management", "Hardware lifecycle management"],
      },
      {
        icon: Code,
        title: "Web & Software Development",
        desc: "Through our sister company Kinnex Studio, we build websites, web applications, and custom software tailored to your business.",
        features: ["Business websites", "Web applications", "Custom software", "E-commerce solutions", "Ongoing maintenance"],
        link: "https://kinnexstudio.com.au",
      },
    ],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative">
        <NetworkPulseBackground className="opacity-40" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
              One team. Every IT service you need.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From managed support to cybersecurity, phone systems to network infrastructure — we deliver the full spectrum of IT services so you never have to juggle multiple vendors again.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      {services.map((category, ci) => (
        <section key={ci} className={`py-16 ${ci % 2 === 1 ? "bg-navy-surface/30" : ""}`}>
          <div className="container">
            <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-10">
              {category.category}
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {category.items.map((service, si) => (
                <div
                  key={si}
                  className="bg-card border border-border rounded-lg p-8 hover:border-teal/40 transition-all duration-300 hover:-translate-y-1"
                >
                  <service.icon className="w-10 h-10 text-teal mb-5" />
                  <h3 className="font-display font-semibold text-xl text-white mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{service.desc}</p>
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
                      className="inline-flex items-center gap-1 text-teal text-sm font-medium mt-6 hover:underline"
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
            Book a free consultation and we'll assess your current setup, identify gaps, and recommend the right services for your business.
          </p>
          <Button size="lg" className="bg-teal text-navy-deep font-semibold hover:bg-teal/90" asChild>
            <Link href="/contact">Book a free consultation</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
