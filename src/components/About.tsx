import React from 'react';
import { Leaf, Award, ShieldCheck, ArrowRight } from 'lucide-react';

interface AboutProps {
  onDiscoverClick: () => void;
}

export const About: React.FC<AboutProps> = ({ onDiscoverClick }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 sm:py-32 bg-ivory text-charcoal relative overflow-hidden"
    >

      {/* Subtle background ambient element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-champagne/40 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Editorial Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Primary Large Image */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-luxury border border-gold/30 aspect-[4/5] bg-champagne">
                <img
                  src="/images/about_massage_therapist.jpg"
                  alt="Massage therapist preparing aromatherapy treatment at OMEGA SPA in Lajpat Nagar"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-transparent to-transparent" />

                {/* Image Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-forest-deep/85 backdrop-blur-md border border-gold/30 text-ivory">
                  <p className="text-[11px] uppercase tracking-super-wide text-gold font-medium mb-1">
                    Sanctuary Ambience
                  </p>

                  <p className="font-serif text-lg leading-snug">
                    Designed for unhurried rest, peaceful privacy &amp; genuine renewal.
                  </p>
                </div>
              </div>

              {/* Overlapping Secondary Image */}
              <div className="absolute -bottom-8 -right-4 sm:-right-8 z-20 w-1/2 rounded-xl overflow-hidden shadow-2xl border-2 border-ivory hidden sm:block aspect-[4/3]">
                <img
                  src="/images/gallery/amazing-wellness-spa-luxury-double-treatment-room.webp"
                  alt="Luxury double massage treatment room at OMEGA SPA in South Delhi"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Delicate Gold Geometric Frame Accent */}
              <div className="absolute -top-4 -left-4 z-0 w-32 h-32 border-t-2 border-l-2 border-gold/40 rounded-tl-2xl pointer-events-none" />

            </div>
          </div>

          {/* Right Column: Editorial Copy & Core Commitments */}
          <div className="lg:col-span-6 flex flex-col justify-center">

            {/* Eyebrow */}
            <div className="inline-flex items-center space-x-2 mb-4">
              <span className="w-8 h-[1px] bg-gold" />

              <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-dark">
                THE ART OF WELLNESS
              </span>
            </div>

            {/* SEO Optimized Main Heading */}
            <h2
              id="about-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-forest-deep leading-[1.15] mb-6"
            >
              Your Premium Spa in{' '}
              <span className="italic font-normal">
                Lajpat Nagar, South Delhi.
              </span>
            </h2>

            {/* SEO Optimized Description */}
            <p className="text-base sm:text-lg text-warmgrey font-light leading-relaxed mb-4">
              OMEGA SPA is a premium massage and wellness spa
              located in Lajpat Nagar, New Delhi. We offer
              personalized massage therapies and relaxation
              treatments in a peaceful environment designed
              to help you unwind and recharge.
            </p>

            <p className="text-base sm:text-lg text-warmgrey font-light leading-relaxed mb-8">
              Whether you are looking for a relaxing massage,
              a couples spa experience or a quiet escape from
              the busy streets of South Delhi, our professional
              therapists and welcoming spaces are here to make
              your wellness experience comfortable and memorable.
            </p>

            {/* Three Feature Points */}
            <div className="space-y-6 mb-10">

              {/* Natural Products */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-champagne/80 border border-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Leaf className="w-5 h-5 text-forest" />
                </div>

                <div>
                  <h3 className="font-serif text-lg font-semibold text-forest-deep mb-1">
                    Natural Massage &amp; Wellness Products
                  </h3>

                  <p className="text-sm text-warmgrey leading-relaxed">
                    Enjoy personalized spa treatments using
                    essential oils, natural salts and botanical
                    creams for a soothing wellness experience.
                  </p>
                </div>
              </div>

              {/* Professional Therapists */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-champagne/80 border border-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-5 h-5 text-forest" />
                </div>

                <div>
                  <h3 className="font-serif text-lg font-semibold text-forest-deep mb-1">
                    Professional Massage Therapists
                  </h3>

                  <p className="text-sm text-warmgrey leading-relaxed">
                    Our skilled massage professionals provide
                    personalized massage therapies, acupressure
                    and restorative techniques focused on
                    relaxation and comfort.
                  </p>
                </div>
              </div>

              {/* Hygiene & Safety */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-champagne/80 border border-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5 text-forest" />
                </div>

                <div>
                  <h3 className="font-serif text-lg font-semibold text-forest-deep mb-1">
                    Spa Hygiene &amp; Guest Comfort
                  </h3>

                  <p className="text-sm text-warmgrey leading-relaxed">
                    A clean, sanitised and comfortably
                    temperature-controlled spa environment
                    with fresh linens for every guest.
                  </p>
                </div>
              </div>

            </div>

            {/* CTA */}
            <div>
              <button
                onClick={onDiscoverClick}
                className="group inline-flex items-center space-x-3 text-xs uppercase tracking-[0.2em] font-semibold text-forest-deep hover:text-gold-dark transition-colors"
              >
                <span>Discover Our Story &amp; Spaces</span>

                <div className="w-8 h-8 rounded-full border border-forest-deep/20 group-hover:border-gold flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};