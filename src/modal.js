import { getFocusableElements, trapFocus, castArray, onKey } from './utils.js';

/**
 * AccessibleModal
 *
 * Expects markup like:
 *
 * <div id="my-modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>
 *   <h2 id="modal-title">Title</h2>
 *   ...
 *   <button data-modal-close>Close</button>
 * </div>
 */
export class AccessibleModal {
  /**
   * @param {HTMLElement} modalEl
   * @param {Object} options
   * @param {HTMLElement|HTMLElement[]} [options.openTriggers]
   * @param {HTMLElement|HTMLElement[]} [options.closeTriggers]
   * @param {boolean} [options.closeOnBackdrop=true]
   */
  constructor(modalEl, options = {}) {
    this.modalEl = modalEl;
    this.options = Object.assign(
      {
        closeOnBackdrop: true
      },
      options
    );
    this.isOpen = false;
    this.lastFocused = null;

    this.openTriggers = castArray(this.options.openTriggers);
    this.closeTriggers = castArray(this.options.closeTriggers);

    this.handleDocumentKeydown = this.handleDocumentKeydown.bind(this);
    this.handleFocusTrap = this.handleFocusTrap.bind(this);
    this.handleClick = this.handleClick.bind(this);

    this.init();
  }

  init() {
    if (!this.modalEl) return;

    // Ensure required ARIA attributes
    if (!this.modalEl.hasAttribute('role')) {
      this.modalEl.setAttribute('role', 'dialog');
    }
    this.modalEl.setAttribute('aria-modal', 'true');

    // Wire up triggers
    this.openTriggers.forEach(btn => {
      if (!btn) return;
      btn.addEventListener('click', () => this.open(btn));
    });

    this.closeTriggers.forEach(btn => {
      if (!btn) return;
      btn.addEventListener('click', () => this.close());
    });

    // Elements inside modal that close it
    this.modalEl.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => this.close());
    });

    // Backdrop click
    this.modalEl.addEventListener('click', this.handleClick);

    // Escape closes modal
    onKey(this.modalEl, 'Escape', (e) => {
      e.stopPropagation();
      this.close();
    });
  }

  handleClick(event) {
    if (!this.options.closeOnBackdrop) return;
    if (event.target === this.modalEl) {
      this.close();
    }
  }

  handleDocumentKeydown(event) {
    if (!this.isOpen) return;
    trapFocus(this.modalEl, event);
  }

  handleFocusTrap(event) {
    trapFocus(this.modalEl, event);
  }

  open(triggerEl) {
    if (this.isOpen) return;
    this.isOpen = true;
    this.lastFocused = triggerEl || document.activeElement;

    this.modalEl.hidden = false;
    this.modalEl.removeAttribute('aria-hidden');

    const focusable = getFocusableElements(this.modalEl);
    if (focusable.length > 0) {
      focusable[0].focus();
    } else {
      this.modalEl.setAttribute('tabindex', '-1');
      this.modalEl.focus();
    }

    document.addEventListener('keydown', this.handleDocumentKeydown, true);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;

    this.modalEl.hidden = true;
    this.modalEl.setAttribute('aria-hidden', 'true');

    document.removeEventListener('keydown', this.handleDocumentKeydown, true);

    if (this.lastFocused && document.contains(this.lastFocused)) {
      this.lastFocused.focus();
    }
  }
}