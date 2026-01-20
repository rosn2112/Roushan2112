## 2024-10-25 - Legacy Interaction Pattern
**Learning:** This legacy codebase relies heavily on `div`, `span`, and `li` elements for core interactions (nav, sliders, modals) without any keyboard support or ARIA roles.
**Action:** Always pair `role="button"` and `tabindex="0"` with a global keyboard handler (in `accessibility.js`) when retrofitting these components to avoid breaking existing CSS/JS that relies on specific tags.
