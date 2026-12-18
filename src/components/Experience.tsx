import React from 'react';
import { Waves, Sparkles, Bed, Shield } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-forest-deep text-ivory relative overflow-hidden">
      
      {/* Decorative ambient background rings */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-forest-light/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-light">
              IMMERSIVE AMBIENCE
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory leading-tight mb-6">
            More Than a Massage. <br />
            <span className="italic font-normal gold-gradient-text">A Moment Just for You.</span>
          </h2>
          <p className="text-base sm:text-lg text-ivory/80 font-light leading-relaxed">
            Every square foot of OMEGA SPA is crafted to soothe tension. From gentle ambient cove lighting and warm timber slats to private en-suite hydrotherapy, step into spaces designed exclusively for absolute quietude.
          </p>
        </div>

        {/* Asymmetrical Editorial Experience Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Main Heroic Asymmetrical Card (7 cols) */}
          <div className="lg:col-span-7 relative group">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gold/30 aspect-[16/10] bg-forest-dark">
              <img
                src="/images/gallery/amazing-wellness-spa-circular-bed-therapy-room.webp"
                alt="Executive Circular Bed Suite at OMEGA SPA Lajpat Nagar"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                <span className="text-[11px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-gold text-forest-deep mb-3 inline-block">
                  Private Suite Sanctuary
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-ivory font-semibold mb-2">
                  Executive Circular Bed & Therapy Suites
                </h3>
                <p className="text-xs sm:text-sm text-ivory/85 font-light leading-relaxed max-w-xl">
                  Featuring plush upholstered circular rest areas, attached showers, and dim golden sconce illumination for complete personal privacy and undisturbed restorative sleep.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols) - Stacked Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Jacuzzi Card */}
            <div className="group relative rounded-2xl overflow-hidden shadow-xl border border-gold/30 aspect-[16/9] bg-forest-dark">
              <img
                src="/images/gallery/amazing-wellness-spa-couple-jacuzzi-massage-chamber.webp"
                alt="Couple Jacuzzi and Hydrotherapy Chamber at OMEGA SPA"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                <span className="text-[10px] uppercase tracking-widest text-gold-light font-medium block mb-1">
                  Hydrotherapy Bathing
                </span>
                <h4 className="font-serif text-lg sm:text-xl text-ivory font-semibold mb-1">
                  Private Couple Jacuzzi Chambers
                </h4>
                <p className="text-xs text-ivory/80 font-light line-clamp-2">
                  Heated swirling water jets with rose petal infusions to melt away fatigue before your full body therapy.
                </p>
              </div>
            </div>

            {/* Quiet Corridor / Ambiance Card */}
            <div className="group relative rounded-2xl overflow-hidden shadow-xl border border-gold/30 aspect-[16/9] bg-forest-dark">
              <img
                src="/images/gallery/amazing-wellness-spa-illuminated-corridor-hallway.webp"
                alt="Ambient Spa Hallway Corridor at OMEGA SPA"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                <span className="text-[10px] uppercase tracking-widest text-gold-light font-medium block mb-1">
                  Acoustic Stillness
                </span>
                <h4 className="font-serif text-lg sm:text-xl text-ivory font-semibold mb-1">
                  Architectural Slatted Corridors
                </h4>
                <p className="text-xs text-ivory/80 font-light line-clamp-2">
                  Sound-insulated private therapy chambers that filter out urban noise completely.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Four Experience Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-gold/20">
          <div className="p-6 rounded-2xl bg-forest-dark/60 border border-gold/20 hover:border-gold/40 transition-colors">
            <Bed className="w-8 h-8 text-gold mb-4" />
            <h4 className="font-serif text-lg text-ivory font-semibold mb-2">Dedicated Single & Couple Suites</h4>
            <p className="text-xs text-ivory/75 font-light leading-relaxed">
              Personalized room setups designed with individual temperature control, ambient audio, and clean fresh linen changes for every visit.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-forest-dark/60 border border-gold/20 hover:border-gold/40 transition-colors">
            <Waves className="w-8 h-8 text-gold mb-4" />
            <h4 className="font-serif text-lg text-ivory font-semibold mb-2">Jacuzzi & Hammam Hydrotherapy</h4>
            <p className="text-xs text-ivory/75 font-light leading-relaxed">
              Experience the restorative power of warm water hydrotherapy and traditional Turkish hammam steam to prepare the body for massage.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-forest-dark/60 border border-gold/20 hover:border-gold/40 transition-colors">
            <Sparkles className="w-8 h-8 text-gold mb-4" />
            <h4 className="font-serif text-lg text-ivory font-semibold mb-2">Pure Botanical Aromatics</h4>
            <p className="text-xs text-ivory/75 font-light leading-relaxed">
              Natural Ayurvedic oils, genuine Thai balms, and botanical creams chosen specifically for their therapeutic skin-nourishing properties.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-forest-dark/60 border border-gold/20 hover:border-gold/40 transition-colors">
            <Shield className="w-8 h-8 text-gold mb-4" />
            <h4 className="font-serif text-lg text-ivory font-semibold mb-2">Discretion & Professionalism</h4>
            <p className="text-xs text-ivory/75 font-light leading-relaxed">
              Under our dedicated management, our professional team ensures every guest receives courteous, attentive, and discreet hospitality.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
