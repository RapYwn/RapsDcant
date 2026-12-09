(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SELECTOR = "[data-anime-reveal]";

  function showImmediately(el) {
    el.classList.add("revealed");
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
    { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
  );

  function observeAll(scope) {
    (scope || document).querySelectorAll(SELECTOR).forEach((el) => {
      if (el.classList.contains("revealed")) return;
      io.observe(el);
    });
  }

  observeAll(document);

  const mo = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      m.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        if (node.matches && node.matches(SELECTOR)) {
          io.observe(node);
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

  window.rebindReveal = () => observeAll(document);
})();
