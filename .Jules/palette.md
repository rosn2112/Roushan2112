## 2025-12-30 - Keyboard Accessibility for Legacy Components
**Learning:** Legacy projects often use `div`, `span`, or `li` elements for interactivity without keyboard support. Refactoring these to native `<button>` tags can break CSS layout or JS selectors.
**Action:** Instead of replacing tags, augment them with `role="button"`, `tabindex="0"`, and `aria-label`. Use a centralized script (like `assets/js/accessibility.js`) to handle `Enter` and `Space` key events for all `role="button"` elements, ensuring existing `click` handlers are triggered.
