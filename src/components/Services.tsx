import React, { useState } from 'react';
import {
  Clock,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { SERVICES_DATA } from '../data/services';
import { ServiceItem } from '../types';
import { createWhatsAppTreatmentInquiry } from '../utils/whatsapp';

interface ServicesProps {
  onSelectServiceForBooking: (
    serviceName: string,
    duration?: string
  ) => void;
}

export const Services: React.FC<ServicesProps> = ({
  onSelectServiceForBooking
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<string>('All');

  const categories = [
    'All',
    'Signature',
    'Therapeutic',
    'Specialty',
    'Hydrotherapy'
  ];

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES_DATA
      : SERVICES_DATA.filter(
          (s) => s.category === selectedCategory
        );

  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="py-24 sm:py-32 bg-champagne-light text-charcoal relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />

            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-dark">
              CURATED THERAPY MENU
            </span>

            <span className="w-8 h-[1px] bg-gold" />
          </div>

          {/* SEO Optimized Heading */}
          <h2
            id="treatments-heading"
            className="font-serif text-3xl sm:text-5xl md:text-6xl text-forest-deep leading-tight mb-4"
          >
            Massage &amp; Spa Services in{' '}
            <span className="italic font-normal">
              Lajpat Nagar.
            </span>
          </h2>

          {/* SEO Optimized Description */}
          <p className="text-base sm:text-lg text-warmgrey font-light leading-relaxed">
            Explore professional massage and wellness treatments
            at OMEGA SPA in South Delhi. Choose from full body
            massage, deep tissue massage, Turkish Hammam,
            aromatherapy, Thai balm massage, hot oil massage
            and private Jacuzzi experiences.
          </p>

          <p className="text-sm sm:text-base text-warmgrey font-light leading-relaxed mt-3">
            Discover our complete treatment menu, massage prices
            and session durations. Select your preferred
            wellness experience and book your appointment
            at our spa in Lajpat Nagar, New Delhi.
          </p>

          {/* Category Filters */}
          <div
            role="group"
            aria-label="Filter massage and spa treatments"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`text-xs uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-300 font-medium ${
                  selectedCategory === cat
                    ? 'bg-forest-deep text-ivory shadow-md border border-forest-deep'
                    : 'bg-ivory/80 text-warmgrey-dark hover:text-forest border border-gold/30 hover:border-gold'
                }`}
              >
                {cat === 'All'
                  ? `All Treatments (${SERVICES_DATA.length})`
                  : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredServices.map((service: ServiceItem) => {
            const defaultDuration =
              service.priceOptions[0]?.duration || '60 min';

            const defaultPrice =
              service.priceOptions[0]?.price || '';

            return (
              <article
                key={service.id}
                id={service.id}
                aria-labelledby={`${service.id}-heading`}
                className="group flex flex-col bg-ivory rounded-2xl overflow-hidden border border-gold/25 shadow-soft-lift hover:shadow-luxury-hover transition-all duration-500 hover:-translate-y-1.5"
              >

                {/* Service Image */}
                <div className="relative aspect-[16/11] overflow-hidden bg-champagne">

                  <img
                    src={service.img}
                    alt={`${service.name} treatment at OMEGA SPA in Lajpat Nagar, South Delhi`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Service Index and Category */}
                  <div className="absolute top-4 left-4 flex items-center space-x-2">

                    <span className="text-[11px] font-mono tracking-wider px-2.5 py-1 rounded-md bg-forest-deep/90 text-gold-light border border-gold/30 backdrop-blur-sm">
                      {service.idx}
                    </span>

                    <span className="text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-md bg-white/90 text-forest-deep backdrop-blur-sm">
                      {service.category}
                    </span>

                  </div>

                  {/* Starting Price */}
                  <div className="absolute bottom-4 right-4 bg-gold px-3 py-1 rounded-full text-forest-deep text-xs font-bold shadow-md">
                    Starts at {defaultPrice}
                  </div>

                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">

                  <div>

                    {service.tagline && (
                      <p className="text-[11px] uppercase tracking-widest text-gold-dark font-medium mb-1.5 line-clamp-1">
                        {service.tagline}
                      </p>
                    )}

                    {/* Service Heading */}
                    <h3
                      id={`${service.id}-heading`}
                      className="font-serif text-2xl text-forest-deep font-semibold mb-3 group-hover:text-gold-dark transition-colors"
                    >
                      {service.name}
                    </h3>

                    {/* Complete Service Description */}
                    <p className="text-sm text-warmgrey font-light leading-relaxed mb-5">
                      {service.desc}
                    </p>

                    {/* Therapy Steps */}
                    <div className="space-y-1.5 mb-6 pt-3 border-t border-gold/15">

                      {service.steps.slice(0, 3).map((step, idx) => (
                        <div
                          key={idx}
                          className="flex items-start space-x-2 text-xs text-charcoal/80"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />

                          <span className="line-clamp-1">
                            {step}
                          </span>
                        </div>
                      ))}

                    </div>
                  </div>

                  {/* Duration and Pricing */}
                  <div>

                    <div className="bg-champagne/50 rounded-xl p-3 border border-gold/20 mb-5">

                      <div className="text-[10px] uppercase tracking-widest text-warmgrey-dark font-semibold mb-2 flex items-center space-x-1.5">
                        <Clock className="w-3 h-3 text-gold-dark" />
                        <span>Pricing &amp; Duration Options</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">

                        {service.priceOptions.map((opt) => (
                          <button
                            key={opt.duration}
                            type="button"
                            onClick={() =>
                              onSelectServiceForBooking(
                                service.name,
                                opt.duration
                              )
                            }
                            className="flex flex-col items-center justify-center py-1.5 px-2 rounded-lg bg-ivory border border-gold/30 hover:border-gold hover:bg-gold/10 transition-colors text-center"
                            title={`Book ${service.name} for ${opt.duration} at ${opt.price}`}
                            aria-label={`Book ${service.name} for ${opt.duration} at ${opt.price}`}
                          >
                            <span className="text-[10px] uppercase tracking-wider text-warmgrey font-medium">
                              {opt.duration}
                            </span>

                            <span className="text-xs font-bold text-forest-deep">
                              {opt.price}
                            </span>
                          </button>
                        ))}

                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2">

                      <button
                        type="button"
                        onClick={() =>
                          onSelectServiceForBooking(
                            service.name,
                            defaultDuration
                          )
                        }
                        aria-label={`Book ${service.name} at OMEGA SPA`}
                        className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-forest-deep hover:bg-forest-light text-ivory text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        <Calendar className="w-3.5 h-3.5 text-gold" />
                        <span>Book Now</span>
                      </button>

                      <a
                        href={createWhatsAppTreatmentInquiry(
                          service.name,
                          defaultDuration,
                          defaultPrice
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl border border-gold/40 hover:border-gold text-forest-deep hover:bg-gold/15 transition-colors"
                        title={`Inquire about ${service.name} on WhatsApp`}
                        aria-label={`WhatsApp inquiry for ${service.name}`}
                      >
                        <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      </a>

                    </div>
                  </div>

                </div>
              </article>
            );
          })}

        </div>

        {/* Bottom Reassurance Banner */}
        <div className="mt-16 text-center bg-ivory/80 rounded-2xl p-6 border border-gold/25 max-w-3xl mx-auto shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center space-x-3 text-left">

            <div className="w-10 h-10 rounded-full bg-forest-deep flex items-center justify-center text-gold shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>

            <div>
              <p className="font-serif text-lg text-forest-deep font-semibold">
                Looking for a couples spa package or extended massage therapy?
              </p>

              <p className="text-xs text-warmgrey">
                Contact our OMEGA SPA wellness team in Lajpat
                Nagar for a personalized massage and spa
                experience.
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={() =>
              onSelectServiceForBooking('Custom Wellness Package')
            }
            className="text-xs uppercase tracking-widest font-semibold text-forest-deep bg-gold hover:bg-gold-light px-5 py-2.5 rounded-full shrink-0 transition-colors"
          >
            Custom Inquiry
          </button>

        </div>

      </div>
    </section>
  );
};