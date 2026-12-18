import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonials';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-forest-deep text-ivory relative overflow-hidden">
      
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-forest-light/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-light">
              AUTHENTIC GUEST WORDS
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory leading-tight mb-4">
            Experiences That Speak <br className="hidden sm:inline" />
            <span className="italic font-normal gold-gradient-text">for Themselves.</span>
          </h2>
          <p className="text-base sm:text-lg text-ivory/80 font-light leading-relaxed">
            Read reflections from visitors who found deep rest, attentive care, and quiet tranquility at OMEGA SPA in Lajpat Nagar.
          </p>
        </div>

        {/* Featured Testimonial Highlight */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative bg-forest-dark/80 rounded-3xl p-8 sm:p-12 border border-gold/30 shadow-2xl backdrop-blur-md">
            
            <Quote className="w-12 h-12 text-gold/30 absolute top-6 right-6 pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
              <div className="relative shrink-0">
                <img
                  src={TESTIMONIALS_DATA[currentIndex].avatar}
                  alt={TESTIMONIALS_DATA[currentIndex].name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-gold shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gold text-forest-deep flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left">
                {/* Star Rating */}
                <div className="flex items-center justify-center sm:justify-start space-x-1 mb-4">
                  {[...Array(TESTIMONIALS_DATA[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                <p className="font-serif text-xl sm:text-2xl text-ivory leading-relaxed mb-6 italic">
                  "{TESTIMONIALS_DATA[currentIndex].text}"
                </p>

                <div>
                  <h4 className="font-serif text-lg text-gold-light font-semibold">
                    {TESTIMONIALS_DATA[currentIndex].name}
                  </h4>
                  <p className="text-xs uppercase tracking-widest text-ivory/60">
                    {TESTIMONIALS_DATA[currentIndex].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/10">
              <span className="text-xs font-mono tracking-widest text-gold-light">
                0{currentIndex + 1} / 0{TESTIMONIALS_DATA.length}
              </span>

              <div className="flex items-center space-x-3">
                <button
                  onClick={prevReview}
                  className="p-2.5 rounded-full border border-gold/40 hover:border-gold hover:bg-gold/15 text-ivory transition-colors"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5 text-gold" />
                </button>
                <button
                  onClick={nextReview}
                  className="p-2.5 rounded-full border border-gold/40 hover:border-gold hover:bg-gold/15 text-ivory transition-colors"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5 text-gold" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Multi-Card Grid for Browsing All Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className="bg-forest-dark/50 rounded-2xl p-6 border border-gold/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-xs text-ivory/80 font-light leading-relaxed mb-5 italic">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-4 border-t border-white/5">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-gold/50"
                />
                <div>
                  <h5 className="font-serif text-sm text-ivory font-medium">{review.name}</h5>
                  <p className="text-[10px] uppercase tracking-wider text-gold-light/80">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
