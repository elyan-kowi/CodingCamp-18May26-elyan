# Tasks — Personal Productivity Dashboard

## Status Legend
- ✅ Complete
- ⚠️ Partial / needs attention
- ❌ Missing

---

## Task Checklist

### TC-4 / TC-5 — Folder Rules
- ✅ Exactly 1 CSS file in `css/` → `style.css`
- ✅ Exactly 1 JS file in `js/` for production → `app.js`
  - ⚠️ `js/tests.js` exists but is **not linked from `index.html`** — development only, does not violate TC-5.

---

### FR-1 — Greeting Widget
- ✅ FR-1.1 Live clock (`HH:MM:SS`) updated every second
- ✅ FR-1.2 Date displayed in long format
- ✅ FR-1.3 Time-based greeting (Morning / Afternoon / Evening / Night)
- ✅ FR-1.4 Username input updates greeting immediately
- ✅ FR-1.5 Username persisted in Local Storage

---

### FR-2 — Focus Timer
- ✅ FR-2.1 Default 25-minute timer
- ✅ FR-2.2 Preset buttons: 15, 25, 50 minutes
- ✅ FR-2.3 Start button (disables while running)
- ✅ FR-2.4 Stop button (pauses countdown)
- ✅ FR-2.5 Reset button (restores selected duration)
- ✅ FR-2.6 Alert on session complete
- ✅ FR-2.7 Selected duration persisted in Local Storage

---

### FR-3 — To-Do List
- ✅ FR-3.1 Add task via form
- ✅ FR-3.2 Duplicate prevention with inline error message
- ✅ FR-3.3 Toggle done (click text → strikethrough)
- ✅ FR-3.4 Edit task via prompt()
- ✅ FR-3.5 Delete task
- ✅ FR-3.6 Tasks persisted in Local Storage
- ✅ FR-3.7 Empty-state message shown when list is empty

---

### FR-4 — Quick Links
- ✅ FR-4.1 Add link with name + URL
- ✅ FR-4.2 Auto-prepend `https://` if missing
- ✅ FR-4.3 Links open in new tab (`target="_blank"`)
- ✅ FR-4.4 Delete link via × button
- ✅ FR-4.5 Links persisted in Local Storage
- ✅ FR-4.6 Empty-state message shown when no links saved

---

### NFR-1 — Simplicity
- ✅ Clean minimal interface, no setup required

### NFR-2 — Performance
- ✅ No external dependencies; instant load
- ✅ DOM updates are lightweight re-renders

### NFR-3 — Visual Design
- ✅ Card-based layout with clear hierarchy
- ✅ Readable Segoe UI typography
- ✅ Responsive grid (collapses on mobile)
- ✅ XSS protection via `escapeHtml()` on all user-provided content

---

## Summary

All MVP requirements are implemented and passing. The only note is `js/tests.js` — it is a
development-only QUnit/fast-check test file that is **not referenced by `index.html`**, so it
does not violate the "1 JS file in js/" production rule (TC-5). If strict folder compliance is
required, the file can be moved to a `tests/` folder or deleted.
