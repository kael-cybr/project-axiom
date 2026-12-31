# Project AXIOM

**A personal AI assistant, built incrementally.**

AXIOM is an evolving assistant project with a long-term goal of natural voice interaction, persistent memory, permission-controlled tools, specialist-agent collaboration, and proactive assistance.

This repository is the **product repository**: it contains the current implementation, releases, and technical documentation. The chronological development diary, experiments, evidence, and learning reflections live in the [Kael Learning Log](https://github.com/kael-cybr/kael-learning-log/tree/main/projects/project-axiom).

## Current status

The repository currently contains the first browser-based prototype:
- HTML, CSS, and browser-side JavaScript;
- a Node.js/Express backend;
- a Gemini API integration called from the backend.

This is an early foundation, not the complete long-term AXIOM vision.

## Repository layout

```text
project-axiom/
├── README.md
├── index.html
├── style.css
├── script.js
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
├── docs/
│   └── architecture.md
└── .gitignore
```

## Setup

1. Install Node.js.
2. Open a terminal in `backend/`.
3. Run `npm install`.
4. Create `backend/.env` locally and set `GEMINI_API_KEY=your_key_here`.
5. Start the backend with `node server.js`.
6. Open `http://localhost:3000`.

Never commit `.env`, API keys, or `node_modules/`. Verify these remain excluded before every commit and push.

## Engineering principles

- Build in small, testable layers.
- Keep secrets on the backend.
- Do not grant broad computer access to the model.
- Use explicit allowlists, scoped permissions, approval gates, and audit logs for tools.
- Be honest about what is implemented and what is only planned.
- Test changes before treating them as complete.

## Roadmap

1. **Persistent memory** — hybrid working context and long-term memory, with user approval for sensitive or uncertain information.
2. **Permission-controlled tools** — carefully scoped actions with approval for sensitive operations.
3. **Specialist agents** — task delegation and orchestration where useful.
4. **Proactive operation** — scheduled/background workflows and notifications, with clear user controls.

These are planned capabilities, not claims about the current prototype.

## Learning and project history

For the chronological build diary, design decisions, experiments, bugs/fixes, screenshots, and learning reflections, see the [Project AXIOM learning archive](https://github.com/kael-cybr/kael-learning-log/tree/main/projects/project-axiom).
