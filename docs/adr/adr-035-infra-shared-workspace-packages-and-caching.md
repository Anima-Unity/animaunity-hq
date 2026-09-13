# ADR-035: Shared Workspace Packages and Caching Strategy

> **Format:** `adr-035-infra-shared-workspace-packages-and-caching.md`
> **Domain:** `infra`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-035 |
| **Date** | 2026-09-12 |
| **Status** | Proposed |
| **Deciders** | @A-fauzi |
| **Domain** | infra |
| **Tags** | `monorepo`, `pnpm-workspace`, `turborepo`, `shared-packages`, `caching` |

---

## Context

The `animaunity-hq` monorepo contains multiple applications and infrastructure components:

- `apps/backend-kotlin` — Kotlin / Spring Boot backend
- `apps/mobile` — React Native / Expo application
- `apps/web-portal` — Next.js web application
- `infra/docker` — local infrastructure services

As the MVP grows, several cross-application and development-workflow problems have emerged.

### 1. Duplicated API Contracts and TypeScript Utilities

API DTOs, API client logic, and TypeScript utility/configuration definitions may be duplicated between `apps/mobile` and `apps/web-portal`.

Maintaining separate definitions increases the risk of contract drift between the two frontend applications.

### 2. No Root JavaScript/TypeScript Workspace

JavaScript and TypeScript applications currently maintain their own package-management boundaries.

This makes it difficult to:

- consume internal packages consistently;
- centralize TypeScript and ESLint configuration;
- establish dependency relationships between applications and shared packages;
- execute affected tasks from a single workspace.

### 3. Inefficient Task Execution

Linting, type-checking, testing, and building JavaScript/TypeScript applications are currently executed independently.

There is no graph-aware task orchestration or task-level caching for the JavaScript/TypeScript portion of the monorepo.

### 4. Metro Filesystem Watching

React Native's Metro Bundler may need to resolve modules outside the mobile application directory once shared workspace packages are introduced.

An uncontrolled workspace configuration can increase filesystem watching and may contribute to file-watcher pressure in constrained Linux/ARM64 development environments.

### 5. Different Build Systems Have Different Responsibilities

The monorepo contains multiple technology-specific build systems:

- Gradle for `apps/backend-kotlin`
- Expo / Metro for `apps/mobile`
- Next.js for `apps/web-portal`
- Docker Compose for local infrastructure

Therefore, the workspace architecture must not attempt to replace these technology-specific build systems with a single tool.

---

## Decision

We will introduce a **root-level pnpm workspace** for the JavaScript/TypeScript portion of the monorepo and use **Turborepo** as the task orchestration and caching layer for those workspace projects.

The architecture will follow these responsibilities:

```text
                           Make
                    Developer-facing CLI
                           │
              ┌────────────┼────────────┐
              │            │            │
           Docker        Turbo        Gradle
          Compose     JS/TS tasks     Backend
              │            │            │
           infra/      ┌───┴────┐       │
                      apps/   packages/ │
                    mobile    shared     │
                    web-portal            │
                                         │
                                  backend-kotlin
```

### 1. Root pnpm Workspace

A root `pnpm-workspace.yaml` will define the JavaScript/TypeScript workspace:

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

The root `package.json` will become the package-management entry point for the JavaScript/TypeScript workspace.

The root package manager will be:

```
pnpm 10.30.2
```

### 2. Shared Internal Packages

A root-level `packages/` directory will contain internal shared packages:

```
packages/
├── api-client/
├── config-typescript/
└── config-eslint/
```

Responsibilities:

| Package | Responsibility |
|---|---|
| `@animaunity/api-client` | Shared API client, contracts, schemas, and related TypeScript types |
| `@animaunity/config-typescript` | Shared TypeScript configuration |
| `@animaunity/config-eslint` | Shared ESLint configuration |

Runtime/shared application code and development tooling configurations are intentionally separated.

### 3. Turborepo

A root `turbo.json` will define graph-aware task execution for JavaScript/TypeScript workspace projects.

Turbo will be responsible for tasks such as:

- lint
- type-check
- test
- build

where those tasks are defined by participating workspace packages.

Turbo will use local task caching based on task inputs and outputs.

Remote caching for CI/CD is not part of this ADR. It may be introduced as a separate infrastructure improvement after the local workspace architecture has been validated.

