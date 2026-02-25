# Agents

## Cursor Cloud specific instructions

### Overview

This is a purely static front-end web application (HTML/CSS/JS) for an IELTS test preparation platform. There is **no build system, no package manager, and no external JS dependencies**. The app consists of two HTML pages and vanilla JavaScript.

### Running the application

Serve files with any static HTTP server from the project root:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html` in a browser.

### Pages

- `index.html` — Test selection page (filter, search, click a test card to start)
- `test-interface.html` — Test-taking interface (timer, questions, answer selection, submit)

Navigation between pages uses query parameters: `test-interface.html?test=<type>`.

### Lint / Test / Build

- **No linter configured** — no ESLint, Prettier, or similar tooling exists.
- **No automated test framework** — no unit or integration tests exist.
- **No build step** — the app runs directly from source files without bundling or transpilation.

### Non-obvious notes

- All application code was developed on the `cursor/test-selection-and-interface-8f39` branch. The `main` branch originally contained only a README. When setting up, merge that branch if the code isn't already present.
- Google Fonts (Inter, Plus Jakarta Sans) are loaded from CDN, so an internet connection is required for proper font rendering.
- Questions are hardcoded in `js/test-interface.js` (no backend API).
