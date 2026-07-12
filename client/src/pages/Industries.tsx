import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import {
  Phone,
  Building2,
  ArrowRight,
  Heart,
  Calculator,
  Scale,
  GraduationCap,
  HardHat,
  ShoppingBag,
  Truck,
  Factory,
  Landmark,
  Home,
  Briefcase,
  Utensils,
  Leaf,
} from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Financial Services",
    description: "AFSL-compliant IT, cybersecurity, and Essential Eight alignment for Perth financial planners, advisers, and wealth management firms.",
    challenges: ["AFSL compliance requirements", "Client data protection", "Secure document sharing", "Multi-office connectivity"],
    solutions: ["Essential Eight maturity implementation", "Encrypted client portals", "Secure email & MFA enforcement", "Compliance audit reporting"],
    link: "/industries/financial-services",
  },
  {
    icon: Heart,
    title: "Healthcare & Medical",
    description: "Privacy-first IT support for Perth medical and allied health practices — from practice management software to secure patient data handling and telehealth infrastructure.",
    challenges: ["Patient data privacy (APPs)", "Practice software integration", "Telehealth infrastructure", "Medical device connectivity"],
    solutions: ["HIPAA/APP-compliant security", "Best Practice / Medical Director support", "Secure telehealth setup", "Network segmentation for medical devices"],
    link: "/industries/healthcare",
  },
  {
    icon: Calculator,
    title: "Accounting & Bookkeeping",
    description: "Reliable IT for Perth accounting and bookkeeping firms — Xero, MYOB, and tax software support with strong data protection and ATO compliance.",
    challenges: ["Tax season peak loads", "ATO portal connectivity", "Multi-client data isolation", "Remote staff security"],
    solutions: ["Scalable cloud infrastructure", "Secure ATO & SBR connectivity", "Client data segregation", "Zero-trust remote access"],
  },
  {
    icon: Scale,
    title: "Legal & Professional Services",
    description: "Secure, confidential IT for law firms and professional services. Matter management integration, secure document handling, and privilege-compliant communications.",
    challenges: ["Legal privilege protection", "Document management systems", "Court filing systems", "Client confidentiality"],
    solutions: ["Encrypted communications", "DMS integration (LEAP, Actionstep)", "Secure file sharing & e-signing", "Information barriers & access control"],
  },
  {
    icon: GraduationCap,
    title: "Education & Training",
    description: "IT solutions for schools, RTOs, and training organisations. Student management systems, classroom technology, and secure learning environments.",
    challenges: ["Student data protection", "Classroom technology management", "Remote learning infrastructure", "Content filtering & safety"],
    solutions: ["Student management system support", "Interactive display & AV setup", "LMS deployment & support", "Web filtering & parental controls"],
  },
  {
    icon: HardHat,
    title: "Construction & Trades",
    description: "Rugged, reliable IT for construction companies and trade businesses. Mobile workforce solutions, project management tools, and site connectivity.",
    challenges: ["Remote site connectivity", "Mobile workforce management", "Project management tools", "Harsh environment hardware"],
    solutions: ["4G/5G site connectivity", "Mobile device management", "Cloud-based project tools", "Rugged hardware procurement"],
  },
  {
    icon: ShoppingBag,
    title: "Retail & Hospitality",
    description: "Point-of-sale systems, inventory management, and reliable connectivity for Perth retail stores, restaurants, and hospitality venues.",
    challenges: ["POS system reliability", "Guest WiFi & network security", "Inventory management", "Multi-location management"],
    solutions: ["POS setup & support", "Secure guest WiFi deployment", "Cloud inventory integration", "Centralised multi-site management"],
  },
  {
    icon: Utensils,
    title: "Food & Beverage",
    description: "Technology solutions for cafes, restaurants, breweries, and food production. Online ordering integration, kitchen display systems, and reliable connectivity.",
    challenges: ["Online ordering platforms", "Kitchen display systems", "Payment terminal reliability", "Staff scheduling tools"],
    solutions: ["POS & online ordering integration", "KDS setup & configuration", "Payment system support", "Cloud-based rostering tools"],
  },
  {
    icon: Truck,
    title: "Transport & Logistics",
    description: "Fleet management, GPS tracking, and warehouse technology for transport and logistics companies operating across Western Australia.",
    challenges: ["Fleet tracking & telematics", "Warehouse management systems", "Remote driver connectivity", "Compliance & chain of responsibility"],
    solutions: ["GPS & fleet management setup", "WMS integration & support", "Mobile connectivity solutions", "Digital compliance tools"],
  },
  {
    icon: Factory,
    title: "Manufacturing & Mining Services",
    description: "Industrial IT for Perth's manufacturing and mining services sector. SCADA connectivity, rugged environments, and operational technology security.",
    challenges: ["OT/IT convergence security", "Remote site management", "SCADA & industrial systems", "Harsh environment hardware"],
    solutions: ["OT network segmentation", "Remote monitoring & management", "Industrial system support", "Ruggedised hardware solutions"],
  },
  {
    icon: Landmark,
    title: "Government & Not-for-Profit",
    description: "Compliant, secure IT for local government bodies and NFPs. Grant-friendly pricing, Essential Eight compliance, and transparent reporting.",
    challenges: ["Government compliance standards", "Budget constraints", "Data sovereignty requirements", "Accessibility obligations"],
    solutions: ["Essential Eight compliance", "Flexible NFP pricing", "Australian-hosted solutions", "Accessibility auditing & support"],
  },
  {
    icon: Home,
    title: "Real Estate & Property",
    description: "IT support for real estate agencies and property management firms. CRM integration, mobile agent solutions, and secure tenant data management.",
    challenges: ["CRM & listing platform integration", "Mobile agent connectivity", "Tenant data protection", "Multi-office synchronisation"],
    solutions: ["CRM setup & integration", "Mobile device management", "Secure data handling", "Cloud-based multi-office tools"],
  },
  {
    icon: Leaf,
    title: "Agriculture & Rural",
    description: "Technology solutions for farms, agribusinesses, and rural enterprises. Connectivity in remote areas, precision agriculture tools, and reliable remote support.",
    challenges: ["Limited connectivity options", "Remote equipment monitoring", "Weather & environmental sensors", "Distance from metro support"],
    solutions: ["Satellite & 4G connectivity", "IoT sensor deployment", "Remote monitoring solutions", "Scheduled regional site visits"],
  },
  {
    icon: Briefcase,
    title: "Startups & New Businesses",
    description: "Get your new business set up right from day one. We handle everything — domain, email, phones, devices, and security — so you can focus on growing.",
    challenges: ["Setting up from scratch", "Budget-conscious decisions", "Scaling as you grow", "Getting the basics right"],
    solutions: ["Full new business IT setup", "Cost-effective cloud-first approach", "Scalable infrastructure planning", "One-stop-shop onboarding"],
  },
];

