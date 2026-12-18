import { BUSINESS_INFO } from '../data/business';
import { BookingFormData } from '../types';

export function createWhatsAppBookingUrl(data: BookingFormData): string {
  const lines = [
    `Hello OMEGA SPA,`,
    `I would like to book an appointment.`,
    `Name: ${data.fullName}`,
    `Mobile: ${data.phone}`,
    `Treatment: ${data.treatment}`,
    `Duration: ${data.duration || 'Not specified'}`,
    `Date: ${data.date}`,
    `Time: ${data.time}`,
  ];

  if (data.notes && data.notes.trim()) {
    lines.push(`Special Request: ${data.notes.trim()}`);
  }

  lines.push(`Please confirm availability.`);
  lines.push(`Thank you.`);

  const fullText = lines.join('\n');
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(fullText)}`;
}

export function createWhatsAppInquiryUrl(customMessage?: string): string {
  const text = customMessage || BUSINESS_INFO.whatsappDefaultMsg;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function createWhatsAppTreatmentInquiry(treatmentName: string, duration?: string, price?: string): string {
  const msg = `Hello OMEGA SPA, I am interested in booking *${treatmentName}*${duration ? ` (${duration}${price ? ` - ${price}` : ''})` : ''} at OMEGA SPA. Could you please share the next available time slots?`;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
