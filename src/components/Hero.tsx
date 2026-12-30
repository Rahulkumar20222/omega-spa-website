import React from 'react';
import {
  Sparkles,
  Calendar,
  ArrowDown,
  ShieldCheck,
  HeartHandshake,
  Compass
} from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onBookClick,
  onExploreClick
}) => {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-forest-deep"
    >
      {/* Background Image with Dark Vignette Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/gallery/amazing-wellness-spa-vip-couple-massage-suite.webp"
          alt="Luxury couples massage suite at OMEGA SPA in Lajpat Nagar, South Delhi"
          className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[12000ms]"
          loading="eager"
          fetchPriority="high"
        />

        {/* Cinematic Multi-layered Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/75 to-forest-deep/50" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-forest-deep/40 to-forest-deep/90" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center flex flex-col items-center">

        {/* Decorative Badge */}
        <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full border border-gold/40 bg-forest-dark/60 backdrop-blur-md mb-6 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-gold" />

          <span className="text-[11px] sm:text-xs uppercase tracking-super-wide font-medium text-gold-light">
            YOUR PERSONAL WELLNESS SANCTUARY
          </span>

          <Sparkles className="w-3.5 h-3.5 text-gold" />
        </div>

        {/* SEO Optimized Main Heading */}
        <h1
          id="hero-heading"
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-ivory tracking-wide leading-[1.08] mb-6 drop-shadow-md"
        >
          OMEGA SPA <br />

          <span className="italic font-normal gold-gradient-text">
            Luxury Spa &amp; Massage in Lajpat Nagar
          </span>
        </h1>

        {/* Brand Tagline */}
        <p className="text-sm sm:text-base text-gold-light font-medium tracking-wide mb-4">
          Escape the Ordinary. Embrace the Extraordinary.
        </p>

        {/* SEO Optimized Supporting Subtitle */}
        <p className="max-w-2xl text-base sm:text-lg md:text-xl text-ivory/85 font-light leading-relaxed mb-10 tracking-wide">
          Discover relaxation and rejuvenation at OMEGA SPA,
          a premium massage and wellness spa in Lajpat Nagar,
          South Delhi. Experience personalized massage therapies,
          couples massage and relaxing wellness treatments in a
          peaceful setting in New Delhi.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto mb-16">

          <button
            onClick={onBookClick}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-full bg-gold hover:bg-gold-light active:bg-gold-dark text-forest-deep font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] shadow-gold-glow transition-all duration-300 hover:scale-[1.02]"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Experience</span>
          </button>

          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-full border border-gold/50 hover:border-gold bg-white/5 hover:bg-white/10 backdrop-blur-sm text-ivory font-medium text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-300"
          >
            <Compass className="w-4 h-4 text-gold" />
            <span>Explore Treatments</span>
          </button>

        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-gold/20 max-w-3xl w-full">

          <div className="flex items-center justify-center space-x-2.5 text-ivory/90">
            <HeartHandshake className="w-4 h-4 text-gold shrink-0" />
            <span className="text-xs uppercase tracking-widest font-medium">
              Professional Therapists
            </span>
          </div>

          <div className="flex items-center justify-center space-x-2.5 text-ivory/90">
            <Sparkles className="w-4 h-4 text-gold shrink-0" />
            <span className="text-xs uppercase tracking-widest font-medium">
              Relaxing Ambience
            </span>
          </div>

          <div className="flex items-center justify-center space-x-2.5 text-ivory/90">
            <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
            <span className="text-xs uppercase tracking-widest font-medium">
              Easy Booking
            </span>
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-1.5 text-gold-light/70 hover:text-gold transition-colors duration-200"
        aria-label="Scroll down to About section"
      >
        <span className="text-[10px] uppercase tracking-super-wide font-medium">
          Scroll
        </span>

        <ArrowDown className="w-4 h-4 animate-bounce text-gold" />
      </a>
    </section>
  );
};