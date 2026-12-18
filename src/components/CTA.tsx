import React from 'react';
import { Calendar, MessageCircle, Sparkles } from 'lucide-react';
import { createWhatsAppInquiryUrl } from '../utils/whatsapp';

interface CTAProps {
  onBookClick: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onBookClick }) => {
  return (
    <section className="relative py-28 sm:py-36 bg-forest-deep text-ivory overflow-hidden">
      
      {/* Cinematic Full Width Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/gallery/amazing-wellness-spa-jacuzzi-bath-rose-petals.webp"
          alt="Rose Petal Hydrotherapy Jacuzzi at OMEGA SPA Lajpat Nagar"
          className="w-full h-full object-cover object-center filter brightness-50"
          loading="lazy"
        />
        {/* Layered Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/80 to-forest-deep/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-transparent to-forest-deep/60" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Decorative Badge */}
        <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full border border-gold/40 bg-forest-deep/80 backdrop-blur-md mb-6">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-[11px] sm:text-xs uppercase tracking-super-wide font-medium text-gold-light">
            YOUR SERENE ESCAPE IN SOUTH DELHI
          </span>
          <Sparkles className="w-3.5 h-3.5 text-gold" />
        </div>

        {/* Main Heading */}
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory leading-tight mb-6">
          Give Yourself the Gift <br />
          <span className="italic font-normal gold-gradient-text">of Relaxation.</span>
        </h2>

        {/* Description */}
        <p className="max-w-2xl text-base sm:text-lg text-ivory/85 font-light leading-relaxed mb-10">
          Step away from the everyday rush and discover your moment of peace. From therapeutic deep pressure to steaming Turkish hammam rituals, your sanctuary awaits.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-full bg-gold hover:bg-gold-light active:bg-gold-dark text-forest-deep font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] shadow-gold-glow transition-all duration-300 hover:scale-[1.02]"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Appointment</span>
          </button>

          <a
            href={createWhatsAppInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-full border border-gold/60 hover:border-gold bg-[#25D366]/20 hover:bg-[#25D366]/30 backdrop-blur-sm text-ivory font-medium text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Subtext info */}
        <p className="mt-8 text-xs text-ivory/60 tracking-wider uppercase font-light">
          Appointments Confirmed Daily • 10:00 AM – 11:30 PM • Near Bikaner, Lajpat Nagar
        </p>

      </div>
    </section>
  );
};
