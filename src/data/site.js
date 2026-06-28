import {
  Boxes,
  Truck,
  Warehouse,
  Globe2,
  ShieldCheck,
  BarChart3,
  Headphones,
  Recycle,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", to: "/#home" },
  { label: "Services", to: "/#services" },
  { label: "Why Us", to: "/#why" },
  { label: "About", to: "/#about" },
  { label: "Contact", to: "/#contact" },
];

export const SERVICES = [
  {
    icon: Warehouse,
    title: "Warehousing & Storage",
    description:
      "Climate-controlled, security-monitored warehouses with smart slotting to keep your inventory safe and accessible.",
  },
  {
    icon: Truck,
    title: "Last-Mile Distribution",
    description:
      "A GPS-tracked fleet delivering on-time, every time — from regional hubs straight to your customers' doors.",
  },
  {
    icon: Boxes,
    title: "Order Fulfilment",
    description:
      "Pick, pack, and ship with barcode-level accuracy and same-day dispatch on orders placed before 4 PM.",
  },
  {
    icon: Globe2,
    title: "Regional Coverage",
    description:
      "An integrated network spanning 120+ cities, connecting manufacturers to retailers without the friction.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Multi-point inspections and cold-chain compliance so every product arrives exactly as intended.",
  },
  {
    icon: Recycle,
    title: "Reverse Logistics",
    description:
      "Hassle-free returns, restocking, and recycling workflows that protect your margins and the planet.",
  },
];

export const FEATURES = [
  {
    icon: BarChart3,
    title: "Real-time visibility",
    description:
      "Track every shipment, SKU, and dock door from a single live dashboard.",
  },
  {
    icon: ShieldCheck,
    title: "99.4% on-time rate",
    description:
      "Service-level agreements you can build a business on, backed by data.",
  },
  {
    icon: Headphones,
    title: "Dedicated support",
    description:
      "A named account manager and 24/7 control tower for your operations.",
  },
];

export const STATS = [
  { value: "120+", label: "Cities served" },
  { value: "8.5M", label: "Parcels / year" },
  { value: "99.4%", label: "On-time delivery" },
  { value: "450+", label: "Retail partners" },
];

export const STEPS = [
  {
    step: "01",
    title: "Onboard",
    description:
      "We map your catalogue, routes, and SLAs, then sync them into our platform in days, not months.",
  },
  {
    step: "02",
    title: "Store & Sync",
    description:
      "Your stock lands in the nearest hub with live inventory counts visible from your dashboard.",
  },
  {
    step: "03",
    title: "Distribute",
    description:
      "Orders flow to our fleet automatically, optimised for the fastest, cheapest viable route.",
  },
  {
    step: "04",
    title: "Scale",
    description:
      "Add cities, channels, and volume on demand — the network grows with you, not against you.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "GT Enterprises took our regional delivery times from five days to next-day. Their dashboard alone replaced two of our spreadsheets.",
    name: "Aarti Mehta",
    role: "Ops Lead, FreshKart",
  },
  {
    quote:
      "We scaled into 40 new cities in a single quarter without hiring a logistics team. That's the GT network in action.",
    name: "Daniel Okafor",
    role: "Founder, NovaGoods",
  },
  {
    quote:
      "Reliable, transparent, and genuinely partner-minded. Their control tower feels like an extension of our own company.",
    name: "Priya Nair",
    role: "Supply Chain Director, HomeLine",
  },
];

export const CONTACT = {
  email: "hello@gtenterprises.co",
  phone: "+1 (800) 555-0142",
  address: "Hub 7, Logistics Park, Industrial Avenue",
};
