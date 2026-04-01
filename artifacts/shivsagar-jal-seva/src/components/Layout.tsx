import { Link, useLocation } from "wouter";
import { ReactNode, useState, useEffect } from "react";
import { Phone, Menu, X, Droplets } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans relative">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-primary shadow-lg py-3"
            : "bg-primary/95 backdrop-blur-sm py-4 border-b border-white/10"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50" data-testid="link-home">
            <div className="bg-secondary text-white p-2 rounded-lg">
              <Droplets size={24} className="animate-pulse" />
            </div>
            <div>
              <h1 className="font-bold text-xl md:text-2xl text-white leading-tight font-serif tracking-tight">
                Shivsagar Jal Seva
              </h1>
              <p className="text-xs text-white/70 font-medium uppercase tracking-wider hidden sm:block">
                Nashik's Trusted Water Supply
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`text-sm font-semibold transition-colors hover:text-secondary ${
                      location === link.href
                        ? "text-secondary"
                        : "text-white/80"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="tel:9881883141"
              data-testid="link-call-nav"
              className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-5 py-2.5 rounded-full font-bold transition-transform hover:scale-105 shadow-md"
            >
              <Phone size={18} />
              <span>098818 83141</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden z-50 text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <div
          className={`fixed inset-0 bg-primary z-40 transition-transform duration-300 ease-in-out transform flex flex-col pt-24 px-6 ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          } md:hidden`}
        >
          <ul className="flex flex-col gap-6 text-xl">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block font-bold ${
                    location === link.href ? "text-secondary" : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pb-12">
            <p className="text-sm text-white/70 mb-4 font-medium uppercase tracking-wide">
              24/7 Emergency Service
            </p>
            <a
              href="tel:9881883141"
              className="flex items-center justify-center gap-3 w-full bg-accent hover:bg-accent/90 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg transition-colors"
            >
              <Phone size={24} />
              <span>Call Now: 098818 83141</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-[80px] md:pt-[90px]">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-white pt-16 pb-24 md:pb-8 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-white/10 text-white p-2 rounded-lg">
                  <Droplets size={24} />
                </div>
                <h2 className="font-bold text-2xl font-serif tracking-tight">Shivsagar Jal Seva</h2>
              </div>
              <p className="text-white/70 mb-6 leading-relaxed max-w-sm">
                Nashik's most reliable 24/7 water tanker supply service. Delivering fresh, clean water for residential, commercial, and construction needs at affordable rates.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Quick Links</h3>
              <ul className="flex flex-col gap-3 text-white/70">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-secondary transition-colors flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Contact Us</h3>
              <ul className="flex flex-col gap-4 text-white/70">
                <li className="flex items-start gap-3">
                  <Phone size={20} className="text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">24/7 Helpline</p>
                    <a href="tel:9881883141" className="hover:text-secondary transition-colors text-xl font-bold block mt-1">098818 83141</a>
                  </div>
                </li>
                <li className="flex items-start gap-3 mt-2">
                  <div className="w-5 h-5 rounded-full border-2 border-secondary flex items-center justify-center mt-1 flex-shrink-0">
                    <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-medium text-white">Location</p>
                    <p>Trimbak Road, Nashik, Maharashtra</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
            <p>&copy; {new Date().getFullYear()} Shivsagar Jal Seva. All rights reserved.</p>
            <p>Designed for reliability in Nashik.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919881883141"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-[80px] md:bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform hover:shadow-2xl flex items-center justify-center animate-bounce duration-300"
        aria-label="Chat on WhatsApp"
        data-testid="link-whatsapp-float"
      >
        <SiWhatsapp size={32} />
      </a>

      {/* Mobile Sticky Call Button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-white border-t border-gray-200 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] md:hidden">
        <a
          href="tel:9881883141"
          className="flex items-center justify-center gap-2 w-full bg-accent text-white py-3.5 rounded-lg font-bold text-lg active:bg-accent/90"
          data-testid="link-call-mobile-sticky"
        >
          <Phone size={20} className="animate-pulse" />
          <span>Call Now: 098818 83141</span>
        </a>
      </div>
    </div>
  );
}