# AGENTS.md — LaunchLens AI (Week 1 Canonical Rules)

## 1. Project & Monorepo Layout
- `PRD.md`: Product scope, 3 core features, data flow, and failure checks. Always read before planning.
- `frontend/`: React (Vite) + TypeScript (`.tsx`) + Tailwind CSS + Shadcn UI + Lucide Icons. Pure Vite/React only (NEVER use Next.js imports like `next/link` or `next/image`).
- `backend/`: Python 3.11+ managed with `uv`, FastAPI, Uvicorn, Pydantic V2, `google-genai` SDK, `python-dotenv`, and `slowapi`.

## 2. Environment & Commands (Windows PowerShell Only)
- OS: Windows (PowerShell). Always provide Windows-compatible commands and paths (`.venv\Scripts\Activate.ps1`, `$env:VAR`, `mkdir`, `New-Item`). Never output bash/macOS syntax (`source`, `export`, `touch`).
- Backend server: `uv run uvicorn app.main:app --reload`
- Backend tests: `uv run pytest -v` (keep `pytest` and `httpx` in `--dev` dependencies; mock Gemini API calls in tests).
- Frontend dev & build: `npm run dev` and `npm run build` (must pass cleanly before deploy).

## 3. Modern 2026/2027 Technical Standards
- Use **Pydantic V2** (`model_json_schema()`, `model_validate_json()`). NEVER use deprecated Pydantic V1 syntax.
- Use the current **`google-genai`** SDK. NEVER use the deprecated `google-generativeai` package.
- Store `GEMINI_MODEL` in `.env` (never hardcode model IDs in Python).
- Wrap all untrusted user input in `<user_input>...</user_input>` XML tags before sending to Gemini.
- Enforce CORS with explicit origin allowlist (`FRONTEND_URL`, no trailing slash) and basic per-IP rate limiting (`slowapi`).

## 4. Strict Week 1 Out-of-Scope Boundaries (DO NOT BUILD)
- NO database, SQL, SQLModel, Supabase, or persistent audit history (Week 2).
- NO user accounts, login/signup, Google Auth, JWTs, or RLS (Week 2).
- NO SSE streaming, file/PDF uploads, RAG, agents, Docker, or CI/CD (Weeks 2–9).

## 5. Protected Safety & Workflow Rules
- NEVER create, read, print, or commit real secrets in `.env` or `.env.local`.
- Always propose a short plan (affected files + contracts) before multi-file edits.
- Keep edits minimal and scoped to the single requested task—never rewrite working features when debugging.