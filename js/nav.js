/* CyberFly Navigation & Theme Controller */
(() => {
  const header = document.querySelector(".site-header");
  const navList = document.querySelector(".nav-list");
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const themeMeta = document.querySelector('meta[name="color-scheme"]');

  // --- 1. Theme Toggle (dark -> light -> system) ---
  const THEME_STATES = ["dark", "light", "dark light"];
  const THEME_LABELS = {
    dark: "Dark",
    light: "Light",
    "dark light": "System",
  };

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem("color-scheme");
      return saved && THEME_STATES.includes(saved) ? saved : "dark";
    } catch {
      return "dark";
    }
  }

  function applyTheme(value, persist = true) {
    if (themeMeta) {
      themeMeta.setAttribute("content", value);
    }
    document.documentElement.style.colorScheme = value;
    if (persist) {
      try {
        localStorage.setItem("color-scheme", value);
      } catch {
        // Ignore storage errors in strict privacy mode
      }
    }
    if (themeBtn) {
      const label = THEME_LABELS[value] || "Dark";
      const labelEl = themeBtn.querySelector("[data-theme-label]");
      if (labelEl) labelEl.textContent = label;
      themeBtn.setAttribute("aria-label", `Color theme: ${label}. Click to cycle theme.`);
      themeBtn.dataset.themeState = value;
    }
  }

  applyTheme(getSavedTheme(), false);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = themeMeta?.getAttribute("content") || "dark";
      const idx = THEME_STATES.indexOf(current);
      const next = THEME_STATES[(idx + 1) % THEME_STATES.length];
      applyTheme(next, true);
    });
  }

  // --- 2. Responsive Navbar Width Detection ---
  function updateHeaderLayout() {
    if (!header) return;
    const width = header.getBoundingClientRect().width;
    header.classList.toggle("is-wide", width >= 980);
  }

  if (header && typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(updateHeaderLayout);
    ro.observe(header);
  }
  updateHeaderLayout();

  // --- 3. Accessible Popover Dropdowns with Anchor Positioning Fallback ---
  const triggers = document.querySelectorAll(".nav-dropdown-trigger[popovertarget]");

  function positionDropdown(trigger, panel) {
    const rect = trigger.getBoundingClientRect();
    const panelWidth = Math.max(260, panel.offsetWidth || 260);
    const maxLeft = Math.max(12, window.innerWidth - panelWidth - 12);
    const left = Math.min(Math.max(12, rect.left), maxLeft);
    const top = rect.bottom + 8;
    panel.style.position = "fixed";
    panel.style.left = `${left}px`;
    panel.style.top = `${top}px`;
  }

  triggers.forEach((trigger) => {
    const targetId = trigger.getAttribute("popovertarget");
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;

    let closeTimer = null;

    const scheduleClose = () => {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        if (panel.matches(":popover-open")) {
          panel.hidePopover();
        }
      }, 140);
    };

    const openPanel = () => {
      clearTimeout(closeTimer);
      // Close any other open dropdown popovers
      document.querySelectorAll(".nav-dropdown-panel").forEach((other) => {
        if (other !== panel && other.matches(":popover-open")) {
          other.hidePopover();
        }
      });
      if (!panel.matches(":popover-open")) {
        panel.showPopover();
      }
      positionDropdown(trigger, panel);
    };

    panel.addEventListener("toggle", (event) => {
      const isOpen = event.newState === "open";
      trigger.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        positionDropdown(trigger, panel);
      }
    });

    if (window.matchMedia("(hover: hover)").matches) {
      trigger.addEventListener("pointerenter", openPanel);
      trigger.addEventListener("pointerleave", scheduleClose);
      panel.addEventListener("pointerenter", () => clearTimeout(closeTimer));
      panel.addEventListener("pointerleave", scheduleClose);
    }
  });

  // Close mobile drawer when selecting an anchor/route link
  const mobileDrawer = document.getElementById("mobile-nav");
  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", (event) => {
      if (event.target.closest("a") && mobileDrawer.matches(":popover-open")) {
        mobileDrawer.hidePopover();
      }
    });
  }

  // Highlight active route automatically
  const path = window.location.pathname.replace(/index\.html$/, "") || "/";
  document.querySelectorAll("header a[href], #mobile-nav a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("#")) return;
    const normalized = href.replace(/index\.html$/, "") || "/";
    if (normalized === path) {
      link.setAttribute("aria-current", "page");
    }
  });
})();
