/* ==========================================================================
   3D Book Controls, Fuller Principles, Project Filters, Book Modals,
   Gallery Lightbox & Contact Form Validation (Pure Vanilla JS)
   ========================================================================== */

(() => {
  // 1. 3D Hardcover Book Presentation Interactions
  const book3d = document.getElementById("hero-book-3d") || document.querySelector(".book-3d");
  const inspectBtn = document.querySelector('[data-book-action="inspect"]');
  const flipBtn = document.querySelector('[data-book-action="flip"]');

  if (book3d) {
    const toggleInspect = () => {
      book3d.classList.remove("is-turned");
      book3d.classList.toggle("is-inspected");
    };

    const toggleFlip = () => {
      book3d.classList.remove("is-inspected");
      book3d.classList.toggle("is-turned");
      if (flipBtn) {
        flipBtn.textContent = book3d.classList.contains("is-turned") ? "Show Front Cover" : "Turn to Back Cover";
      }
    };

    book3d.addEventListener("click", toggleInspect);
    book3d.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleInspect();
      }
    });

    if (inspectBtn) inspectBtn.addEventListener("click", toggleInspect);
    if (flipBtn) flipBtn.addEventListener("click", toggleFlip);
  }

  // 2. Buckminster Fuller Interactive Concept Explorer
  const fullerData = {
    synergetics: {
      title: "Synergetics & Whole-System Behaviour",
      body: "Synergy reveals that the behaviour of whole systems cannot be predicted from the behaviour of isolated parts alone. This insight directly inspired the architecture of the Synergetic Operating System.",
      meta: "Core Idea: Whole > Sum of Parts · Applied in: Synergetic OS & Interdisciplinary Research"
    },
    "design-science": {
      title: "Comprehensive Anticipatory Design Science",
      body: "Rather than waiting for crises to force fragmented fixes, design science anticipates human needs systematically and solves problems through elegant engineering.",
      meta: "Core Idea: Proactive Systems Design · Applied in: Digital Platforms & Infrastructure"
    },
    ephemeralization: {
      title: "Ephemeralization: Doing More With Less",
      body: "Technology progresses by achieving vastly greater output with progressively fewer material resources, energy, and friction—making abundance accessible.",
      meta: "Core Idea: Efficiency & Scale · Applied in: Handbill & Telecommunications Systems"
    },
    geodesic: {
      title: "Geodesic Geometry & Structural Coherence",
      body: "Triangulated geodesic geometry distributes stress evenly across an entire sphere, offering a powerful metaphor for resilient software networks and social institutions.",
      meta: "Core Idea: Distributed Resilience · Applied in: Networking & Topology"
    },
    systems: {
      title: "Systems Thinking Beyond Silos",
      body: "Real-world challenges in technology, governance, education, and culture are interconnected. Solving one requires understanding its feedback loops with the others.",
      meta: "Core Idea: Holistic Inquiry · Applied in: UDS Studies & Software Architecture"
    },
    africa: {
      title: "Innovation for African Development",
      body: "Applying Fuller's design science to Africa means building locally rooted digital commerce, modernized sports and cinema ecosystems, and resilient telecom infrastructure.",
      meta: "Core Idea: Self-Reliant Progress · Applied in: A Better Africa Monograph"
    }
  };

  const fullerTabs = Array.from(document.querySelectorAll("[data-fuller-key]"));
  const fullerDetailBox = document.getElementById("fuller-detail-box");

  if (fullerTabs.length > 0 && fullerDetailBox) {
    fullerTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-fuller-key");
        const entry = key ? fullerData[key] : null;
        if (!entry) return;

        fullerTabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });

        fullerDetailBox.replaceChildren();
        const heading = document.createElement("h3");
        heading.textContent = entry.title;

        const desc = document.createElement("p");
        desc.textContent = entry.body;

        const meta = document.createElement("p");
        meta.className = "meta-line";
        meta.textContent = entry.meta;

        fullerDetailBox.append(heading, desc, meta);
      });
    });
  }

  // 3. Projects Category Filter (projects.html)
  const projectFilterBtns = Array.from(document.querySelectorAll("[data-project-filter]"));
  const projectItems = Array.from(document.querySelectorAll("[data-project-category]"));

  if (projectFilterBtns.length > 0 && projectItems.length > 0) {
    projectFilterBtns.forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.getAttribute("data-project-filter") || "all";
        projectFilterBtns.forEach((btn) => btn.classList.toggle("is-active", btn === button));

        projectItems.forEach((item) => {
          const itemCategory = item.getAttribute("data-project-category");
          item.hidden = category !== "all" && itemCategory !== category;
        });
      });
    });
  }

  // 4. Book Presentation Modal (books.html)
  const bookCatalog = {
    "book-1": {
      kicker: "Volume I · Systems & Development",
      title: "A Better Africa: Using Buckminster Fuller's Ideas to Solve Today's African Problems",
      summary: "Applies Buckminster Fuller's principles of synergetics, ephemeralization, and comprehensive anticipatory design science to infrastructure, commerce, and socio-economic transformation across Africa.",
      meta: "Author: Solomon Yaw Adeklo · Theme: Design Science & African Development",
      pdfUrl: "https://github.com/solomonyaw/A-Better-Africa-Using-Buckminster-Fuller-s-Ideas-to-Solve-Today-s-African-Problems/blob/main/A%20Better%20Africa%20Using%20Buckminster%20Fuller%E2%80%99s%20Ideas%20to%20Solve%20Today%E2%80%99s%20African%20Problems.pdf"
    },
    "book-2": {
      kicker: "Volume II · Theology & Purpose",
      title: "The Original Blueprint: God's Divine Plan for Marriage, Dominion, and Redemption",
      summary: "Explores foundational biblical principles surrounding covenant marriage, stewardship, spiritual dominion, and redemption within human history.",
      meta: "Author: Solomon Yaw Adeklo · Theme: Biblical Theology & Stewardship",
      pdfUrl: "https://github.com/solomonyaw/YahwehMusic/blob/main/The%20Original%20Blueprint%20-%20God%E2%80%99s%20Divine%20Plan%20for%20Marriage%2C%20Dominion%2C%20and%20Redemption.pdf"
    },
    "book-3": {
      kicker: "Volume III · Faith & Society",
      title: "The Wealth of Laodicea — Rich Yet Spiritually Bankrupt",
      summary: "Examines the tension between material affluence and spiritual vitality, drawing lessons for contemporary faith communities and ethical stewardship.",
      meta: "Author: Solomon Yaw Adeklo · Theme: Faith, Wealth & Discernment",
      pdfUrl: "https://github.com/solomonyaw/YahwehMusic/blob/main/The%20Wealth%20of%20Laodicea%20-%20Rich%20Yet%20Spiritually%20Bankrupt.pdf"
    },
    "book-4": {
      kicker: "Volume IV · Historical Inquiry",
      title: "A Comprehensive and Balanced History of the Transatlantic Slave Trade",
      summary: "A measured historical study examining origins, resistance, racism, African participation, and enduring lessons for the modern world.",
      meta: "Author: Solomon Yaw Adeklo · Theme: History & Global Perspectives",
      pdfUrl: "https://github.com/solomonyaw/A-comprehensive-Balanced-History---The-Transatlantic-Slave-Trade/blob/main/A%20comprehensive%20%26%20Balanced%20History%20-%20The%20Transatlantic%20Slave%20Trade.pdf"
    },
    "book-5": {
      kicker: "Volume V · Sports Innovation",
      title: "Modernizing the Football Industry: Using Buckminster Fuller's Ideas to Innovate African Sports",
      summary: "Reimagines African football administration, talent development, stadium economics, and broadcast ecosystems through design science and systems thinking.",
      meta: "Author: Solomon Yaw Adeklo · Theme: African Sports & Systems Engineering",
      pdfUrl: "https://github.com/solomonyaw/How-to-Modernize-the-Football-and-Sports-Industry-in-Africa-Ghana-Using-Buckminster-Fuller-s-Ideas/blob/main/How%20to%20Modernize%20the%20Football%20and%20Sports%20Industry%20in%20Africa%20Using%20Buckminster%20Fuller%E2%80%99s%20Ideas%20(Autosaved).pdf"
    },
    "book-6": {
      kicker: "Volume VI · Cinema & Technology",
      title: "Modernizing Ghana's Film Industry: A Scientific and Technological Blueprint for Cinema",
      summary: "Outlines a practical scientific, production, and digital distribution blueprint to elevate Ghanaian filmmaking to global competitiveness.",
      meta: "Author: Solomon Yaw Adeklo · Theme: Creative Technology & Cinema",
      pdfUrl: "https://github.com/solomonyaw/Modernizing-Ghana-s-Film-Industry-A-Scientific-and-Technological-Blueprint-/blob/main/Modernizing%20Ghana%E2%80%99s%20Film%20Industry-%20A%20Scientific%20and%20Technological%20Blueprint.pdf"
    }
  };

  const bookModal = document.getElementById("book-modal");
  if (bookModal) {
    const kickerEl = document.getElementById("book-modal-kicker");
    const titleEl = document.getElementById("book-modal-title");
    const summaryEl = document.getElementById("book-modal-summary");
    const metaEl = document.getElementById("book-modal-meta");
    const pdfEl = document.getElementById("book-modal-pdf");
    const closeBtn = bookModal.querySelector(".modal-close");

    const closeModal = () => {
      bookModal.classList.remove("is-open");
      bookModal.setAttribute("aria-hidden", "true");
    };

    document.querySelectorAll("[data-book-modal]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const key = trigger.getAttribute("data-book-modal");
        const book = key ? bookCatalog[key] : null;
        if (!book) return;

        if (kickerEl) kickerEl.textContent = book.kicker;
        if (titleEl) titleEl.textContent = book.title;
        if (summaryEl) summaryEl.textContent = book.summary;
        if (metaEl) metaEl.textContent = book.meta;
        if (pdfEl) pdfEl.setAttribute("href", book.pdfUrl);

        bookModal.classList.add("is-open");
        bookModal.setAttribute("aria-hidden", "false");
        if (closeBtn) closeBtn.focus();
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    bookModal.addEventListener("click", (event) => {
      if (event.target === bookModal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && bookModal.classList.contains("is-open")) closeModal();
    });
  }

  // 5. Image Gallery Lightbox
  const lightbox = document.getElementById("gallery-lightbox");
  const galleryTriggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));

  if (lightbox && galleryTriggers.length > 0) {
    const imgEl = document.getElementById("lightbox-img");
    const captionEl = document.getElementById("lightbox-caption");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    let currentIndex = 0;

    const showSlide = (index) => {
      currentIndex = (index + galleryTriggers.length) % galleryTriggers.length;
      const trigger = galleryTriggers[currentIndex];
      const src = trigger.getAttribute("data-lightbox-src") || "";
      const caption = trigger.getAttribute("data-lightbox-caption") || "";
      if (imgEl) {
        imgEl.setAttribute("src", src);
        imgEl.setAttribute("alt", caption);
      }
      if (captionEl) captionEl.textContent = caption;
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    };

    galleryTriggers.forEach((trigger, idx) => {
      trigger.addEventListener("click", () => {
        showSlide(idx);
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        if (closeBtn) closeBtn.focus();
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showSlide(currentIndex - 1);
      if (event.key === "ArrowRight") showSlide(currentIndex + 1);
    });
  }

  // 6. Contact Form Validation (Honest static-site feedback)
  const contactForms = Array.from(document.querySelectorAll(".validated-contact-form"));
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let isValid = true;

      const fields = Array.from(form.querySelectorAll("input, textarea"));
      fields.forEach((field) => {
        const errorBox = field.parentElement ? field.parentElement.querySelector(".form-error") : null;
        const val = field.value.trim();
        let message = "";

        if (!val) {
          message = "This field is required.";
        } else if (field.type === "email" && !emailPattern.test(val)) {
          message = "Please enter a valid email address.";
        } else if (field.name === "message" && val.length < 10) {
          message = "Please enter at least 10 characters.";
        }

        if (message) isValid = false;
        if (errorBox) errorBox.textContent = message;
      });

      const statusBox = form.querySelector(".form-status");
      if (!statusBox) return;

      statusBox.classList.remove("form-status--info", "form-status--error", "is-visible");

      if (!isValid) {
        statusBox.textContent = "Please correct the highlighted fields before submitting.";
        statusBox.classList.add("form-status--error", "is-visible");
        return;
      }

      const nameVal = (form.querySelector('[name="name"]')?.value || "").trim();
      statusBox.textContent =
        `Thank you, ${nameVal}. Your message passed validation. Actual email transmission requires connecting a configured backend or email delivery service.`;
      statusBox.classList.add("form-status--info", "is-visible");
    });
  });
})();
