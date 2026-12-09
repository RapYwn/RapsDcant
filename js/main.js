document.addEventListener("DOMContentLoaded", () => {
  const CART_KEY = "rapsdcant_cart";
  const WISHLIST_KEY = "rapsdcant_wishlist";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const FALLBACK_PRODUCTS = [
    {
      id: 1,
      number: "01",
      name: "Noir Éternel",
      idSubtitle: "Malam Abadi",
      price: 245.0,
      priceIdr: 3675000,
      volume: "50ml",
      description: "Perpaduan memikat antara amber hitam pekat dan kayu gaharu langka yang melekat di kulit layaknya rahasia malam.",
      notes: "Atas: Blackcurrant, Kapulaga\nTengah: Kayu Gaharu, Mawar Absolut\nDasar: Amber, Vanila, Musk",
      concentration: "Parfum",
      gender: "Uniseks",
      bestSeller: false,
      panelStyle: "speedlines",
      image: "images/manga-p1.jpg",
      rating: 4.9,
      reviews: 128
    },
    {
      id: 2,
      number: "02",
      name: "Lumière Dorée",
      idSubtitle: "Cahaya Emas",
      price: 189.0,
      priceIdr: 2835000,
      volume: "75ml",
      description: "Sinar keemasan yang terperangkap dalam botol kristal — safron hangat dan vanila mewah berpadu dengan kesegaran sitrus Mediterania.",
      notes: "Atas: Bergamot, Safron\nTengah: Melati, Bunga Jeruk\nDasar: Vanila, Amber, Kayu Hangat",
      concentration: "Eau de Parfum",
      gender: "Uniseks",
      bestSeller: true,
      panelStyle: "halftone",
      image: "images/manga-p2.jpg",
      rating: 4.8,
      reviews: 95
    },
    {
      id: 3,
      number: "03",
      name: "Sillage D'Or",
      idSubtitle: "Jejak Keemasan",
      price: 220.0,
      priceIdr: 3300000,
      volume: "50ml",
      description: "Aroma megah yang memancarkan karisma lewat komposisi floral berlapis madu dengan kehangatan yang menghipnotis.",
      notes: "Atas: Madu Hutan, Persik\nTengah: Sedap Malam, Kenanga\nDasar: Cendana, Benzoin, Musk Hangat",
      concentration: "Eau de Parfum",
      gender: "Feminin",
      bestSeller: false,
      panelStyle: "wind",
      image: "images/manga-p3.jpg",
      rating: 4.7,
      reviews: 87
    },
    {
      id: 4,
      number: "04",
      name: "Vapeur D'Iris",
      idSubtitle: "Kabut Iris",
      price: 195.0,
      priceIdr: 2925000,
      volume: "50ml",
      description: "Keanggunan bertekstur lembut — mentega akar iris Florence dipadukan dengan daun violet segar dan musk putih bersih.",
      notes: "Atas: Daun Violet, Akar Iris\nTengah: Orris, Bunga Lilac\nDasar: Cedar, Musk Putih, Ambroxan",
      concentration: "Eau de Parfum",
      gender: "Feminin",
      bestSeller: false,
      panelStyle: "halftone",
      image: "images/manga-p4.svg",
      rating: 4.6,
      reviews: 72
    },
    {
      id: 5,
      number: "05",
      name: "Ciel D'Ébène",
      idSubtitle: "Langit Eboni",
      price: 275.0,
      priceIdr: 4125000,
      volume: "100ml",
      description: "Esensi tengah malam — asap dupa mistis berpadu dengan vanila hitam memabukkan dan kayu eksotis gelap.",
      notes: "Atas: Lada Merah, Dupa Kemenyan\nTengah: Kulit Hitam, Labdanum\nDasar: Vanila Hitam, Nilam, Gaharu",
      concentration: "Parfum Ekstra",
      gender: "Uniseks",
      bestSeller: true,
      panelStyle: "speedlines",
      image: "images/manga-p5.svg",
      rating: 4.9,
      reviews: 142
    },
    {
      id: 6,
      number: "06",
      name: "Fleur De Nuit",
      idSubtitle: "Bunga Malam",
      price: 165.0,
      priceIdr: 2475000,
      volume: "50ml",
      description: "Bunga-bunga yang mekar di keheningan malam berpadu dengan kelembutan kasmir dan aura amber bercahaya.",
      notes: "Atas: Daun Hijau, Mandarin\nTengah: Wijaya Kusuma, Gardenia\nDasar: Musk Putih, Cashmeran",
      concentration: "Eau de Parfum",
      gender: "Feminin",
      bestSeller: false,
      panelStyle: "wind",
      image: "images/manga-p6.svg",
      rating: 4.5,
      reviews: 63
    }
  ];

  let cart = loadStorage(CART_KEY, []);
  let wishlist = loadStorage(WISHLIST_KEY, []);
  let allProducts = [];
  let activeFilter = "all";
  let searchQuery = "";
  let toastTimer = null;

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Abaikan error kuota penyimpanan
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRupiah(amount) {
    return `Rp ${Number(amount || 0).toLocaleString("id-ID")}`;
  }

  function showToast(message) {
    const toast = document.querySelector(".toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("active");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("active"), 2900);
  }

  // Tirai Pembuka & Transisi Halaman Tema Anime
  const curtain = document.querySelector("#anime-curtain");

  function finishIntroReveal() {
    document.body.classList.remove("anime-intro-pending");
    document.body.classList.add("hero-ready");
  }

  if (reducedMotion || !curtain) {
    curtain?.classList.add("is-hidden");
    finishIntroReveal();
  } else {
    setTimeout(finishIntroReveal, 760);
    setTimeout(() => {
      curtain.classList.remove("is-opening");
      curtain.classList.add("is-hidden");
    }, 1620);
  }

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("anime-leaving");
    if (curtain) {
      curtain.classList.remove("is-closing", "is-opening");
      curtain.classList.add("is-hidden");
    }
    finishIntroReveal();
  });

  document.querySelectorAll("a[data-page-transition]").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (reducedMotion || !curtain || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = link.getAttribute("href");
      if (!href) return;
      e.preventDefault();
      document.body.classList.add("anime-leaving");
      curtain.classList.remove("is-hidden", "is-opening", "is-closing");
      void curtain.offsetWidth;
      curtain.classList.add("is-closing");
      const targetUrl = new URL(href, window.location.href).href;
      setTimeout(() => {
        if (targetUrl === window.location.href) {
          window.location.reload();
        } else {
          window.location.href = href;
        }
      }, 860);
    });
  });

  // Menu Mobile
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  function setMenuOpen(open) {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.toggle("active", open);
    menuToggle.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  menuToggle?.addEventListener("click", () => {
    setMenuOpen(!navMenu.classList.contains("active"));
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Laci Keranjang Belanja
  const cartIcon = document.querySelector(".cart");
  const cartModal = document.querySelector(".cart-modal");
  const cartBackdrop = document.querySelector(".cart-backdrop");
  const cartClose = document.querySelector(".cart-close");
  const cartCheckoutBtn = document.querySelector(".cart-checkout-btn");

  function setCartOpen(open) {
    cartModal?.classList.toggle("active", open);
    cartBackdrop?.classList.toggle("active", open);
    cartBackdrop?.setAttribute("aria-hidden", String(!open));
  }

  cartIcon?.addEventListener("click", () => setCartOpen(true));
  cartClose?.addEventListener("click", () => setCartOpen(false));
  cartBackdrop?.addEventListener("click", () => setCartOpen(false));

  cartCheckoutBtn?.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Keranjang masih kosong. Pilih parfum terlebih dahulu.");
      return;
    }
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cart = [];
    saveStorage(CART_KEY, cart);
    updateCartUI();
    setCartOpen(false);
    showToast(`Pesanan untuk ${totalCount} botol parfum telah diterima. Terima kasih.`);
  });

  // Efek Dampak Komik Saat Menambah Produk
  function spawnFloatingImpact(triggerEl) {
    if (reducedMotion || !triggerEl) return;
    const rect = triggerEl.getBoundingClientRect();
    const pop = document.createElement("span");
    pop.className = "anime-float-pop";
    pop.textContent = "+1!";
    pop.style.left = `${rect.left + rect.width / 2}px`;
    pop.style.top = `${rect.top - 6}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 980);
  }

  function triggerCartBadgePop() {
    if (reducedMotion) return;
    const badge = document.querySelector(".cart-count");
    if (!badge) return;
    badge.classList.remove("cart-pop");
    void badge.offsetWidth;
    badge.classList.add("cart-pop");
  }

  function triggerGridSlash() {
    if (reducedMotion) return;
    const slashEl = document.querySelector("#grid-slash-fx");
    if (!slashEl) return;
    slashEl.classList.remove("is-slashing");
    void slashEl.offsetWidth;
    slashEl.classList.add("is-slashing");
    setTimeout(() => slashEl.classList.remove("is-slashing"), 800);
  }

  // Modal Pratinjau Cepat
  const quickviewModal = document.querySelector(".quickview-modal");
  const quickviewBackdrop = document.querySelector(".quickview-backdrop");
  const quickviewClose = document.querySelector("#quickview-close");
  const quickviewBody = document.querySelector("#quickview-body");

  function setQuickviewOpen(open) {
    quickviewModal?.classList.toggle("active", open);
    quickviewBackdrop?.classList.toggle("active", open);
    quickviewBackdrop?.setAttribute("aria-hidden", String(!open));
  }

  quickviewClose?.addEventListener("click", () => setQuickviewOpen(false));
  quickviewBackdrop?.addEventListener("click", () => setQuickviewOpen(false));

  function openQuickview(id) {
    const product = allProducts.find((p) => p.id === id);
    if (!product || !quickviewBody) return;
    const idr = product.priceIdr || Math.round(product.price * 15000);
    quickviewBody.innerHTML = `
      <div class="quickview-grid">
        <div class="quickview-art ${getPanelBgClass(product.panelStyle)}">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
        </div>
        <div class="quickview-details">
          <span class="chapter-kicker">${escapeHtml(product.number || "01")} &bull; ${escapeHtml(product.concentration)} &bull; ${escapeHtml(product.volume || "50ml")}</span>
          <h3 id="quickview-title">${escapeHtml(product.name)} &bull; ${escapeHtml(product.idSubtitle || "")}</h3>
          <div class="star-row" aria-label="Peringkat ${product.rating} dari 5">
            ${renderMangaStars(product.rating)}
            <span class="quickview-rating-text">${product.rating} (${product.reviews} ulasan)</span>
          </div>
          <p class="product-price quickview-price">${formatRupiah(idr)}</p>
          <p class="quickview-desc">${escapeHtml(product.description)}</p>
          <div class="quickview-notes">${escapeHtml(product.notes)}</div>
          <button type="button" class="btn-manga-cta" id="quickview-add-btn">TAMBAH KE KERANJANG →</button>
        </div>
      </div>
    `;
    quickviewBody.querySelector("#quickview-add-btn")?.addEventListener("click", (e) => {
      spawnFloatingImpact(e.currentTarget);
      addToCart(product);
      setQuickviewOpen(false);
      setCartOpen(true);
    });
    setQuickviewOpen(true);
  }

  // Modal Masuk / Daftar
  const authBtn = document.querySelector("#open-auth-btn");
  const authModal = document.querySelector(".auth-modal");
  const authBackdrop = document.querySelector(".auth-backdrop");
  const authClose = document.querySelector("#auth-close");
  const authForm = document.querySelector("#auth-form");

  function setAuthOpen(open) {
    authModal?.classList.toggle("active", open);
    authBackdrop?.classList.toggle("active", open);
    authBackdrop?.setAttribute("aria-hidden", String(!open));
  }

  authBtn?.addEventListener("click", () => setAuthOpen(true));
  authClose?.addEventListener("click", () => setAuthOpen(false));
  authBackdrop?.addEventListener("click", () => setAuthOpen(false));

  authForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = authForm.querySelector("input[type='email']");
    const email = emailInput ? emailInput.value.trim() : "Anggota";
    setAuthOpen(false);
    authForm.reset();
    showToast(`Berhasil masuk sebagai ${email}.`);
  });

  // Modal Syarat & Privasi
  const infoModal = document.querySelector(".info-modal");
  const infoBackdrop = document.querySelector(".info-backdrop");
  const infoClose = document.querySelector("#info-close");
  const infoTitle = document.querySelector("#info-modal-title");
  const infoText = document.querySelector("#info-modal-text");

  const INFO_COPY = {
    terms: {
      title: "SYARAT & KETENTUAN LAYANAN",
      text: "Seluruh parfum RapsDcant diracik dalam jumlah terbatas. Pemrosesan pesanan berlangsung 2–3 hari kerja dengan layanan pengiriman internasional."
    },
    privacy: {
      title: "KEBIJAKAN PRIVASI ATELIER",
      text: "Daftar keranjang dan favorit Anda tersimpan aman secara lokal di peramban Anda. Data konsultasi dan buletin hanya digunakan untuk korespondensi resmi RapsDcant."
    }
  };

  function setInfoOpen(open) {
    infoModal?.classList.toggle("active", open);
    infoBackdrop?.classList.toggle("active", open);
    infoBackdrop?.setAttribute("aria-hidden", String(!open));
  }

  document.querySelectorAll("[data-info-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-info-modal");
      const entry = INFO_COPY[key];
      if (!entry || !infoTitle || !infoText) return;
      infoTitle.textContent = entry.title;
      infoText.textContent = entry.text;
      setInfoOpen(true);
    });
  });

  infoClose?.addEventListener("click", () => setInfoOpen(false));
  infoBackdrop?.addEventListener("click", () => setInfoOpen(false));

  // Tombol Escape menutup semua dialog/laci/menu
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    setCartOpen(false);
    setQuickviewOpen(false);
    setAuthOpen(false);
    setInfoOpen(false);
    setMenuOpen(false);
  });

  // Favorit / Wishlist
  function updateWishlistUI() {
    const countEl = document.querySelector(".wishlist-count");
    const toggleBtn = document.querySelector("#wishlist-toggle");
    if (countEl) {
      countEl.textContent = String(wishlist.length);
      countEl.hidden = wishlist.length === 0;
    }
    toggleBtn?.classList.toggle("is-active", activeFilter === "wishlist");
  }

  function toggleWishlistItem(id, btnEl) {
    const exists = wishlist.includes(id);
    if (exists) {
      wishlist = wishlist.filter((item) => item !== id);
      showToast("Dihapus dari daftar favorit.");
    } else {
      wishlist.push(id);
      showToast("Disimpan ke daftar favorit.");
    }
    saveStorage(WISHLIST_KEY, wishlist);
    updateWishlistUI();
    applyFiltersAndRender(false);
    if (!reducedMotion && btnEl) {
      const updated = document.querySelector(`.card-wishlist-btn[data-wishlist-id="${id}"]`);
      updated?.classList.add("heart-pop");
    }
  }

  document.querySelector("#wishlist-toggle")?.addEventListener("click", () => {
    if (!document.querySelector(".product-grid")) {
      window.location.href = "index.html?filter=wishlist#collection";
      return;
    }
    setActiveFilter(activeFilter === "wishlist" ? "all" : "wishlist");
    document.querySelector("#collection")?.scrollIntoView({ behavior: "smooth" });
  });

  // Helper Render Kartu
  function getPanelBgClass(styleName) {
    if (styleName === "halftone") return "panel-bg-halftone";
    if (styleName === "wind") return "panel-bg-wind";
    return "panel-bg-speedlines";
  }

  function renderMangaStars(rating) {
    const filled = Math.round(Number(rating) || 4);
    let stars = "";
    for (let i = 1; i <= 5; i += 1) {
      const fill = i <= filled ? "#0A0A0A" : "#FFFFFF";
      stars += `<svg width="13" height="13" viewBox="0 0 24 24" fill="${fill}" stroke="#0A0A0A" stroke-width="2" aria-hidden="true"><polygon points="12,2 15.1,8.6 22.3,9.6 17,14.6 18.3,21.8 12,18.3 5.7,21.8 7,14.6 1.7,9.6 8.9,8.6"/></svg>`;
    }
    return stars;
  }

  function loadProducts() {
    const grid = document.querySelector(".product-grid");
    if (!grid) return;

    grid.innerHTML = Array.from({ length: 6 })
      .map(
        () => `
      <div class="product-card skeleton-card">
        <div class="product-art-panel"></div>
        <div class="product-info">
          <div class="skeleton-line title"></div>
          <div class="skeleton-line price"></div>
        </div>
      </div>`
      )
      .join("");

    fetch("data/products.json")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal memuat katalog");
        return res.json();
      })
      .then((data) => {
        allProducts = Array.isArray(data.products) && data.products.length ? data.products : FALLBACK_PRODUCTS;
        const params = new URLSearchParams(window.location.search);
        const q = params.get("q");
        const f = params.get("filter");
        if (q) {
          searchQuery = q.trim();
          const searchInput = document.querySelector("#product-search");
          if (searchInput) searchInput.value = searchQuery;
        }
        if (f) {
          activeFilter = f;
        }
        syncFilterButtons();
        updateWishlistUI();
        applyFiltersAndRender(false);
      })
      .catch((err) => {
        console.warn("Memakai data katalog cadangan:", err);
        allProducts = FALLBACK_PRODUCTS;
        syncFilterButtons();
        updateWishlistUI();
        applyFiltersAndRender(false);
      });
  }

  function applyFiltersAndRender(withSlash = true) {
    const grid = document.querySelector(".product-grid");
    const statusEl = document.querySelector("#collection-status");
    if (!grid) return;

    if (withSlash) triggerGridSlash();

    const query = searchQuery.toLowerCase();
    const filtered = allProducts.filter((product) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "bestsellers" && Boolean(product.bestSeller)) ||
        (activeFilter === "wishlist" && wishlist.includes(product.id)) ||
        product.gender === activeFilter ||
        (activeFilter === "Parfum" && product.concentration.toLowerCase().includes("parfum"));

      if (!matchesFilter) return false;
      if (!query) return true;

      const haystack = `${product.name} ${product.idSubtitle || ""} ${product.concentration} ${product.gender} ${product.notes} ${product.description}`.toLowerCase();
      return haystack.includes(query);
    });

    if (statusEl) {
      statusEl.textContent = `MENAMPILKAN ${filtered.length} DARI ${allProducts.length} PARFUM`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-filter-state">
          <p>Tidak ada parfum yang sesuai dengan pencarian${searchQuery ? ` "${escapeHtml(searchQuery)}"` : ""}.</p>
          <button type="button" class="btn-manga-cta" id="reset-filters-btn">ATUR ULANG FILTER</button>
        </div>
      `;
      grid.querySelector("#reset-filters-btn")?.addEventListener("click", () => {
        searchQuery = "";
        const searchInput = document.querySelector("#product-search");
        if (searchInput) searchInput.value = "";
        setActiveFilter("all");
      });
      return;
    }

    grid.innerHTML = filtered
      .map((product, index) => {
        const idr = product.priceIdr || Math.round(product.price * 15000);
        const isSaved = wishlist.includes(product.id);
        const badgeHtml = product.bestSeller
          ? `<div class="bestseller-badge"><span>TERLARIS</span><small>PILIHAN</small></div>`
          : "";
        const staggerDelay = (index % 3) * 110;

        return `
        <article class="product-card anime-card-enter" data-product-id="${product.id}" style="animation-delay:${staggerDelay}ms">
          <div class="product-art-panel ${getPanelBgClass(product.panelStyle)}" data-quickview="${product.id}">
            <button
              type="button"
              class="card-wishlist-btn ${isSaved ? "is-saved" : ""}"
              data-wishlist-id="${product.id}"
              aria-label="${isSaved ? "Hapus dari favorit" : "Simpan ke favorit"}"
              aria-pressed="${isSaved}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M12 21s-7.5-4.7-9.5-9.2C.9 8.2 3.1 4.5 6.8 4.5c2.1 0 3.9 1.1 5.2 2.8 1.3-1.7 3.1-2.8 5.2-2.8 3.7 0 5.9 3.7 4.3 7.3C19.5 16.3 12 21 12 21z"/>
              </svg>
            </button>
            ${badgeHtml}
            <img src="${escapeHtml(product.image)}" alt="Ilustrasi botol parfum ${escapeHtml(product.name)}" loading="lazy">
          </div>
          <div class="product-info">
            <button type="button" class="product-title-btn" data-quickview="${product.id}">
              ${escapeHtml(product.number || String(product.id).padStart(2, "0"))} &bull; ${escapeHtml(product.name)} &bull; ${escapeHtml(product.idSubtitle || "")}
            </button>
            <p class="product-sub">${escapeHtml(product.concentration)} - ${escapeHtml(product.volume || "50ml")}</p>
            <div class="product-bottom-row">
              <div class="product-rating-price">
                <div class="star-row" aria-label="Peringkat ${product.rating} dari 5">
                  ${renderMangaStars(product.rating)}
                </div>
                <span class="product-price">${formatRupiah(idr)}</span>
              </div>
              <button type="button" class="btn-add-cart" data-add-id="${product.id}">
                <span class="speech-dots" aria-hidden="true">
                  <svg width="26" height="19" viewBox="0 0 28 21">
                    <path d="M4 2 H24 A2 2 0 0 1 26 4 V13 A2 2 0 0 1 24 15 H11 L6 19 L7 15 H4 A2 2 0 0 1 2 13 V4 A2 2 0 0 1 4 2 Z" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.8"/>
                    <circle cx="9" cy="8.5" r="1.3" fill="#0A0A0A"/>
                    <circle cx="14" cy="8.5" r="1.3" fill="#0A0A0A"/>
                    <circle cx="19" cy="8.5" r="1.3" fill="#0A0A0A"/>
                  </svg>
                </span>
                TAMBAH KE KERANJANG
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-add-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        spawnFloatingImpact(btn);
        window.quickAdd(Number(btn.getAttribute("data-add-id")));
      });
    });

    grid.querySelectorAll("[data-wishlist-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleWishlistItem(Number(btn.getAttribute("data-wishlist-id")), btn);
      });
    });

    grid.querySelectorAll("[data-quickview]").forEach((el) => {
      el.addEventListener("click", () => {
        openQuickview(Number(el.getAttribute("data-quickview")));
      });
    });

    if (typeof window.rebindReveal === "function") {
      window.rebindReveal();
    }
  }

  function syncFilterButtons() {
    document.querySelectorAll(".manga-filter-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-filter") === activeFilter;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    updateWishlistUI();
  }

  function setActiveFilter(filterValue) {
    activeFilter = filterValue;
    syncFilterButtons();
    applyFiltersAndRender(true);
  }

  document.querySelectorAll(".manga-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  document.querySelectorAll("[data-nav-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      const filter = link.getAttribute("data-nav-filter");
      if (filter && document.querySelector(".product-grid")) {
        setActiveFilter(filter);
        document.querySelectorAll(".nav-link").forEach((nav) => nav.classList.remove("active"));
        link.classList.add("active");
      }
    });
  });

  document.querySelectorAll("[data-note-filter]").forEach((panel) => {
    panel.addEventListener("click", () => {
      const filter = panel.getAttribute("data-note-filter") || "all";
      setActiveFilter(filter);
      document.querySelector("#collection")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const searchInput = document.querySelector("#product-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (!document.querySelector(".product-grid")) return;
      searchQuery = searchInput.value.trim();
      applyFiltersAndRender(false);
    });
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !document.querySelector(".product-grid")) {
        e.preventDefault();
        const q = encodeURIComponent(searchInput.value.trim());
        window.location.href = `index.html${q ? `?q=${q}` : ""}#collection`;
      }
    });
  }

  // Manajemen Keranjang
  window.quickAdd = function (id) {
    if (id == null) return;
    const found = allProducts.find((p) => p.id === id);
    if (found) {
      addToCart(found);
      setCartOpen(true);
      return;
    }
    fetch("data/products.json")
      .then((res) => res.json())
      .then((data) => {
        const product = (data.products || []).find((p) => p.id === id);
        if (product) {
          addToCart(product);
          setCartOpen(true);
        }
      })
      .catch((err) => console.error("Error menambah ke keranjang:", err));
  };

  function addToCart(product) {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    saveStorage(CART_KEY, cart);
    updateCartUI();
    triggerCartBadgePop();
    showToast(`${product.name} ditambahkan ke keranjang.`);
  }

  function updateCartUI() {
    const cartCount = document.querySelector(".cart-count");
    const cartItems = document.querySelector(".cart-items");
    const cartTotal = document.querySelector(".cart-total span:last-child");

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalIdr = cart.reduce(
      (sum, item) => sum + (item.priceIdr || Math.round(item.price * 15000)) * item.quantity,
      0
    );

    if (cartCount) cartCount.textContent = String(totalCount);
    if (cartTotal) cartTotal.textContent = formatRupiah(totalIdr);

    if (cartItems) {
      if (cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-cart">Keranjang Anda masih kosong.</div>`;
      } else {
        cartItems.innerHTML = cart
          .map((item) => {
            const idr = item.priceIdr || Math.round(item.price * 15000);
            return `
          <div class="cart-item">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="cart-item-image">
            <div class="cart-item-info">
              <div class="cart-item-name">${escapeHtml(item.name)}</div>
              <div class="cart-item-price">${formatRupiah(idr)}</div>
              <div class="cart-item-quantity">
                <button type="button" aria-label="Kurangi jumlah" data-qty-id="${item.id}" data-qty-delta="-1">−</button>
                <span>${item.quantity}</span>
                <button type="button" aria-label="Tambah jumlah" data-qty-id="${item.id}" data-qty-delta="1">+</button>
              </div>
            </div>
          </div>`;
          })
          .join("");

        cartItems.querySelectorAll("[data-qty-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            window.changeQuantity(Number(btn.getAttribute("data-qty-id")), Number(btn.getAttribute("data-qty-delta")));
          });
        });
      }
    }
  }

  window.changeQuantity = function (id, delta) {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter((entry) => entry.id !== id);
    }
    saveStorage(CART_KEY, cart);
    updateCartUI();
  };

  // Formulir Buletin & Kontak
  document.querySelector(".newsletter-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Terima kasih! Anda telah bergabung dengan Lingkaran RapsDcant.");
    e.currentTarget.reset();
  });

  document.querySelector(".contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Pesan terkirim ke tim concierge Atelier RapsDcant.");
    e.currentTarget.reset();
  });

  updateCartUI();
  updateWishlistUI();
  loadProducts();
});
