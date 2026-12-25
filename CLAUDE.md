# CLAUDE.md — Project Guidelines for AI Coding Agents

## Core Rules
- **Language:** The entire application UI, copy, push notifications, code comments, and database seed data MUST be **English-only**. Do not add i18n/multi-language switching in V1 MVP.
- **Tech Stack:** Expo (React Native, TypeScript) + Supabase (PostgreSQL, Auth, Edge Functions).
- **Source of Truth:** Always follow `PRD_MVP.md`, `TECH_SPEC.md`, `game_config.json`, `ART_STYLE_GUIDE.md`, and `DESIGN.md`.
- **Config-Driven:** Never hardcode game economy numbers (step costs, ransom caps, evolution thresholds). Always import them from `game_config.json` (or sync with Supabase config).
- **Secrets:** Never commit `.env` files or API keys. Use `.env.example` for documentation.

## Development Workflow (2-Person Collaboration)
- Keep commits small and scoped to one Milestone or feature.
- Work on feature branches (e.g., `feat/blind-box`, `feat/steal-ransom`) and merge to `main` via Pull Requests or after testing locally.
- Phase 1 uses a **Mock Step Generator** (`+1,000 steps` debug button) so all 4 tabs and gameplay loops can be tested in Expo Go before wiring native HealthKit / Health Connect in Phase 2.
