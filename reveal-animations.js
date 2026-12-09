/* ==========================================================================
   RapsDcant — Premium Reveal Engine
   ========================================================================== */
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const reveal = (el) => el.classList.add('revealed');
  const unstagger = (container) => {
    container.querySelectorAll(':scope > *').forEach((child, i) => {
      child.style.transitionDelay = `${Math.min(i * 110, 600)}ms`;
    });
  };

  /* ---------- 1. Hero headline: split into masked lines ---------- */
  function splitHero() {
    const h1 = document.querySelector('.hero h1, .contact-hero h1');
    if (!h1 || reduced) return;
    // preserve <em> by splitting only on <br>
    const parts = h1.innerHTML.split(/<br\s*\/?>/i);
    h1.innerHTML = parts
      .map((p) => `<span class="line-mask"><span class="line-inner">${p.trim()}</span></span>`)
      .join('');
    const inners = h1.querySelectorAll('.line-inner');
    inners.forEach((el, i) => {
      el.style.transitionDelay = `${0.25 + i * 0.16}s`;
    });
    requestAnimationFrame(() => {
      inners.forEach((el) => el.classList.add('reveal'));
    });
  }

  /* ---------- 2. Section titles: split into words ---------- */
  function splitWords() {
    if (reduced) return;
    const selectors = ['.section-title h2', '.about-content h2', '.newsletter h2'];
    document.querySelectorAll(selectors.join(',')).forEach((h2) => {
      if (h2.dataset.split) return;
      h2.dataset.split = '1';
      const words = h2.textContent.trim().split(/\s+/);
      h2.innerHTML = words
        .map((w) => `<span class="w-mask"><span class="w-inner">${w}</span></span>`)
        .join(' ');
    });
  }

  /* ---------- 3. Image frame: clip-path mask reveal ---------- */
  function splitImages() {
    if (reduced) return;
    document.querySelectorAll('.image-frame').forEach((frame) => {
      frame.classList.add('mask-target');
    });
  }

  /* ---------- 4. IntersectionObserver ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;

        if (el.matches('.image-frame')) {
          reveal(el);
        } else if (el.classList.contains('w-mask')) {
          el.classList.add('in-view');
          io.unobserve(el);
          return;
        } else if (el.matches('[data-reveal]')) {
          reveal(el);
        }
        io.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );

  function bind(baseEl) {
    const scope = baseEl || document;

    scope.querySelectorAll('[data-reveal="stagger"]').forEach((el) => {
      unstagger(el);
      io.observe(el);
    });

    scope.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    scope.querySelectorAll('.w-mask').forEach((el) => io.observe(el));
    scope.querySelectorAll('.image-frame').forEach((el) => io.observe(el));
  }

  splitHero();
  splitWords();
  splitImages();

  // Initial pass for elements already present before DOMContentLoaded scripts
  const root = document;
  bind(root);

  // Re-bind after dynamic content loads (products grid etc.)
  const observerForDynamic = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      m.addedNodes.forEach((node) => {
        if (node.nodeType === 1) {
          if (node.matches && node.matches('[data-reveal]')) {
            if (node.matches('[data-reveal="stagger"]')) unstagger(node);
            io.observe(node);
          }
          if (node.querySelectorAll) {
            bind(node);
          }
        }
      });
    });
  });
  observerForDynamic.observe(document.body, { childList: true, subtree: true });

  // Expose for manual re-binds
  window.rebindReveal = () => bind(document);
})();
