import React from 'react';
import { Sparkles, Calendar, MessageCircle, HeartHandshake } from 'lucide-react';

export const BookingSteps: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Choose Your Treatment",
      desc: "Explore our collection of therapies, from authentic Turkish Hammam sessions to Deep Tissue and Jacuzzi combos.",
      icon: Sparkles
    },
    {
      num: "02",
      title: "Submit Your Booking",
      desc: "Select your preferred date, convenient time slot, and treatment duration via our appointment form.",
      icon: Calendar
    },
    {
      num: "03",
      title: "Confirm on WhatsApp",
      desc: "Connect directly with OMEGA SPA on WhatsApp to instantly confirm room availability and therapist readiness.",
      icon: MessageCircle
    },
    {
      num: "04",
      title: "Arrive & Relax",
      desc: "Visit our peaceful sanctuary near Bikaner, Lajpat Nagar, step into your private suite, and let stress melt away.",
      icon: HeartHandshake
    }
  ];

  return (
    <section className="py-24 bg-ivory text-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-dark">
              SEAMLESS RESERVATIONS
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-forest-deep leading-tight mb-4">
            Your Spa Journey in <span className="italic font-normal">Four Simple Steps.</span>
          </h2>
          <p className="text-base text-warmgrey font-light leading-relaxed">
            Booking your escape is effortless and personal. No complex logins or prepayment required.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          
          {/* Subtle Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-[12%] right-[12%] -translate-y-8 h-[1.5px] bg-gradient-to-r from-gold/30 via-gold/60 to-gold/30 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="group bg-champagne-light/70 rounded-2xl p-7 border border-gold/25 hover:border-gold/60 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col items-center text-center relative"
                >
                  {/* Step Number Circle */}
                  <div className="w-16 h-16 rounded-full bg-forest-deep text-gold flex items-center justify-center font-serif text-2xl font-bold shadow-md border-2 border-gold/40 mb-6 group-hover:scale-110 transition-transform">
                    {step.num}
                  </div>

                  {/* Icon Mini-Badge */}
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-forest-deep mb-3">
                    <Icon className="w-4 h-4 text-forest-deep" />
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-forest-deep mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-warmgrey font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
