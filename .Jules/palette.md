## 2024-05-22 - 3D Layout & Modal Focus Timing
**Learning:** The 3D perspective layout makes inactive sections (like Contact) inaccessible to automation/focus until explicitly navigated to. Also, moving focus to a newly opened modal requires a ~100ms timeout due to display transitions.
**Action:** Always ensure navigation steps are performed before interacting with section-specific elements, and wrap focus calls in `setTimeout` for modals.
