# NEXUS AI

A private AI workspace starter: conversational assistant first, with room to grow into a research and task agent.

## Current status

- Responsive chat interface
- Suggested prompts and new conversation control
- Secure API boundary prepared at `/api/chat`
- No API key is stored in browser code

## AI connection

The frontend expects a server endpoint at `POST /api/chat` that accepts JSON `{ "message": "..." }` and returns JSON `{ "reply": "..." }`.

Live AI replies are not connected yet. The next step is to add a secure serverless backend and configure a model API key as a server-side environment variable. Never put secret API keys in `index.html` or `app.js`.

## Deployment

The frontend can be hosted as a static site, but live AI functionality requires a backend host that supports server-side functions, such as Vercel.

## Roadmap

1. Connect a secure AI model endpoint.
2. Add private sign-in and access control.
3. Add file upload and document analysis.
4. Add research tools and task execution with explicit approval.
