## 2024-05-23 - Accessibility of Interactive List Items
**Learning:** `<li>` elements with `onclick` handlers are invisible to keyboard users and screen readers, creating a significant barrier to accessing content like news feeds.
**Action:** Always wrap interactive list content in `<button>` elements or use proper ARIA roles (`role="button"`, `tabindex="0"`) with keydown listeners. Using `<button>` is preferred as it handles keyboard interaction natively.