### 4. Make Remains the Top-Level Developer Interface

Make will remain the developer-facing command interface for the monorepo.

Make is responsible for orchestrating different technology-specific systems rather than replacing them.

Examples:

```
make dev-api
make dev-mobile
make dev-web
make infra-up
make test
make lint
make build
```

The intended responsibility boundary is:

```
Make
├── Gradle        → Kotlin backend
├── Docker Compose → infrastructure
└── Turbo         → JavaScript/TypeScript workspace tasks
```

Therefore, Turborepo does not become responsible for Docker Compose or the Kotlin/Gradle build system.

### 5. Metro Workspace Integration

`apps/mobile/metro.config.js` will be updated to support resolution of required workspace packages.

The configuration will explicitly define the workspace directories that Metro needs to resolve/watch while avoiding unnecessary filesystem traversal.

The final `watchFolders`, resolver configuration, and `blockList` will be validated against the actual Expo SDK and workspace package structure during implementation.

---

## Rationale

### pnpm Workspaces

A root pnpm workspace provides:

- a single JavaScript/TypeScript dependency-management boundary;
- local linking of internal packages;
- consistent package-manager usage;
- a natural foundation for shared packages.

Shared packages do not need to be published to an external registry.

### Shared API Client

Centralizing API contracts reduces the possibility of mobile and web applications implementing incompatible versions of the same backend contract.

The intended dependency direction is:

```
Backend API
     │
API contract/schema
     │
     ▼
@animaunity/api-client
   ↙          ↘
mobile          web-portal
```

The shared package does not replace the Kotlin backend's domain model. It provides the frontend-facing TypeScript contract/client layer.

### Turborepo

Turborepo provides graph-aware task execution and local caching for JavaScript/TypeScript workspace tasks.

For example, if a task's inputs have not changed:

```
turbo run lint
    │
    ├── mobile       → cache hit
    ├── web-portal   → cache hit
    └── api-client   → cache hit
```

This reduces unnecessary repeated task execution during local development.

CI remote caching is intentionally excluded from this decision until a remote cache strategy is selected and configured.

### Make + Turbo

Keeping Make as the top-level interface preserves the existing developer workflow while allowing Turbo to specialize in JavaScript/TypeScript dependency graphs.

This avoids forcing unrelated systems such as Gradle and Docker Compose into Turbo.

### Metro Isolation

Workspace packages introduce legitimate dependencies outside `apps/mobile`.

Explicit Metro configuration allows those dependencies to be resolved without treating the entire repository as a Metro watch scope.

---

## Alternatives Considered

### Option A: pnpm Workspace + Shared Packages + Turborepo (Selected)

**Pros:**
- Shared frontend contracts and utilities.
- Consistent JavaScript/TypeScript package management.
- Graph-aware task execution.
- Local task caching.
- Lightweight compared with a larger monorepo management framework.
- Preserves Gradle and Docker Compose for their existing responsibilities.
- Works naturally with the existing `apps/` + `packages/` monorepo structure.

**Cons:**
- Introduces root workspace configuration.
- Requires migration of JavaScript/TypeScript package management.
- Requires Metro workspace configuration.
- Requires developers to understand the distinction between Make, Turbo, and Gradle.

### Option B: Nx Monorepo Toolkit

**Pros:**
- Extensive monorepo tooling.
- Strong dependency graph capabilities.
- Large plugin ecosystem.

**Cons:**
- Higher tooling complexity than currently required.
- Additional conventions and configuration.
- Unnecessary overhead for the current project scale.

### Option C: Keep the Existing apps/ Structure

**Pros:**
- No workspace migration.
- Minimal configuration changes.
- Existing application-level package management remains intact.

**Cons:**
- Shared packages remain difficult to manage consistently.
- API contracts may drift between applications.
- No graph-aware JavaScript/TypeScript task orchestration.
- No task-level local caching across workspace projects.

---

## Consequences

### Positive

Frontend applications can consume shared packages through stable internal package names:

```
@animaunity/api-client
@animaunity/config-typescript
@animaunity/config-eslint
```

- API contracts can be maintained in one frontend-facing package.
- JavaScript/TypeScript tasks gain graph-aware execution and local caching.
- Root-level package management becomes consistent.
- Existing Gradle and Docker workflows remain intact.
- Metro can resolve workspace packages without watching the entire repository unnecessarily.
- The existing `make` workflow can remain the primary developer interface.

