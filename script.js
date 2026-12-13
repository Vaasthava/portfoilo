(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio_theme", next);
  });

  // Mobile menu
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  menuBtn?.addEventListener("click", () => {
    const isHidden = drawer.hasAttribute("hidden");
    if (isHidden) {
      drawer.removeAttribute("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
    } else {
      drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.setAttribute("hidden", "");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // OpenCV image preview switcher
  const opencvImg = document.getElementById("opencv-preview-img");
  document.querySelectorAll(".img-switch").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-img");
      if (opencvImg && src) {
        opencvImg.setAttribute("src", src);
      }
      document.querySelectorAll(".img-switch").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  // Project filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectRows = document.querySelectorAll(".project-row");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      projectRows.forEach((row) => {
        const cats = (row.getAttribute("data-categories") || "").split(" ");
        row.classList.toggle("hidden-card", filter !== "all" && !cats.includes(filter));
      });
    });
  });

  // Certifications filtering
  const certBtns = document.querySelectorAll(".cert-filter-btn");
  const certItems = document.querySelectorAll(".cert-item");
  certBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-cert-filter");
      certBtns.forEach((b) => b.classList.toggle("active", b === btn));
      certItems.forEach((item) => {
        const cat = item.getAttribute("data-cert-cat");
        item.classList.toggle("hidden-card", filter !== "all" && cat !== filter);
      });
    });
  });

  // Modals
  const closeAllModals = () => {
    document.querySelectorAll(".modal").forEach((m) => m.setAttribute("hidden", ""));
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".modal-open-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-modal");
      const modal = modalId ? document.getElementById(modalId) : null;
      if (modal) {
        modal.removeAttribute("hidden");
        document.body.style.overflow = "hidden";
      }
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // Live Caesar Cipher demo
  const cipherInput = document.getElementById("cipher-input");
  const cipherShift = document.getElementById("cipher-shift");
  const cipherMode = document.getElementById("cipher-mode");
  const cipherOutput = document.getElementById("cipher-output");

  const updateCipher = () => {
    if (!cipherInput || !cipherShift || !cipherMode || !cipherOutput) return;
    const text = cipherInput.value;
    let shift = parseInt(cipherShift.value || "0", 10) || 0;
    if (cipherMode.value === "backward") shift = -shift;
    shift = ((shift % 26) + 26) % 26;

    let out = "";
    for (const ch of text) {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        out += String.fromCharCode(((code - 65 + shift) % 26) + 65);
      } else if (code >= 97 && code <= 122) {
        out += String.fromCharCode(((code - 97 + shift) % 26) + 97);
      } else {
        out += ch;
      }
    }
    cipherOutput.textContent = out || "(empty)";
  };

  cipherInput?.addEventListener("input", updateCipher);
  cipherShift?.addEventListener("input", updateCipher);
  cipherMode?.addEventListener("change", updateCipher);
  updateCipher();

  // Copy toast
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.removeAttribute("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.setAttribute("hidden", ""), 2200);
  };

  document.querySelectorAll(".copy-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // Gentle scroll reveal
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => el.classList.add("is-hidden"));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-hidden");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    els.forEach((el) => obs.observe(el));
  }
})();
