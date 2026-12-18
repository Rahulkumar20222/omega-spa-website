import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Experience } from './components/Experience';
import { Gallery } from './components/Gallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { BookingSteps } from './components/BookingSteps';
import { Testimonials } from './components/Testimonials';
import { Location } from './components/Location';
import { BookingForm } from './components/BookingForm';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export const App: React.FC = () => {
  const [selectedTreatment, setSelectedTreatment] = useState<string>('');
  const [selectedDuration, setSelectedDuration] = useState<string>('');

  const handleBookClick = () => {
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = () => {
    const treatmentsEl = document.getElementById('treatments');
    if (treatmentsEl) {
      treatmentsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDiscoverClick = () => {
    const experienceEl = document.getElementById('experience');
    if (experienceEl) {
      experienceEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForBooking = (serviceName: string, duration?: string) => {
    setSelectedTreatment(serviceName);
    if (duration) setSelectedDuration(duration);
    handleBookClick();
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans selection:bg-gold/20 selection:text-forest relative">
      {/* Sophisticated Sticky Navigation */}
      <Navbar onBookClick={handleBookClick} />

      <main id="main-content">
        {/* Section 2: Cinematic Hero */}
        <Hero
          onBookClick={handleBookClick}
          onExploreClick={handleExploreClick}
        />

        {/* Section 3: Brand Introduction / About Us */}
        <About onDiscoverClick={handleDiscoverClick} />

        {/* Section 4: Signature Treatments */}
        <Services onSelectServiceForBooking={handleSelectServiceForBooking} />

        {/* Section 5: Premium Spa Experience */}
        <Experience />

        {/* Section 6: Image Gallery with Lightbox */}
        <Gallery />

        {/* Section 7: Why Choose OMEGA SPA */}
        <WhyChooseUs />

        {/* Section 8: How Booking Works */}
        <BookingSteps />

        {/* Section 9: Customer Testimonials */}
        <Testimonials />

        {/* Section 10: Location & Contact */}
        <Location />

        {/* Section 11: Appointment Booking Form */}
        <BookingForm
          initialTreatment={selectedTreatment}
          initialDuration={selectedDuration}
        />

        {/* Section 12: Final CTA Banner */}
        <CTA onBookClick={handleBookClick} />
      </main>

      {/* Section 13: Premium Footer */}
      <Footer />

      {/* Floating Call & WhatsApp conversion pills */}
      <FloatingActions />
    </div>
  );
};

export default App;
