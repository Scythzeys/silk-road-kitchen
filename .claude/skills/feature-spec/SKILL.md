---
name: feature-spec
description: Start the next roadmap phase - make a branch and write plan.md, requirements.md and validation.md after asking me questions. Use when I say "next phase" or "new feature spec".
---

1. Read `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md` and look at `docs/`.
2. Take the first phase in the roadmap that isn't done (✅).
3. Make a branch for it: `phase-<n>-<name>`.
4. Ask me questions about it, grouped by plan / requirements / validation. Wait for my answers
   before writing files.
5. Make `specs/YYYY-MM-DD-feature-name/` with:
   - `plan.md` — numbered task groups, last one is "Check"
   - `requirements.md` — scope, decisions, context
   - `validation.md` — checklist of things I can check in the app (`npx tsc --noEmit` first)
6. Give me a short summary and wait for me to review. No code yet.
