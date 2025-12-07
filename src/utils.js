/**
 * Utility helpers shared across components.
 */

export function isFocusable(el) {
  if (!el) return false;
  const focusableSelectors = [
    'a[href]',
    'button:not([disabled])',
    'textarea:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ];
  return el.matches(focusableSelectors.join(','));
}

export function getFocusableElements(container) {
  if (!container) return [];
  const focusableSelectors = [
    'a[href]',
    'button:not([disabled])',
    'textarea:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ];
  return Array.from(
    container.querySelectorAll(focusableSelectors.join(','))
  ).filter(el => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden'));
}

export function trapFocus(container, event) {
  const focusables = getFocusableElements(container);
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const isTab = event.key === 'Tab';

  if (!isTab) return;

  if (event.shiftKey) {
    if (document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }
  } else {
    if (document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

export function onKey(el, key, handler) {
  el.addEventListener('keydown', (event) => {
    if (event.key === key) {
      handler(event);
    }
  });
}

export function castArray(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}