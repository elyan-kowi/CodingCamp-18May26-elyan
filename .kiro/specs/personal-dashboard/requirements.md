# Requirements — Personal Productivity Dashboard

## Overview
A client-side personal productivity dashboard built with plain HTML, CSS, and Vanilla JavaScript.
All data is persisted in the browser's Local Storage. No backend or build tools required.

---

## Functional Requirements

### FR-1: Greeting Widget
- **FR-1.1** Display the current time in `HH:MM:SS` format, updated every second.
- **FR-1.2** Display the current date in a human-readable format (e.g., "Saturday, May 23, 2026").
- **FR-1.3** Show a time-based greeting:
  - 05:00–11:59 → "Good Morning"
  - 12:00–17:59 → "Good Afternoon"
  - 18:00–20:59 → "Good Evening"
  - 21:00–04:59 → "Good Night"
- **FR-1.4** Allow the user to enter their name; greeting updates immediately.
- **FR-1.5** Persist the username in Local Storage across page reloads.

### FR-2: Focus Timer
- **FR-2.1** Default timer duration is 25 minutes.
- **FR-2.2** Preset buttons allow switching to 15, 25, or 50-minute sessions.
- **FR-2.3** **Start** button begins the countdown; disables itself while running.
- **FR-2.4** **Stop** button pauses the countdown.
- **FR-2.5** **Reset** button stops the timer and restores the selected duration.
- **FR-2.6** Alert the user when the session completes.
- **FR-2.7** Persist the last-selected duration in Local Storage.

### FR-3: To-Do List
- **FR-3.1** Add a new task via a text input + submit button.
- **FR-3.2** Prevent duplicate tasks (case-insensitive); show an inline error message.
- **FR-3.3** Mark a task as done by clicking its text (toggles strikethrough style).
- **FR-3.4** Edit a task via an Edit button (uses `prompt()`).
- **FR-3.5** Delete a task via a Delete button.
- **FR-3.6** Persist all tasks in Local Storage; restore on page load.
- **FR-3.7** Show an empty-state message when the list is empty.

### FR-4: Quick Links
- **FR-4.1** Add a quick link with a name and URL via a form.
- **FR-4.2** Auto-prepend `https://` if the URL has no protocol.
- **FR-4.3** Render each link as a clickable button/anchor that opens in a new tab.
- **FR-4.4** Delete a link via a remove (×) button.
- **FR-4.5** Persist all links in Local Storage; restore on page load.
- **FR-4.6** Show an empty-state message when no links are saved.

---

## Technical Constraints

| ID   | Constraint |
|------|-----------|
| TC-1 | HTML, CSS, Vanilla JS only — no frameworks |
| TC-2 | All data stored in browser Local Storage |
| TC-3 | Works in Chrome, Firefox, Edge, Safari (modern versions) |
| TC-4 | Exactly **1 CSS file** inside `css/` |
| TC-5 | Exactly **1 JavaScript file** inside `js/` |

---

## Non-Functional Requirements

| ID    | Requirement |
|-------|------------|
| NFR-1 | Clean, minimal interface — no complex setup |
| NFR-2 | Fast load time; responsive UI with no noticeable lag |
| NFR-3 | Clear visual hierarchy, readable typography, user-friendly aesthetics |
