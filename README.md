# Step Pets — MVP Repository

A friends-only, step-tracking blind box pet collector & playful PvP ("pet-napping") mobile game built to get friends moving together.

**Language:** English-only (V1 MVP)

## Repository Structure

```text
step-pets-mvp-en/
├── README.md                 # Project overview & setup
├── CLAUDE.md                 # Shared rules for Claude / Google Antigravity
├── PRD_MVP.md                # Complete MVP Product Requirements Document
├── TECH_SPEC.md              # Tech stack, Supabase SQL schema & Health API notes
├── ART_STYLE_GUIDE.md        # 3D art style guide, prompt template & asset list
├── game_config.json          # Game economy & rule configuration
├── .env.example              # Environment variable template
├── .gitignore                # Git ignore rules
└── assets/
    ├── game_art/             # 7 custom 3D fluffy cloaked pet art assets
    └── reference/            # Art style reference sheet
```

## Quick Start for Collaborators

1. **Clone the repo** and open it in **Google Antigravity** (with Claude) or **Claude Code**.
2. **Setup Environment:**
   ```bash
   cp .env.example .env
   ```
   Fill in the shared Supabase `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
3. **Database Setup (One-time):**
   Run the SQL schema in `TECH_SPEC.md` inside the Supabase SQL Editor.
4. **Kickoff Prompt for Claude / Antigravity:**
   > Please read `CLAUDE.md`, `PRD_MVP.md`, `TECH_SPEC.md`, `game_config.json`, and `ART_STYLE_GUIDE.md`. We are building the **English-only** MVP of Step Pets using **Expo (React Native, TypeScript) + Supabase**. Start with Milestone 1: initialize the Expo project, wire up `game_config.json` and `assets/game_art`, build the 4-Tab navigation shell, and include a mock "+1,000 Steps" button for Expo Go testing.
