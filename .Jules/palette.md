## 2025-01-13 - Retrofitting Keyboard Accessibility
**Learning:** Legacy projects often use `div` and `li` elements for interactivity without semantic roles. Retrofitting these requires a combination of `role="button"`, `tabindex="0"`, and a global JS handler to map `Enter` and `Space` keys to `click` events.
**Action:** When working on legacy codebases, check for `onclick` attributes on non-interactive elements and apply the "Fake Button" pattern (Role + Tabindex + Keydown Handler) to restore accessibility without rewriting the CSS/HTML structure.
