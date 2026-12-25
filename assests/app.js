/* ==========================================================================
   کافه نور — Kafé Noor
   Pure Vanilla JavaScript Application (No Frameworks / No Build Step)
   Works directly on GitHub Pages via drag-and-drop.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    lang: "kafeNoor_lang",
    cart: "kafeNoor_cart",
    customerName: "kafeNoor_customerName",
    tableOrAddr: "kafeNoor_tableOrAddr"
  };

  const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

  function toPersianDigits(str) {
    return String(str).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPrice(amount, lang) {
    const fixed = Number(amount).toFixed(2);
    return lang === "fa" ? `$${toPersianDigits(fixed)}` : `$${fixed}`;
  }

  function formatCount(n, lang) {
    return lang === "fa" ? toPersianDigits(n) : String(n);
  }

  function getItemById(id) {
    return window.MENU_ITEMS.find((item) => item.id === id) || window.MENU_ITEMS[0];
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {
      // Ignore storage read errors
    }
    // Initial 2 items to faithfully match the imported Stitch cart badge (2)
    return [
      {
        uid: "seed-cortado",
        id: "cortado",
        sizeIdx: 0,
        milkIdx: 1,
        tempIdx: 0,
        note: "",
        qty: 1
      },
      {
        uid: "seed-saffron-latte",
        id: "saffron-latte",
        sizeIdx: 0,
        milkIdx: 0,
        tempIdx: 0,
        note: "",
        qty: 1
      }
    ];
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch (_) {
      // Ignore storage write errors
    }
  }

  function loadLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === "en" || saved === "fa") return saved;
    } catch (_) {
      // Ignore storage read errors
    }
    return "fa"; // Persian RTL default
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch (_) {
      // Ignore storage write errors
    }
  }

  const state = {
    lang: loadLang(),
    cart: loadCart(),
    filterCat: "all",
    search: "",
    sort: "featured",
    // Inline PDP state (index.html Velvet Cortado)
    inlinePdp: {
      id: "cortado",
      sizeIdx: 0,
      milkIdx: 1,
      tempIdx: 0,
      note: "",
      qty: 1
    },
    // Modal PDP state
    modalPdp: {
      open: false,
      id: "cortado",
      sizeIdx: 0,
      milkIdx: 1,
      tempIdx: 0,
      note: "",
      qty: 1
    },
    toastTimer: null
  };

  function t(key) {
    const dict = window.UI_TEXT[state.lang] || window.UI_TEXT.fa;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function calcCartEntryPrice(entry) {
    const item = getItemById(entry.id);
    const sizeDelta = item.sizes[entry.sizeIdx]?.delta || 0;
    const milkDelta = item.milks[entry.milkIdx]?.delta || 0;
    return item.basePrice + sizeDelta + milkDelta;
  }

  function getCartCount() {
    return state.cart.reduce((sum, entry) => sum + Number(entry.qty || 1), 0);
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, entry) => sum + calcCartEntryPrice(entry) * Number(entry.qty || 1), 0);
  }

  function showToast(message) {
    let el = document.getElementById("global-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "global-toast";
      el.className = "toast-container";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>${escapeHtml(message)}</span>`;
    el.classList.add("visible");
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.classList.remove("visible");
    }, 2600);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => fallbackCopy(text)
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function buildOrderMessage(extra) {
    const lang = state.lang;
    const lines = [];
    const header = lang === "fa" ? "☕ سفارش جدید — کافه نور" : "☕ New Order — Kafé Noor";
    lines.push(header);
    lines.push("──────────────────");

    const items = extra?.singleItem ? [extra.singleItem] : state.cart;
    if (items.length > 0 && (!extra || extra.includeCart !== false)) {
      items.forEach((entry, idx) => {
        const item = getItemById(entry.id);
        const unit = calcCartEntryPrice(entry);
        const lineTotal = unit * entry.qty;
        const sizeLabel = item.sizes[entry.sizeIdx]?.label[lang] || "";
        const milkLabel = item.milks[entry.milkIdx]?.label[lang] || "";
        const tempLabel = item.temps[entry.tempIdx]?.[lang] || "";
        const num = lang === "fa" ? toPersianDigits(idx + 1) : String(idx + 1);
        const qtyStr = lang === "fa" ? toPersianDigits(entry.qty) : String(entry.qty);
        lines.push(`${num}. ${item.title[lang]} × ${qtyStr} — ${formatPrice(lineTotal, lang)}`);
        lines.push(`   ${sizeLabel} | ${milkLabel} | ${tempLabel}`);
        if (entry.note && entry.note.trim()) {
          lines.push(
            lang === "fa"
              ? `   یادداشت: ${entry.note.trim()}`
              : `   Note: ${entry.note.trim()}`
          );
        }
      });
      const totalVal = items.reduce((s, e) => s + calcCartEntryPrice(e) * e.qty, 0);
      lines.push("──────────────────");
      lines.push(
        lang === "fa"
          ? `جمع کل: ${formatPrice(totalVal, lang)}`
          : `Total: ${formatPrice(totalVal, lang)}`
      );
    }

    const name = extra?.customerName ?? localStorage.getItem(STORAGE_KEYS.customerName) ?? "";
    const phone = extra?.phone ?? "";
    const orderType = extra?.orderType ?? "";
    const tableOrAddr =
      extra?.tableOrAddr ??
      localStorage.getItem(STORAGE_KEYS.tableOrAddr) ??
      (lang === "fa" ? window.CAFE_CONFIG.tableDefaultFa : window.CAFE_CONFIG.tableDefaultEn);
    const message = extra?.message ?? "";

    if (name.trim()) lines.push(lang === "fa" ? `نام: ${name.trim()}` : `Name: ${name.trim()}`);
    if (phone.trim()) lines.push(lang === "fa" ? `تماس: ${phone.trim()}` : `Phone: ${phone.trim()}`);
    if (orderType.trim()) lines.push(lang === "fa" ? `نوع سفارش: ${orderType.trim()}` : `Order Type: ${orderType.trim()}`);
    if (tableOrAddr.trim()) lines.push(lang === "fa" ? `میز / نشانی: ${tableOrAddr.trim()}` : `Table / Address: ${tableOrAddr.trim()}`);
    if (message.trim()) lines.push(lang === "fa" ? `توضیحات: ${message.trim()}` : `Message: ${message.trim()}`);

    return lines.join("\n");
  }

  function buildTelegramUrl(message) {
    const username = encodeURIComponent(window.CAFE_CONFIG.telegramUsername || "KafeNoorOrder");
    return `https://t.me/${username}?text=${encodeURIComponent(message)}`;
  }

  /* ==========================================================================
     Shared Header, Mobile Nav & Cart Drawer Injection
     ========================================================================== */
  function getCurrentPage() {
    const path = (window.location.pathname || "").toLowerCase();
    if (path.endsWith("products.html")) return "products";
    if (path.endsWith("about.html")) return "about";
    if (path.endsWith("contact.html")) return "contact";
    return "index";
  }

  function injectSharedShell() {
    const page = getCurrentPage();
    const headerSlot = document.getElementById("site-header-slot");
    if (headerSlot) {
      headerSlot.innerHTML = `
        <header class="site-header" id="site-header">
          <div class="container header-inner">
            <a href="./index.html" class="brand-link">
              <span class="brand-mark" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>
              </span>
              <span class="brand-text-group">
                <span class="brand-name font-display" data-i18n="brand">کافه نور</span>
                <span class="brand-sub tabular-nums" data-i18n="table">میز ۰۴</span>
              </span>
            </a>

            <nav class="desktop-nav" aria-label="Main navigation">
              <a href="./index.html" class="nav-link ${page === "index" ? "active" : ""}" data-i18n="navHome">خانه</a>
              <a href="./products.html" class="nav-link ${page === "products" ? "active" : ""}" data-i18n="navProducts">منو و محصولات</a>
              <a href="./about.html" class="nav-link ${page === "about" ? "active" : ""}" data-i18n="navAbout">درباره ما</a>
              <a href="./contact.html" class="nav-link ${page === "contact" ? "active" : ""}" data-i18n="navContact">تماس و سفارش</a>
            </nav>

            <div class="header-actions">
              <div class="lang-switch" role="group" aria-label="Language">
                <button type="button" class="lang-btn" data-set-lang="fa">فا</button>
                <button type="button" class="lang-btn" data-set-lang="en">EN</button>
              </div>
              <button type="button" class="icon-btn" id="cart-trigger-btn" data-i18n-aria="openCartAria" aria-label="باز کردن سبد سفارش">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                <span class="cart-badge tabular-nums" id="header-cart-badge">0</span>
              </button>
              <button type="button" class="icon-btn menu-toggle" id="mobile-menu-btn" data-i18n-aria="openMenuAria" aria-label="باز کردن منو" aria-expanded="false">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></svg>
              </button>
            </div>
          </div>
        </header>

        <nav class="mobile-nav-panel" id="mobile-nav-panel" aria-label="Mobile navigation">
          <a href="./index.html" class="mobile-nav-link ${page === "index" ? "active" : ""}" data-i18n="navHome">خانه</a>
          <a href="./products.html" class="mobile-nav-link ${page === "products" ? "active" : ""}" data-i18n="navProducts">منو و محصولات</a>
          <a href="./about.html" class="mobile-nav-link ${page === "about" ? "active" : ""}" data-i18n="navAbout">درباره ما</a>
          <a href="./contact.html" class="mobile-nav-link ${page === "contact" ? "active" : ""}" data-i18n="navContact">تماس و سفارش</a>
        </nav>
      `;
    }

    const footerSlot = document.getElementById("site-footer-slot");
    if (footerSlot) {
      footerSlot.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <div class="brand-name font-display" style="margin-bottom:10px;" data-i18n="brand">کافه نور</div>
                <p class="card-desc" style="-webkit-line-clamp:unset; max-width:34ch;" data-i18n="footerDesc"></p>
              </div>
              <div>
                <div class="footer-heading" data-i18n="footerPages">دسترسی سریع</div>
                <ul class="footer-links">
                  <li><a href="./index.html" data-i18n="navHome">خانه</a></li>
                  <li><a href="./products.html" data-i18n="navProducts">منو و محصولات</a></li>
                  <li><a href="./about.html" data-i18n="navAbout">درباره ما</a></li>
                  <li><a href="./contact.html" data-i18n="navContact">تماس و سفارش</a></li>
                </ul>
              </div>
              <div>
                <div class="footer-heading" data-i18n="footerContact">اطلاعات تماس</div>
                <ul class="footer-links">
                  <li data-i18n="infoAddressVal"></li>
                  <li class="tabular-nums" dir="ltr" style="text-align:start;">${escapeHtml(window.CAFE_CONFIG.phone)}</li>
                  <li><a href="https://t.me/${encodeURIComponent(window.CAFE_CONFIG.telegramUsername)}" target="_blank" rel="noopener noreferrer" dir="ltr" style="display:inline-block;">@${escapeHtml(window.CAFE_CONFIG.telegramUsername)}</a></li>
                </ul>
              </div>
              <div>
                <div class="footer-heading" data-i18n="footerHours">ساعات سرو</div>
                <ul class="footer-links">
                  <li data-i18n="infoHoursVal"></li>
                  <li>${escapeHtml(window.CAFE_CONFIG.instagram)}</li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span data-i18n="footerCopyright"></span>
              <a href="https://t.me/${encodeURIComponent(window.CAFE_CONFIG.telegramUsername)}" target="_blank" rel="noopener noreferrer" style="color:var(--dark-wood); font-weight:600;" data-i18n="orderTelegramDirect"></a>
            </div>
          </div>
        </footer>
      `;
    }

    // Cart Drawer & Backdrop
    if (!document.getElementById("cart-drawer")) {
      const wrap = document.createElement("div");
      wrap.innerHTML = `
        <div class="backdrop" id="cart-backdrop"></div>
        <aside class="cart-drawer" id="cart-drawer" aria-label="Order bag" aria-hidden="true">
          <div class="drawer-header">
            <div>
              <div class="drawer-title" data-i18n="cartTitle">سبد سفارش شما</div>
              <div class="eyebrow tabular-nums" id="drawer-subtitle"></div>
            </div>
            <button type="button" class="icon-btn" id="cart-close-btn" aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
          <div class="drawer-body" id="cart-drawer-body"></div>
          <div class="drawer-footer" id="cart-drawer-footer"></div>
        </aside>
      `;
      document.body.appendChild(wrap);
    }

    // Product Detail Modal
    if (!document.getElementById("pdp-modal")) {
      const modal = document.createElement("div");
      modal.id = "pdp-modal";
      modal.className = "modal-overlay";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-hidden", "true");
      modal.innerHTML = `
        <div class="modal-dialog" id="pdp-modal-dialog">
          <div class="modal-top-bar">
            <span class="eyebrow" data-i18n="brand">کافه نور</span>
            <button type="button" class="icon-btn" id="pdp-modal-close" aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
          <div id="pdp-modal-content"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }
  }

  function applyTranslations() {
    const isFa = state.lang === "fa";
    document.documentElement.lang = isFa ? "fa" : "en";
    document.documentElement.dir = isFa ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateCartBadge();
  }

  function updateCartBadge(bump) {
    const badge = document.getElementById("header-cart-badge");
    if (!badge) return;
    const count = getCartCount();
    badge.textContent = formatCount(count, state.lang);
    badge.style.display = count > 0 ? "inline-flex" : "none";
    if (bump) {
      badge.classList.remove("bump");
      void badge.offsetWidth;
      badge.classList.add("bump");
      setTimeout(() => badge.classList.remove("bump"), 260);
    }
  }

  /* ==========================================================================
     Cart Drawer Rendering & Events
     ========================================================================== */
  function openCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (!drawer || !backdrop) return;
    renderCartDrawer();
    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (!drawer || !backdrop) return;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (!state.modalPdp.open) document.body.style.overflow = "";
  }

  function addToCart(entry) {
    const keyMatch = (item) =>
      item.id === entry.id &&
      item.sizeIdx === entry.sizeIdx &&
      item.milkIdx === entry.milkIdx &&
      item.tempIdx === entry.tempIdx &&
      (item.note || "").trim() === (entry.note || "").trim();

    const existing = state.cart.find(keyMatch);
    if (existing) {
      existing.qty += entry.qty;
    } else {
      state.cart.push({
        uid: `${entry.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        id: entry.id,
        sizeIdx: entry.sizeIdx,
        milkIdx: entry.milkIdx,
        tempIdx: entry.tempIdx,
        note: (entry.note || "").trim(),
        qty: entry.qty
      });
    }
    saveCart(state.cart);
    updateCartBadge(true);
    renderCartDrawer();
    showToast(t("addedToast"));
  }

  function renderCartDrawer() {
    const body = document.getElementById("cart-drawer-body");
    const footer = document.getElementById("cart-drawer-footer");
    const subtitle = document.getElementById("drawer-subtitle");
    if (!body || !footer) return;

    const lang = state.lang;
    const count = getCartCount();
    if (subtitle) {
      subtitle.textContent =
        lang === "fa"
          ? `${toPersianDigits(count)} قلم · ${window.CAFE_CONFIG.tableDefaultFa}`
          : `${count} item${count === 1 ? "" : "s"} · ${window.CAFE_CONFIG.tableDefaultEn}`;
    }

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="margin-top:24px;">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="color:var(--outline);"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <div style="font-weight:700; color:var(--dark-wood);">${escapeHtml(t("cartEmptyTitle"))}</div>
          <p style="font-size:13.5px; max-width:28ch;">${escapeHtml(t("cartEmptyText"))}</p>
          <a href="./products.html" class="btn btn-primary btn-sm" style="margin-top:6px;">${escapeHtml(t("cartBrowseMenu"))}</a>
        </div>
      `;
      footer.innerHTML = "";
      return;
    }

    body.innerHTML = state.cart
      .map((entry) => {
        const item = getItemById(entry.id);
        const unit = calcCartEntryPrice(entry);
        const lineTotal = unit * entry.qty;
        const sizeLabel = item.sizes[entry.sizeIdx]?.label[lang] || "";
        const milkLabel = item.milks[entry.milkIdx]?.label[lang] || "";
        const tempLabel = item.temps[entry.tempIdx]?.[lang] || "";
        return `
          <div class="cart-item" data-uid="${escapeHtml(entry.uid)}">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title[lang])}" class="cart-item-img">
            <div class="cart-item-info">
              <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:8px;">
                <div class="cart-item-title">${escapeHtml(item.title[lang])}</div>
                <button type="button" class="remove-item-btn" data-cart-remove="${escapeHtml(entry.uid)}" aria-label="Remove">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              </div>
              <div class="cart-item-meta">${escapeHtml(sizeLabel)} · ${escapeHtml(milkLabel)} · ${escapeHtml(tempLabel)}</div>
              ${entry.note ? `<div class="cart-item-meta" style="color:var(--dark-wood);">“${escapeHtml(entry.note)}”</div>` : ""}
              <div class="cart-item-bottom">
                <span class="cart-item-price tabular-nums">${escapeHtml(formatPrice(lineTotal, lang))}</span>
                <div class="mini-stepper">
                  <button type="button" data-cart-dec="${escapeHtml(entry.uid)}" aria-label="Decrease">−</button>
                  <span class="tabular-nums">${escapeHtml(formatCount(entry.qty, lang))}</span>
                  <button type="button" data-cart-inc="${escapeHtml(entry.uid)}" aria-label="Increase">+</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const savedName = localStorage.getItem(STORAGE_KEYS.customerName) || "";
    const savedTable =
      localStorage.getItem(STORAGE_KEYS.tableOrAddr) ||
      (lang === "fa" ? window.CAFE_CONFIG.tableDefaultFa : window.CAFE_CONFIG.tableDefaultEn);

    const subtotal = getCartSubtotal();
    const tgMessage = buildOrderMessage({ customerName: savedName, tableOrAddr: savedTable });
    const tgUrl = buildTelegramUrl(tgMessage);

    footer.innerHTML = `
      <div class="drawer-form" style="padding-top:0; border-top:none;">
        <input type="text" id="drawer-customer-name" class="text-input" style="min-height:40px; font-size:13px;" value="${escapeHtml(savedName)}" placeholder="${escapeHtml(t("cartCustomerName"))}">
        <input type="text" id="drawer-table-addr" class="text-input" style="min-height:40px; font-size:13px;" value="${escapeHtml(savedTable)}" placeholder="${escapeHtml(t("cartTableLabel"))}">
      </div>
      <div class="drawer-sub-row">
        <span>${escapeHtml(t("cartSubtotal"))}</span>
        <span class="tabular-nums">${escapeHtml(formatPrice(subtotal, lang))}</span>
      </div>
      <div class="drawer-sub-row">
        <span>${escapeHtml(t("cartService"))}</span>
        <span>${escapeHtml(t("cartServiceFree"))}</span>
      </div>
      <div class="total-row">
        <span>${escapeHtml(t("cartTotal"))}</span>
        <span class="tabular-nums">${escapeHtml(formatPrice(subtotal, lang))}</span>
      </div>
      <div class="drawer-actions">
        <a href="${escapeHtml(tgUrl)}" id="drawer-tg-link" target="_blank" rel="noopener noreferrer" class="btn btn-telegram btn-block">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          <span>${escapeHtml(t("cartOrderTg"))}</span>
        </a>
        <div style="display:flex; gap:8px;">
          <button type="button" id="drawer-copy-btn" class="btn btn-secondary btn-sm" style="flex:1;">${escapeHtml(t("cartCopyBtn"))}</button>
          <button type="button" id="drawer-clear-btn" class="btn btn-secondary btn-sm" style="color:var(--error);">${escapeHtml(t("cartClearBtn"))}</button>
        </div>
      </div>
    `;

    // Bind cart actions
    body.querySelectorAll("[data-cart-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-cart-inc");
        const entry = state.cart.find((c) => c.uid === uid);
        if (entry) {
          entry.qty += 1;
          saveCart(state.cart);
          updateCartBadge();
          renderCartDrawer();
        }
      });
    });

    body.querySelectorAll("[data-cart-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-cart-dec");
        const idx = state.cart.findIndex((c) => c.uid === uid);
        if (idx >= 0) {
          if (state.cart[idx].qty > 1) {
            state.cart[idx].qty -= 1;
          } else {
            state.cart.splice(idx, 1);
          }
          saveCart(state.cart);
          updateCartBadge();
          renderCartDrawer();
        }
      });
    });

    body.querySelectorAll("[data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-cart-remove");
        state.cart = state.cart.filter((c) => c.uid !== uid);
        saveCart(state.cart);
        updateCartBadge();
        renderCartDrawer();
      });
    });

    const nameInput = document.getElementById("drawer-customer-name");
    const tableInput = document.getElementById("drawer-table-addr");
    const tgLink = document.getElementById("drawer-tg-link");
    const syncDrawerTg = () => {
      const n = nameInput ? nameInput.value : "";
      const ta = tableInput ? tableInput.value : "";
      try {
        localStorage.setItem(STORAGE_KEYS.customerName, n);
        localStorage.setItem(STORAGE_KEYS.tableOrAddr, ta);
      } catch (_) {}
      if (tgLink) tgLink.href = buildTelegramUrl(buildOrderMessage({ customerName: n, tableOrAddr: ta }));
    };
    if (nameInput) nameInput.addEventListener("input", syncDrawerTg);
    if (tableInput) tableInput.addEventListener("input", syncDrawerTg);

    const copyBtn = document.getElementById("drawer-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const msg = buildOrderMessage({
          customerName: nameInput?.value || "",
          tableOrAddr: tableInput?.value || ""
        });
        copyToClipboard(msg).then(() => showToast(t("copiedToast")));
      });
    }

    const clearBtn = document.getElementById("drawer-clear-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.cart = [];
        saveCart(state.cart);
        updateCartBadge();
        renderCartDrawer();
      });
    }
  }

  /* ==========================================================================
     Product Detail View Renderer (Used Inline on index.html & in Modal)
     Faithfully reproduces Kaf__Noor___Product_Detail_View__Mobile_.html
     ========================================================================== */
  function renderProductDetail(container, pdpState, prefix) {
    if (!container) return;
    const lang = state.lang;
    const item = getItemById(pdpState.id);
    const sizeIdx = Math.min(pdpState.sizeIdx, item.sizes.length - 1);
    const milkIdx = Math.min(pdpState.milkIdx, item.milks.length - 1);
    const tempIdx = Math.min(pdpState.tempIdx, item.temps.length - 1);
    const unitPrice = item.basePrice + item.sizes[sizeIdx].delta + item.milks[milkIdx].delta;
    const totalPrice = unitPrice * pdpState.qty;

    const singleTgUrl = buildTelegramUrl(
      buildOrderMessage({
        singleItem: {
          id: item.id,
          sizeIdx,
          milkIdx,
          tempIdx,
          note: pdpState.note,
          qty: pdpState.qty
        }
      })
    );

    container.innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-sticky-media">
          <div class="product-stage">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title[lang])}">
            <span class="stage-badge">${escapeHtml(item.badge[lang])}</span>
          </div>
        </div>

        <div class="pdp-details">
          <div class="pdp-title-row">
            <div style="display:flex; flex-direction:column; gap:4px;">
              <span class="eyebrow">${escapeHtml(item.categoryLabel[lang])}</span>
              <h3 class="pdp-title font-display">${escapeHtml(item.title[lang])}</h3>
            </div>
            <span class="pdp-price tabular-nums">${escapeHtml(formatPrice(item.basePrice, lang))}</span>
          </div>

          <p class="pdp-desc">${escapeHtml(item.desc[lang])}</p>

          <div class="specs-grid">
            <div class="spec-tile">
              <span class="spec-label">${escapeHtml(item.specs.roastLabel[lang])}</span>
              <span class="spec-value">${escapeHtml(item.specs.roastVal[lang])}</span>
            </div>
            <div class="spec-tile">
              <span class="spec-label">${escapeHtml(item.specs.originLabel[lang])}</span>
              <span class="spec-value">${escapeHtml(item.specs.originVal[lang])}</span>
            </div>
            <div class="spec-tile">
              <span class="spec-label">${escapeHtml(item.specs.prepLabel[lang])}</span>
              <span class="spec-value tabular-nums">${escapeHtml(item.specs.prepVal[lang])}</span>
            </div>
          </div>

          <div class="customizer-block">
            <div class="option-group">
              <span class="option-label">${escapeHtml(t("sizeLabel"))}</span>
              <div class="option-grid-2">
                ${item.sizes
                  .map(
                    (s, i) => `
                  <button type="button" class="choice-pill ${i === sizeIdx ? "active" : ""}" data-${prefix}-size="${i}">
                    ${escapeHtml(s.label[lang])}
                  </button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="option-group">
              <span class="option-label">${escapeHtml(t("milkLabel"))}</span>
              <div class="option-wrap">
                ${item.milks
                  .map(
                    (m, i) => `
                  <button type="button" class="choice-pill ${i === milkIdx ? "active" : ""}" data-${prefix}-milk="${i}">
                    ${escapeHtml(m.label[lang])}
                  </button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="option-group">
              <span class="option-label">${escapeHtml(t("tempLabel"))}</span>
              <div class="option-grid-2">
                ${item.temps
                  .map(
                    (temp, i) => `
                  <button type="button" class="choice-pill ${i === tempIdx ? "active" : ""}" data-${prefix}-temp="${i}">
                    ${escapeHtml(temp[lang])}
                  </button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="option-group">
              <label for="${prefix}-note-input" class="option-label">${escapeHtml(t("noteLabel"))}</label>
              <input id="${prefix}-note-input" type="text" class="text-input" value="${escapeHtml(pdpState.note)}" placeholder="${escapeHtml(t("notePlaceholder"))}">
            </div>

            <div class="pdp-action-bar">
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-${prefix}-qty="dec" aria-label="Decrease">−</button>
                <span class="qty-val tabular-nums">${escapeHtml(formatCount(pdpState.qty, lang))}</span>
                <button type="button" class="qty-btn" data-${prefix}-qty="inc" aria-label="Increase">+</button>
              </div>
              <button type="button" class="btn btn-primary pdp-add-btn" data-${prefix}-add="1">
                <span>${escapeHtml(t("addToOrder"))}</span>
                <span class="tabular-nums">${escapeHtml(formatPrice(totalPrice, lang))}</span>
              </button>
            </div>

            <div class="pdp-secondary-row">
              <a href="${escapeHtml(singleTgUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-telegram btn-sm">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                <span>${escapeHtml(t("orderTelegramDirect"))}</span>
              </a>
              <span class="inline-toast" id="${prefix}-inline-toast" hidden>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                <span>${escapeHtml(t("addedToast"))}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll(`[data-${prefix}-size]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        pdpState.sizeIdx = Number(btn.getAttribute(`data-${prefix}-size`));
        renderProductDetail(container, pdpState, prefix);
      });
    });

    container.querySelectorAll(`[data-${prefix}-milk]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        pdpState.milkIdx = Number(btn.getAttribute(`data-${prefix}-milk`));
        renderProductDetail(container, pdpState, prefix);
      });
    });

    container.querySelectorAll(`[data-${prefix}-temp]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        pdpState.tempIdx = Number(btn.getAttribute(`data-${prefix}-temp`));
        renderProductDetail(container, pdpState, prefix);
      });
    });

    const noteEl = document.getElementById(`${prefix}-note-input`);
    if (noteEl) {
      noteEl.addEventListener("input", () => {
        pdpState.note = noteEl.value;
      });
    }

    container.querySelectorAll(`[data-${prefix}-qty]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute(`data-${prefix}-qty`);
        if (action === "inc") pdpState.qty += 1;
        if (action === "dec" && pdpState.qty > 1) pdpState.qty -= 1;
        renderProductDetail(container, pdpState, prefix);
      });
    });

    const addBtn = container.querySelector(`[data-${prefix}-add]`);
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        addToCart({
          id: item.id,
          sizeIdx,
          milkIdx,
          tempIdx,
          note: pdpState.note,
          qty: pdpState.qty
        });
        const inlineToast = document.getElementById(`${prefix}-inline-toast`);
        if (inlineToast) {
          inlineToast.hidden = false;
          setTimeout(() => {
            if (inlineToast) inlineToast.hidden = true;
          }, 2400);
        }
      });
    }
  }

  function openProductModal(productId) {
    const item = getItemById(productId);
    state.modalPdp = {
      open: true,
      id: item.id,
      sizeIdx: 0,
      milkIdx: item.defaultMilkIdx ?? 0,
      tempIdx: 0,
      note: "",
      qty: 1
    };
    const modal = document.getElementById("pdp-modal");
    const content = document.getElementById("pdp-modal-content");
    if (!modal || !content) return;
    renderProductDetail(content, state.modalPdp, "modal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    state.modalPdp.open = false;
    const modal = document.getElementById("pdp-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.getElementById("cart-drawer")?.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  /* ==========================================================================
     Product Cards Grid (index.html highlights & products.html catalog)
     ========================================================================== */
  function renderProductCardHtml(item) {
    const lang = state.lang;
    return `
      <article class="product-card reveal is-visible">
        <div class="card-media" data-open-product="${escapeHtml(item.id)}">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title[lang])}" loading="lazy">
          <span class="card-badge">${escapeHtml(item.badge[lang])}</span>
        </div>
        <div class="card-body">
          <div class="card-meta-line">
            <span>${escapeHtml(item.categoryLabel[lang])}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span>${escapeHtml(item.specs.originVal[lang])}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span class="tabular-nums">${escapeHtml(item.specs.prepVal[lang])}</span>
          </div>
          <h3 class="card-title font-display" data-open-product="${escapeHtml(item.id)}">${escapeHtml(item.title[lang])}</h3>
          <p class="card-desc">${escapeHtml(item.desc[lang])}</p>
          <div class="card-footer">
            <span class="card-price tabular-nums">${escapeHtml(formatPrice(item.basePrice, lang))}</span>
            <div class="card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-open-product="${escapeHtml(item.id)}">${escapeHtml(t("viewDetails"))}</button>
              <button type="button" class="quick-add-btn" data-quick-add="${escapeHtml(item.id)}" aria-label="${escapeHtml(t("addToOrder"))}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindCardEvents(root) {
    root.querySelectorAll("[data-open-product]").forEach((el) => {
      el.addEventListener("click", () => {
        openProductModal(el.getAttribute("data-open-product"));
      });
    });

    root.querySelectorAll("[data-quick-add]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const item = getItemById(btn.getAttribute("data-quick-add"));
        addToCart({
          id: item.id,
          sizeIdx: 0,
          milkIdx: item.defaultMilkIdx ?? 0,
          tempIdx: 0,
          note: "",
          qty: 1
        });
      });
    });
  }

  function renderHighlightsGrid() {
    const grid = document.getElementById("highlights-grid");
    if (!grid) return;
    const featured = window.MENU_ITEMS.filter((i) => i.featured).slice(0, 3);
    grid.innerHTML = featured.map(renderProductCardHtml).join("");
    bindCardEvents(grid);
  }

  function renderCatalogGrid() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;
    const lang = state.lang;
    const query = state.search.trim().toLowerCase();

    let list = window.MENU_ITEMS.filter((item) => {
      const catOk = state.filterCat === "all" || item.category === state.filterCat;
      if (!catOk) return false;
      if (!query) return true;
      const haystack = [
        item.title.fa,
        item.title.en,
        item.desc.fa,
        item.desc.en,
        item.categoryLabel.fa,
        item.categoryLabel.en,
        item.specs.originVal.fa,
        item.specs.originVal.en
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    if (state.sort === "price-asc") list = list.slice().sort((a, b) => a.basePrice - b.basePrice);
    if (state.sort === "price-desc") list = list.slice().sort((a, b) => b.basePrice - a.basePrice);

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div style="font-weight:700; color:var(--dark-wood);">${escapeHtml(t("noResults"))}</div>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-catalog-filters">${escapeHtml(t("resetFilters"))}</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-catalog-filters");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.filterCat = "all";
          state.search = "";
          state.sort = "featured";
          const searchEl = document.getElementById("catalog-search");
          const sortEl = document.getElementById("catalog-sort");
          if (searchEl) searchEl.value = "";
          if (sortEl) sortEl.value = "featured";
          document.querySelectorAll("[data-filter-cat]").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-filter-cat") === "all");
          });
          renderCatalogGrid();
        });
      }
      return;
    }

    grid.innerHTML = list.map(renderProductCardHtml).join("");
    bindCardEvents(grid);
  }

  function initCatalogControls() {
    const filterButtons = document.querySelectorAll("[data-filter-cat]");
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filterCat = btn.getAttribute("data-filter-cat") || "all";
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderCatalogGrid();
      });
    });

    const searchEl = document.getElementById("catalog-search");
    if (searchEl) {
      searchEl.addEventListener("input", () => {
        state.search = searchEl.value;
        renderCatalogGrid();
      });
    }

    const sortEl = document.getElementById("catalog-sort");
    if (sortEl) {
      sortEl.addEventListener("change", () => {
        state.sort = sortEl.value;
        renderCatalogGrid();
      });
    }

    // Deep-link support: products.html?item=saffron-latte
    const params = new URLSearchParams(window.location.search);
    const requestedItem = params.get("item");
    if (requestedItem && window.MENU_ITEMS.some((i) => i.id === requestedItem)) {
      setTimeout(() => openProductModal(requestedItem), 80);
    }
  }

  /* ==========================================================================
     Contact Form & Direct Telegram Ordering
     ========================================================================== */
  function initContactPage() {
    const form = document.getElementById("telegram-contact-form");
    if (!form) return;

    const nameEl = document.getElementById("cf-name");
    const phoneEl = document.getElementById("cf-phone");
    const typeEl = document.getElementById("cf-type");
    const addrEl = document.getElementById("cf-addr");
    const msgEl = document.getElementById("cf-message");
    const includeCartEl = document.getElementById("cf-include-cart");
    const tgBtn = document.getElementById("cf-send-tg");
    const copyBtn = document.getElementById("cf-copy-btn");
    const notice = document.getElementById("cf-notice");

    const buildContactPayload = () => {
      const selectedTypeLabel =
        typeEl && typeEl.options[typeEl.selectedIndex]
          ? typeEl.options[typeEl.selectedIndex].textContent
          : "";
      return buildOrderMessage({
        customerName: nameEl?.value || "",
        phone: phoneEl?.value || "",
        orderType: selectedTypeLabel,
        tableOrAddr: addrEl?.value || "",
        message: msgEl?.value || "",
        includeCart: includeCartEl ? includeCartEl.checked : true
      });
    };

    const updateHref = () => {
      if (tgBtn) tgBtn.href = buildTelegramUrl(buildContactPayload());
    };

    [nameEl, phoneEl, typeEl, addrEl, msgEl, includeCartEl].forEach((el) => {
      if (el) el.addEventListener("input", updateHref);
      if (el) el.addEventListener("change", updateHref);
    });
    updateHref();

    if (tgBtn) {
      tgBtn.addEventListener("click", (ev) => {
        const hasText = (nameEl?.value || "").trim() || (msgEl?.value || "").trim();
        const hasCart = includeCartEl?.checked && state.cart.length > 0;
        if (!hasText && !hasCart) {
          ev.preventDefault();
          showToast(t("formValidationError"));
          nameEl?.focus();
          return;
        }
        tgBtn.href = buildTelegramUrl(buildContactPayload());
        if (notice) {
          notice.hidden = false;
          notice.querySelector("span").textContent = t("tgOpenedToast");
        }
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyToClipboard(buildContactPayload()).then(() => showToast(t("copiedToast")));
      });
    }

    // FAQ Accordion
    document.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".faq-item");
        if (!item) return;
        const isOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item.open").forEach((openItem) => {
          openItem.classList.remove("open");
          openItem.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ==========================================================================
     Scroll Reveal & Global Listeners
     ========================================================================== */
  function initRevealAndScroll() {
    const header = document.getElementById("site-header");
    if (header) {
      const onScroll = () => {
        header.classList.toggle("scrolled", window.scrollY > 12);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const targets = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && targets.length > 0) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      targets.forEach((el) => io.observe(el));
    } else {
      targets.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function renderAllDynamicSections() {
    applyTranslations();
    const inlineContainer = document.getElementById("inline-pdp-container");
    if (inlineContainer) renderProductDetail(inlineContainer, state.inlinePdp, "inline");
    if (state.modalPdp.open) {
      renderProductDetail(document.getElementById("pdp-modal-content"), state.modalPdp, "modal");
    }
    renderHighlightsGrid();
    renderCatalogGrid();
    if (document.getElementById("cart-drawer")?.classList.contains("open")) {
      renderCartDrawer();
    }
  }

  function bindGlobalEvents() {
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-set-lang");
        if (nextLang !== "fa" && nextLang !== "en") return;
        state.lang = nextLang;
        saveLang(nextLang);
        renderAllDynamicSections();
      });
    });

    document.getElementById("cart-trigger-btn")?.addEventListener("click", openCartDrawer);
    document.getElementById("cart-close-btn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("cart-backdrop")?.addEventListener("click", closeCartDrawer);

    document.getElementById("pdp-modal-close")?.addEventListener("click", closeProductModal);
    document.getElementById("pdp-modal")?.addEventListener("click", (ev) => {
      if (ev.target === ev.currentTarget) closeProductModal();
    });

    const menuBtn = document.getElementById("mobile-menu-btn");
    const menuPanel = document.getElementById("mobile-nav-panel");
    if (menuBtn && menuPanel) {
      menuBtn.addEventListener("click", () => {
        const open = menuPanel.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      menuPanel.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          menuPanel.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        closeProductModal();
        closeCartDrawer();
        if (menuPanel?.classList.contains("open")) {
          menuPanel.classList.remove("open");
          menuBtn?.setAttribute("aria-expanded", "false");
        }
      }
    });
  }

  /* ==========================================================================
     Boot
     ========================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    injectSharedShell();
    renderAllDynamicSections();
    initCatalogControls();
    initContactPage();
    bindGlobalEvents();
    initRevealAndScroll();
  });
})();
