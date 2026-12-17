/* ==========================================================================
   Scroll-Triggered Reveals & Digital Book Reader Controller
   Pure Vanilla JavaScript (ES6+)
   ========================================================================== */

(() => {
  // 1. Scroll-Triggered Reveal Animations
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if (revealItems.length > 0) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
      );

      revealItems.forEach((el) => observer.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // 2. Autobiography Reading Interface Controller (chapters/*.html)
  const chapterBody = document.getElementById("chapter-content-target");
  if (!chapterBody) return;

  const progressFill = document.getElementById("reading-progress-fill");
  const progressLabel = document.getElementById("reading-progress-label");

  const updateReadingProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 100;

    if (progressFill) progressFill.style.width = `${percent}%`;
    if (progressLabel) progressLabel.textContent = `${percent}% read`;
  };

  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);
  updateReadingProgress();

  // Font-size controls persisted in localStorage
  const FONT_KEY = "sya_reader_font_px";
  const DEFAULT_FONT_PX = 18;
  const MIN_FONT_PX = 15;
  const MAX_FONT_PX = 24;

  const applyFontSize = (px) => {
    const clamped = Math.min(MAX_FONT_PX, Math.max(MIN_FONT_PX, px));
    document.documentElement.style.setProperty("--reader-font-size", `${clamped}px`);
    try {
      localStorage.setItem(FONT_KEY, String(clamped));
    } catch {
      // Ignore storage failures in restricted contexts
    }
    return clamped;
  };

  let currentFontPx = DEFAULT_FONT_PX;
  try {
    const savedFont = Number(localStorage.getItem(FONT_KEY));
    if (savedFont >= MIN_FONT_PX && savedFont <= MAX_FONT_PX) {
      currentFontPx = savedFont;
    }
  } catch {
    // Ignore storage failures
  }
  applyFontSize(currentFontPx);

  document.querySelectorAll("[data-font-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-font-step");
      if (action === "increase") currentFontPx = applyFontSize(currentFontPx + 2);
      if (action === "decrease") currentFontPx = applyFontSize(currentFontPx - 2);
      if (action === "reset") currentFontPx = applyFontSize(DEFAULT_FONT_PX);
    });
  });

  // Reading Theme Switcher persisted in localStorage
  const THEME_KEY = "sya_reader_theme";
  const themeButtons = Array.from(document.querySelectorAll("[data-reader-theme]"));

  const applyTheme = (theme) => {
    document.body.classList.remove("reader-theme-paper", "reader-theme-white", "reader-theme-navy");
    document.body.classList.add(`reader-theme-${theme}`);
    themeButtons.forEach((btn) => btn.classList.toggle("is-active", btn.getAttribute("data-reader-theme") === theme));
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage failures
    }
  };

  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "paper" || savedTheme === "white" || savedTheme === "navy") {
      applyTheme(savedTheme);
    }
  } catch {
    // Ignore storage failures
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const theme = btn.getAttribute("data-reader-theme");
      if (theme) applyTheme(theme);
    });
  });

  // Local Manuscript Preview Loader (Author Utility)
  const chapterId = chapterBody.getAttribute("data-chapter-id") || "chapter-01";
  const manuscriptKey = `sya_manuscript_${chapterId}`;
  const defaultParagraphs = Array.from(chapterBody.children).map((node) => node.cloneNode(true));

  const renderPlainManuscript = (rawText) => {
    const paragraphs = rawText
      .split(/\r?\n\s*\r?\n/)
      .map((chunk) => chunk.trim())
      .filter(Boolean);

    if (paragraphs.length === 0) return;

    chapterBody.replaceChildren();
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      chapterBody.appendChild(p);
    });
    updateReadingProgress();
  };

  const fileInput = document.getElementById("manuscript-file-input");
  const pasteInput = document.getElementById("manuscript-paste-input");
  const applyBtn = document.getElementById("apply-manuscript-btn");
  const resetBtn = document.getElementById("reset-manuscript-btn");

  try {
    const savedText = localStorage.getItem(manuscriptKey);
    if (savedText) {
      renderPlainManuscript(savedText);
      if (pasteInput) pasteInput.value = savedText;
    }
  } catch {
    // Ignore storage failures
  }

  if (fileInput) {
    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = typeof reader.result === "string" ? reader.result : "";
        if (pasteInput) pasteInput.value = text;
        renderPlainManuscript(text);
        try {
          localStorage.setItem(manuscriptKey, text);
        } catch {
          // Ignore storage failures
        }
      };
      reader.readAsText(file);
    });
  }

  if (applyBtn && pasteInput) {
    applyBtn.addEventListener("click", () => {
      const text = pasteInput.value.trim();
      if (!text) return;
      renderPlainManuscript(text);
      try {
        localStorage.setItem(manuscriptKey, text);
      } catch {
        // Ignore storage failures
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      chapterBody.replaceChildren(...defaultParagraphs.map((node) => node.cloneNode(true)));
      if (pasteInput) pasteInput.value = "";
      try {
        localStorage.removeItem(manuscriptKey);
      } catch {
        // Ignore storage failures
      }
      updateReadingProgress();
    });
  }
})();
