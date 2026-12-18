import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, MessageCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { createWhatsAppInquiryUrl } from '../utils/whatsapp';

export const Location: React.FC = () => {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-ivory text-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-dark">
              VISIT OUR SANCTUARY
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-forest-deep leading-tight mb-4">
            Your Peaceful Escape <span className="italic font-normal">Awaits.</span>
          </h2>
          <p className="text-base sm:text-lg text-warmgrey font-light leading-relaxed">
            Conveniently situated near Bikaner, Lajpat Nagar, South Delhi. Accessible, private, and ready to welcome you daily.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Genuine Business Info & Quick Actions (5 cols) */}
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

              {/* Address Item */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-warmgrey-dark font-medium mb-1">
                    Street Address
                  </p>
                  <p className="text-sm text-charcoal font-medium leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              {/* Guest Services Item (Replaces previous contact person) */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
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

              {/* Phone Item */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-warmgrey-dark font-medium mb-1">
                    Direct Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="text-sm font-semibold text-forest-deep hover:text-gold-dark transition-colors"
                  >
                    {BUSINESS_INFO.displayPhone}
                  </a>
                </div>
              </div>

              {/* Email Item */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-warmgrey-dark font-medium mb-1">
                    Official Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-sm text-charcoal hover:text-forest font-medium transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              {/* Opening Hours Item */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-forest-deep text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-warmgrey-dark font-medium mb-1">
                    Operational Hours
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
                className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-forest-deep hover:bg-forest-light text-ivory text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm"
              >
                <Navigation className="w-4 h-4 text-gold" />
                <span>Get Directions</span>
              </a>

              <a
                href={createWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Map & Street Guide (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-gold/30 shadow-luxury flex flex-col min-h-[450px]">
            <div className="relative flex-1 w-full h-full min-h-[380px]">
              <iframe
                title="OMEGA SPA Lajpat Nagar Google Maps"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full border-0 absolute inset-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Location Banner Footer */}
            <div className="p-4 bg-forest-deep text-ivory flex items-center justify-between text-xs px-6 border-t border-gold/30">
              <span className="text-gold-light tracking-wide">
                📍 {BUSINESS_INFO.address}
              </span>
              <a
                href={BUSINESS_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-gold hover:text-white uppercase tracking-wider font-semibold transition-colors shrink-0 ml-2"
              >
                <span>View Full Map</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
