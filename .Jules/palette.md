## 2025-01-25 - Enhancing Legacy Interactive Lists
**Learning:** When dealing with legacy lists (`<li>` with `onclick`) used as interactive triggers, injecting `tabindex="0"`, `role="button"`, and keyboard listeners via JavaScript is safer and cleaner than rewriting the HTML structure, preserving layout while fixing accessibility.
**Action:** Use `querySelectorAll` + `forEach` loop to retroactively add accessibility attributes to static lists in legacy codebases.
