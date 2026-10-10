# Smart Accessible Components

[![Support Open Work](https://img.shields.io/badge/Support-Open%20Work-0A0A0A?style=flat&logo=github)](https://github.com/brandonhimpfen/support) 
[![GitHub Sponsor](https://srv-cdn.himpfen.io/badges/github/github-flat.svg)](https://github.com/sponsors/brandonhimpfen) 
[![Buy Me a Coffee](https://srv-cdn.himpfen.io/badges/buymeacoffee/buymeacoffee-flat.svg)](https://buymeacoffee.com/brandonhimpfen) 
[![Ko-Fi](https://srv-cdn.himpfen.io/badges/kofi/kofi-flat.svg)](https://ko-fi.com/brandonhimpfen) 
[![PayPal](https://srv-cdn.himpfen.io/badges/paypal/paypal-flat.svg)](https://paypal.me/brandonhimpfen)

A small, framework-agnostic JavaScript library that gives you WCAG-friendly UI primitives out of the box:

- Accessible modal dialogs
- Disclosure-style accordions
- Menus (toggle/dropdown style)
- Sliders

All components:

- Use ARIA roles and attributes correctly
- Support keyboard navigation
- Manage focus safely
- Fail gracefully if JS is disabled (progressive enhancement)

## Getting Started

Include the script as an ES module:

```html
<script type="module">
  import {
    AccessibleModal,
    AccessibleAccordion,
    AccessibleMenu,
    AccessibleSlider
  } from "./src/index.js";

  // Example: wire up a modal
  const modalEl = document.querySelector("#example-modal");
  const openBtn = document.querySelector("#open-modal");
  const closeBtn = document.querySelector("#close-modal");

  const modal = new AccessibleModal(modalEl, {
    openTriggers: [openBtn],
    closeTriggers: [closeBtn]
  });
</script>
```

Or bundle it into your own build step.

See `examples/basic.html` for a complete demo page.

## Components

### AccessibleModal

- Traps focus inside the dialog while open
- Restores focus to the opener on close
- Closes with <kbd>Esc</kbd>
- Uses `role="dialog"` and `aria-modal="true"`

### AccessibleAccordion

- Arrow-key navigation between headers
- <kbd>Enter</kbd>/<kbd>Space</kbd> toggles sections
- `aria-expanded`, `aria-controls`, `aria-labelledby` kept in sync

### AccessibleMenu

- Toggle button with `aria-haspopup="true"` and `aria-expanded`
- Menu items get roving tabindex
- Arrow keys move between items
- <kbd>Esc</kbd> closes menu and restores focus

### AccessibleSlider

- Enhances a native range input or slider-like div
- Supports keyboard arrow keys and PageUp/PageDown / Home / End
- Announces value via `aria-valuenow`

## Browser Support

The library is written in modern ES2015+ JavaScript and targets evergreen browsers.

## License

MIT
