/**
 * Shree Kandhan Traders (shreekandhantraders) — Dynamic Site Configuration & Catalog
 * Single source of truth: update contact details, prices, GST toggle,
 * auto-slide banners, categories, or add new material lines here.
 */
window.SITE_CONFIG = {
  officialName: "Shree Kandhan Traders",
  brandName: "shreekandhantraders",
  brandTagline: "WHOLESALE CONSTRUCTION MATERIALS",
  cityRegion: "",
  siteUrl: "https://shreekandhantraders.onrender.com/",
  isTestSite: true,

  // ONLY verified contact details displayed across the entire website
  contactPerson: "Karthikeyan",
  contactPhone: "+91 96779 29751",
  contactEmail: "shreekandhantraders1@gmail.com",

  // Feature flags
  features: {
    gstInvoiceEnabled: false,
    gstInvoiceLabel: "GST Invoice",
    gstInvoiceInactiveNote: "Not Activated Yet",
  },

  // Autonomous smooth-sliding panoramic showcase (2.4s interval, seamless infinite glide)
  carouselIntervalMs: 2400,
  slides: [
    {
      id: 1,
      image: "assets/slide-1-panoramic.jpg",
      title: "A Strong Foundation Starts Here",
      alt: "A Strong Foundation Starts Here — Premium Construction Materials for Residential, Commercial, and Infrastructure Work",
    },
    {
      id: 2,
      image: "assets/slide-2-panoramic.jpg",
      title: "Every Strong Foundation Starts Here",
      alt: "Every Strong Foundation Starts Here — Trusted Building Materials for Every Project",
    },
    {
      id: 3,
      image: "assets/slide-3-panoramic.jpg",
      title: "Why Do Construction Professionals Choose Quality Materials?",
      alt: "Why Do Construction Professionals Choose Quality Materials — Quality Sand, Bricks, and Dust",
    },
    {
      id: 4,
      image: "assets/slide-4-panoramic.jpg",
      title: "Your Trusted Construction Material Supplier",
      alt: "Your Trusted Construction Material Supplier — High-quality cement and building materials",
    },
  ],

  // Material categories (easy to extend with Steel, Bricks, Sand, etc.)
  categories: [
    { id: "all", label: "All Materials" },
    { id: "cement", label: "Cement" },
  ],

  // Cement brands catalog (ACC Cement, UltraTech Cement, Ramco Cements)
  // Set `pricePerBag` to a number (e.g., 350) anytime to auto-display both bag price & per-kg cost.
  materials: [
    {
      id: "acc-cement",
      category: "cement",
      name: "ACC Cement",
      shortLabel: "ACC CEMENT",
      grade: "PPC / OPC",
      bagWeightKg: 50,
      bagSize: "50 kg",
      minOrder: "50 Bags",
      pricePerBag: null, // null → displays "Contact for Price"
      bagTheme: "acc",
      image: null,
      description:
        "Trusted ACC Limited cement engineered for superior durability, smooth finish, and dependable structural strength.",
      available: true,
    },
    {
      id: "ultratech-cement",
      category: "cement",
      name: "UltraTech Cement",
      shortLabel: "ULTRATECH CEMENT",
      grade: "OPC / PPC",
      bagWeightKg: 50,
      bagSize: "50 kg",
      minOrder: "50 Bags",
      pricePerBag: null, // null → displays "Contact for Price"
      bagTheme: "ultratech",
      image: "assets/ultratech-cement.jpg",
      description:
        "Aditya Birla Cement — The Engineer's Choice. Trusted for structural concrete, slabs, foundations, and large projects.",
      available: true,
    },
    {
      id: "ramco-cements",
      category: "cement",
      name: "Ramco Cements",
      shortLabel: "RAMCO CEMENTS",
      grade: "PPC / OPC",
      bagWeightKg: 50,
      bagSize: "50 kg",
      minOrder: "50 Bags",
      pricePerBag: null, // null → displays "Contact for Price"
      bagTheme: "ramco",
      image: null,
      description:
        "The Ramco Cements Limited — high-consistency cement ideal for residential builds, beams, plastering, and commercial projects.",
      available: true,
    },
  ],

  upcomingCategories: [
    "TMT Steel Bars",
    "Bricks & Blocks",
    "M-Sand & Aggregates",
    "Quality Dust",
  ],
};
