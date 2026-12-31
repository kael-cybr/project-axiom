# AXIOM — Architecture Notes

## Current prototype

The current request flow is:

1. The browser renders the interface from `index.html` and `style.css`.
2. `script.js` handles user interaction and sends a request to the backend.
3. `backend/server.js` receives the request through Express.
4. The backend calls the Gemini API using a key loaded from its local environment.
5. The backend returns the generated response to the browser.

The backend is the trust boundary for secrets. The API key must not be placed in browser code or committed to Git.

## Current limitations

- Conversation history is supplied by the browser and is not yet a robust persistent memory system.
- No controlled local-computer tool execution layer exists.
- There is no specialist-agent orchestration layer.
- There is no proactive scheduler or background mission system.

## Planned layers

### 1. Hybrid persistent memory
Combine short-lived working context with selected long-term memories. Design explicit rules for extraction, retrieval, correction, and deletion. Sensitive or uncertain information should require user approval. Evaluate a small local database such as SQLite against the existing backend before choosing a schema.

### 2. Permission-controlled tools
Expose only explicitly registered tools. Each tool should have a narrow schema and limited scope. Add approval gates for sensitive actions, clear user-visible descriptions, and an audit trail. Never expose unrestricted shell or filesystem access directly to the model.

### 3. Specialist agents
Introduce specialist workers only when the task benefits from delegation. Keep orchestration, tool permissions, and final user-facing decisions under a central policy layer.

### 4. Proactive workflows
Add scheduled or event-triggered work with explicit opt-in, clear status, cancellation, and notification controls. Proactive behaviour must not silently perform sensitive actions.

## Architecture change policy

Keep the initial implementation working while new layers are added. Prefer small changes with clear tests. Record significant design decisions and historical experiments in the [Learning Log](https://github.com/kael-cybr/kael-learning-log/tree/main/projects/project-axiom), not as duplicated product code.
