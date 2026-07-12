import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, ArrowUp } from "lucide-react";

export default function Privacy() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 border-b border-border/30">
        <div className="container max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-teal" />
            <span className="text-sm font-medium text-teal uppercase tracking-wider">Legal</span>
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground text-lg">
            Last updated: July 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <div className="prose prose-invert prose-lg max-w-none space-y-10">

            {/* Introduction */}
            <div>
              <p className="text-foreground/80 leading-relaxed">
                Kinnex IT Group Pty Ltd (ABN 69 695 934 742) ("we", "us", "our") is committed to protecting the privacy of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or communicate with us.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                We comply with the Australian Privacy Principles (APPs) contained in the <em>Privacy Act 1988</em> (Cth) and applicable state and territory legislation.
              </p>
            </div>

            {/* Section 1 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">1. Information We Collect</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">We may collect the following types of personal information:</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span><strong className="text-foreground">Identity information:</strong> Name, job title, company name</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span><strong className="text-foreground">Contact information:</strong> Email address, phone number, business address</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span><strong className="text-foreground">Technical information:</strong> IP address, browser type, device information, pages visited</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span><strong className="text-foreground">Service information:</strong> Details about your IT environment, support requests, and service preferences</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span><strong className="text-foreground">Uploaded files:</strong> Screenshots, documents, or other files you attach when contacting us</span>
                </li>
              </ul>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">2. How We Collect Information</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">We collect personal information through:</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Our website contact form and enquiry submissions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Phone calls and email correspondence</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Service agreements and contracts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Cookies and website analytics (see Section 7)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Third-party referrals and publicly available sources</span>
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">3. How We Use Your Information</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">We use your personal information to:</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Respond to your enquiries and provide IT support services</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Deliver, manage, and improve our managed IT services</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Send service updates, maintenance notifications, and security alerts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Process billing and maintain accurate records</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Comply with legal obligations and protect our legitimate interests</span>
                </li>
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">4. Disclosure of Information</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                We do not sell, rent, or trade your personal information. We may disclose your information to:
              </p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Our trusted technology partners and service providers (e.g., Microsoft, 3CX) who assist in delivering our services</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Professional advisors (accountants, lawyers) as required</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Government authorities when required by law or regulation</span>
                </li>
              </ul>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">5. Data Security</h2>
              <p className="text-foreground/80 leading-relaxed">
                We take reasonable steps to protect your personal information from misuse, interference, loss, unauthorised access, modification, or disclosure. Our security measures include encrypted communications (TLS/SSL), access controls, regular security audits, and staff training on data handling procedures.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">6. Data Retention</h2>
              <p className="text-foreground/80 leading-relaxed">
                We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected, or as required by law. Contact form submissions are retained for up to 12 months unless a service agreement is established. Client records are retained for 7 years after the end of the service relationship.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">7. Cookies & Analytics</h2>
              <p className="text-foreground/80 leading-relaxed">
                Our website uses cookies and similar technologies to improve your browsing experience and analyse site traffic. We use Google reCAPTCHA to protect our forms from spam. By using our website, you consent to the use of cookies in accordance with this policy. You can manage cookie preferences through your browser settings.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">8. Your Rights</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">Under the Australian Privacy Principles, you have the right to:</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Access the personal information we hold about you</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Request correction of inaccurate or outdated information</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Request deletion of your personal information (subject to legal obligations)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Opt out of marketing communications at any time</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Lodge a complaint with the Office of the Australian Information Commissioner (OAIC)</span>
                </li>
              </ul>
            </div>

            {/* Section 9 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">9. Contact Us</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                If you have questions about this Privacy Policy or wish to exercise your rights, please contact our Privacy Officer:
              </p>
              <div className="bg-card border border-border/50 rounded-lg p-6 space-y-2">
                <p className="text-foreground font-medium">Kinnex IT Group Pty Ltd</p>
                <p className="text-foreground/80">Email: <a href="mailto:privacy@kinnexitgroup.com.au" className="text-teal hover:underline">privacy@kinnexitgroup.com.au</a></p>
                <p className="text-foreground/80">Phone: <a href="tel:1300744908" className="text-teal hover:underline">1300 744 908</a></p>
                <p className="text-foreground/80">Address: Perth, Western Australia</p>
              </div>
            </div>

            {/* Section 10 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">10. Changes to This Policy</h2>
              <p className="text-foreground/80 leading-relaxed">
                We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last updated" date. We encourage you to review this policy periodically.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 p-3 bg-teal text-navy-deep rounded-full shadow-lg hover:bg-teal/90 transition-all duration-200 active:scale-95 z-50"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <Footer />
    </div>
  );
}
