# Palette's Journal

## 2025-02-18 - 3D Layout & Automated Testing
**Learning:** The 3D perspective layout relies on complex CSS transitions that hide inactive sections (`opacity: 0`, `visibility: hidden`). Navigating via `click()` in Playwright is flaky due to transition timings.
**Action:** When testing content within specific sections, programmatically force the section state (add `section--is-active`, set `opacity: 1`, `visibility: visible`) via `page.evaluate` to ensure a stable testing environment.

## 2025-02-18 - Retrofitting Legacy Triggers
**Learning:** Legacy `<li>` triggers with inline `onclick` are invisible to keyboards.
**Action:** Retrofit them via JS (`tabindex="0"`, `role="button"`, `keydown` listener) to preserve HTML structure while ensuring accessibility.
