import React from 'react';
import {
  Users,
  Leaf,
  Sparkles,
  Heart,
  CheckCircle2
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Users,
      title: "Professional Massage Therapists",
      tagline: "Attentive & Skilled Touch",
      description: "Our skilled massage therapists use targeted pressure, rhythmic massage strokes, acupressure and gentle stretching techniques to provide a comfortable and relaxing wellness experience."
    },
    {
      icon: Leaf,
      title: "Natural Massage Products",
      tagline: "Wholesome Botanical Care",
      description: "Our massage and spa treatments use herbal massage oils, cooling Thai balms and botanical body scrubs selected for skin nourishment and personal comfort."
    },
    {
      icon: Sparkles,
      title: "Spa Hygiene & Cleanliness",
      tagline: "Spotless Sanctuary Standards",
      description: "Our treatment rooms are sanitized after every guest. We provide fresh linens, clean shower amenities and a comfortable environment for your massage and spa experience."
    },
    {
      icon: Heart,
      title: "Personalized Massage Therapy",
      tagline: "Tailored to Your Body",
      description: "We personalize your massage experience according to your preferred pressure levels, focus areas such as shoulders, lower back and legs, and individual ambience preferences."
    }
  ];

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="py-24 sm:py-32 bg-champagne-light text-charcoal relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />

            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-dark">
              OUR PROMISE TO YOU
            </span>

            <span className="w-8 h-[1px] bg-gold" />
          </div>

          {/* SEO Optimized Heading */}
          <h2
            id="why-choose-us-heading"
            className="font-serif text-3xl sm:text-5xl md:text-6xl text-forest-deep leading-tight mb-4"
          >
            Why Choose{' '}
            <span className="italic font-normal">
              OMEGA SPA?
            </span>
          </h2>

          {/* Section Description */}
          <p className="text-base sm:text-lg text-warmgrey font-light leading-relaxed">
            At OMEGA SPA in Lajpat Nagar, South Delhi, we focus
            on professional massage therapy, clean treatment
            rooms, personalized wellness care and attentive
            hospitality to make every visit relaxing and
            comfortable.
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
                    <Icon
                      className="w-7 h-7 text-forest-deep"
                      aria-hidden="true"
                    />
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

                  <CheckCircle2
                    className="w-4 h-4 text-gold shrink-0"
                    aria-hidden="true"
                  />

                  <span>Committed to Quality Care</span>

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
                A Massage Experience Tailored to Your Needs
              </h3>

              <p className="text-sm text-ivory/80 font-light leading-relaxed mb-6">
                Share your wellness preferences with our team
                before your massage session begins. Whether
                you prefer firm pressure, gentle relaxing
                massage strokes or a Jacuzzi hydrotherapy
                experience, we can help you choose a suitable
                treatment from our spa menu.
              </p>

              <div className="flex items-center space-x-3 text-xs text-gold-light tracking-wider uppercase font-medium">

                <span
                  className="w-2 h-2 rounded-full bg-gold animate-ping"
                  aria-hidden="true"
                />

                <span>Spa Wellness Team On Hand Daily</span>

              </div>
            </div>

            {/* Wellness Products Image */}
            <div className="lg:col-span-7 h-64 lg:h-96 relative">

              <img
                src="/images/why_us_still_life_editorial.jpg"
                alt="Ayurvedic massage oils, spa stones and fresh towels at OMEGA SPA"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/20 to-transparent hidden lg:block" />

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};