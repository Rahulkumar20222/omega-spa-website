import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { createWhatsAppInquiryUrl } from '../utils/whatsapp';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none">
      
      {/* Scroll to Top FAB */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto p-3 rounded-full bg-forest-deep/90 hover:bg-forest-light text-gold border border-gold/40 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Direct Phone Call FAB (Mobile Focus) */}
      <a
        href={`tel:${BUSINESS_INFO.phone}`}
        className="sm:hidden pointer-events-auto p-3.5 rounded-full bg-forest-deep text-gold border border-gold/50 shadow-xl transition-all duration-300 hover:scale-105"
        aria-label="Call OMEGA SPA"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp Action Pill */}
      <a
        href={createWhatsAppInquiryUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center space-x-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-2xl transition-all duration-300 hover:scale-105 group"
        aria-label="Chat on WhatsApp with OMEGA SPA"
      >
        <MessageCircle className="w-5 h-5 fill-white text-[#25D366] shrink-0" />
        <span className="text-xs uppercase tracking-wider font-semibold hidden md:inline">
          Book on WhatsApp
        </span>
      </a>

    </div>
  );
};
