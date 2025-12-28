## 2024-05-23 - [Keyboard Accessibility for Legacy Static Sites]
**Learning:** Legacy sites often use `div` elements for interactions. Retrofitting `role="button"` and `tabindex="0"` alongside keydown listeners is a non-destructive way to add accessibility without breaking existing CSS that relies on tag selectors.
**Action:** Always wrap legacy interaction fixes in a "makeInteractive" utility to ensure consistent application of roles and listeners.