interface Industry {
  icon: any;
  title: string;
  description: string;
  challenges: string[];
  solutions: string[];
  link?: string;
}

function IndustryCard({ industry }: { industry: Industry }) {
  const content = (
    <>
      <industry.icon className="w-9 h-9 text-teal mb-4 group-hover:scale-110 transition-transform duration-300" />
      <h3 className="font-display font-semibold text-lg text-white mb-2">{industry.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-5">{industry.description}</p>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h4 className="text-[11px] uppercase tracking-wider text-foreground/50 font-semibold mb-2">Challenges</h4>
          <ul className="space-y-1.5">
            {industry.challenges.map((c, ci) => (
              <li key={ci} className="text-xs text-foreground/60 flex items-start gap-1.5">
                <span className="text-red-400/70 mt-0.5">•</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-[11px] uppercase tracking-wider text-foreground/50 font-semibold mb-2">Our Solutions</h4>
          <ul className="space-y-1.5">
            {industry.solutions.map((s, si) => (
              <li key={si} className="text-xs text-foreground/60 flex items-start gap-1.5">
                <span className="text-teal mt-0.5">•</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {industry.link && (
        <div className="mt-5 flex items-center gap-1 text-teal text-sm font-medium">
          Learn more <ArrowRight className="w-3 h-3" />
        </div>
      )}
    </>
  );

  if (industry.link) {
    return (
      <Link
        href={industry.link}
        className="group bg-card border border-border rounded-xl p-7 hover:border-teal/40 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 block"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="group bg-card border border-border rounded-xl p-7 hover:border-teal/40 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1">
      {content}
    </div>
  );
}

export default function Industries() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SEO
        title="Industries"
        description="Industry-specific IT solutions for healthcare, financial services, legal, construction, and more. Compliance-ready managed IT support in Perth."
        canonical="/industries"
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative">
        <NetworkPulseBackground className="opacity-40" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
              IT support tailored to your industry.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Regulated industries need more than generic IT support. We deliver managed IT services Perth businesses can rely on — tailored to the compliance, security, and software requirements of your sector.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, i) => (
              <IndustryCard key={i} industry={industry} />
            ))}
          </div>
        </div>
      </section>

      {/* Not sure section */}
      <section className="py-16 bg-navy-surface/30 border-y border-border">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-bold text-2xl text-white mb-4">
              Don't see your industry?
            </h2>
            <p className="text-muted-foreground mb-8">
              Every Perth business gets the same level of care regardless of sector. Book a free IT assessment and we'll review your setup, security, and compliance obligations — then give you a clear plan tailored to your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
        </div>
      </section>

      <Footer />
    </div>
  );
}
