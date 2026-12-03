# Contributing to HTML, CSS & JavaScript Projects

Thank you for contributing!

## Getting Started

1. Fork the repository and clone your fork:
   ```bash
   git clone https://github.com/<your-username>/html-css-js-projects.git
   cd html-css-js-projects
   ```
2. Create a feature or fix branch from `main`:
   ```bash
   git checkout -b feat/your-project
   ```

## Conventions

- **Directory & File Naming**: Use lowercase `kebab-case` for folders and scripts (e.g., `my-project/index.html`, `my-project/style.css`, `my-project/app.js`).
- **Self-Contained Projects**: Keep each project's assets, styles, and scripts inside its own folder with relative paths.
- **No Build Required**: Keep projects runnable directly in the browser with vanilla HTML5, CSS3, and JavaScript.

## Verification

Before opening a Pull Request, verify:

1. Every `.js` file passes `node --check`.
2. Relative asset/script links open cleanly in a browser (`npx serve .`).
3. New projects are added to the table in `README.md` and `CHANGELOG.md`.
