import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Sparkles, Send, CheckCircle2, MessageCircle, AlertCircle, Phone, User } from 'lucide-react';
import { SERVICES_DATA } from '../data/services';
import { BUSINESS_INFO } from '../data/business';
import { BookingFormData } from '../types';
import { createWhatsAppBookingUrl } from '../utils/whatsapp';

interface BookingFormProps {
  initialTreatment?: string;
  initialDuration?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialTreatment = '',
  initialDuration = ''
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    treatment: initialTreatment || SERVICES_DATA[0].name,
    duration: initialDuration || '60 min',
    date: todayStr,
    time: '11:00 AM',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  // Update form if props change (e.g. user clicked Book Now on a service card)
  useEffect(() => {
    if (initialTreatment) {
      const matched = SERVICES_DATA.find((s) => s.name === initialTreatment);
      const defDur = initialDuration || (matched ? matched.priceOptions[0].duration : '60 min');
      setFormData((prev) => ({
        ...prev,
        treatment: initialTreatment,
        duration: defDur
      }));
    }
  }, [initialTreatment, initialDuration]);

  // Available durations for the currently selected treatment
  const currentService = SERVICES_DATA.find((s) => s.name === formData.treatment);
  const availableDurations = currentService
    ? currentService.priceOptions.map((p) => p.duration)
    : ['45 min', '60 min', '90 min', '120 min'];

