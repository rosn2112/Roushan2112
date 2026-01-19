## 2024-05-23 - Accessibility Retrofit on Static Site
**Learning:** Adding accessibility to a legacy static site (using onclick on `li`/`div`) is most effectively done by "enhancing" elements via a separate JS file rather than rewriting HTML structure. Proxying global functions (like `showModal`) allows adding focus management without touching original logic.
**Action:** When retrofitting accessibility, use a dedicated `accessibility.js` to inject attributes (`tabindex`, `role`) and wrap existing event handlers. Use `event.key` for keyboard support.
