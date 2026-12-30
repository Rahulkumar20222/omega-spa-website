import React from 'react';
import { Waves, Sparkles, Bed, Shield } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-24 sm:py-32 bg-forest-deep text-ivory relative overflow-hidden"
    >

      {/* Decorative ambient background rings */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-forest-light/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">

          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />

            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-light">
              IMMERSIVE AMBIENCE
            </span>

            <span className="w-8 h-[1px] bg-gold" />
          </div>

          {/* SEO Optimized Heading */}
          <h2
            id="experience-heading"
            className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory leading-tight mb-6"
          >
            Luxury Spa Experience <br />

            <span className="italic font-normal gold-gradient-text">
              in Lajpat Nagar, South Delhi.
            </span>
          </h2>

          {/* SEO Optimized Description */}
          <p className="text-base sm:text-lg text-ivory/80 font-light leading-relaxed">
            Discover a relaxing wellness experience at OMEGA SPA
            in Lajpat Nagar, New Delhi. From private massage
            suites and couples Jacuzzi chambers to traditional
            Turkish Hammam steam treatments, our thoughtfully
            designed spaces offer comfort, privacy and a peaceful
            escape from everyday city life.
          </p>

        </div>

        {/* Asymmetrical Editorial Experience Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">

          {/* Main Private Massage Suite */}
          <div className="lg:col-span-7 relative group">

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gold/30 aspect-[16/10] bg-forest-dark">

              <img
                src="/images/gallery/amazing-wellness-spa-circular-bed-therapy-room.webp"
                alt="Private circular bed massage and therapy suite at OMEGA SPA in Lajpat Nagar"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/40 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">

                <span className="text-[11px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-gold text-forest-deep mb-3 inline-block">
                  Private Suite Sanctuary
                </span>

                <h3 className="font-serif text-2xl sm:text-3xl text-ivory font-semibold mb-2">
                  Luxury Private Massage Suites
                </h3>

                <p className="text-xs sm:text-sm text-ivory/85 font-light leading-relaxed max-w-xl">
                  Enjoy a peaceful massage experience in private
                  therapy suites featuring circular rest areas,
                  attached showers and warm ambient lighting
                  for personal comfort and relaxation.
                </p>

              </div>
            </div>
          </div>

          {/* Right Column - Stacked Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-6">

            {/* Jacuzzi Card */}
            <div className="group relative rounded-2xl overflow-hidden shadow-xl border border-gold/30 aspect-[16/9] bg-forest-dark">

              <img
                src="/images/gallery/amazing-wellness-spa-couple-jacuzzi-massage-chamber.webp"
                alt="Private couples Jacuzzi and hydrotherapy chamber at OMEGA SPA in South Delhi"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">

                <span className="text-[10px] uppercase tracking-widest text-gold-light font-medium block mb-1">
                  Hydrotherapy Bathing
                </span>

                <h3 className="font-serif text-lg sm:text-xl text-ivory font-semibold mb-1">
                  Private Couples Jacuzzi Spa
                </h3>

                <p className="text-xs text-ivory/80 font-light line-clamp-2">
                  Relax in a private Jacuzzi with warm water jets
                  and rose petals before your full body massage.
                </p>

              </div>
            </div>

            {/* Spa Ambience Card */}
            <div className="group relative rounded-2xl overflow-hidden shadow-xl border border-gold/30 aspect-[16/9] bg-forest-dark">

              <img
                src="/images/gallery/amazing-wellness-spa-illuminated-corridor-hallway.webp"
                alt="Warm ambient lighting and wooden slatted spa corridor at OMEGA SPA"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">

                <span className="text-[10px] uppercase tracking-widest text-gold-light font-medium block mb-1">
                  Acoustic Stillness
                </span>

                <h3 className="font-serif text-lg sm:text-xl text-ivory font-semibold mb-1">
                  Peaceful Spa Ambience
                </h3>

                <p className="text-xs text-ivory/80 font-light line-clamp-2">
                  Warm lighting and private therapy chambers
                  designed for a quiet and relaxing spa experience.
                </p>

              </div>
            </div>

          </div>
        </div>

        {/* Four Experience Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-gold/20">

          {/* Single and Couples Massage Suites */}
          <div className="p-6 rounded-2xl bg-forest-dark/60 border border-gold/20 hover:border-gold/40 transition-colors">

            <Bed className="w-8 h-8 text-gold mb-4" />

            <h3 className="font-serif text-lg text-ivory font-semibold mb-2">
              Single &amp; Couples Massage Suites
            </h3>

            <p className="text-xs text-ivory/75 font-light leading-relaxed">
              Enjoy private single and couples massage rooms
              with individual temperature control, ambient audio
              and fresh linens for every visit.
            </p>

          </div>

          {/* Jacuzzi and Turkish Hammam */}
          <div className="p-6 rounded-2xl bg-forest-dark/60 border border-gold/20 hover:border-gold/40 transition-colors">

            <Waves className="w-8 h-8 text-gold mb-4" />

            <h3 className="font-serif text-lg text-ivory font-semibold mb-2">
              Jacuzzi &amp; Turkish Hammam Spa
            </h3>

            <p className="text-xs text-ivory/75 font-light leading-relaxed">
              Discover warm water hydrotherapy and traditional
              Turkish Hammam steam treatments at our wellness
              spa in Lajpat Nagar.
            </p>

          </div>

          {/* Aromatherapy Products */}
          <div className="p-6 rounded-2xl bg-forest-dark/60 border border-gold/20 hover:border-gold/40 transition-colors">

            <Sparkles className="w-8 h-8 text-gold mb-4" />

            <h3 className="font-serif text-lg text-ivory font-semibold mb-2">
              Natural Massage &amp; Aromatherapy Oils
            </h3>

            <p className="text-xs text-ivory/75 font-light leading-relaxed">
              Experience massage treatments using natural
              Ayurvedic oils, Thai herbal balms and nourishing
              botanical creams for relaxation and comfort.
            </p>

          </div>

          {/* Professional Spa Hospitality */}
          <div className="p-6 rounded-2xl bg-forest-dark/60 border border-gold/20 hover:border-gold/40 transition-colors">

            <Shield className="w-8 h-8 text-gold mb-4" />

            <h3 className="font-serif text-lg text-ivory font-semibold mb-2">
              Professional Spa Hospitality
            </h3>

            <p className="text-xs text-ivory/75 font-light leading-relaxed">
              Our professional wellness team provides courteous,
              attentive and respectful hospitality throughout
              your visit to OMEGA SPA.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
};