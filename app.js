(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  let activeSlide = 0;
  let activeView = "home";
  let activeCategory = "all";
  let touchStartX = null;

  const BAG_SYMBOLS = {
    priya: "P",
    maha: "M",
  };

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

  function formatPriceInfo(material) {
    if (typeof material.pricePerBag === "number" && material.pricePerBag > 0) {
      const perKg = material.pricePerBag / (material.bagWeightKg || 50);
      return {
        bag: `₹${material.pricePerBag.toFixed(0)} / bag`,
        perKg: `₹${perKg.toFixed(2)} / kg`,
      };
    }
    return {
      bag: "Contact for Price",
      perKg: "Contact for Price",
    };
  }

  /* ---------- View Router (home / brands / contact) ---------- */
  function setView(viewName, updateHash = true) {
    const valid = ["home", "brands", "contact"];
    activeView = valid.includes(viewName) ? viewName : "home";

    document.body.classList.toggle("view-home", activeView === "home");

    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `view-${activeView}`);
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === activeView);
    });

    if (updateHash) {
      const nextHash = `#${activeView}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, "", nextHash);
      }
    }

    if (activeView !== "home") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  /* ---------- 4-Slide Horizontal Carousel ---------- */
  function renderSlide() {
    const slides = cfg.slides;
    if (!slides || !slides.length) return;

    const current = slides[activeSlide];
    const stageEl = document.querySelector(".slides-stage");
    const ambientEl = document.getElementById("slide-ambient");
    const img = document.getElementById("slide-image");
    const counter = document.getElementById("slide-counter");
    const dots = document.getElementById("slide-dots");

    if (stageEl && current.bg) {
      stageEl.style.background = current.bg;
    }
    if (ambientEl) {
      ambientEl.style.backgroundImage = `url("${current.image}")`;
    }
    if (img) {
      img.src = current.image;
      img.alt = current.alt;
      img.style.animation = "none";
      void img.offsetWidth;
      img.style.animation = "slideFadeIn 0.28s ease";
    }
    if (counter) {
      counter.textContent = `${activeSlide + 1} / ${slides.length}`;
    }
    if (dots) {
      dots.innerHTML = slides
        .map(
          (s, idx) =>
            `<button type="button" class="slide-dot ${idx === activeSlide ? "active" : ""}" data-slide-index="${idx}" aria-label="Go to page ${idx + 1}: ${escapeHtml(s.title)}"></button>`
        )
        .join("");
    }
  }

  function stepSlide(delta) {
    const total = cfg.slides.length;
    activeSlide = (activeSlide + delta + total) % total;
    renderSlide();
  }

  /* ---------- Preload slides 2..4 for instant transitions ---------- */
  function preloadSlides() {
    cfg.slides.forEach((s, idx) => {
      if (idx === 0) return;
      const pre = new Image();
      pre.src = s.image;
    });
  }

  /* ---------- Cement Brands View ---------- */
  function renderCategories() {
    const tabs = document.getElementById("filter-tabs");
    if (!tabs) return;
    tabs.innerHTML = cfg.categories
      .map(
        (cat) =>
          `<button type="button" class="filter-tab ${cat.id === activeCategory ? "active" : ""}" data-category="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</button>`
      )
      .join("");
  }

  function buildProductVisual(m) {
    if (m.image) {
      return `<img class="product-photo" src="${escapeHtml(m.image)}" alt="${escapeHtml(m.name)} ${escapeHtml(m.bagSize)}" />`;
    }
    const symbol = BAG_SYMBOLS[m.bagTheme] || m.name.charAt(0);
    return `
      <div class="mini-bag ${escapeHtml(m.bagTheme)}">
        <span class="mini-bag-tag">BULK SUPPLY</span>
        <div class="mini-bag-emblem">${escapeHtml(symbol)}</div>
        <div class="mini-bag-name">${escapeHtml(m.name)}</div>
        <span class="mini-bag-weight">${escapeHtml(m.bagSize)}</span>
      </div>`;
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
        const prices = formatPriceInfo(m);
        return `
          <article class="product-card">
            <div class="product-visual">${buildProductVisual(m)}</div>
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
              <div class="price-breakdown">
                <div class="price-cell">
                  <small>Per kg Cost</small>
                  <strong>${escapeHtml(prices.perKg)}</strong>
                </div>
                <div class="price-cell">
                  <small>${escapeHtml(m.bagSize)} Bag Price</small>
                  <strong>${escapeHtml(prices.bag)}</strong>
                </div>
              </div>
              <button type="button" class="btn-card" data-open-quote="${escapeHtml(m.id)}">
                Request Quote — ${escapeHtml(cfg.contactPhone)}
              </button>
            </div>
          </article>`;
      })
      .join("");

    const chips = document.getElementById("upcoming-chips");
    if (chips) {
      chips.innerHTML = cfg.upcomingCategories
        .map((c) => `<span class="upcoming-chip">${escapeHtml(c)}</span>`)
        .join("");
    }
  }

  /* ---------- Contact View (ONLY Verified User Details) ---------- */
  function renderContact() {
    const heroPhone = document.getElementById("contact-hero-phone");
    const heroCall = document.getElementById("contact-hero-call");
    const heroMail = document.getElementById("contact-hero-mail");
    if (heroPhone) heroPhone.textContent = cfg.contactPhone;
    if (heroCall) heroCall.href = sanitizePhoneHref(cfg.contactPhone);
    if (heroMail) heroMail.href = `mailto:${cfg.contactEmail}`;

    const grid = document.getElementById("contact-grid");
    if (!grid) return;

    grid.innerHTML = `
      <div class="contact-card">
        <small>Contact Person</small>
        <strong>${escapeHtml(cfg.contactPerson)}</strong>
        <p>Direct contact for wholesale cement prices and order confirmation.</p>
      </div>
      <div class="contact-card">
        <small>Contact Number</small>
        <a href="${sanitizePhoneHref(cfg.contactPhone)}">${escapeHtml(cfg.contactPhone)}</a>
        <p>Call directly for per-kg &amp; per-bag bulk rates.</p>
      </div>
      <div class="contact-card">
        <small>Email ID</small>
        <a href="mailto:${escapeHtml(cfg.contactEmail)}">${escapeHtml(cfg.contactEmail)}</a>
        <p>Send bulk quantity requirements for quotation.</p>
      </div>
      <div class="contact-card is-disabled">
        <small>${escapeHtml(cfg.features.gstInvoiceLabel)}</small>
        <strong>${cfg.features.gstInvoiceEnabled ? "Provided" : escapeHtml(cfg.features.gstInvoiceInactiveNote)}</strong>
        <p>${cfg.features.gstInvoiceEnabled ? "GST billing available for bulk orders." : "Test website preview — invoicing feature is currently inactive."}</p>
      </div>
    `;
  }

  /* ---------- Request Quote Modal ---------- */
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
    const previewPhone = document.getElementById("quote-preview-phone");
    const previewMail = document.getElementById("quote-preview-mail");
    const mailBtn = document.getElementById("quote-mailto");
    const callBtn = document.getElementById("quote-call");

    if (previewPhone) {
      previewPhone.textContent = cfg.contactPhone;
      previewPhone.href = sanitizePhoneHref(cfg.contactPhone);
    }
    if (previewMail) {
      previewMail.textContent = cfg.contactEmail;
    }
    if (!select || !qty || !mailBtn || !callBtn) return;

    const brand = cfg.materials.find((m) => m.id === select.value);
    const brandName = brand ? brand.name : "Cement";
    const bags = qty.value || "50";
    const sender = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Customer";

    const subject = `Bulk Quote Request: ${brandName} (${bags} Bags)`;
    const body = `Hello ${cfg.contactPerson},\n\nI would like to request the per-kg and per-bag price for ${brandName}.\nQuantity: ${bags} bags\nName: ${sender}\n\nPlease contact me with pricing and availability.`;

    mailBtn.href = `mailto:${cfg.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    callBtn.href = sanitizePhoneHref(cfg.contactPhone);
    callBtn.textContent = `Call ${cfg.contactPhone}`;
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

  /* ---------- Event Delegation ---------- */
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      const target = navBtn.getAttribute("data-nav");
      if (target === "home" && navBtn.hasAttribute("data-reset-slide")) {
        activeSlide = 0;
        renderSlide();
      }
      setView(target);
      return;
    }

    if (e.target.closest("[data-slide-prev]")) {
      stepSlide(-1);
      return;
    }
    if (e.target.closest("[data-slide-next]")) {
      stepSlide(1);
      return;
    }

    const dotBtn = e.target.closest("[data-slide-index]");
    if (dotBtn) {
      activeSlide = Number(dotBtn.getAttribute("data-slide-index")) || 0;
      renderSlide();
      return;
    }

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
    const modalOpen = document.getElementById("quote-modal")?.classList.contains("open");
    if (e.key === "Escape" && modalOpen) {
      closeQuoteModal();
      return;
    }
    if (activeView === "home" && !modalOpen) {
      if (e.key === "ArrowRight") stepSlide(1);
      if (e.key === "ArrowLeft") stepSlide(-1);
    }
  });

  // Touch swipe support on slide stage
  const stage = document.getElementById("carousel-view");
  if (stage) {
    stage.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchend",
      (e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) stepSlide(dx < 0 ? 1 : -1);
        touchStartX = null;
      },
      { passive: true }
    );
  }

  // Handle initial hash route
  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  renderSlide();
  preloadSlides();
  renderCategories();
  renderCatalog();
  renderContact();
  updateModalLinks();
  setView(["home", "brands", "contact"].includes(initialHash) ? initialHash : "home", false);
})();
