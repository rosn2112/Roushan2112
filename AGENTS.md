# AGENTS.md

## Project Structure
This is a static HTML/CSS/JS website.
- `index.html`: Main entry point.
- `assets/css/`: Stylesheets. `main.css` is the primary one.
- `assets/js/`: JavaScript files. `functions-min.js` is the core logic (minified). `functions.js` contains the unminified source but is NOT used by `index.html`. `contact.js` handles the modal. `accessibility.js` is a new file for accessibility enhancements.

## Development Guidelines
- Do not edit `functions-min.js` directly.
- UX improvements should be implemented in separate files or by modifying `index.html` carefully.
- Use `pnpm` if package management is needed (currently none).
- Verify changes using a local server and Playwright.
