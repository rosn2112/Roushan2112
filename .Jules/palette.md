## 2024-05-23 - Accessibility Retrofit on Legacy Code
**Learning:** When dealing with legacy code where CSS/JS relies on specific tags (like `div` or `span`) for interactive elements, replacing them with semantic `<button>` tags can break functionality.
**Action:** Instead of replacing tags, use `role="button"`, `tabindex="0"`, and add a dedicated JS utility to handle Enter/Space keyboard events for these elements. This preserves visual/functional stability while achieving accessibility.
