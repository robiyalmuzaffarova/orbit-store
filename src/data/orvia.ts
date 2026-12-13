export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface EditorialPillar {
  id: string;
  index: string;
  eyebrow: string;
  headline: string;
  italicWord: string;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  metricValue: string;
  metricLabel: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { index: "01", label: "Overview", href: "#overview" },
  { index: "02", label: "Architecture", href: "#technology" },
  { index: "03", label: "Features", href: "#features" },
  { index: "04", label: "App", href: "#app" },
  { index: "05", label: "Specs", href: "#specs" },
  { index: "06", label: "FAQ", href: "#faq" },
];

export const EDITORIAL_PILLARS: EditorialPillar[] = [
  {
    id: "health",
    index: "01",
    eyebrow: "Biometric Intelligence",
    headline: "Health, felt in",
    italicWord: "silence.",
    caption:
      "Optical PPG sensors, NTC skin temperature, and 3-axis motion capture heart rate, HRV, SpO₂, and recovery — without a screen on your wrist.",
    image: "./assets/feature-health.jpg",
    imageAlt:
      "Athlete resting calmly wearing the ORVIA Smart Ring with a subtle inner biometric optical glow",
    imagePosition: "object-[72%_20%]",
    metricValue: "24/7",
    metricLabel: "PPG · HRV · SpO₂ · Thermal",
  },
  {
    id: "pay",
    index: "02",
    eyebrow: "Contactless Commerce",
    headline: "Pay with a single",
    italicWord: "touch.",
    caption:
      "Tap any contactless terminal and keep moving. No wallet to pull, no bank cards to juggle, no phone battery to worry about.",
    image: "./assets/feature-pay.jpg",
    imageAlt:
      "Hand wearing the ORVIA Smart Ring tapping a minimalist matte-black contactless payment terminal with a lavender light ripple",
    imagePosition: "object-[32%_50%]",
    metricValue: "0.3s",
    metricLabel: "Instant Tap-to-Pay",
  },
  {
    id: "gps",
    index: "03",
    eyebrow: "Integrated Wayfinding",
    headline: "Built-in GPS. Leave",
    italicWord: "everything.",
    caption:
      "Step out for a morning run or cross a new city with only ORVIA on your hand. Routes, pace, and live location stay effortlessly synced.",
    image: "./assets/feature-gps.jpg",
    imageAlt:
      "Runner overlooking a twilight coastal bridge with luminous orbital light trails while wearing the ORVIA Smart Ring",
    imagePosition: "object-[72%_25%]",
    metricValue: "GPS",
    metricLabel: "Phone-Free Positioning",
  },
];

export const ESSENTIAL_SPECS: SpecRow[] = [
  {
    label: "Outer Architecture",
    value: "Aerospace titanium shell with PVD-coated armor & torsional subframe",
  },
  {
    label: "Biometric Sensors",
    value: "Optical PPG (Heart Rate, HRV, SpO₂), NTC skin temperature, 3-axis accelerometer",
  },
  {
    label: "Core Compute & Radio",
    value: "360° Flexible PCB, BLE SoC processor, 360° RF antenna, built-in GPS & tap-to-pay",
  },
  {
    label: "Battery & Power",
    value: "Curved high-density micro-battery (4–7 day autonomy) with inductive charging coil",
  },
  {
    label: "Inner Lining",
    value: "Hypoallergenic biocompatible resin with precision-molded optical lenses",
  },
  {
    label: "Companion App",
    value: "Unified iOS & Android experience for health insights, tap-to-pay & GPS tracking",
  },
  {
    label: "In the Box",
    value: "ORVIA Smart Ring, circular charging puck, USB cable, QR welcome & warranty card",
  },
  {
    label: "Packaging",
    value: "Plastic-free, recyclable two-tier presentation box",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How is ORVIA different from a smartwatch?",
    answer:
      "Zero screens, zero notifications pulling your eyes away, and zero wrist bulk. ORVIA brings continuous biometric tracking, contactless payments, and built-in GPS into a sculptural titanium ring.",
  },
  {
    question: "How long does the battery last?",
    answer:
      "The contoured internal micro-battery delivers 4 to 7 days of wear on a single charge and recharges contactlessly on the included circular inductive puck.",
  },
  {
    question: "Early Client vs. Beta Test User — which should I choose?",
    answer:
      "Select Early Client for priority launch access and complimentary store fitting. Select Beta Test User to test pre-release hardware and shape ORVIA directly with our team.",
  },
  {
    question: "How does ring sizing work?",
    answer:
      "Every early reservation includes guided sizing ahead of delivery, alongside complimentary in-person fitting at the ORVIA Orbit Store.",
  },
];
