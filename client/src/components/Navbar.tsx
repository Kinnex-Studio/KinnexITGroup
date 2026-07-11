import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/industries", label: "Industries" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-deep/95 backdrop-blur-xl border-b border-border shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/manus-storage/kinnex_icon_transparent_51b80186.png"
            alt="Kinnex IT Group"
            className="h-10 md:h-12 w-auto"
          />
          <span className="text-xl md:text-2xl font-bold tracking-tight text-white">
            KINNEX <span className="font-light text-muted-foreground">IT GROUP</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 hover:text-teal ${
                location === link.href ? "text-teal" : "text-foreground/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button
            className="bg-teal text-navy-deep font-semibold hover:bg-teal/90 transition-all duration-200 active:scale-[0.97]"
            asChild
          >
            <Link href="/contact">
              <Phone className="w-4 h-4 mr-2" />
              Talk to Us
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-navy-deep/98 backdrop-blur-xl border-t border-border">
          <div className="container py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base font-medium py-2 transition-colors ${
                  location === link.href ? "text-teal" : "text-foreground/80"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button
              className="bg-teal text-navy-deep font-semibold mt-2 w-full"
              asChild
            >
              <Link href="/contact" onClick={() => setMobileOpen(false)}>
                <Phone className="w-4 h-4 mr-2" />
                Talk to Us
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
