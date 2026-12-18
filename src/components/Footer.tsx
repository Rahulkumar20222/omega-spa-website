import React from 'react';
import { Sparkles, MapPin, Phone, Mail, Clock, ArrowUp, Navigation, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SERVICES_DATA } from '../data/services';
import { createWhatsAppInquiryUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-deep text-ivory/80 pt-20 pb-12 border-t border-gold/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-gold/20">
          
          {/* Brand & Mission (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center bg-forest-dark">
                <Sparkles className="w-5 h-5 text-gold" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.2em] font-semibold uppercase text-ivory leading-tight">
                  OMEGA <span className="text-gold">SPA</span>
                </span>
                <span className="text-[9px] tracking-[0.35em] uppercase text-gold-light/90 font-medium">
                  Luxury Sanctuary • Delhi
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed font-light">
              A serene oasis for restorative body therapy, traditional Turkish hammam steam, and hydrotherapy located near Bikaner, Lajpat Nagar, South Delhi. Dedicated to unhurried relaxation, hygiene, and attentive care.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={createWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-forest-dark border border-gold/30 hover:border-gold text-gold flex items-center justify-center transition-colors hover:scale-105"
                title="Connect on WhatsApp"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-9 h-9 rounded-full bg-forest-dark border border-gold/30 hover:border-gold text-gold flex items-center justify-center transition-colors hover:scale-105"
                title="Call Phone"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-forest-dark border border-gold/30 hover:border-gold text-gold flex items-center justify-center transition-colors hover:scale-105"
                title="View Directions on Google Maps"
                aria-label="Google Maps"
              >
                <Navigation className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-base text-ivory font-semibold uppercase tracking-wider mb-4 border-b border-gold/30 pb-2">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase font-medium">
              <li>
                <a href="#home" className="hover:text-gold transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-gold transition-colors">About Us</a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-gold transition-colors">Treatments</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-gold transition-colors">Experience</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-gold transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-gold transition-colors">Guest Reviews</a>
              </li>
              <li>
                <a href="#booking" className="hover:text-gold transition-colors text-gold">Book Appointment</a>
              </li>
            </ul>
          </div>

          {/* Popular Treatments (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-base text-ivory font-semibold uppercase tracking-wider mb-4 border-b border-gold/30 pb-2">
              Popular Therapies
            </h4>
            <ul className="space-y-2 text-xs font-light text-ivory/80">
              {SERVICES_DATA.slice(0, 6).map((service) => (
                <li key={service.id} className="flex items-center justify-between">
                  <a href="#treatments" className="hover:text-gold transition-colors">
                    {service.name}
                  </a>
                  <span className="text-[10px] text-gold-light/70 font-mono">
                    {service.priceOptions[0]?.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5 text-xs font-light">
            <h4 className="font-serif text-base text-ivory font-semibold uppercase tracking-wider mb-4 border-b border-gold/30 pb-2">
              Sanctuary Details
            </h4>
            
            <div className="flex items-start space-x-3 text-ivory/80">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.address}</span>
            </div>

            <div className="flex items-center space-x-3 text-ivory/80">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-gold transition-colors font-medium">
                {BUSINESS_INFO.displayPhone}
              </a>
            </div>

            <div className="flex items-center space-x-3 text-ivory/80">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-gold transition-colors break-all">
                {BUSINESS_INFO.email}
              </a>
            </div>

            <div className="flex items-start space-x-3 text-ivory/80">
              <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div>
                <span>{BUSINESS_INFO.openingHours}</span>
                <span className="block text-[11px] text-gold-light mt-0.5">Open Mon through Sun</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/60 gap-4">
          <p>
            © {new Date().getFullYear()} OMEGA SPA. All Rights Reserved. Luxury Massage & Wellness Sanctuary in Lajpat Nagar, New Delhi.
          </p>

          <div className="flex items-center space-x-6">
            <span className="text-[11px] tracking-wider uppercase text-gold-light/60">
              Designed with Luxury Precision
            </span>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-gold hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
