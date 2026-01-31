# Palette's Journal 🎨

## 2025-02-18 - Icon-Only Buttons Pattern
**Learning:** This portfolio relies heavily on icon-only links (Contact Card) and clickable list items (News Feed) without text alternatives, making it inaccessible to screen reader users.
**Action:** Always verify icon-only interactive elements have `aria-label` or visually hidden text. When refactoring list items to be interactive, ensure they have `role="button"` and `tabindex="0"`.
