# Palette's Journal - Critical Learnings Only

## 2025-01-26 - Inline Event Handlers & Accessibility
**Learning:** The codebase relies heavily on inline `onclick` handlers on non-interactive elements (like `<li>`). Refactoring these to standard `addEventListener` calls carries regression risk.
**Action:** Enhance these elements non-destructively by adding `tabindex="0"`, `role="button"`, and a parallel JavaScript keyboard event listener that triggers the existing `click()` method.
