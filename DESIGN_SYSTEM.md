# CyberFly Design System (`css/cyberfly.css`)

## Color Tokens

- **Dark Mode (Default):** Main `#080D17`, Secondary `#111C2C`, Elevated `#152336`, Code `#050911`, Primary Accent `#65E4CB`, Primary Text `#F4F7FA`, Secondary Text `#94A3B8`, Subtle Border `#243244`.
- **Light Mode (`light-dark()` + `meta[name="color-scheme"]`):** Main `#F8FAFC`, Secondary `#FFFFFF`, Elevated `#F1F5F9`, High-Contrast Teal Accent `#0D7C6B`, Primary Text `#0F172A`, Secondary Text `#475569`, Subtle Border `#CBD5E1`.

## Typography

- **Headings:** `Space Grotesk`, sans-serif fallbacks
- **Body:** `Inter`, system sans-serif fallbacks
- **Code & Technical Telemetry:** `JetBrains Mono`, monospace fallbacks

## Interactive & Accessible Components

- **Single Responsive Navbar (`js/nav.js`):** `<header class="site-header">` measured with `ResizeObserver` toggling `is-wide`, `<button type="button" popovertarget="...">` dropdown popovers with hover safe bridge (`::before`), and a single `<div id="mobile-nav" popover="auto">` drawer.
- **Zero-FOUC Theme Toggle:** Inline `<head>` script synchronizes `localStorage.getItem("color-scheme")` prior to stylesheet parse; `js/nav.js` cycles Dark / Light / System safely.
- **Accessible Tabs (`js/tabs.js`):** WAI-ARIA `role="tablist"` / `role="tab"` keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`), `hidden="until-found"` panels with `beforematch`, and forced-colors safe pseudo-element `border-block-end` indicators.
- **Motion & Contrast:** Respects `prefers-reduced-motion: reduce` in CSS scrolling and `js/topology.js` canvas animation; includes `.skip-link` and explicit `:focus-visible` outlines across all interactive controls.
