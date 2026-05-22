# Design — Personal Productivity Dashboard

## Architecture

Single-page application with no build step. All logic lives in one JS file loaded at the bottom of `index.html`.

```
web-todolist/
├── index.html          ← App shell & markup
├── css/
│   └── style.css       ← All styles (single file — TC-4)
└── js/
    └── app.js          ← All application logic (single file — TC-5)
```

> `js/tests.js` is a **development-only** test helper. It is NOT linked from `index.html`
> and is excluded from the production file count per TC-5.

---

## Module Breakdown (inside `app.js`)

### 1. Initialization & DOM References
- Grab all element references at the top.
- Load persisted state from Local Storage into in-memory variables (`todos`, `quickLinks`, `currentUsername`, `selectedDuration`).

### 2. Clock & Greeting System
- `updateClockAndGreeting()` — runs every second via `setInterval`.
- `window.getGreeting(hour)` — pure function, exposed globally so `tests.js` can call it.
- Username input saves to Local Storage on every `input` event.

### 3. Focus Timer Module
- State: `countdownInterval` (null when stopped), `totalSeconds`.
- Preset buttons update `selectedDuration` and reset the display (blocked while running).
- Start → enables Stop, disables Start & presets, begins `setInterval` decrement.
- Stop → clears interval, re-enables Start & presets.
- Reset → calls Stop, restores `totalSeconds` from `selectedDuration`.

### 4. To-Do List Module
- In-memory array `todos = [{ text, done }]`.
- `renderTodos()` — full re-render on every mutation.
- Duplicate check on add and edit (case-insensitive).
- `toggleTodo`, `editTodo`, `deleteTodo` exposed on `window` for inline `onclick` handlers.

### 5. Quick Links Module
- In-memory array `quickLinks = [{ name, url }]`.
- `renderLinks()` — full re-render on every mutation.
- Auto-prepend `https://` on save.
- `deleteLink` exposed on `window`.

### 6. Utility
- `escapeHtml(str)` — sanitises user input before inserting into `innerHTML` (XSS prevention).

---

## Data Schema (Local Storage)

| Key                       | Type      | Description                        |
|---------------------------|-----------|------------------------------------|
| `dashboard_todos`         | JSON array | `[{ text: string, done: boolean }]` |
| `dashboard_links`         | JSON array | `[{ name: string, url: string }]`  |
| `dashboard_username`      | string    | User's display name                |
| `dashboard_timer_duration`| string    | Last selected timer duration (mins)|

---

## UI Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER: Greeting + Name Input │ Clock + Date        │
├──────────────────┬──────────────────┬────────────────┤
│  Focus Timer     │  To-Do List      │  Quick Links   │
│  [25][50][15]    │  [input] [Add]   │  [name][url]   │
│  25:00           │  ─ Task 1 ✓      │  [Save]        │
│  [Start][Stop]   │  ─ Task 2        │  [Google ×]    │
│  [Reset]         │  [Edit][Delete]  │  [GitHub ×]    │
└──────────────────┴──────────────────┴────────────────┘
```

Responsive: grid collapses to single column on narrow viewports (`< 600px`).