  const timeSlots = [
    '10:30 AM', '11:30 AM', '12:30 PM',
    '01:30 PM', '02:30 PM', '03:30 PM',
    '04:30 PM', '05:30 PM', '06:30 PM',
    '07:30 PM', '08:30 PM', '09:30 PM', '10:00 PM'
  ];

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters.';
    }

    // Clean phone number: remove spaces, dashes, +91
    const cleanPhone = formData.phone.replace(/[\s-+]/g, '').replace(/^91/, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your mobile number.';
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a preferred date.';
    } else if (formData.date < todayStr) {
      newErrors.date = 'Date cannot be in the past.';
    }

    if (!formData.time) {
      newErrors.time = 'Please select a preferred time slot.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const url = createWhatsAppBookingUrl(formData);
    setWhatsAppUrl(url);
    setSubmitted(true);

    // Open WhatsApp in a new tab
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleTreatmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    const matched = SERVICES_DATA.find((s) => s.name === selected);
    setFormData({
      ...formData,
      treatment: selected,
      duration: matched ? matched.priceOptions[0].duration : '60 min'
    });
  };

  return (
    <section id="booking" className="py-24 sm:py-32 bg-champagne-light text-charcoal relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2.5 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-xs uppercase tracking-super-wide font-semibold text-gold-dark">
              INSTANT APPOINTMENT REQUEST
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-forest-deep leading-tight mb-4">
            Make Time for <span className="italic font-normal">Yourself.</span>
          </h2>
          <p className="text-base text-warmgrey font-light leading-relaxed">
            Your journey to relaxation starts with a simple appointment. Fill in your details below to connect directly with {BUSINESS_INFO.businessName} via WhatsApp for schedule confirmation.
          </p>
        </div>

        {/* Booking Card */}
        <div className="bg-ivory rounded-3xl p-8 sm:p-12 border border-gold/30 shadow-luxury relative overflow-hidden">
          
          {submitted ? (
            /* Submission Confirmation Notice */
            <div className="text-center py-10 px-4 flex flex-col items-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-forest-deep font-semibold mb-3">
                WhatsApp Request Initiated!
              </h3>
              <p className="max-w-md text-sm text-warmgrey leading-relaxed mb-6">
                Thank you, <strong className="text-charcoal">{formData.fullName}</strong>. We have opened WhatsApp with your preferred appointment details for <strong>{formData.treatment} ({formData.duration})</strong> on <strong>{formData.date} at {formData.time}</strong>.
              </p>
              
              <div className="p-4 rounded-xl bg-champagne/60 border border-gold/30 max-w-md text-xs text-charcoal/80 mb-8 text-left">
                <p className="font-semibold text-forest-deep mb-1 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  <span>Next Step: Final Availability Check</span>
                </p>
                <p>
                  Our team at {BUSINESS_INFO.businessName} will reply on WhatsApp to confirm therapist and suite availability. Your appointment is officially secured once confirmed by the spa.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#25D366] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#20ba59] transition-colors shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Re-open WhatsApp Message</span>
                </a>

                <button
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-full border border-forest-deep/30 text-forest-deep text-xs uppercase tracking-widest font-medium hover:bg-forest-deep/5 transition-colors"
                >
                  <span>Book Another Appointment</span>
                </button>
              </div>
            </div>
          ) : (
            /* Active Booking Form */
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs uppercase tracking-wider font-semibold text-forest-deep mb-2">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="fullName"
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: '' });
                      }}
                      className={`w-full px-4 py-3.5 rounded-xl bg-champagne-light/50 border text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                        errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-gold/30 hover:border-gold'
                      }`}
                      required
                    />
                    <User className="w-4 h-4 text-warmgrey absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="phone" className="block text-xs uppercase tracking-wider font-semibold text-forest-deep mb-2">
                    Mobile Number (WhatsApp) <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      className={`w-full px-4 py-3.5 rounded-xl bg-champagne-light/50 border text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                        errors.phone ? 'border-red-400 bg-red-50/20' : 'border-gold/30 hover:border-gold'
                      }`}
                      required
                    />
                    <Phone className="w-4 h-4 text-warmgrey absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

              </div>

              {/* Treatment & Duration Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Select Treatment */}
                <div>
                  <label htmlFor="treatment" className="block text-xs uppercase tracking-wider font-semibold text-forest-deep mb-2">
                    Select Treatment <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="treatment"
                    value={formData.treatment}
                    onChange={handleTreatmentChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-champagne-light/50 border border-gold/30 hover:border-gold text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold transition-colors"
                  >
                    {SERVICES_DATA.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.category})
                      </option>
                    ))}
                    <option value="Custom Wellness Package">Custom Wellness Package</option>
                    <option value="Couple Jacuzzi & Suite Special">Couple Jacuzzi & Suite Special</option>
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label htmlFor="duration" className="block text-xs uppercase tracking-wider font-semibold text-forest-deep mb-2">
                    Session Duration
                  </label>
                  <select
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-champagne-light/50 border border-gold/30 hover:border-gold text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold transition-colors"
                  >
                    {availableDurations.map((dur) => (
                      <option key={dur} value={dur}>
                        {dur}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Date & Time Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Preferred Date */}
                <div>
                  <label htmlFor="date" className="block text-xs uppercase tracking-wider font-semibold text-forest-deep mb-2">
                    Preferred Date <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="date"
                      type="date"
                      min={todayStr}
                      value={formData.date}
                      onChange={(e) => {
                        setFormData({ ...formData, date: e.target.value });
                        if (errors.date) setErrors({ ...errors, date: '' });
                      }}
                      className={`w-full px-4 py-3.5 rounded-xl bg-champagne-light/50 border text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                        errors.date ? 'border-red-400 bg-red-50/20' : 'border-gold/30 hover:border-gold'
                      }`}
                      required
                    />
                    <Calendar className="w-4 h-4 text-warmgrey absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.date && (
                    <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Time */}
                <div>
                  <label htmlFor="time" className="block text-xs uppercase tracking-wider font-semibold text-forest-deep mb-2">
                    Preferred Time Slot <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-champagne-light/50 border border-gold/30 hover:border-gold text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold transition-colors"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    <Clock className="w-4 h-4 text-warmgrey absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

              </div>

              {/* Special Requests / Notes */}
              <div>
                <label htmlFor="notes" className="block text-xs uppercase tracking-wider font-semibold text-forest-deep mb-2">
                  Special Requests / Preferences (Optional)
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  placeholder="e.g. Focus on shoulder and neck stiffness, prefer firm pressure, visiting as a couple..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-champagne-light/50 border border-gold/30 hover:border-gold text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-gold transition-colors resize-none"
                />
              </div>

              {/* Disclaimer Notice */}
              <div className="p-3.5 rounded-xl bg-champagne/50 border border-gold/20 text-[11px] text-warmgrey-dark flex items-start space-x-2">
                <Sparkles className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  Submitting this form connects you directly with {BUSINESS_INFO.businessName} ({BUSINESS_INFO.displayPhone}) via WhatsApp to verify therapist schedule and finalize your slot.
                </span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-forest-deep hover:bg-forest-light active:bg-forest-dark text-ivory font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3 group"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Send WhatsApp Booking Request</span>
                <Send className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
              </button>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
