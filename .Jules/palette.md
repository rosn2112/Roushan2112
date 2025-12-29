# Palette's Journal

## 2024-05-22 - Keyboard Accessibility in Legacy JS Projects
**Learning:** Legacy projects often use `div` or `span` for interactive elements (like custom sliders or nav toggles) without proper keyboard support. Simply adding `tabindex="0"` is not enough; `keydown` listeners for Enter/Space are also needed.
**Action:** When retrofitting accessibility, create a standalone `accessibility.js` to handle these listeners centrally, avoiding modification of minified core files.
