(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SELECTOR = "[data-anime-reveal]";

  function showImmediately(el) {
    el.classList.add("revealed");
  }

  function revealVisibleElements() {
    const thresholdY = window.innerHeight * 1.05;
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (el.classList.contains("revealed")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < thresholdY) {
        showImmediately(el);
      }
    });
  }

  if (reduced || !("IntersectionObserver" in window)) {
    document.querySelectorAll(SELECTOR).forEach(showImmediately);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        showImmediately(entry.target);
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
  );

  function observeAll(scope) {
    (scope || document).querySelectorAll(SELECTOR).forEach((el) => {
      if (el.classList.contains("revealed")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05) {
        showImmediately(el);
        return;
      }
      io.observe(el);
    });
  }

  observeAll(document);
  window.addEventListener("load", revealVisibleElements, { passive: true });
  window.addEventListener("scroll", revealVisibleElements, { passive: true });

  const mo = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      m.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        if (node.matches && node.matches(SELECTOR)) {
          observeAll(node.parentElement || document);
        }
        if (node.querySelectorAll) {
          observeAll(node);
        }
      });
    });
  });

  if (document.body) {
    mo.observe(document.body, { childList: true, subtree: true });
  }

  window.rebindReveal = () => {
    revealVisibleElements();
    observeAll(document);
  };
})();
