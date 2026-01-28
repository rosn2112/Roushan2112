## 2026-01-28 - Retrofitting Legacy Interactions
**Learning:** Legacy projects often use non-semantic elements (like `<li>`) with inline `onclick` for interactions, making them inaccessible to keyboard users.
**Action:** Enhance these elements programmatically via JS by adding `tabindex="0"`, `role="button"`, and adding a `keydown` listener that maps `Enter` and `Space` to the element's `click()` method. This preserves the original inline logic while fixing accessibility.
