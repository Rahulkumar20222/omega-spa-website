import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "therapy-turkish",
    idx: "01",
    name: "Turkish Massage",
    tagline: "The Imperial Ottoman Hammam & Deep Tissue Ritual",
    category: "Signature",
    img: "/images/gallery/amazing-wellness-spa-vip-couple-massage-suite.webp",
    desc: "The hammam tradition. Steam opens the pores first, then deep tissue work, gentle stretching and aromatic oil — all in a warm, steamy sanctuary designed for profound renewal.",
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
    tagline: "Private Hydrotherapy Jet Chamber & Full Body Massage",
    category: "Hydrotherapy",
    img: "/images/gallery/amazing-wellness-spa-jacuzzi-bath-rose-petals.webp",
    desc: "A combined massage and jacuzzi relaxation experience. Heated hydrotherapy jets melt away physical stress before a rhythmic massage restores tranquil harmony.",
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
    tagline: "Therapeutic Muscle Knot Relief & Structural Release",
    category: "Therapeutic",
    img: "/images/massage2.jpg",
    desc: "Targeted deep pressure technique focusing on deeper muscle layers to ease chronic stiffness, postural strain, and muscular fatigue.",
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
    tagline: "Comprehensive Head-to-Toe Tension Dissolution",
    category: "Therapeutic",
    img: "/images/massage1.jpg",
    desc: "Full body therapy designed to relieve tension, release muscle knots, and restore full physical vitality and serene mental clarity.",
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
    tagline: "Custom Essential Oil Blends for Mind & Body Harmony",
    category: "Specialty",
    img: "/images/gallery/amazing-wellness-spa-luxury-double-treatment-room.webp",
    desc: "Essential oils chosen for how you want to feel, inhaled and worked into the skin. Hand-selected botanical essences tailored for stress relief, deep sleep, or refreshing lift.",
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
    tagline: "Cooling Herbal Thai Balm & Acupressure Stretch",
    category: "Specialty",
    img: "/images/gallery/amazing-wellness-spa-thai-oil-massage-treatment.webp",
    desc: "A deeply invigorating massage treatment using authentic cooling herbal Thai balm for joint and muscle relief, improving flexibility and easing soreness.",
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
    tagline: "Skin Exfoliation & Nourishing Full Body Therapy",
    category: "Signature",
    img: "/images/room2.jpg",
    desc: "A combined rejuvenating full body massage and natural exfoliating botanical body scrub for glowing, velvet-smooth skin and absolute calmness.",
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
    tagline: "Warm Herbal Oil Infusion for Deep Comfort & Joint Mobility",
    category: "Therapeutic",
    img: "/images/gallery/amazing-wellness-spa-full-body-massage-therapy.webp",
    desc: "A soothing and deeply comforting massage using warm therapeutic herbal oil to melt away stress, improve circulation, and enhance joint mobility.",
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
    tagline: "Rich Hydrating Massage Cream for Silk-Smooth Skin",
    category: "Therapeutic",
    img: "/images/room1.jpg",
    desc: "A smooth and comfortable massage using rich nourishing massage cream to deeply hydrate dry skin and ease muscular tightness.",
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
    tagline: "Oil-Free Acupressure Compression & Assisted Stretching",
    category: "Specialty",
    img: "/images/gallery/amazing-wellness-spa-ayurvedic-therapy-room.webp",
    desc: "A relaxing pressure-based massage session performed over comfortable clothing without oil to relieve body aches, fatigue, and muscular rigidity.",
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
