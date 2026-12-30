import React from 'react';
import {
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUp,
  Navigation,
  MessageCircle
} from 'lucide-react';

import { BUSINESS_INFO } from '../data/business';
import { SERVICES_DATA } from '../data/services';
import { createWhatsAppInquiryUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="bg-forest-deep text-ivory/80 pt-20 pb-12 border-t border-gold/30 relative"
      aria-label="OMEGA SPA website footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-gold/20">

          {/* Brand & Business Information */}
          <div className="lg:col-span-4 flex flex-col space-y-5">

            <div className="flex items-center space-x-3">

              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center bg-forest-dark">
                <Sparkles
                  className="w-5 h-5 text-gold"
                  aria-hidden="true"
                />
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

            {/* Local SEO Business Description */}
            <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed font-light">
              OMEGA SPA is a premium massage and wellness centre
              located near Bikaner, Lajpat Nagar, South Delhi.
              Explore full body massage, deep tissue massage,
              aroma therapy, couples massage, Jacuzzi and
              relaxation treatments in a comfortable and
              welcoming environment.
            </p>

            {/* Quick Contact Links */}
            <div className="flex items-center space-x-3 pt-2">

              <a
                href={createWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-forest-dark border border-gold/30 hover:border-gold text-gold flex items-center justify-center transition-colors hover:scale-105"
                title="Connect with OMEGA SPA on WhatsApp"
                aria-label="Contact OMEGA SPA on WhatsApp"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#25D366]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-9 h-9 rounded-full bg-forest-dark border border-gold/30 hover:border-gold text-gold flex items-center justify-center transition-colors hover:scale-105"
                title="Call OMEGA SPA"
                aria-label={`Call OMEGA SPA at ${BUSINESS_INFO.displayPhone}`}
              >
                <Phone
                  className="w-4 h-4"
                  aria-hidden="true"
                />
              </a>

              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-forest-dark border border-gold/30 hover:border-gold text-gold flex items-center justify-center transition-colors hover:scale-105"
                title="Get directions to OMEGA SPA"
                aria-label="Get directions to OMEGA SPA in Lajpat Nagar"
              >
                <Navigation
                  className="w-4 h-4"
                  aria-hidden="true"
                />
              </a>

            </div>
          </div>

          {/* Website Navigation */}
          <nav
            className="lg:col-span-2"
            aria-labelledby="footer-navigation-heading"
          >

            <h2
              id="footer-navigation-heading"
              className="font-serif text-base text-ivory font-semibold uppercase tracking-wider mb-4 border-b border-gold/30 pb-2"
            >
              Explore
            </h2>

            <ul className="space-y-2.5 text-xs tracking-wider uppercase font-medium">

              <li>
                <a
                  href="#home"
                  className="hover:text-gold transition-colors"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover:text-gold transition-colors"
                >
                  About Our Spa
                </a>
              </li>

              <li>
                <a
                  href="#treatments"
                  className="hover:text-gold transition-colors"
                >
                  Massage Services
                </a>
              </li>

              <li>
                <a
                  href="#experience"
                  className="hover:text-gold transition-colors"
                >
                  Spa Experience
                </a>
              </li>

              <li>
                <a
                  href="#gallery"
                  className="hover:text-gold transition-colors"
                >
                  Spa Gallery
                </a>
              </li>

              <li>
                <a
                  href="#reviews"
                  className="hover:text-gold transition-colors"
                >
                  Guest Reviews
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-gold transition-colors"
                >
                  Contact & Location
                </a>
              </li>

              <li>
                <a
                  href="#booking"
                  className="hover:text-gold transition-colors text-gold"
                >
                  Book Appointment
                </a>
              </li>

            </ul>
          </nav>

          {/* Massage Services */}
          <nav
            className="lg:col-span-3"
            aria-labelledby="footer-services-heading"
          >

            <h2
              id="footer-services-heading"
              className="font-serif text-base text-ivory font-semibold uppercase tracking-wider mb-4 border-b border-gold/30 pb-2"
            >
              Popular Massage Therapies
            </h2>

            <ul className="space-y-2 text-xs font-light text-ivory/80">

              {SERVICES_DATA.slice(0, 6).map((service) => (
                <li
                  key={service.id}
                  className="flex items-center justify-between"
                >

                  <a
                    href="#treatments"
                    className="hover:text-gold transition-colors"
                    aria-label={`Explore massage services including ${service.name}`}
                  >
                    {service.name}
                  </a>

                  <span className="text-[10px] text-gold-light/70 font-mono">
                    {service.priceOptions[0]?.price}
                  </span>

                </li>
              ))}

            </ul>

            <a
              href="#treatments"
              className="inline-block mt-4 text-xs font-medium text-gold hover:text-white transition-colors"
            >
              View All Massage Services
            </a>

          </nav>

          {/* Business Contact Information */}
          <div className="lg:col-span-3 space-y-3.5 text-xs font-light">

            <h2 className="font-serif text-base text-ivory font-semibold uppercase tracking-wider mb-4 border-b border-gold/30 pb-2">
              Spa Contact Details
            </h2>

            {/* Address */}
            <div className="flex items-start space-x-3 text-ivory/80">

              <MapPin
                className="w-4 h-4 text-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />

              <address className="not-italic">

                <span className="block font-medium mb-1">
                  {BUSINESS_INFO.businessName}
                </span>

                <span>
                  {BUSINESS_INFO.address}
                </span>

              </address>

            </div>

            {/* Phone */}
            <div className="flex items-center space-x-3 text-ivory/80">

              <Phone
                className="w-4 h-4 text-gold shrink-0"
                aria-hidden="true"
              />

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="hover:text-gold transition-colors font-medium"
                aria-label={`Call OMEGA SPA at ${BUSINESS_INFO.displayPhone}`}
              >
                {BUSINESS_INFO.displayPhone}
              </a>

            </div>

            {/* Email */}
            <div className="flex items-center space-x-3 text-ivory/80">

              <Mail
                className="w-4 h-4 text-gold shrink-0"
                aria-hidden="true"
              />

              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="hover:text-gold transition-colors break-all"
                aria-label={`Email OMEGA SPA at ${BUSINESS_INFO.email}`}
              >
                {BUSINESS_INFO.email}
              </a>

            </div>

            {/* Opening Hours */}
            <div className="flex items-start space-x-3 text-ivory/80">

              <Clock
                className="w-4 h-4 text-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />

              <div>

                <span>
                  {BUSINESS_INFO.openingHours}
                </span>

                <span className="block text-[11px] text-gold-light mt-0.5">
                  Open Mon through Sun
                </span>

              </div>
            </div>

            {/* Google Maps Directions */}
            <a
              href={BUSINESS_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-gold hover:text-white transition-colors font-medium"
            >

              <Navigation
                className="w-3.5 h-3.5"
                aria-hidden="true"
              />

              <span>Get Directions on Google Maps</span>

            </a>

          </div>

        </div>

        {/* Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/60 gap-4">

          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.businessName}.
            All Rights Reserved. Luxury Massage & Wellness
            Sanctuary in Lajpat Nagar, New Delhi.
          </p>

          <div className="flex items-center space-x-6">

            <span className="text-[11px] tracking-wider uppercase text-gold-light/60">
              Designed with Luxury Precision
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-gold hover:text-white transition-colors"
              aria-label="Back to top of the website"
            >

              <span>Back to Top</span>

              <ArrowUp
                className="w-3.5 h-3.5"
                aria-hidden="true"
              />

            </button>

          </div>
        </div>

      </div>
    </footer>
  );
};