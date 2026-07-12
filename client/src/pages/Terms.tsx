import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Scale, ArrowUp } from "lucide-react";

export default function Terms() {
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
            <Scale className="w-8 h-8 text-teal" />
            <span className="text-sm font-medium text-teal uppercase tracking-wider">Legal</span>
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Terms of Service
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
                These Terms of Service ("Terms") govern your use of the services provided by Kinnex IT Group Pty Ltd (ABN 69 695 934 742) ("we", "us", "our", "Kinnex IT Group"). By engaging our services or using our website, you agree to be bound by these Terms.
              </p>
            </div>

            {/* Section 1 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">1. Services</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                Kinnex IT Group provides managed IT support, cybersecurity, 3CX phone systems, network infrastructure, cloud solutions, and related technology services to small and medium businesses. The specific scope of services will be outlined in your Service Agreement or Statement of Work.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                We reserve the right to modify, suspend, or discontinue any service with reasonable notice. Changes to ongoing service agreements will be communicated in writing at least 30 days in advance.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">2. Service Agreements</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">All managed service engagements are governed by a separate Service Agreement that specifies:</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Scope of services and service level targets (SLAs)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Monthly or annual fees and payment terms</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Contract duration and renewal conditions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Response time commitments and escalation procedures</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Termination clauses and exit procedures</span>
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">3. Client Responsibilities</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">As a client, you agree to:</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Provide accurate and complete information about your IT environment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Grant reasonable access to systems, premises, and personnel as required</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Maintain valid software licences for all systems under our management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Notify us promptly of any security incidents or system changes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Pay invoices within the agreed payment terms (typically 14 days)</span>
                </li>
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">4. Payment Terms</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                Managed service fees are billed monthly in advance. Ad-hoc or project work is billed upon completion or at agreed milestones. All prices are in Australian Dollars (AUD) and exclusive of GST unless stated otherwise.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Late payments may incur interest at 2% per month on the outstanding balance. We reserve the right to suspend services if payment is overdue by more than 30 days, following written notice.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">5. Intellectual Property</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                All intellectual property rights in our tools, scripts, documentation, and methodologies remain the property of Kinnex IT Group. Client data and pre-existing materials remain the property of the client.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Any custom solutions developed specifically for a client under a paid engagement are owned by the client upon full payment, unless otherwise specified in the Service Agreement.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">6. Limitation of Liability</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                To the maximum extent permitted by law, Kinnex IT Group's total liability for any claim arising from or related to our services is limited to the fees paid by you in the 12 months preceding the claim.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                We are not liable for indirect, incidental, special, or consequential damages, including loss of profits, data, or business opportunities, except where such exclusion is prohibited by the Australian Consumer Law.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">7. Confidentiality</h2>
              <p className="text-foreground/80 leading-relaxed">
                Both parties agree to keep confidential any proprietary or sensitive information disclosed during the service engagement. This obligation survives termination of the agreement and extends to all employees, contractors, and agents of both parties. Confidential information does not include information that is publicly available or independently developed.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">8. Acceptable Use</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">You agree not to use our services to:</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Engage in any unlawful, fraudulent, or harmful activity</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Distribute malware, spam, or other malicious content</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Attempt to gain unauthorised access to systems or networks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal mt-1.5">•</span>
                  <span>Violate any applicable laws, regulations, or third-party rights</span>
                </li>
              </ul>
            </div>

            {/* Section 9 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">9. Termination</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                Either party may terminate a managed service agreement by providing 30 days' written notice. We may terminate immediately if you breach these Terms or your Service Agreement and fail to remedy the breach within 14 days of written notice.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Upon termination, we will provide reasonable assistance to transition your services to another provider, including exporting data and documentation. Transition assistance may be charged at our standard hourly rate.
              </p>
            </div>

            {/* Section 10 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">10. Dispute Resolution</h2>
              <p className="text-foreground/80 leading-relaxed">
                Any disputes arising from these Terms will be governed by the laws of Western Australia. Both parties agree to attempt resolution through good-faith negotiation before pursuing formal proceedings. If negotiation fails, disputes will be submitted to mediation before the Resolution Institute (Perth) prior to any court action.
              </p>
            </div>

            {/* Section 11 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">11. Changes to These Terms</h2>
              <p className="text-foreground/80 leading-relaxed">
                We may update these Terms from time to time. Material changes will be communicated to active clients via email at least 14 days before taking effect. Continued use of our services after changes take effect constitutes acceptance of the updated Terms.
              </p>
            </div>

            {/* Section 12 */}
            <div>
              <h2 className="text-2xl font-display font-semibold text-white mb-4">12. Contact</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                For questions about these Terms, please contact us:
              </p>
              <div className="bg-card border border-border/50 rounded-lg p-6 space-y-2">
                <p className="text-foreground font-medium">Kinnex IT Group Pty Ltd</p>
                <p className="text-foreground/80">Email: <a href="mailto:hello@kinnexitgroup.com.au" className="text-teal hover:underline">hello@kinnexitgroup.com.au</a></p>
                <p className="text-foreground/80">Phone: <a href="tel:1300744908" className="text-teal hover:underline">1300 744 908</a></p>
                <p className="text-foreground/80">Address: Perth, Western Australia</p>
              </div>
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
