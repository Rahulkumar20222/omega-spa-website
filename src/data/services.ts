import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "therapy-turkish",
    idx: "01",
    name: "Turkish Massage",
    tagline: "The Imperial Ottoman Hammam & Deep Tissue Ritual",
    category: "Signature",
    img: "/images/gallery/amazing-wellness-spa-vip-couple-massage-suite.webp",
    desc: "Experience Turkish Hammam massage at OMEGA SPA in Lajpat Nagar, Delhi. This traditional wellness ritual combines herbal steam, deep tissue massage, gentle stretching and aromatic oils for a relaxing full body experience.",
    steps: [
      "Purifying herbal steam to open pores & relax muscle fibers",
      "Vigorous deep tissue bodywork & restorative stretches",
      "Aromatic botanical oil nourishment to seal in vitality"
    ],
    facts: [
      { k: "90 MIN", v: "₹4,500" },
      { k: "120 MIN", v: "₹5,500" }
    ],
    priceOptions: [
      { duration: "90 min", price: "₹4,500", numericPrice: 4500 },
      { duration: "120 min", price: "₹5,500", numericPrice: 5500 }
    ],
    featured: true
  },
  {
    id: "therapy-massage-jacuzzi",
    idx: "02",
    name: "Massage & Jacuzzi",
    tagline: "Private Jacuzzi Spa & Full Body Massage",
    category: "Hydrotherapy",
    img: "/images/gallery/amazing-wellness-spa-jacuzzi-bath-rose-petals.webp",
    desc: "Enjoy a private Jacuzzi spa and full body massage experience at OMEGA SPA in South Delhi. Warm hydrotherapy jets and relaxing oil massage provide a peaceful escape from everyday stress.",
    steps: [
      "Warm hydrotherapy jets soothe muscles before massage",
      "Deeply relaxing full body oil therapy session",
      "Chamomile refreshment & quiet lounge rest"
    ],
    facts: [
      { k: "60 MIN", v: "₹2,000" },
      { k: "90 MIN", v: "₹2,500" },
      { k: "120 MIN", v: "₹3,500" }
    ],
    priceOptions: [
      { duration: "60 min", price: "₹2,000", numericPrice: 2000 },
      { duration: "90 min", price: "₹2,500", numericPrice: 2500 },
      { duration: "120 min", price: "₹3,500", numericPrice: 3500 }
    ],
    featured: true
  },
  {
    id: "therapy-deep-tissue",
    idx: "03",
    name: "Deep Tissue Massage",
    tagline: "Targeted Muscle Relaxation & Deep Pressure Therapy",
    category: "Therapeutic",
    img: "/images/massage2.jpg",
    desc: "Discover deep tissue massage in Lajpat Nagar, South Delhi. This targeted massage uses firm pressure and restorative stretching to focus on tight muscles, everyday stiffness and physical fatigue.",
    steps: [
      "Deep pressure muscle tissue warm up",
      "Targeted trigger point pressure therapy",
      "Restorative stretching and spinal alignment"
    ],
    facts: [
      { k: "60 MIN", v: "₹1,200" },
      { k: "90 MIN", v: "₹2,000" },
      { k: "120 MIN", v: "₹2,800" }
    ],
    priceOptions: [
      { duration: "60 min", price: "₹1,200", numericPrice: 1200 },
      { duration: "90 min", price: "₹2,000", numericPrice: 2000 },
      { duration: "120 min", price: "₹2,800", numericPrice: 2800 }
    ],
    featured: true
  },
  {
    id: "therapy-full-body",
    idx: "04",
    name: "Full Body Massage",
    tagline: "Head-to-Toe Relaxation & Body Wellness",
    category: "Therapeutic",
    img: "/images/massage1.jpg",
    desc: "Relax with a professional full body massage at OMEGA SPA in Lajpat Nagar. Enjoy head-to-toe massage techniques focused on easing everyday muscle tension, reducing stress and promoting overall relaxation.",
    steps: [
      "Full body warmup & gentle compression strokes",
      "Deep therapeutic muscle knot release",
      "Soothing head, neck and scalp relaxation"
    ],
    facts: [
      { k: "60 MIN", v: "₹1,000" },
      { k: "90 MIN", v: "₹1,800" },
      { k: "120 MIN", v: "₹2,500" }
    ],
    priceOptions: [
      { duration: "60 min", price: "₹1,000", numericPrice: 1000 },
      { duration: "90 min", price: "₹1,800", numericPrice: 1800 },
      { duration: "120 min", price: "₹2,500", numericPrice: 2500 }
    ],
    featured: true
  },
  {
    id: "therapy-aroma",
    idx: "05",
    name: "Aroma Therapy",
    tagline: "Aromatherapy Massage with Botanical Essential Oils",
    category: "Specialty",
    img: "/images/gallery/amazing-wellness-spa-luxury-double-treatment-room.webp",
    desc: "Experience aromatherapy massage at our wellness spa in South Delhi. Personalized botanical essential oils and gentle full body massage strokes create a soothing experience for relaxation and everyday stress relief.",
    steps: [
      "Aroma consultation & oil selection at reception",
      "Light, rhythmic and continuous full-body strokes",
      "Warm towel compress & calming tea finale"
    ],
    facts: [
      { k: "60 MIN", v: "₹2,500" },
      { k: "90 MIN", v: "₹3,000" },
      { k: "120 MIN", v: "₹3,500" }
    ],
    priceOptions: [
      { duration: "60 min", price: "₹2,500", numericPrice: 2500 },
      { duration: "90 min", price: "₹3,000", numericPrice: 3000 },
      { duration: "120 min", price: "₹3,500", numericPrice: 3500 }
    ],
    featured: false
  },
  {
    id: "therapy-thai-balm",
    idx: "06",
    name: "Thai Balm Massage",
    tagline: "Herbal Thai Balm Massage & Acupressure Stretching",
    category: "Specialty",
    img: "/images/gallery/amazing-wellness-spa-thai-oil-massage-treatment.webp",
    desc: "Enjoy Thai balm massage at OMEGA SPA in New Delhi. This refreshing wellness treatment combines cooling herbal balm, acupressure and gentle stretching for muscle relaxation and physical comfort.",
    steps: [
      "Herbal cooling balm warming application",
      "Acupressure stretching along primary Sen energy lines",
      "Deep relief for tight joints, lower back and legs"
    ],
    facts: [
      { k: "45 MIN", v: "₹1,500" },
      { k: "60 MIN", v: "₹2,000" },
      { k: "90 MIN", v: "₹2,700" }
    ],
    priceOptions: [
      { duration: "45 min", price: "₹1,500", numericPrice: 1500 },
      { duration: "60 min", price: "₹2,000", numericPrice: 2000 },
      { duration: "90 min", price: "₹2,700", numericPrice: 2700 }
    ],
    featured: false
  },
  {
    id: "therapy-massage-scrub",
    idx: "07",
    name: "Massage & Scrub",
    tagline: "Full Body Massage & Botanical Body Scrub",
    category: "Signature",
    img: "/images/room2.jpg",
    desc: "Refresh your skin with a full body massage and body scrub treatment in Lajpat Nagar. This spa experience combines natural botanical exfoliation, nourishing essential oils and relaxing massage techniques.",
    steps: [
      "Gentle botanical scrub exfoliation with natural salts",
      "Warm shower rinse and skin purification",
      "Nourishing essential oil massage finish"
    ],
    facts: [
      { k: "60 MIN", v: "₹1,800" },
      { k: "90 MIN", v: "₹2,000" },
      { k: "120 MIN", v: "₹2,800" }
    ],
    priceOptions: [
      { duration: "60 min", price: "₹1,800", numericPrice: 1800 },
      { duration: "90 min", price: "₹2,000", numericPrice: 2000 },
      { duration: "120 min", price: "₹2,800", numericPrice: 2800 }
    ],
    featured: false
  },
  {
    id: "therapy-hot-oil",
    idx: "08",
    name: "Oil / Hot Oil Massage",
    tagline: "Warm Herbal Oil Massage for Deep Relaxation",
    category: "Therapeutic",
    img: "/images/gallery/amazing-wellness-spa-full-body-massage-therapy.webp",
    desc: "Unwind with a relaxing hot oil massage at OMEGA SPA in South Delhi. Warm herbal oils, continuous massage strokes and soothing compresses create a comforting full body wellness experience.",
    steps: [
      "Warm Ayurvedic therapeutic oil application",
      "Synchronized continuous effleurage strokes",
      "Hot herbal compress relaxation"
    ],
    facts: [
      { k: "45 MIN", v: "₹1,200" },
      { k: "60 MIN", v: "₹1,800" },
      { k: "90 MIN", v: "₹2,400" }
    ],
    priceOptions: [
      { duration: "45 min", price: "₹1,200", numericPrice: 1200 },
      { duration: "60 min", price: "₹1,800", numericPrice: 1800 },
      { duration: "90 min", price: "₹2,400", numericPrice: 2400 }
    ],
    featured: false
  },
  {
    id: "therapy-cream",
    idx: "09",
    name: "Cream Massage",
    tagline: "Hydrating Body Cream Massage & Skin Nourishment",
    category: "Therapeutic",
    img: "/images/room1.jpg",
    desc: "Discover a nourishing cream massage at our spa in Lajpat Nagar, New Delhi. Rich moisturizing massage cream and gentle gliding strokes provide a soothing experience focused on skin hydration and relaxation.",
    steps: [
      "Application of herbal hydrating massage cream",
      "Gentle circular friction and long gliding strokes",
      "Warm towel compress finish"
    ],
    facts: [
      { k: "45 MIN", v: "₹1,200" },
      { k: "60 MIN", v: "₹1,600" },
      { k: "90 MIN", v: "₹2,200" }
    ],
    priceOptions: [
      { duration: "45 min", price: "₹1,200", numericPrice: 1200 },
      { duration: "60 min", price: "₹1,600", numericPrice: 1600 },
      { duration: "90 min", price: "₹2,200", numericPrice: 2200 }
    ],
    featured: false
  },
  {
    id: "therapy-dry",
    idx: "10",
    name: "Dry Massage",
    tagline: "Oil-Free Body Massage & Acupressure Stretching",
    category: "Specialty",
    img: "/images/gallery/amazing-wellness-spa-ayurvedic-therapy-room.webp",
    desc: "Experience an oil-free dry body massage at OMEGA SPA in Lajpat Nagar. Performed over comfortable clothing, this massage combines rhythmic pressure, acupressure and assisted stretching for everyday relaxation.",
    steps: [
      "Rhythmic palm and thumb compression",
      "Acupressure trigger point therapy",
      "Gentle full-body flexes and assisted stretches"
    ],
    facts: [
      { k: "45 MIN", v: "₹1,000" },
      { k: "60 MIN", v: "₹1,400" },
      { k: "90 MIN", v: "₹1,900" }
    ],
    priceOptions: [
      { duration: "45 min", price: "₹1,000", numericPrice: 1000 },
      { duration: "60 min", price: "₹1,400", numericPrice: 1400 },
      { duration: "90 min", price: "₹1,900", numericPrice: 1900 }
    ],
    featured: false
  }
];