(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const slides = cfg.slides || [];
  const totalSlides = slides.length;
  let trackIndex = 0; // 0..totalSlides (totalSlides = seamless clone of slide 0)
  let autoTimer = null;
  let activeCategory = "all";

  const BAG_SYMBOLS = {
    acc: "ACC",
    ramco: "R",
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

  /* ---------- Autonomous Silky-Smooth Infinite Horizontal Carousel ---------- */
  function buildCarousel() {
    const track = document.getElementById("slide-track");
    const dots = document.getElementById("slide-dots");
    if (!track || !totalSlides) return;

    // Append a clone of slide 0 at the end so 4 → 1 slides smoothly rightward with zero jump
    const renderList = [...slides, slides[0]];
    track.innerHTML = renderList
      .map(
        (s, idx) => `
          <div class="slide-item" aria-hidden="${idx === totalSlides ? "true" : "false"}">
            <img class="slide-img" src="${escapeHtml(s.image)}" alt="${escapeHtml(s.alt)}" loading="${idx === 0 ? "eager" : "eager"}" />
          </div>`
      )
      .join("");

    if (dots) {
      dots.innerHTML = slides
        .map(
          (s, idx) =>
            `<button type="button" class="slide-dot ${idx === 0 ? "active" : ""}" data-slide-index="${idx}" aria-label="Go to slide ${idx + 1}: ${escapeHtml(s.title)}"></button>`
        )
        .join("");
    }

    track.addEventListener("transitionend", () => {
      if (trackIndex === totalSlides) {
        track.classList.add("no-transition");
        trackIndex = 0;
        track.style.transform = "translate3d(0%, 0, 0)";
        void track.offsetWidth;
        track.classList.remove("no-transition");
      }
    });

    updateSlideIndicators(0);
    startAutoSlide();
  }

  function updateSlideIndicators(realIdx) {
    const counter = document.getElementById("slide-counter");
    if (counter) {
      counter.textContent = `${realIdx + 1} / ${totalSlides}`;
    }
    document.querySelectorAll(".slide-dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === realIdx);
    });
  }

  function slideTo(nextTrackIdx) {
    const track = document.getElementById("slide-track");
    if (!track || !totalSlides) return;
    track.classList.remove("no-transition");
    trackIndex = nextTrackIdx;
    track.style.transform = `translate3d(-${trackIndex * 100}%, 0, 0)`;
    updateSlideIndicators(trackIndex % totalSlides);
  }

  function advanceSlide() {
    if (trackIndex >= totalSlides) {
      const track = document.getElementById("slide-track");
      if (track) {
        track.classList.add("no-transition");
        trackIndex = 0;
        track.style.transform = "translate3d(0%, 0, 0)";
        void track.offsetWidth;
        track.classList.remove("no-transition");
      }
    }
    slideTo(trackIndex + 1);
  }

  function startAutoSlide() {
    stopAutoSlide();
    const interval = Math.max(1800, Number(cfg.carouselIntervalMs) || 2400);
    autoTimer = window.setInterval(advanceSlide, interval);
  }

  function stopAutoSlide() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  /* ---------- Cement Brands Catalog ---------- */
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

  /* ---------- Contact & Inline Request Quote ---------- */
  function renderContact() {
    const heroName = document.getElementById("contact-hero-name");
    const heroPhone = document.getElementById("contact-hero-phone");
    const heroCall = document.getElementById("contact-hero-call");
    const heroMail = document.getElementById("contact-hero-mail");

    if (heroName) heroName.textContent = cfg.contactPerson;
    if (heroPhone) {
      heroPhone.textContent = cfg.contactPhone;
      heroPhone.href = sanitizePhoneHref(cfg.contactPhone);
    }
    if (heroCall) heroCall.href = sanitizePhoneHref(cfg.contactPhone);
    if (heroMail) heroMail.href = `mailto:${cfg.contactEmail}`;

    const grid = document.getElementById("contact-grid");
    if (!grid) return;

    grid.innerHTML = `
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

  function populateQuoteOptions() {
    const select = document.getElementById("quote-brand");
    if (!select) return;
    select.innerHTML = cfg.materials
      .map(
        (m, idx) =>
          `<option value="${escapeHtml(m.id)}" ${idx === 1 ? "selected" : ""}>${escapeHtml(m.name)} (${escapeHtml(m.bagSize)})</option>`
      )
      .join("");
  }

  function updateQuoteLinks() {
    const select = document.getElementById("quote-brand");
    const qty = document.getElementById("quote-qty");
    const nameInput = document.getElementById("quote-name");
    const previewPhone = document.getElementById("quote-preview-phone");
    const previewPerson = document.getElementById("quote-preview-person");
    const mailBtn = document.getElementById("quote-mailto");
    const callBtn = document.getElementById("quote-call");

    if (previewPhone) {
      previewPhone.textContent = cfg.contactPhone;
      previewPhone.href = sanitizePhoneHref(cfg.contactPhone);
    }
    if (previewPerson) {
      previewPerson.textContent = `${cfg.contactPerson} · ${cfg.contactEmail}`;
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

  /* ---------- Scroll-Spy Active Nav Highlight ---------- */
  function setupScrollSpy() {
    const sections = ["home", "brands", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          document.querySelectorAll(".nav-btn[data-section]").forEach((link) => {
            link.classList.toggle("active", link.getAttribute("data-section") === id);
          });
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ---------- Event Delegation ---------- */
  document.addEventListener("click", (e) => {
    const dotBtn = e.target.closest("[data-slide-index]");
    if (dotBtn) {
      const idx = Number(dotBtn.getAttribute("data-slide-index")) || 0;
      slideTo(idx);
      startAutoSlide();
      return;
    }

    const catBtn = e.target.closest("[data-category]");
    if (catBtn) {
      activeCategory = catBtn.getAttribute("data-category");
      renderCategories();
      renderCatalog();
    }
  });

  document.addEventListener("input", (e) => {
    if (["quote-brand", "quote-qty", "quote-name"].includes(e.target.id)) {
      updateQuoteLinks();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoSlide();
    else startAutoSlide();
  });

  // Init
  buildCarousel();
  renderCategories();
  renderCatalog();
  renderContact();
  populateQuoteOptions();
  updateQuoteLinks();
  setupScrollSpy();
})();
