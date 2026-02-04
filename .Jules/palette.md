## 2026-02-04 - Icon-Only Link Accessibility
**Learning:** The codebase frequently uses icon-only links (e.g., FontAwesome icons in `<a>` tags) for social media contacts without accessible text. This renders them invisible to screen readers.
**Action:** Always verify icon-only controls and programmatically or manually add `aria-label` attributes to ensure they have a semantic name.
