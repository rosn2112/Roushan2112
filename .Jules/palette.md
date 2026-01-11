## 2024-05-24 - Retrofitting Accessibility
**Learning:** Legacy layouts (using divs/spans for buttons) require adding 'tabindex=0' and 'role=button' plus JS keyboard listeners (Enter/Space) rather than replacing elements to avoid breaking CSS.
**Action:** Use this pattern for all future interactive element fixes in this repo.
