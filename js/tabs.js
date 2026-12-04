/* CyberFly Accessible WAI-ARIA Tabs + Copy Buttons */
(() => {
  function initTabs(container) {
    const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    const getPanel = (tab) => {
      const id = tab.getAttribute("aria-controls");
      return id ? document.getElementById(id) : null;
    };

    function activateTab(nextTab, moveFocus = false) {
      tabs.forEach((tab) => {
        const selected = tab === nextTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("tabindex", selected ? "0" : "-1");
        const panel = getPanel(tab);
        if (panel) {
          if (selected) {
            panel.removeAttribute("hidden");
          } else {
            panel.setAttribute("hidden", "until-found");
          }
        }
      });
      if (moveFocus) {
        nextTab.focus();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab, false));

      tab.addEventListener("keydown", (event) => {
        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        else return;

        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      });

      const panel = getPanel(tab);
      if (panel) {
        panel.addEventListener("beforematch", () => activateTab(tab, false));
      }
    });
  }

  document.querySelectorAll("[data-tabs]").forEach(initTabs);

  // Copy active code block inside a .code-window or explicit target
  document.querySelectorAll("[data-copy-code]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const win = btn.closest(".code-window");
      let source = null;
      if (win) {
        source = win.querySelector('[role="tabpanel"]:not([hidden]) pre') || win.querySelector("pre");
      } else if (btn.dataset.copyTarget) {
        source = document.getElementById(btn.dataset.copyTarget);
      }
      if (!source) return;

      const text = source.textContent || "";
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text.trim());
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = "Copy failed";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      }
    });
  });
})();
