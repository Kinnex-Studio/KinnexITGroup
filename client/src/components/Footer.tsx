import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-deep border-t border-border">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <img
              src="/images/kinnex-icon-white.png"
              alt="Kinnex IT Group"
              className="h-10 w-auto mb-4"
            />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your one-stop managed IT partner. Keeping Perth businesses connected, secure, and growing since 2006.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/services" className="hover:text-teal transition-colors">Managed IT Support</Link></li>
              <li><Link href="/services" className="hover:text-teal transition-colors">Cybersecurity</Link></li>
              <li><Link href="/services" className="hover:text-teal transition-colors">3CX Phone Systems</Link></li>
              <li><Link href="/services" className="hover:text-teal transition-colors">Network & WiFi</Link></li>
              <li><Link href="/services" className="hover:text-teal transition-colors">Cloud Solutions</Link></li>
              <li>
                <a href="https://kinnexstudio.com.au" target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">
                  Web & Software Dev →
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-teal transition-colors">About Us</Link></li>
              <li><Link href="/pricing" className="hover:text-teal transition-colors">Pricing</Link></li>
              <li><Link href="/contact" className="hover:text-teal transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-teal mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal" />
                <a href="tel:1300744908" className="hover:text-teal transition-colors">1300 744 908</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal" />
                <a href="mailto:hello@kinnexitgroup.com.au" className="hover:text-teal transition-colors">hello@kinnexitgroup.com.au</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal mt-0.5" />
                <span>Perth, Western Australia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Kinnex IT Group. ABN 69 695 934 742. All rights reserved.
        </p>
         <div className="flex items-center gap-4 text-xs text-muted-foreground">
           <Link href="/privacy" className="hover:text-teal transition-colors">Privacy Policy</Link>
           <span className="text-border">|</span>
           <Link href="/terms" className="hover:text-teal transition-colors">Terms of Service</Link>
           <span className="text-border">|</span>
           <span>Part of the Kinnex Group of Companies</span>
         </div>
      </div>
      </div>
    </footer>
  );
}
