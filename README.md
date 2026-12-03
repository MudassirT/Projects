# HTML, CSS & JavaScript Projects

[![CI](https://github.com/MudassirT/html-css-js-projects/actions/workflows/ci.yml/badge.svg)](https://github.com/MudassirT/html-css-js-projects/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

A curated collection of responsive **HTML5**, **CSS3**, and **vanilla JavaScript** mini-projects and fundamentals labs—covering UI layouts, DOM manipulation, interactive web apps, and asynchronous JavaScript.

---

## Table of Contents

- [Projects](#projects)
- [JavaScript Practice Labs](#javascript-practice-labs)
- [Getting Started](#getting-started)
- [Repository Structure](#repository-structure)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

---

## Projects

| Project | Folder | Description |
|---|---|---|
| **StudySync** | [`studysync/`](studysync/) | Responsive EdTech landing page with hero section, feature cards, testimonials, and newsletter layout. |
| **Blog Website** | [`blog-website/`](blog-website/) | Responsive 12-card blog grid layout using CSS Grid, Flexbox, and media queries. |
| **Todo List** | [`todo-list/`](todo-list/) | Interactive task list app for adding and managing daily todos in the browser. |
| **LeetMetric (Leetgraph)** | [`leetgraph/`](leetgraph/) | LeetCode user stats card displaying Easy, Medium, and Hard progress indicators. |
| **Digital Watch** | [`digital-watch/`](digital-watch/) | Real-time digital clock built with `Date.toLocaleTimeString()` and `setInterval`. |

---

## JavaScript Practice Labs

| Module | Folder | Topics Covered |
|---|---|---|
| **JS Fundamentals** | [`js-fundamentals/`](js-fundamentals/) | Operators, conditionals, loops, functions, arrays, objects, classes, private fields, and error handling (`basics.js`, `oop-and-dom.js`). |
| **DOM & Events** | [`js-dom-events/`](js-dom-events/) | Inline/CSS styling, `classList`, event capturing/bubbling, and event delegation. |
| **Async & Promises** | [`js-async-promises/`](js-async-promises/) | `DocumentFragment` performance, `setTimeout`, Promises, `async`/`await`, and `fetch` GET requests. |
| **Fetch & Closures** | [`js-fetch-closures/`](js-fetch-closures/) | `fetch` POST requests and lexical closures. |

---

## Getting Started

No build tools or package installations are required.

```bash
# Clone the repository
git clone https://github.com/MudassirT/html-css-js-projects.git
cd html-css-js-projects
```

Open any project's `index.html` directly in your browser or serve the repository locally:

```bash
npx serve .
```

Or use the **Live Server** extension in VS Code inside any project subfolder.

---

## Repository Structure

```text
html-css-js-projects/
├── .github/                 # CI validation workflow, issue templates, PR template
├── blog-website/            # Responsive blog grid layout
├── digital-watch/           # Live digital clock
├── js-async-promises/       # Promises, async/await, and fetch practice
├── js-dom-events/           # DOM styling and event delegation practice
├── js-fetch-closures/       # Fetch POST and closures practice
├── js-fundamentals/         # JS syntax, arrays, objects, OOP, and error handling
├── leetgraph/               # LeetMetric stats UI
├── studysync/               # StudySync landing page and image assets
├── todo-list/               # Interactive todo list app
├── .gitignore
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
└── SECURITY.md
```

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a pull request.

See [CHANGELOG.md](CHANGELOG.md) for release history.

---

## Security

Please review [SECURITY.md](SECURITY.md) for reporting any security issues.

---

## License

Licensed under the [MIT License](LICENSE).
