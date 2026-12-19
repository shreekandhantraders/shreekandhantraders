(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const ICONS = {
    truck: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
    bag: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/><line x1="9" y1="13" x2="15" y2="13"/></svg>`,
    shield: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    headset: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.89.32 1.76.6 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.48-1.17a2 2 0 0 1 2.11-.45c.84.28 1.71.48 2.6.6A2 2 0 0 1 22 16.92z"/></svg>`,
    mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    invoice: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16l4-2 4 2 4-2 4 2V8z"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="13" y2="14"/></svg>`,
    cart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  };

  const BAG_SYMBOLS = {
    priya: "P",
    ultratech: "UT",
    maha: "M",
  };

  let activeCategory = "all";

  function sanitizePhoneHref(num) {
    return "tel:" + String(num).replace(/[^\d+]/g, "");
  }

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderBanner() {
    const el = document.getElementById("test-banner");
    if (!el) return;
    if (!cfg.isTestSite) {
      el.style.display = "none";
      return;
    }
    el.innerHTML =
      "<strong>TEST WEBSITE PREVIEW</strong> — Prices disclosed on contact. GST invoicing is currently inactive.";
  }

  function renderHero() {
    const h = cfg.hero;
    const set = (id, text) => {
      const node = document.getElementById(id);
      if (node) node.textContent = text;
    };

    set("hero-eyebrow", h.eyebrow);
    set("hero-title-top", h.headlineTop);
    set("hero-title-accent", h.headlineAccent);
    set("price-side-label", h.priceLabel);
    set("price-main", h.priceValue);
    set("price-sub", h.priceNote);
    set("min-order-badge", h.minOrderBadge);
    set("seal-top", h.sealTop);
    set("seal-ribbon", h.sealMain);
    set("seal-bottom", h.sealBottom);

    const lead = document.getElementById("hero-lead");
    if (lead) {
      lead.innerHTML = `${escapeHtml(h.leadPrefix)} <span class="highlight">${escapeHtml(h.leadHighlightOne)}</span> ${escapeHtml(h.leadMiddle)} <span class="highlight">${escapeHtml(h.leadHighlightTwo)}</span> ${escapeHtml(h.leadSuffix)}`;
    }

    const highlightsEl = document.getElementById("hero-highlights");
    if (highlightsEl) {
      highlightsEl.innerHTML = cfg.highlights
        .map(
          (item) => `
          <div class="highlight-item">
            <div class="highlight-icon">${ICONS[item.icon] || ""}</div>
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.subtitle)}</span>
          </div>`
        )
        .join("");
    }

    // Cement bags showcase stage (center = UltraTech elevated)
    const stage = document.getElementById("bags-stage");
    if (stage) {
      const featured = cfg.materials.filter((m) => m.featured).slice(0, 3);
      stage.innerHTML = featured
        .map((m, idx) => {
          const isCenter = idx === 1;
          const symbol = BAG_SYMBOLS[m.bagTheme] || m.name.charAt(0);
          return `
            <button type="button" class="bag-showcase ${isCenter ? "is-center" : ""}" data-open-quote="${escapeHtml(m.id)}" aria-label="Request quote for ${escapeHtml(m.name)}">
              <div class="cement-bag theme-${escapeHtml(m.bagTheme)}">
                <span class="bag-mark-top">BULK SUPPLY</span>
                <div class="bag-emblem">${escapeHtml(symbol)}</div>
                <div>
                  <div class="bag-brand-title">${escapeHtml(m.name)}</div>
                  <div class="bag-grade-line">${escapeHtml(m.grade)}</div>
                </div>
                <span class="bag-weight-pill">${escapeHtml(m.bagSize)}</span>
              </div>
              <span class="bag-label-pill ${escapeHtml(m.badgeStyle)}">${escapeHtml(m.shortLabel)}</span>
            </button>`;
        })
        .join("");
    }
  }

  function renderPromoBar() {
    const bar = document.getElementById("promo-bar-inner");
    if (!bar) return;

    const gstHtml = cfg.features.gstInvoiceEnabled
      ? `<div class="promo-item">
          <div class="promo-icon-circle">${ICONS.invoice}</div>
          <div>
            <small>Billing</small>
            <strong>GST Invoice Provided</strong>
          </div>
        </div>`
      : `<div class="promo-item is-inactive" title="Not active on this test website">
          <div class="promo-icon-circle">${ICONS.invoice}</div>
          <div>
            <small>${escapeHtml(cfg.features.gstInvoiceLabel)}<span class="inactive-chip">${escapeHtml(cfg.features.gstInvoiceInactiveNote)}</span></small>
            <strong>Not Activated Yet</strong>
          </div>
        </div>`;

    bar.innerHTML = `
      <a class="promo-item" href="${sanitizePhoneHref(cfg.bulkSupportPhone)}">
        <div class="promo-icon-circle">${ICONS.phone}</div>
        <div>
          <small>Bulk Order Support</small>
          <strong>${escapeHtml(cfg.bulkSupportPhone)}</strong>
        </div>
      </a>
      <a class="promo-item" href="mailto:${escapeHtml(cfg.bulkSupportEmail)}">
        <div class="promo-icon-circle">${ICONS.mail}</div>
        <div>
          <small>Email Enquiry</small>
          <strong>${escapeHtml(cfg.bulkSupportEmail)}</strong>
        </div>
      </a>
      ${gstHtml}
      <button type="button" class="order-btn" data-open-quote="">
        ${ICONS.cart}
        <span class="order-btn-text">
          <strong>ORDER NOW</strong>
          <small>REQUEST BULK QUOTE</small>
        </span>
      </button>
    `;
  }

  function renderCategories() {
    const tabs = document.getElementById("filter-tabs");
    if (!tabs) return;
    tabs.innerHTML = cfg.categories
      .map(
        (cat) => `
        <button type="button" class="filter-tab ${cat.id === activeCategory ? "active" : ""}" data-category="${escapeHtml(cat.id)}">
          ${escapeHtml(cat.label)}
        </button>`
      )
      .join("");
  }

  function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const items =
      activeCategory === "all"
        ? cfg.materials
        : cfg.materials.filter((m) => m.category === activeCategory);

    grid.innerHTML = items
      .map((m) => {
        const priceDisplay = m.price ? `₹${m.price} / bag` : "Contact for Price";
        return `
          <article class="product-card">
            <div class="product-card-top ${escapeHtml(m.bagTheme)}"></div>
            <div class="product-card-body">
              <div class="product-card-header">
                <h3>${escapeHtml(m.name)}</h3>
                <span class="stock-badge">${m.available ? "Available" : "Enquire"}</span>
              </div>
              <p class="product-desc">${escapeHtml(m.description)}</p>
              <div class="spec-row">
                <div class="spec-cell">
                  <span>Grade</span>
                  <strong>${escapeHtml(m.grade)}</strong>
                </div>
                <div class="spec-cell">
                  <span>Bag Size</span>
                  <strong>${escapeHtml(m.bagSize)}</strong>
                </div>
                <div class="spec-cell">
                  <span>Min Order</span>
                  <strong>${escapeHtml(m.minOrder)}</strong>
                </div>
              </div>
              <div class="product-footer">
                <div class="product-price">
                  <small>Bulk Price</small>
                  <strong>${escapeHtml(priceDisplay)}</strong>
                </div>
                <button type="button" class="btn-card" data-open-quote="${escapeHtml(m.id)}">
                  Get Price
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    const chipsEl = document.getElementById("upcoming-chips");
    if (chipsEl) {
      chipsEl.innerHTML = cfg.upcomingCategories
        .map((c) => `<span class="upcoming-chip">${escapeHtml(c)}</span>`)
        .join("");
    }
  }

  function renderContact() {
    const grid = document.getElementById("contact-grid");
    if (!grid) return;
    grid.innerHTML = `
      <div class="contact-card">
        <small>Contact Person</small>
        <strong>${escapeHtml(cfg.contactPerson)}</strong>
        <a href="${sanitizePhoneHref(cfg.contactPhone)}" style="margin-top:0.35rem;">${escapeHtml(cfg.contactPhone)}</a>
        <p>Direct contact for pricing and order confirmation.</p>
      </div>
      <div class="contact-card">
        <small>Primary Email</small>
        <a href="mailto:${escapeHtml(cfg.contactEmail)}">${escapeHtml(cfg.contactEmail)}</a>
        <p>Reach out for enquiries and bulk quotations.</p>
      </div>
      <div class="contact-card">
        <small>Bulk Order Support</small>
        <a href="${sanitizePhoneHref(cfg.bulkSupportPhone)}">${escapeHtml(cfg.bulkSupportPhone)}</a>
        <a href="mailto:${escapeHtml(cfg.bulkSupportEmail)}" style="font-size:0.9rem; margin-top:0.25rem;">${escapeHtml(cfg.bulkSupportEmail)}</a>
      </div>
      <div class="contact-card is-disabled">
        <small>GST Invoice</small>
        <strong>${cfg.features.gstInvoiceEnabled ? "Provided" : "Not Activated Yet"}</strong>
        <p>${cfg.features.gstInvoiceEnabled ? "GST billing available for bulk orders." : "Test website preview — invoicing feature will be enabled later."}</p>
      </div>
    `;
  }

  function populateModalOptions(selectedId) {
    const select = document.getElementById("quote-brand");
    if (!select) return;
    select.innerHTML = cfg.materials
      .map(
        (m) =>
          `<option value="${escapeHtml(m.id)}" ${m.id === selectedId ? "selected" : ""}>${escapeHtml(m.name)} (${escapeHtml(m.bagSize)})</option>`
      )
      .join("");
  }

  function updateModalLinks() {
    const select = document.getElementById("quote-brand");
    const qty = document.getElementById("quote-qty");
    const nameInput = document.getElementById("quote-name");
    const mailBtn = document.getElementById("quote-mailto");
    const callBtn = document.getElementById("quote-call");
    if (!select || !qty || !mailBtn || !callBtn) return;

    const brand = cfg.materials.find((m) => m.id === select.value);
    const brandName = brand ? brand.name : "Cement";
    const bags = qty.value || "50";
    const sender = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Customer";

    const subject = `Bulk Quote Request: ${brandName} (${bags} Bags)`;
    const body = `Hello ${cfg.contactPerson},\n\nI would like to request the bulk price for ${brandName}.\nQuantity: ${bags} bags\nName: ${sender}\n\nPlease share pricing and delivery details.`;

    mailBtn.href = `mailto:${cfg.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    callBtn.href = sanitizePhoneHref(cfg.contactPhone);
  }

  function openQuoteModal(materialId) {
    const backdrop = document.getElementById("quote-modal");
    if (!backdrop) return;
    populateModalOptions(materialId || (cfg.materials[1] && cfg.materials[1].id));
    updateModalLinks();
    backdrop.classList.add("open");
  }

  function closeQuoteModal() {
    const backdrop = document.getElementById("quote-modal");
    if (backdrop) backdrop.classList.remove("open");
  }

  document.addEventListener("click", (e) => {
    const catBtn = e.target.closest("[data-category]");
    if (catBtn) {
      activeCategory = catBtn.getAttribute("data-category");
      renderCategories();
      renderCatalog();
      return;
    }

    const quoteBtn = e.target.closest("[data-open-quote]");
    if (quoteBtn) {
      openQuoteModal(quoteBtn.getAttribute("data-open-quote"));
      return;
    }

    if (e.target.id === "quote-modal" || e.target.closest("[data-close-modal]")) {
      closeQuoteModal();
    }
  });

  document.addEventListener("input", (e) => {
    if (["quote-brand", "quote-qty", "quote-name"].includes(e.target.id)) {
      updateModalLinks();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeQuoteModal();
  });

  // Init
  renderBanner();
  renderHero();
  renderPromoBar();
  renderCategories();
  renderCatalog();
  renderContact();
})();
