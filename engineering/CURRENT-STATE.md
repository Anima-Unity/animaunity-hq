# Current State: Anima Unity Repository
*Last Verified: 2026-09-15*

## Repository State
- **Project Name:** Anima Unity HQ
- **Root Path:** `/home/zi/projects/active/animaunity-hq`
- **Structure:** Monorepo managed by `pnpm` workspace and `Turborepo`.
- **Main Branch:** `develop`

## Architecture & Runtime Overview
- **Backend:** Kotlin / Spring Boot 3.x (Feature-Driven Packaging).
- **Mobile:** React Native / Expo (Zustand for state, Expo Router).
- **Web:** Next.js 16 App Router (Tailwind CSS, Radix UI/shadcn).
- **Infrastructure:** PostgreSQL, Redis, Docker Compose.
- **Shared Packages:** `@animaunity/api-client`, `@animaunity/config-typescript`, `@animaunity/config-eslint`.

## Agent Role & Boundaries
Liong acts as an **AI Engineering Agent**.
- **Authority:** Autonomous in internal exploration and proposal.
- **Approval Required:** Any modification to remote state (Push, PR, Merge), destructive commands, or configuration changes.
- **Truth Hierarchy:** Repository Reality > ADR/Docs > Conversation History.

## Recent Significant Work
- **Medical Privacy v1 (PR #77):** Implementation of a public medical summary endpoint that strictly exposes only vaccination data, hiding all sensitive diagnoses and identities.
- **CI/CD/DX:** Integration of Turborepo and update of `Makefile` for standardized quality checks.

## Known Caveats
- **Frontend Type-Checks:** Some pre-existing TS errors in `apps/mobile` that do not block backend deployment but require attention.
- **Git Configuration:** Requires specific SSH alias (`github-anima-bot`) for authorized bot pushes.

## Verification Date
2026-09-15
