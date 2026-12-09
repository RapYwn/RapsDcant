// RapsDcant — Brutalist Interactive System

document.addEventListener("DOMContentLoaded", () => {
  let cart = [];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsPassive = (() => { try { window.addEventListener('t', null, {passive:true}); return true; } catch(e){ return false; } })();

  /* ==========================================================================
     Smooth Scroll (lerp-based inertia, no external lib)
     ========================================================================== */
  function initSmoothScroll() {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

    // Intercept anchor links -> smooth scroll to target with lerp
    document.documentElement.style.scrollBehavior = "auto";
    const nav = document.querySelector(".nav-menu");

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const headerOffset = document.querySelector("header")?.offsetHeight || 0;
        const y = target.getBoundingClientRect().top + window.scrollY - headerOffset - 12;
        window.__smoothScrollTo(y);
        nav?.classList.remove("active");
        document.querySelector(".menu-toggle")?.classList.remove("active");
      });
    });

    // Lerp loop
    let target = window.scrollY;
    let current = window.scrollY;
    let raf = null;

    const ease = 0.09; // lower = smoother/slower

    function loop() {
      const delta = target - current;
      current += delta * ease;
      window.scrollTo(0, Math.round(current));
      if (Math.abs(delta) > 0.5) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    }

    window.__smoothScrollTo = (y) => {
      target = Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
      if (!raf) raf = requestAnimationFrame(loop);
    };

    // Keep lerp in sync with native scroll (wheel/keyboard/scrollbar)
    window.addEventListener("scroll", () => {
      if (raf) return; // ignore while animating
      target = window.scrollY;
      current = window.scrollY;
    }, { passive: true });

    // Cancel animation on user input
    ["wheel", "touchstart", "keydown"].forEach((ev) => {
      window.addEventListener(ev, () => {
        if (raf) { cancelAnimationFrame(raf); raf = null; }
      }, { passive: true });
    });
  }

  setTimeout(function () {
    // Position helper for scroll progress + parallax (single passive scroll listener)
    const updateScroll = () => {
      const y = window.scrollY;

      // Progress bar
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${docHeight > 0 ? (y / docHeight) * 100 : 0}%`;

      // Hero parallax
      const heroBg = document.querySelector(".hero-bg");
      if (heroBg) heroBg.style.transform = `scale(1.1) translateY(${y * 0.25}px)`;
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
  }, 0);

  /* ---------- Scroll progress bar ---------- */
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  document.body.appendChild(progress);
  if (reducedMotion) progress.style.display = "none";

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progress.style.width = `${scrollPercent}%`;
  }, { passive: true });

  /* ---------- Magnetic buttons ---------- */
  function initMagnetic() {
    if (reducedMotion) return;
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transition = "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)";
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transition = "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)";
        btn.style.transform = "translate(0, 0)";
      });
    });
  }

  /* ---------- 3D tilt on cards ---------- */
  function bindTiltToCards(scope) {
    if (reducedMotion) return;
    const cards = (scope || document).querySelectorAll(".product-card, .category-item, .testimonial-card");
    cards.forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.classList.add("tilt");
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (py - 0.5) * -6;
        const ry = (px - 0.5) * 6;
        card.style.transform = `perspective(900px) translate(-6px, -6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initTilt() {
    if (!reducedMotion) bindTiltToCards(document);
  }

  // Mobile menu toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      menuToggle.classList.toggle("active");
    });
  }

  // Sticky header
  const header = document.querySelector("header");
  const onHeaderScroll = () => {
    if (window.scrollY > 50) {
      header?.classList.add("scrolled");
    } else {
      header?.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", onHeaderScroll, { passive: true });

  // Cart modal
  const cartIcon = document.querySelector(".cart");
  const cartModal = document.querySelector(".cart-modal");
  const cartBackdrop = document.querySelector(".cart-backdrop");
  const cartClose = document.querySelector(".cart-close");

  function toggleCart() {
    cartModal?.classList.toggle("active");
    cartBackdrop?.classList.toggle("active");
  }

  cartIcon?.addEventListener("click", toggleCart);
  cartClose?.addEventListener("click", toggleCart);
  cartBackdrop?.addEventListener("click", toggleCart);

  // Toast
  function showToast(message) {
    const toast = document.querySelector(".toast");
    if (toast) {
      toast.textContent = message;
      toast.classList.add("active");
      setTimeout(() => toast.classList.remove("active"), 3000);
    }
  }

  // Load & render products
  function loadProducts() {
    const grid = document.querySelector(".product-grid");
    if (!grid) return;

    grid.innerHTML = Array.from({ length: 6 }).map(() => `
      <div class="product-card skeleton-card">
        <div class="product-image"></div>
        <div class="product-info">
          <div class="skeleton-line title"></div>
          <div class="skeleton-line price"></div>
          <div class="skeleton-line btn"></div>
        </div>
      </div>
    `).join("");

    fetch("data/products.json")
      .then(res => res.json())
      .then(data => renderProducts(data.products))
      .catch(err => console.error("Error loading products:", err));
  }

  function renderProducts(products) {
    const grid = document.querySelector(".product-grid");
    if (!grid) return;

    grid.innerHTML = products.map(product => `
      <article class="product-card" data-reveal="zoom">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80'">
          <span class="product-badge">${product.concentration}</span>
          <div class="product-glass">
            <a onclick="quickAdd(${product.id})">Add To Cart</a>
          </div>
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <div class="product-meta">
            <span class="product-price">$${product.price.toFixed(2)}</span>
            <span class="product-rating">★ ${product.rating}</span>
          </div>
          <button class="btn btn-primary" onclick="quickAdd(${product.id})">View Details</button>
        </div>
      </article>
    `).join("");

    // Re-run reveal observer for new nodes
    const newEls = grid.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    newEls.forEach(el => observer.observe(el));

    bindTiltToCards(grid);
  }

  // Cart helpers
  window.quickAdd = function (id) {
    if (id != null) {
      fetch("data/products.json")
        .then(res => res.json())
        .then(data => {
          const product = data.products.find(p => p.id === id);
          if (product) {
            addToCart(product);
            toggleCart();
          }
        });
    }
  };

  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
    showToast(`Added ${product.name}`);
  }

  function updateCartUI() {
    const cartCount = document.querySelector(".cart-count");
    const cartItems = document.querySelector(".cart-items");
    const cartTotal = document.querySelector(".cart-total span:last-child");

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartCount) cartCount.textContent = totalCount;
    if (cartTotal) cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

    if (cartItems) {
      if (cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-cart">Your cart is empty.</div>`;
      } else {
        cartItems.innerHTML = cart.map(item => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=400&q=80'">
            <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">$${item.price.toFixed(2)}</div>
              <div class="cart-item-quantity">
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
              </div>
            </div>
          </div>
        `).join("");
      }
    }
  }

  window.changeQuantity = function (id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
      }
      updateCartUI();
    }
  };

  // Newsletter submit
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Subscribed. Welcome to the circle.");
      newsletterForm.reset();
    });
  }

  // Contact form submit
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Message sent. We'll be in touch.");
      contactForm.reset();
    });
  }

  initSmoothScroll();
  initMagnetic();
  initTilt();
  loadProducts();
});
