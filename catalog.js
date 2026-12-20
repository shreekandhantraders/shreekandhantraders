/**
 * shreekandhantraders — Dynamic Site Configuration & Product Catalog
 * Single source of truth: update contact info, slide images, prices,
 * GST invoice status, categories, or add new material lines here.
 */
window.SITE_CONFIG = {
  officialName: "Shree Kandhan Traders",
  brandName: "shreekandhantraders",
  brandTagline: "WHOLESALE CONSTRUCTION MATERIALS",
  cityRegion: "", // Add your city/state here anytime (e.g., "Chennai, Tamil Nadu")
  siteUrl: "https://shreekandhantraders.onrender.com/",
  isTestSite: true,

  // ONLY verified contact details to display across the entire website
  contactPerson: "Karthikeyan",
  contactPhone: "+91 96779 29751",
  contactEmail: "shreekandhantraders1@gmail.com",

  // Feature flags
  features: {
    gstInvoiceEnabled: false,
    gstInvoiceLabel: "GST Invoice",
    gstInvoiceInactiveNote: "Not Activated Yet",
  },

  // 4-page full-bleed 16:9 landscape template (exact order 1 → 4)
  slides: [
    {
      id: 1,
      image: "assets/slide-1-wide.jpg",
      bg: "linear-gradient(180deg, #e8f0f9 0%, #f5f7fa 62%, #d8dee6 100%)",
      title: "A Strong Foundation Starts Here",
      alt: "A Strong Foundation Starts Here — Premium Construction Materials for Residential, Commercial, and Infrastructure Work",
    },
    {
      id: 2,
      image: "assets/slide-2-wide.jpg",
      bg: "linear-gradient(180deg, #efe6d7 0%, #f4ede1 65%, #e2d5c1 100%)",
      title: "Every Strong Foundation Starts Here",
      alt: "Every Strong Foundation Starts Here — Trusted Building Materials for Every Project",
    },
    {
      id: 3,
      image: "assets/slide-3-wide.jpg",
      bg: "linear-gradient(180deg, #edf4fb 0%, #f7f9fc 62%, #dfe4ea 100%)",
      title: "Why Do Construction Professionals Choose Quality Materials?",
      alt: "Why Do Construction Professionals Choose Quality Materials — Quality Sand, Bricks, and Dust",
    },
    {
      id: 4,
      image: "assets/slide-4-wide.jpg",
      bg: "linear-gradient(180deg, #d8e3ef 0%, #edf2f7 55%, #bcc6d3 100%)",
      title: "Your Trusted Construction Material Supplier",
      alt: "Your Trusted Construction Material Supplier — High-quality cement and building materials",
    },
  ],

  // Material categories (easy to extend with Steel, Bricks, Sand, etc.)
  categories: [
    { id: "all", label: "All Materials" },
    { id: "cement", label: "Cement" },
  ],

  // Cement brands catalog
  // Set `pricePerBag` to a number (e.g., 350) anytime to auto-display both bag price & per-kg cost.
  materials: [
    {
      id: "priya-cement",
      category: "cement",
      name: "Priya Cement",
      shortLabel: "PRIYA CEMENT",
      grade: "PPC Cement",
      bagWeightKg: 50,
      bagSize: "50 kg",
      minOrder: "50 Bags",
      pricePerBag: null, // null → displays "Contact for Price"
      bagTheme: "priya",
      image: null,
      description:
        "Durable Portland Pozzolana Cement suited for residential, plastering, and general masonry work.",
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
      id: "maha-cement",
      category: "cement",
      name: "Maha Cement",
      shortLabel: "MAHA CEMENT",
      grade: "PPC / OPC",
      bagWeightKg: 50,
      bagSize: "50 kg",
      minOrder: "50 Bags",
      pricePerBag: null, // null → displays "Contact for Price"
      bagTheme: "maha",
      image: null,
      description:
        "Consistent setting and strong bonding performance for commercial builds, beams, and everyday construction.",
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
