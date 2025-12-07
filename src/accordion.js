/**
 * AccessibleAccordion
 *
 * Markup pattern:
 *
 * <div class="accordion" data-accordion>
 *   <h3>
 *     <button data-accordion-header>Section 1</button>
 *   </h3>
 *   <div data-accordion-panel>...</div>
 *   ...
 * </div>
 */

export class AccessibleAccordion {
  /**
   * @param {HTMLElement} rootEl
   * @param {Object} options
   * @param {boolean} [options.allowMultiple=false]
   */
  constructor(rootEl, options = {}) {
    this.rootEl = rootEl;
    this.options = Object.assign(
      {
        allowMultiple: false
      },
      options
    );

    this.headers = [];
    this.panels = [];

    this.init();
  }

  init() {
    if (!this.rootEl) return;

    const headerButtons = this.rootEl.querySelectorAll('[data-accordion-header]');
    headerButtons.forEach((btn, index) => {
      const panel = this.rootEl.querySelectorAll('[data-accordion-panel]')[index];
      if (!panel) return;

      const panelId = panel.id || `${this.rootEl.id || 'accordion'}-panel-${index}`;
      const buttonId = btn.id || `${this.rootEl.id || 'accordion'}-header-${index}`;

      btn.id = buttonId;
      panel.id = panelId;

      btn.setAttribute('aria-controls', panelId);
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('role', 'button');

      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', buttonId);
      panel.hidden = true;

      btn.addEventListener('click', () => this.toggle(index));
      btn.addEventListener('keydown', (event) => this.onKeydown(event, index));

      this.headers.push(btn);
      this.panels.push(panel);
    });
  }

  onKeydown(event, index) {
    const { key } = event;
    const lastIndex = this.headers.length - 1;

    switch (key) {
      case 'ArrowDown':
      case 'ArrowRight': {
        event.preventDefault();
        const nextIndex = index === lastIndex ? 0 : index + 1;
        this.headers[nextIndex].focus();
        break;
      }
      case 'ArrowUp':
      case 'ArrowLeft': {
        event.preventDefault();
        const prevIndex = index === 0 ? lastIndex : index - 1;
        this.headers[prevIndex].focus();
        break;
      }
      case 'Home': {
        event.preventDefault();
        this.headers[0].focus();
        break;
      }
      case 'End': {
        event.preventDefault();
        this.headers[lastIndex].focus();
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        this.toggle(index);
        break;
      }
      default:
        break;
    }
  }

  toggle(index) {
    const btn = this.headers[index];
    const panel = this.panels[index];
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    const newState = !isExpanded;

    if (!this.options.allowMultiple && newState) {
      this.headers.forEach((header, i) => {
        if (i !== index) {
          header.setAttribute('aria-expanded', 'false');
          this.panels[i].hidden = true;
        }
      });
    }

    btn.setAttribute('aria-expanded', String(newState));
    panel.hidden = !newState;
  }
}