## 2024-05-23 - Interactive Elements Semantics
**Learning:** This legacy codebase relies heavily on generic tags (`<div>`, `<li>`, `<span>`) with `onclick` handlers for interactivity, instead of semantic `<button>` elements. This creates significant accessibility gaps for keyboard and screen reader users.
**Action:** When retrofitting accessibility, prioritizing `role="button"` and `tabindex="0"` on existing elements is a safer "micro-improvement" strategy than replacing tags, which could break CSS selectors and layout in fragile legacy systems.
