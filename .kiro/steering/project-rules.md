---
inclusion: always
---

# Project Rules — Personal Productivity Dashboard

## Technology Stack
- HTML, CSS, Vanilla JavaScript **only** — no frameworks, no npm, no build tools.
- No backend. All data lives in the browser's **Local Storage**.

## Folder Rules (strict)
- `css/` must contain **exactly 1 file**: `style.css`
- `js/` must contain **exactly 1 production file**: `app.js`
  - `js/tests.js` is a dev-only test file; it must **never** be linked from `index.html`.

## Local Storage Keys
| Key | Purpose |
|-----|---------|
| `dashboard_todos` | JSON array of `{ text, done }` |
| `dashboard_links` | JSON array of `{ name, url }` |
| `dashboard_username` | User's display name (string) |
| `dashboard_timer_duration` | Last selected timer minutes (string) |

## Code Standards
- Use `escapeHtml()` before inserting any user-provided text into `innerHTML`.
- Functions shared with tests must be exposed as `window.<name>`.
- Keep all JS in the 7 clearly-labelled sections already in `app.js`.
- No external libraries or CDN links in `index.html`.

## Browser Compatibility
Target: Chrome, Firefox, Edge, Safari (latest two major versions each).