### Negative / Trade-offs

- Existing JavaScript/TypeScript applications must migrate to the root pnpm workspace.
- Package imports and configuration references may require refactoring.
- Metro configuration becomes more complex.
- Developers need to understand workspace package boundaries.
- Some duplicated configuration must be consolidated.

### Risks

**Metro Resolution**
Incorrect workspace configuration may cause unresolved modules or excessive filesystem watching.
Mitigation: validate Metro resolution after the actual workspace packages are created.

**Package Boundary Drift**
Shared packages could become a dumping ground for unrelated application logic.
Mitigation: maintain explicit package responsibilities and avoid placing application-specific domain logic inside shared frontend packages.

**Cache Misconfiguration**
Incorrect task inputs/outputs may cause ineffective caching or stale artifacts.
Mitigation: define Turbo task inputs/outputs deliberately and validate cache behavior during implementation.

**CI Cache Expectations**
Local Turbo caching does not automatically provide shared cache state between fresh CI runners.
Mitigation: treat remote CI caching as a separate future decision.

**Turbopack Incompatibility in Proot Environments**
Building `web-portal` with the default Next.js 16 Turbopack bundler fails with `TurbopackInternalError: Invalid symlink` when the monorepo is developed inside a proot-based Linux environment (e.g. Ubuntu-in-Termux, per ADR-025), because proot does not fully emulate the filesystem-level syscalls (readlink/realpath) that Turbopack's Rust engine relies on to resolve pnpm's symlinked `.pnpm` store.
Mitigation: `apps/web-portal/package.json` pins its `build` script to `next build --webpack` until Turbopack's proot compatibility improves, or the project moves to a native container/VM development environment.

---

## Migration Scope

The migration applies to the JavaScript/TypeScript workspace:

```
apps/mobile
apps/web-portal
packages/*
```

The following systems remain outside the pnpm workspace:

```
apps/backend-kotlin → Gradle
infra/docker        → Docker Compose
```

---

## Implementation Notes

| Item | Detail |
|---|---|
| PR / Ticket | #INFRA-035 |
| Target Release | v0.4.0 |
| Migration Required | Yes |
| Package Manager | pnpm 10.30.2 |
| Workspace | apps/*, packages/* |
| Task Runner | Turborepo |
| Backend Build | Gradle |
| Infrastructure | Docker Compose |
| Remote Cache | Out of scope |

Implementation order:

1. Create root `package.json`.
2. Create root `pnpm-workspace.yaml`.
3. Configure root pnpm package-manager metadata.
4. Create shared packages.
5. Migrate application dependencies to the root workspace.
6. Configure `turbo.json`.
7. Configure package-level scripts.
8. Update Metro workspace resolution.
9. Refactor Make targets to delegate JavaScript/TypeScript tasks to Turbo where appropriate.
10. Validate install, lint, type-check, test, and build workflows.
11. Update CI workflows.
12. Update current-state documentation.

---

## Relationship to Existing ADRs

**ADR-001 — Monorepo Structure Strategy**

ADR-001 established the original manual monorepo structure without dedicated monorepo tooling.

ADR-035 introduces a new workspace and task-orchestration layer that supersedes the tooling constraint established by ADR-001.

ADR-001 should remain historically unchanged while ADR-035 is Proposed.

Once ADR-035 is accepted and successfully implemented, ADR-001 should be marked:

```
Status: Superseded
Superseded by: ADR-035
```

**ADR-022 — Mobile Expo Types and Path Aliases**

ADR-022 remains valid.

The existing app-local TypeScript aliases such as `@/` remain application-local.

Shared workspace packages will use package imports such as:

```
@animaunity/api-client
```

Metro and TypeScript configuration must support both mechanisms.

**ADR-025 — Development Infrastructure and Automation**

ADR-025 remains valid.

ADR-035 extends the existing Make-based developer workflow by introducing Turbo for JavaScript/TypeScript task orchestration.

---

## References

- ADR-001: Monorepo Structure Strategy
- ADR-022: Mobile Expo Types and Path Aliases
- ADR-025: Development Infrastructure and Automation
- Turborepo Documentation
- pnpm Workspace Documentation

