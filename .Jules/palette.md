## 2024-05-23 - Interactive Elements Accessibility
**Learning:** The site relies heavily on `div`, `span`, and `li` elements for interactivity (navigation, modals, sliders) without semantic roles or keyboard support. This makes the site inaccessible to keyboard and screen reader users.
**Action:** When working on this codebase, always add `role="button"`, `tabindex="0"`, and `aria-label` to these legacy interactive elements. Implement a global handler for `Enter`/`Space` keys on `role="button"` elements instead of rewriting logic for each component.
