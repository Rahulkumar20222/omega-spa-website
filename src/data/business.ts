const BUSINESS_ADDRESS =
  "3A, 2nd Floor, Near Bikaner, Lajpat Nagar, New Delhi, Delhi 110024, India";

const ENCODED_ADDRESS = encodeURIComponent(BUSINESS_ADDRESS);

export const BUSINESS_INFO = {
  businessName: "OMEGA SPA",

  brandSubtitle: "Luxury Wellness Sanctuary",

  tagline: "Escape the Ordinary. Embrace the Extraordinary.",

  // Contact Information
  phone: "+918797191340",

  displayPhone: "+91 8797191340",

  whatsappNumber: "918797191340",

  email: "omegaspainfo@gmail.com",

  // Business Address
  address: BUSINESS_ADDRESS,

  streetAddress: "3A, 2nd Floor, Near Bikaner, Lajpat Nagar",

  landmark: "Near Bikaner, Lajpat Nagar",

  postalCode: "110024",

  city: "New Delhi",

  state: "Delhi",

  country: "India",

  // Business Opening Hours
  openingHours: "Mon - Sun: Working 24 hours",

  // Google Maps Search
  mapsSearchUrl:
    `https://www.google.com/maps/search/?api=1&query=${ENCODED_ADDRESS}`,

  // Google Maps Directions
  mapsDirectionsUrl:
    `https://www.google.com/maps/dir/?api=1&destination=${ENCODED_ADDRESS}`,

  // Google Maps Embed
  mapsEmbedUrl:
    `https://maps.google.com/maps?q=${ENCODED_ADDRESS}&t=&z=17&ie=UTF8&iwloc=&output=embed`,

  // Default WhatsApp Inquiry Message
  whatsappDefaultMsg:
    "Hello OMEGA SPA, I would like to inquire about booking an appointment."
};

// Backward compatibility
export const SPA_INFO = BUSINESS_INFO;