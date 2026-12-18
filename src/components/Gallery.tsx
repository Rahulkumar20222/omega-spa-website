import React, { useState, useEffect, useCallback } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_DATA } from '../data/gallery';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Suites', 'Therapy Rooms', 'Hydrotherapy', 'Lounge & Ambiance', 'Treatments'];

  const filteredItems = activeCategory === 'All'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = 'unset';
  }, []);

  const nextImage = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  const prevImage = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, nextImage, prevImage]);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-ivory text-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-dark">
              AUTHENTIC SANCTUARY SPACES
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-forest-deep leading-tight mb-4">
            The Spa <span className="italic font-normal">Gallery.</span>
          </h2>
          <p className="text-base sm:text-lg text-warmgrey font-light leading-relaxed">
            Step visually into our Lajpat Nagar sanctuary. Glimpse our private couple suites, hydrotherapy Jacuzzis, quiet corridors, and serene treatment chambers.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`text-xs uppercase tracking-widest px-4 py-1.5 rounded-full transition-all duration-300 font-medium ${
                  activeCategory === cat
                    ? 'bg-forest-deep text-ivory shadow-sm border border-forest-deep'
                    : 'bg-white text-warmgrey hover:text-forest border border-gold/30 hover:border-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item: GalleryItem, idx: number) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden shadow-soft-lift hover:shadow-luxury-hover border border-gold/20 cursor-pointer bg-champagne aspect-[4/3] transition-all duration-500 hover:-translate-y-1"
            >
              <img
                src={item.url}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

              {/* Hover Overlay Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg text-ivory font-medium">
                    {item.title}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-gold/90 text-forest-deep flex items-center justify-center shadow-lg">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Top-Right Badge */}
              <div className="absolute top-3 right-3 text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded bg-forest-deep/70 backdrop-blur-sm text-gold-light opacity-90 group-hover:opacity-0 transition-opacity">
                {item.category}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal Dialog */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image Lightbox"
          className="fixed inset-0 z-50 bg-forest-deep/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 sm:top-8 sm:right-8 z-50 p-3 rounded-full bg-white/10 hover:bg-gold text-ivory hover:text-forest-deep transition-all duration-200"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-gold text-ivory hover:text-forest-deep transition-all duration-200"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-gold text-ivory hover:text-forest-deep transition-all duration-200"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Image Container */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredItems[lightboxIndex].url}
              alt={filteredItems[lightboxIndex].alt}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl shadow-2xl border border-gold/40 object-contain select-none"
            />
            
            {/* Caption & Counter */}
            <div className="mt-4 text-center">
              <span className="text-[11px] uppercase tracking-super-wide text-gold font-semibold block mb-1">
                {filteredItems[lightboxIndex].category} • {lightboxIndex + 1} of {filteredItems.length}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-ivory">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-ivory/70 mt-1 max-w-xl mx-auto font-light">
                {filteredItems[lightboxIndex].alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
