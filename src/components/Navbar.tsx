import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface NavbarProps {
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-forest-deep/95 backdrop-blur-md py-3.5 shadow-xl border-b border-gold/20'
          : 'bg-gradient-to-b from-forest-deep/90 via-forest-deep/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Left: Brand Logo & Wordmark */}
          <a
            href="#home"
            className="group flex items-center space-x-3 text-white transition-opacity hover:opacity-90"
            aria-label="OMEGA SPA Home"
          >
            <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center bg-forest-dark/70 shadow-sm group-hover:border-gold transition-colors">
              <Sparkles className="w-5 h-5 text-gold animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl tracking-[0.2em] font-semibold uppercase text-ivory leading-tight">
                OMEGA <span className="text-gold">SPA</span>
              </span>
              <span className="text-[9px] tracking-[0.35em] uppercase text-gold-light/90 font-medium">
                Luxury Sanctuary • Delhi
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs uppercase tracking-[0.2em] font-medium text-ivory/85 hover:text-gold transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.15em] font-medium text-ivory hover:text-gold px-3.5 py-2 rounded-full border border-ivory/20 hover:border-gold/60 transition-all duration-300"
              aria-label={`Call OMEGA SPA at ${BUSINESS_INFO.displayPhone}`}
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>Call Now</span>
            </a>

            <button
              onClick={onBookClick}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.18em] font-semibold text-forest-deep bg-gold hover:bg-gold-light active:bg-gold-dark px-5 py-2.5 rounded-full shadow-gold-glow transition-all duration-300 hover:scale-[1.02]"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              onClick={onBookClick}
              className="text-[11px] uppercase tracking-wider font-semibold text-forest-deep bg-gold px-3 py-1.5 rounded-full"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-ivory hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden fixed inset-x-0 top-[60px] bg-forest-deep/98 backdrop-blur-xl border-b border-gold/30 shadow-2xl transition-all duration-300 px-6 py-8 flex flex-col space-y-5 animate-in slide-in-from-top">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm uppercase tracking-[0.22em] font-medium text-ivory/90 hover:text-gold py-1 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 flex flex-col space-y-3">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center justify-center space-x-2 text-xs uppercase tracking-widest font-medium text-ivory py-3 rounded-full border border-gold/40 hover:bg-gold/10"
            >
              <Phone className="w-4 h-4 text-gold" />
              <span>Direct Call: {BUSINESS_INFO.displayPhone}</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="flex items-center justify-center space-x-2 text-xs uppercase tracking-widest font-semibold text-forest-deep bg-gold py-3 rounded-full shadow-gold-glow"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve Appointment</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
