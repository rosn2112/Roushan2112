## 2024-05-23 - Accessibility of Interactive Lists
**Learning:** `<li>` elements used as interactive triggers (like in the News Feed) are invisible to keyboard users without `tabindex` and `role`.
**Action:** Always add `tabindex="0"`, `role="button"`, and `keydown` handlers (Enter/Space) when making non-button elements interactive.

## 2024-05-23 - Icon-Only Links
**Learning:** Icon-only links (using FontAwesome `<i>`) are often empty to screen readers if `aria-label` is missing, especially if the icon has `aria-hidden="true"`.
**Action:** Systematically audit all icon-only links and add descriptive `aria-label` attributes.
