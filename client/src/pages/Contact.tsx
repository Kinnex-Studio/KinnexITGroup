import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll be in touch within 24 hours.");
    setFormData({ name: "", email: "", phone: "", company: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative">
        <NetworkPulseBackground className="opacity-40" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
              Let's talk about your IT
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you need a full managed service or just want to chat about a specific problem — we're here. No obligation, no sales pressure.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="pb-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground/80 mb-2 block">Name *</label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="bg-card border-border"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground/80 mb-2 block">Company</label>
                    <Input
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Company name"
                      className="bg-card border-border"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground/80 mb-2 block">Email *</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com.au"
                      className="bg-card border-border"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground/80 mb-2 block">Phone</label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="04XX XXX XXX"
                      className="bg-card border-border"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-2 block">How can we help? *</label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your current IT setup, what's working, what's not, and what you're looking for..."
                    className="bg-card border-border min-h-[150px]"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-teal text-navy-deep font-semibold hover:bg-teal/90 active:scale-[0.97] transition-all"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-card border border-border rounded-lg p-8 space-y-6">
                <h3 className="font-display font-semibold text-lg text-white">Contact Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-teal" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <a href="tel:1300744908" className="text-white font-medium hover:text-teal transition-colors">1300 744 908</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-teal" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a href="mailto:hello@kinnexitgroup.com.au" className="text-white font-medium hover:text-teal transition-colors">hello@kinnexitgroup.com.au</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-teal mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="text-white font-medium">Perth, Western Australia</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-teal" />
                    <div>
                      <p className="text-sm text-muted-foreground">Business Hours</p>
                      <p className="text-white font-medium">Mon-Fri 8am - 5:30pm AWST</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-teal/30 rounded-lg p-8">
                <h3 className="font-display font-semibold text-lg text-white mb-3">Emergency Support</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Existing managed clients have 24/7 access to our emergency support line for critical issues.
                </p>
                <p className="text-teal font-medium text-sm">
                  Managed clients: Check your welcome pack for the emergency number.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
