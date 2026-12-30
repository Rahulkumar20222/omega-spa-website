import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  MessageCircle,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

import { BUSINESS_INFO } from '../data/business';
import { createWhatsAppInquiryUrl } from '../utils/whatsapp';

export const Location: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 sm:py-32 bg-ivory text-charcoal relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <div className="inline-flex items-center space-x-2.5 mb-3">

            <span className="w-8 h-[1px] bg-gold" />

            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-dark">
              VISIT OUR SANCTUARY
            </span>

            <span className="w-8 h-[1px] bg-gold" />

          </div>

          {/* Local SEO Heading */}
          <h2
            id="contact-heading"
            className="font-serif text-3xl sm:text-5xl md:text-6xl text-forest-deep leading-tight mb-4"
          >
            Visit OMEGA SPA in{' '}
            <span className="italic font-normal">
              Lajpat Nagar.
            </span>
          </h2>

          {/* Local SEO Description */}
          <p className="text-base sm:text-lg text-warmgrey font-light leading-relaxed">
            Looking for a relaxing massage and spa experience
            in South Delhi? Visit OMEGA SPA near Bikaner,
            Lajpat Nagar, New Delhi. Contact our reception
            for massage appointments, treatment availability,
            pricing and directions to our wellness centre.
          </p>

        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          {/* Business Information */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-champagne-light rounded-3xl p-8 sm:p-10 border border-gold/30 shadow-soft-lift">

            <div className="space-y-6">

              <div>

                <span className="text-[11px] uppercase tracking-widest text-gold-dark font-semibold block mb-1">
                  LOCATION & ADDRESS
                </span>

                <h3 className="font-serif text-2xl font-semibold text-forest-deep mb-3">
                  {BUSINESS_INFO.businessName}
                </h3>

              </div>

              {/* Business Address */}
              <div className="flex items-start space-x-4">

                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">

                  <MapPin
                    className="w-5 h-5"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="text-xs uppercase tracking-wider text-warmgrey-dark font-medium mb-1">
                    Spa Address
                  </p>

                  <address className="not-italic text-sm text-charcoal font-medium leading-relaxed">
                    {BUSINESS_INFO.address}
                  </address>

                </div>
              </div>

              {/* Guest Services */}
              <div className="flex items-start space-x-4">

                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">

                  <ShieldCheck
                    className="w-5 h-5"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="text-xs uppercase tracking-wider text-warmgrey-dark font-medium mb-1">
                    Guest Services & Reception
                  </p>

                  <p className="text-sm text-charcoal font-medium">
                    {BUSINESS_INFO.businessName} Dedicated Front Desk
                  </p>

                </div>
              </div>

              {/* Phone Information */}
              <div className="flex items-start space-x-4">

                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">

                  <Phone
                    className="w-5 h-5"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="text-xs uppercase tracking-wider text-warmgrey-dark font-medium mb-1">
                    Spa Booking Phone / WhatsApp
                  </p>

                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    aria-label={`Call OMEGA SPA at ${BUSINESS_INFO.displayPhone}`}
                    className="text-sm font-semibold text-forest-deep hover:text-gold-dark transition-colors"
                  >
                    {BUSINESS_INFO.displayPhone}
                  </a>

                </div>
              </div>

              {/* Email Information */}
              <div className="flex items-start space-x-4">

                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">

                  <Mail
                    className="w-5 h-5"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="text-xs uppercase tracking-wider text-warmgrey-dark font-medium mb-1">
                    Official Email
                  </p>

                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    aria-label={`Email OMEGA SPA at ${BUSINESS_INFO.email}`}
                    className="text-sm text-charcoal hover:text-forest font-medium transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>

                </div>
              </div>

              {/* Business Opening Hours */}
              <div className="flex items-start space-x-4">

                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">

                  <Clock
                    className="w-5 h-5"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="text-xs uppercase tracking-wider text-warmgrey-dark font-medium mb-1">
                    Spa Opening Hours
                  </p>

                  <p className="text-sm text-charcoal font-medium">
                    {BUSINESS_INFO.openingHours}
                  </p>

                  <span className="text-[11px] text-forest font-medium inline-block mt-0.5">
                    Open All 7 Days Including Weekends
                  </span>

                </div>
              </div>

            </div>

            {/* Quick Action Buttons */}
            <div className="pt-8 border-t border-gold/25 mt-8 flex flex-col sm:flex-row gap-3">

              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to OMEGA SPA in Lajpat Nagar on Google Maps"
                className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-forest-deep hover:bg-forest-light text-ivory text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm"
              >

                <Navigation
                  className="w-4 h-4 text-gold"
                  aria-hidden="true"
                />

                <span>Get Directions</span>

              </a>

              <a
                href={createWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact OMEGA SPA on WhatsApp for massage appointments"
                className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm"
              >

                <MessageCircle
                  className="w-4 h-4"
                  aria-hidden="true"
                />

                <span>WhatsApp Us</span>

              </a>

            </div>
          </div>

          {/* Google Maps */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-gold/30 shadow-luxury flex flex-col min-h-[450px]">

            <div className="relative flex-1 w-full h-full min-h-[380px]">

              <iframe
                title="Google Maps location of OMEGA SPA near Bikaner, Lajpat Nagar, South Delhi"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full border-0 absolute inset-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

            {/* Map Location Footer */}
            <div className="p-4 bg-forest-deep text-ivory flex items-center justify-between text-xs px-6 border-t border-gold/30">

              <span className="text-gold-light tracking-wide">
                📍 {BUSINESS_INFO.address}
              </span>

              <a
                href={BUSINESS_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View OMEGA SPA location on Google Maps"
                className="inline-flex items-center space-x-1.5 text-gold hover:text-white uppercase tracking-wider font-semibold transition-colors shrink-0 ml-2"
              >

                <span>View Full Map</span>

                <ExternalLink
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                />

              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};