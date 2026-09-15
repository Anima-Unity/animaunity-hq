# Engineering Decisions

This document records durable technical and procedural decisions that govern the Anima Unity repository.

## Governance & Authorization
- **Approval Ownership:** Only the Human Founder/Lead owns the authority to approve and merge Pull Requests.
- **Agent Autonomy:** Agents cannot approve or merge their own PRs.
- **Authorization Required:** Explicit authorization is required for any external action, destructive command, or high-impact change.

## Source of Truth & Context
- **Authoritative Source:** The repository state is the sole authoritative source of truth.
- **Context Portability:** Conversation history is supplementary context. Agents must verify repository reality before acting.
- **Documentation:** Architecture and high-level technical decisions must be captured in ADRs (`docs/adr/`).

## Development Process
- **Privacy/Security:** Any change affecting data exposure or authentication requires a dedicated boundary review.
- **Regression Testing:** All new features must include version-controlled regression tests to prevent privacy or logic leaks.
- **Git Workflow:**
  - Use dedicated feature branches (`feat/...`, `fix/...`).
  - Use Conventional Commits.
  - Prefer squash-and-merge to maintain a clean `develop` history.

## Implementation Principles
- **Inspect Before Acting:** Always run `ls`, `read`, or `grep` on actual files before proposing changes based on memory or docs.
- **Surgical Changes:** Prioritize minimal, targeted modifications over broad refactors unless explicitly requested.
