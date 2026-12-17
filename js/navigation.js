/* ==========================================================================
   Navigation, Mobile Menu Drawer, Smooth Scroll & Back-to-Top
   Pure Vanilla JavaScript (ES6+)
   ========================================================================== */

(() => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const backToTopBtn = document.getElementById("back-to-top");

  const setDrawerState = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("is-open");
      setDrawerState(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        setDrawerState(false);
        menuToggle.focus();
      }
    });
  }

  // Smooth scrolling for same-page anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Back-to-top button visibility & click
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      backToTopBtn.classList.toggle("is-visible", window.scrollY > 380);
    };

    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
