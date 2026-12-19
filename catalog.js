/**
 * shreekandhantraders — Dynamic Site Configuration & Product Catalog
 * Edit this file anytime to update contact info, enable GST invoicing,
 * adjust minimum orders, reveal prices, or add new material categories
 * (e.g., Steel / TMT Bars, Bricks, Sand & Aggregates, Plywood).
 */
window.SITE_CONFIG = {
  brandName: "shreekandhantraders",
  brandTagline: "WHOLESALE CONSTRUCTION MATERIALS",
  siteUrl: "https://shreekandhantraders.onrender.com/",
  isTestSite: true,

  // Primary contact details
  contactPerson: "Karthiyekan",
  contactPhone: "+91 96779 29751",
  contactEmail: "shreekandhantraders1@gmail.com",

  // Bottom bar / Bulk Order Support details
  bulkSupportPhone: "+91 98400 98400",
  bulkSupportEmail: "shreekandhantraders@gmail.com",

  // Hero promotion details
  hero: {
    eyebrow: "BULK WHOLESALE SUPPLY",
    headlineTop: "SPECIAL",
    headlineAccent: "BULK PRICING",
    leadPrefix: "Buy",
    leadHighlightOne: "50+ Bags",
    leadMiddle: "of",
    leadHighlightTwo: "Premium Cement",
    leadSuffix: "at wholesale rates tailored to your order.",
    priceLabel: "PRICE",
    priceValue: "Contact for Price",
    priceNote: "DISCLOSED ON CALL",
    minOrderBadge: "MINIMUM ORDER: 50 BAGS",
    sealTop: "BEST PRICE",
    sealMain: "ON BULK",
    sealBottom: "ORDERS",
  },

  // Feature flags (flip to true later when ready)
  features: {
    gstInvoiceEnabled: false,
    gstInvoiceLabel: "GST Invoice",
    gstInvoiceInactiveNote: "Coming Soon",
  },

  // Trust strip items under hero pricing
  highlights: [
    { icon: "truck", title: "Fast Delivery", subtitle: "Reliable Dispatch" },
    { icon: "bag", title: "Fresh Stock", subtitle: "Always Ready" },
    { icon: "shield", title: "100% Genuine", subtitle: "Authorized Brands" },
    { icon: "headset", title: "Bulk Support", subtitle: "Direct Contact" },
  ],

  // Material categories (add more objects here later, e.g., steel, bricks, sand)
  categories: [
    { id: "all", label: "All Materials" },
    { id: "cement", label: "Cement" },
  ],

  // Product catalog (add new materials here anytime)
  materials: [
    {
      id: "priya-cement",
      category: "cement",
      name: "Priya Cement",
      shortLabel: "PRIYA CEMENT",
      grade: "PPC Cement",
      bagSize: "50 kg",
      minOrder: "50 Bags",
      price: null, // Keep null to show "Contact for Price"
      badgeStyle: "navy",
      bagTheme: "priya",
      description:
        "Durable Portland Pozzolana Cement suited for residential, plastering, and general masonry work.",
      available: true,
      featured: true,
    },
    {
      id: "ultratech-cement",
      category: "cement",
      name: "UltraTech Cement",
      shortLabel: "ULTRATECH CEMENT",
      grade: "OPC / PPC",
      bagSize: "50 kg",
      minOrder: "50 Bags",
      price: null, // Keep null to show "Contact for Price"
      badgeStyle: "orange",
      bagTheme: "ultratech",
      description:
        "Engineered high-strength cement trusted for structural concrete, foundations, slabs, and large projects.",
      available: true,
      featured: true,
    },
    {
      id: "maha-cement",
      category: "cement",
      name: "Maha Cement",
      shortLabel: "MAHA CEMENT",
      grade: "PPC / OPC",
      bagSize: "50 kg",
      minOrder: "50 Bags",
      price: null, // Keep null to show "Contact for Price"
      badgeStyle: "navy",
      bagTheme: "maha",
      description:
        "Consistent setting and strong bonding performance for commercial builds, beams, and everyday construction.",
      available: true,
      featured: true,
    },
  ],

  // Preview placeholder for future expansion (visible in catalog roadmap strip)
  upcomingCategories: [
    "TMT Steel Bars",
    "Bricks & Blocks",
    "M-Sand & Aggregates",
    "Construction Chemicals",
  ],
};
