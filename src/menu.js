/**
 * AccessibleMenu
 *
 * Simple disclosure-style menu (e.g., a profile menu).
 *
 * Markup:
 *
 * <button id="menu-button">Menu</button>
 * <ul id="menu" data-menu hidden>
 *   <li><a href="#">Item 1</a></li>
 *   ...
 * </ul>
 */

export class AccessibleMenu {
  /**
   * @param {HTMLButtonElement} button
   * @param {HTMLElement} menuEl (ul or div)
   */
  constructor(button, menuEl) {
    this.button = button;
    this.menuEl = menuEl;
    this.items = [];
    this.isOpen = false;

    this.handleDocumentClick = this.handleDocumentClick.bind(this);
    this.handleButtonKeydown = this.handleButtonKeydown.bind(this);
    this.handleMenuKeydown = this.handleMenuKeydown.bind(this);

    this.init();
  }

  init() {
    if (!this.button || !this.menuEl) return;

    const menuId = this.menuEl.id || `${this.button.id || 'menu'}-menu`;
    this.menuEl.id = menuId;

    this.button.setAttribute('aria-haspopup', 'true');
    this.button.setAttribute('aria-controls', menuId);
    this.button.setAttribute('aria-expanded', 'false');

    // Collect clickable / focusable items
    this.items = Array.from(this.menuEl.querySelectorAll('a, button, [role="menuitem"]'));

    this.items.forEach((item, index) => {
      item.setAttribute('role', 'menuitem');
      item.setAttribute('tabindex', index === 0 ? '0' : '-1');
    });

    this.menuEl.setAttribute('role', 'menu');
    this.menuEl.hidden = true;

    this.button.addEventListener('click', () => this.toggle());
    this.button.addEventListener('keydown', this.handleButtonKeydown);
    this.menuEl.addEventListener('keydown', this.handleMenuKeydown);
  }

  open() {
    if (this.isOpen) return;
    this.isOpen = true;
    this.menuEl.hidden = false;
    this.button.setAttribute('aria-expanded', 'true');

    if (this.items.length > 0) {
      this.items[0].focus();
    }

    document.addEventListener('click', this.handleDocumentClick);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.menuEl.hidden = true;
    this.button.setAttribute('aria-expanded', 'false');

    this.button.focus();
    document.removeEventListener('click', this.handleDocumentClick);
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  handleDocumentClick(event) {
    if (!this.menuEl.contains(event.target) && event.target !== this.button) {
      this.close();
    }
  }

  handleButtonKeydown(event) {
    switch (event.key) {
      case 'ArrowDown':
      case 'Enter':
      case ' ': {
        event.preventDefault();
        if (!this.isOpen) this.open();
        break;
      }
      default:
        break;
    }
  }

  handleMenuKeydown(event) {
    const currentIndex = this.items.indexOf(document.activeElement);
    const lastIndex = this.items.length - 1;

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault();
        if (currentIndex === -1) {
          this.items[0].focus();
        } else {
          const nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
          this.items[nextIndex].focus();
        }
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        if (currentIndex === -1) {
          this.items[0].focus();
        } else {
          const prevIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
          this.items[prevIndex].focus();
        }
        break;
      }
      case 'Home': {
        event.preventDefault();
        this.items[0].focus();
        break;
      }
      case 'End': {
        event.preventDefault();
        this.items[lastIndex].focus();
        break;
      }
      case 'Escape': {
        event.preventDefault();
        this.close();
        break;
      }
      case 'Tab': {
        this.close();
        break;
      }
      default:
        break;
    }
  }
}