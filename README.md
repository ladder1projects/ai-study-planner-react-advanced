# AI-Powered Study Planner — Starter (React)

This starter scaffolds an advanced AI-powered study planner. It intentionally provides mock AI adapters and calendar sync stubs so students can run locally without real API keys, but requires them to implement the full features for grading.

Run locally:
```
npm install
npm run dev
# open http://localhost:5173
```

Key TODOs:
- Implement drag & drop using dnd-kit or react-beautiful-dnd (accessible keyboard interactions required).
- Improve ai/promptBuilders.js and ai/parseSchedule.js to call a real LLM (via a server proxy) and validate output against a JSON schema (AJV recommended).
- Implement Google OAuth (PKCE) and server-side calendar proxy to securely store tokens and write events.
- Add offline queue + sync logic in hooks/useLocalStorage.js and hooks/useOfflineQueue.js.

Security & notes:
- Never commit API keys. Use a server proxy for production.
- Provide a mock mode in settings for graders to run without external services.

This project is intentionally incomplete so students can implement core features for learning.
