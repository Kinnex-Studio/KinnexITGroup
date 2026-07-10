import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import {
  Heart,
  Shield,
  Phone,
  Monitor,
  Cloud,
  Lock,
  Wifi,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function IndustryHealthcare() {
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
                <Heart className="w-3.5 h-3.5" />
                Healthcare IT Specialists
              </div>
              <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 leading-tight">
                IT support built for Perth healthcare practices.
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Privacy-first managed IT for medical centres, GP clinics, dental practices, allied health, aged care, and specialist rooms across Perth. We understand practice management software, patient data obligations, and the technology that keeps your clinic running.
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
                  "GP Clinics & Medical Centres",
                  "Dental Practices",
                  "Allied Health (Physio, Chiro, Psychology)",
                  "Specialist Rooms & Day Surgery",
                  "Aged Care & NDIS Providers",
                  "Pathology & Radiology",
                  "Pharmacies",
                  "Veterinary Clinics",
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

      {/* Why Healthcare Needs Specialist IT */}
      <section className="py-16 bg-navy-surface/30">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display font-bold text-3xl text-white mb-4">
              Why healthcare practices need specialist IT support
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Healthcare is one of the most targeted industries for cyberattacks in Australia. Patient data is worth more on the dark web than credit card numbers. Your practice management system is your lifeline — when it goes down, patients don't get seen. Generic IT support doesn't understand the stakes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                stat: "#1",
                label: "Most breached industry in Australia (OAIC 2024)",
              },
              {
                stat: "22%",
                label: "Of all notifiable data breaches are in healthcare",
              },
              {
                stat: "$4.3M",
                label: "Average cost of a healthcare data breach (IBM 2024)",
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

      {/* Services for Healthcare */}
      <section className="py-16">
        <div className="container">
          <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-10">
            Healthcare IT Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Monitor,
                title: "Practice Management Software",
                desc: "Setup, support, and optimisation for Best Practice, Medical Director, Cliniko, Exact, D4W, Dental4Windows, and other practice management systems. We handle installations, updates, data migrations, and integrations.",
                features: ["Best Practice & Medical Director", "Cliniko & Nookal", "Dental4Windows & D4W", "Data migration between systems", "Integration with pathology & imaging"],
              },
              {
                icon: Shield,
                title: "Patient Data Security",
                desc: "Protect sensitive patient information with encryption, access controls, and security aligned with the Australian Privacy Principles (APPs) and the Notifiable Data Breaches scheme.",
                features: ["Australian Privacy Principles compliance", "Data encryption at rest & in transit", "Role-based access controls", "Notifiable Data Breaches readiness", "Security awareness training for staff"],
              },
              {
                icon: Cloud,
                title: "Backup & Disaster Recovery",
                desc: "Veeam-powered backup solutions ensuring your patient records, appointment books, and billing data are protected and recoverable — even in a ransomware scenario.",
                features: ["Veeam backup & replication", "Automated daily backups", "Offsite & cloud backup copies", "Tested disaster recovery plans", "15-minute recovery time objectives"],
              },
              {
                icon: Lock,
                title: "Essential Eight for Healthcare",
                desc: "Implement the Australian Government's Essential Eight security framework specifically tailored for healthcare environments — protecting against the threats that target medical practices.",
                features: ["Application whitelisting", "Patch management (OS & apps)", "MFA for all clinical systems", "Daily backup verification", "Maturity level assessment & roadmap"],
              },
              {
                icon: Phone,
                title: "3CX Phone Systems for Clinics",
                desc: "Replace your aging phone system with a modern 3CX solution. Queue management for reception, after-hours routing, integration with appointment systems, and multi-site connectivity.",
                features: ["Reception queue management", "After-hours IVR & routing", "Multi-site connectivity", "SMS appointment reminders", "Call recording for compliance"],
              },
              {
                icon: Wifi,
                title: "Clinic Network & WiFi",
                desc: "Reliable, segmented networks that separate clinical systems from patient WiFi and IoT medical devices. Designed for the unique requirements of healthcare environments.",
                features: ["Network segmentation (clinical/guest/IoT)", "Medical device connectivity", "Secure patient WiFi", "VLAN configuration", "Redundant internet failover"],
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

      {/* How We Work With Healthcare */}
      <section className="py-16 bg-navy-surface/30">
        <div className="container">
          <h2 className="font-display font-bold text-2xl text-white mb-10">
            How we support Perth healthcare practices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-white text-lg">Remote Support (Splashtop)</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Most issues are resolved remotely within minutes via our Splashtop remote support platform. Your staff simply shares a session code — no pre-installed software needed. We connect securely, diagnose the issue, and fix it while your patients keep being seen.
              </p>
              <ul className="space-y-2">
                {["Instant remote connection via session code", "No software pre-installation required", "Encrypted end-to-end sessions", "Multi-monitor support for clinical workstations", "File transfer for updates & patches"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground/70">
                    <CheckCircle className="w-3.5 h-3.5 text-teal shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-white text-lg">Onsite Support</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                When remote won't cut it — hardware failures, network issues, new equipment installs — we're onsite across metro Perth within the hour. We schedule regular maintenance visits outside of patient hours to minimise disruption.
              </p>
              <ul className="space-y-2">
                {["Same-day onsite response (metro Perth)", "Scheduled maintenance outside clinic hours", "Hardware replacement & procurement", "New clinic fit-outs & relocations", "Cabling & network infrastructure"].map((f, i) => (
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

      {/* Compliance Section */}
      <section className="py-16">
        <div className="container">
          <div className="bg-card border border-teal/20 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-display font-bold text-2xl text-white mb-4">
                  Australian Privacy Principles compliance
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  As a healthcare provider, you're bound by the Australian Privacy Principles (APPs) under the Privacy Act 1988. You must protect patient health information, report breaches within 30 days, and demonstrate reasonable security measures. We help you meet these obligations without the complexity.
                </p>
                <ul className="space-y-3">
                  {[
                    "APP 11 — Security of personal information",
                    "Notifiable Data Breaches scheme readiness",
                    "My Health Record system security requirements",
                    "RACGP Computer & Information Security Standards",
                    "Cyber insurance readiness documentation",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                      <Shield className="w-4 h-4 text-teal shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-navy-surface/50 rounded-xl p-6 border border-border">
                <h3 className="font-display font-semibold text-white mb-4">Free Healthcare IT Assessment</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  We'll review your current IT setup, identify security gaps, assess your compliance posture, and provide a clear roadmap — no obligation, no sales pressure.
                </p>
                <Button className="w-full bg-teal text-navy-deep font-semibold hover:bg-teal/90" asChild>
                  <Link href="/contact">
                    Book your free assessment
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-navy-surface/30">
        <div className="container max-w-3xl">
          <h2 className="font-display font-bold text-2xl text-white mb-10 text-center">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "Do you support Best Practice and Medical Director?",
                a: "Yes. We support both Best Practice and Medical Director, including installations, updates, database maintenance, HL7 messaging configuration, and integration with pathology and imaging providers. We also assist with migrations between the two platforms.",
              },
              {
                q: "How do you handle patient data security?",
                a: "We implement multiple layers of protection: encrypted backups (Veeam), endpoint protection (SentinelOne), MFA on all systems, role-based access controls, and network segmentation. We align everything with the Australian Privacy Principles and can help you meet RACGP security standards.",
              },
              {
                q: "Can you help us with telehealth setup?",
                a: "Absolutely. We set up secure telehealth solutions integrated with your practice management software, configure cameras and audio equipment, and ensure your internet connection can handle video consultations alongside normal clinic operations.",
              },
              {
                q: "What happens if our server goes down during clinic hours?",
                a: "We monitor your systems 24/7 and are alerted before most issues become critical. If your server does go down, our Splashtop remote support connects instantly for diagnosis. For hardware failures, we're onsite within the hour across metro Perth. Our Veeam backup solutions mean we can restore your system rapidly.",
              },
              {
                q: "Do you offer after-hours support?",
                a: "Yes. We understand healthcare doesn't always run 9-to-5. Emergency support is available after hours at $250/hr. We also schedule maintenance, updates, and major changes outside of clinic hours to avoid disrupting patient care.",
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
            Ready to secure your practice?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join Perth healthcare practices that trust Kinnex IT Group to keep their systems secure, compliant, and running smoothly — so they can focus on patient care.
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
