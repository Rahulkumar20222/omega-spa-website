import React from 'react';
import { Users, Leaf, Sparkles, Heart, CheckCircle2 } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Users,
      title: "Professional Therapists",
      tagline: "Attentive & Skilled Touch",
      description: "Our therapists are thoroughly trained in anatomically targeted pressure, Swedish strokes, acupressure stretches, and therapeutic posture release to ensure you leave genuinely refreshed."
    },
    {
      icon: Leaf,
      title: "Natural Products",
      tagline: "Wholesome Botanical Care",
      description: "We utilize pure herbal massage oils, authentic cooling Thai balms, and botanical exfoliating scrubs chosen for their gentleness, safety, and skin-enriching benefits."
    },
    {
      icon: Sparkles,
      title: "Hygiene & Safety",
      tagline: "Spotless Sanctuary Standards",
      description: "Every treatment room undergoes sanitization after every guest. We provide fresh, pristine linens, sanitized shower amenities, and meticulous room cleanliness."
    },
    {
      icon: Heart,
      title: "Personalized Care",
      tagline: "Tailored to Your Body",
      description: "No two visits should feel identical. We consult with you regarding your preferred pressure levels, focus areas (shoulders, lower back, legs), and ambient preferences."
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-champagne-light text-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-dark">
              OUR PROMISE TO YOU
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-forest-deep leading-tight mb-4">
            Your Wellbeing Deserves <br className="hidden sm:inline" />
            <span className="italic font-normal">the Best.</span>
          </h2>
          <p className="text-base sm:text-lg text-warmgrey font-light leading-relaxed">
            We hold ourselves to rigorous standards of comfort, hygiene, and hospitality so you can completely surrender to peaceful rest.
          </p>
        </div>

        {/* Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-ivory rounded-2xl p-8 border border-gold/25 shadow-soft-lift hover:shadow-luxury-hover transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-champagne flex items-center justify-center text-forest border border-gold/40 mb-6 shadow-sm">
                    <Icon className="w-7 h-7 text-forest-deep" />
                  </div>
                  <span className="text-[10px] uppercase tracking-super-wide text-gold-dark font-semibold block mb-1">
                    {pillar.tagline}
                  </span>
                  <h3 className="font-serif text-2xl text-forest-deep font-semibold mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-warmgrey font-light leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gold/15 flex items-center space-x-2 text-xs text-forest font-medium">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span>Guaranteed Standards</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Editorial Photo Banner */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-luxury border border-gold/30 bg-forest-deep relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-8 sm:p-12 text-ivory">
              <span className="text-xs uppercase tracking-super-wide text-gold font-semibold block mb-2">
                PERSONALIZED CONSULTATION
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-4 text-ivory">
                Have specific muscular tension or wellness preferences?
              </h3>
              <p className="text-sm text-ivory/80 font-light leading-relaxed mb-6">
                Tell our team before your session begins. Whether you prefer firmer pressure on the upper back, light rhythmic Swedish strokes, or extra hydrotherapy time in the Jacuzzi, we customize your treatment completely.
              </p>
              <div className="flex items-center space-x-3 text-xs text-gold-light tracking-wider uppercase font-medium">
                <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
                <span>Spa Wellness Team On Hand Daily</span>
              </div>
            </div>

            <div className="lg:col-span-7 h-64 lg:h-96 relative">
              <img
                src="/images/why_us_still_life_editorial.jpg"
                alt="Ayurvedic oils, stones and towels at OMEGA SPA"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/20 to-transparent hidden lg:block" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
