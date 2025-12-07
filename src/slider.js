/**
 * AccessibleSlider
 *
 * Can enhance an input[type="range"] or a custom div with role="slider".
 */

export class AccessibleSlider {
  /**
   * @param {HTMLElement} el
   * @param {Object} options
   * @param {number} [options.min=0]
   * @param {number} [options.max=100]
   * @param {number} [options.step=1]
   * @param {number} [options.value]
   * @param {function(number): void} [options.onChange]
   */
  constructor(el, options = {}) {
    this.el = el;
    this.options = Object.assign(
      {
        min: Number(el.getAttribute('min')) || 0,
        max: Number(el.getAttribute('max')) || 100,
        step: Number(el.getAttribute('step')) || 1,
        value: el.value !== undefined && el.value !== '' ? Number(el.value) : undefined,
        onChange: null
      },
      options
    );

    if (typeof this.options.value !== 'number') {
      this.options.value = this.options.min;
    }

    this.value = this.clamp(this.options.value);

    this.handleKeydown = this.handleKeydown.bind(this);
    this.handleInput = this.handleInput.bind(this);

    this.init();
  }

  init() {
    if (!this.el) return;

    const isRangeInput = this.el instanceof HTMLInputElement && this.el.type === 'range';

    if (isRangeInput) {
      this.el.addEventListener('input', this.handleInput);
      this.el.addEventListener('keydown', this.handleKeydown);
      // native range already has role + semantics in most browsers
    } else {
      // Custom slider
      this.el.setAttribute('role', 'slider');
      this.el.setAttribute('tabindex', '0');
      this.el.addEventListener('keydown', this.handleKeydown);
      this.updateAria();
    }
  }

  clamp(value) {
    const { min, max } = this.options;
    return Math.min(max, Math.max(min, value));
  }

  setValue(value) {
    this.value = this.clamp(value);
    const { min, max, step, onChange } = this.options;

    if (this.el instanceof HTMLInputElement && this.el.type === 'range') {
      this.el.value = String(this.value);
    } else {
      this.updateAria();
    }

    if (typeof onChange === 'function') {
      onChange(this.value, { min, max, step });
    }
  }

  updateAria() {
    const { min, max } = this.options;
    this.el.setAttribute('aria-valuemin', String(min));
    this.el.setAttribute('aria-valuemax', String(max));
    this.el.setAttribute('aria-valuenow', String(this.value));
  }

  handleInput(event) {
    const val = Number(event.target.value);
    this.setValue(val);
  }

  handleKeydown(event) {
    const { key } = event;
    const { step, min, max } = this.options;
    let delta = 0;

    switch (key) {
      case 'ArrowRight':
      case 'ArrowUp':
        delta = step;
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        delta = -step;
        break;
      case 'PageUp':
        delta = step * 10;
        break;
      case 'PageDown':
        delta = -step * 10;
        break;
      case 'Home':
        this.setValue(min);
        event.preventDefault();
        return;
      case 'End':
        this.setValue(max);
        event.preventDefault();
        return;
      default:
        return;
    }

    if (delta !== 0) {
      event.preventDefault();
      this.setValue(this.value + delta);
    }
  }
}