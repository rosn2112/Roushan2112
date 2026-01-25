## 2026-01-25 - Inaccessible Icon-Only Links
**Learning:** The codebase heavily utilizes icon-only links and buttons (using Font Awesome) without `aria-label` attributes or text content, making them inaccessible to screen readers.
**Action:** When touching these elements, always add descriptive `aria-label`s.
