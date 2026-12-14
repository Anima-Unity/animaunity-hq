# Anima Unity — Architecture Overview

> **Last Updated:** 11 November 2026
> **Status:** Living document
> **Architecture Decision:** [ADR-037 — Native Android Official Mobile Platform](../adr/adr-037-native-android-official-mobile-platform.md)

This document describes the current repository structure and the intended system architecture. Implementation references are based on the source tree and configuration currently present in the repository. File presence alone does not imply production readiness or end-to-end verification.

---

## 1. Architecture Overview

Anima Unity is organized as a set of standalone projects inside one Git repository.

The official mobile application is a native Android application built with Kotlin, Jetpack Compose, Rust, UniFFI, and Anvil. The Web Portal is a separate Next.js application. Both are intended to communicate with the Kotlin Spring Boot backend.

```text
┌─────────────────────────┐       ┌─────────────────────────┐
│   Android Application   │       │       Web Portal        │
│                         │       │                         │
│ Kotlin + Compose        │       │ Next.js                 │
│ Rust Native Core        │       │ React                   │
│ UniFFI Bindings         │       │ TanStack Query          │
│ Anvil Tooling           │       │                         │
└────────────┬────────────┘       └────────────┬────────────┘
             │                                 │
             └────────────────┬────────────────┘
                              │ HTTP / API
                              ▼
                 ┌─────────────────────────┐
                 │      Backend API        │
                 │                         │
                 │ Kotlin + Spring Boot    │
                 │ Feature-oriented modules│
                 └────────────┬────────────┘
                              │
                 ┌────────────┼────────────┐
                 ▼            ▼            ▼
             PostgreSQL     Redis       MailHog
```

The diagram represents the intended application topology. It does not claim that every integration or deployment path has been verified end to end.

### Platform roles

| Project | Responsibility |
|---|---|
| `animaunity-android-rust` | Official native Android application and Rust native core |
| `animaunity-backend` | Backend API and business logic |
| `animaunity-web` | Web Portal |
| `animaunity-infrastructure` | Local infrastructure services |
| `animaunity-mobile` | Legacy Expo reference; not the official mobile release target |

The projects share one Git repository but maintain their own project-level tooling and configuration.

---

## 2. Technology Stack

### 2.1 Official Android Application

| Layer | Technology |
|---|---|
| Application platform | Native Android |
| Language | Kotlin |
| UI | Jetpack Compose |
| Native core | Rust |
| Kotlin/Rust interoperability | UniFFI |
| Android build orchestration | Anvil |
| Android compile SDK | 35 |
| Android minimum SDK | 26 |
| Java compatibility | JDK 17 |

The Android project is maintained in `animaunity-android-rust`.

Responsibilities are separated between the Kotlin Android application layer and the Rust native core. UniFFI provides the binding boundary between Rust and Kotlin.

Anvil is the project-level Android tooling and build orchestration interface.

### 2.2 Backend

| Layer | Technology |
|---|---|
| Language | Kotlin |
| Framework | Spring Boot |
| Build system | Gradle |
| Database | PostgreSQL |
| Database migration | Flyway |
| Cache / supporting service | Redis |
| Authentication | JWT-based authentication |
| Additional authentication flows | OAuth2, MFA, email verification, password reset |
| Email development service | MailHog |

Exact framework and dependency versions are defined in the backend Gradle configuration.

### 2.3 Web Portal

| Layer | Technology |
|---|---|
| Framework | Next.js 16 |
| UI library | React 19 |
| Styling | Tailwind CSS 4 |
| UI components | Radix UI, Base UI, shadcn |
| Data fetching | TanStack Query, Axios |
| Forms | React Hook Form, Zod |
| Realtime client dependency | STOMP.js |
| Package manager | pnpm 10 |

The Web Portal is maintained independently in `animaunity-web`.

### 2.4 Legacy Mobile Reference

`animaunity-mobile` contains the previous React Native and Expo application.

It is retained as a legacy reference. It is not the official mobile release target following ADR-037.

The directory should remain intact unless a separate migration or archival decision explicitly authorizes changes.

### 2.5 Infrastructure

| Service | Technology | Local port |
|---|---|---|
| Relational database | PostgreSQL 15 Alpine | 5432 |
| Cache | Redis Alpine | 6379 |
| Development email testing | MailHog | SMTP 1025, Web UI 8025 |
| Container orchestration | Docker Compose | — |

Infrastructure definitions are maintained in `animaunity-infrastructure/docker/docker-compose.yml`.

---

## 3. Repository Structure

The current high-level repository layout is:

```text
animaunity-hq/
├── animaunity-android-rust/
│   ├── android/                  # Kotlin Android application
│   ├── rust/                     # Rust native core
│   ├── uniffi/                   # UniFFI integration and bindings
│   ├── anvil.toml                # Anvil project configuration
│   └── README.md
│
├── animaunity-backend/
│   ├── src/
│   │   ├── main/kotlin/
│   │   │   └── com/animaunity/animaunity/
│   │   │       ├── config/
│   │   │       ├── controller/
│   │   │       ├── features/
│   │   │       └── service/
│   │   └── main/resources/
│   │       └── db/migration/
│   ├── gradle/
│   └── build.gradle.kts
│
├── animaunity-infrastructure/
│   └── docker/
│       └── docker-compose.yml
│
├── animaunity-mobile/            # Legacy Expo reference
│
├── animaunity-web/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── docs/
│   ├── adr/
│   ├── api/
│   ├── architecture/
│   ├── ci-cd/
│   ├── design/
│   ├── security/
│   ├── sop/
│   └── templates/
│
├── engineering/
│
├── .github/
│   └── workflows/
│
└── Makefile
```

This is a high-level map, not an exhaustive listing of every source directory.

### 3.1 Backend Feature Modules

The backend uses feature-oriented packaging. The current feature directories include:

| Module | Responsibility |
|---|---|
| `admin` | Administrative operations and moderation |
| `auth` | Authentication, tokens, MFA, OAuth2, and verification |
| `community` | Community posts, replies, upvotes, and bookmarks |
| `donation` | Donation campaigns, transactions, and callbacks |
| `notification` | User notifications |
| `pet` | Pet profiles and related records |
| `shelter` | Shelter registration and management |
| `supplychain` | Adoption requests and agreements |
| `user` | User profiles and session management |
| `vet` | Veterinary clinics and doctor-related operations |

Shared configuration, controllers, and services remain outside individual feature packages where appropriate.

### 3.2 Repository and Workspace Policy

The repository uses standalone project roots rather than the former root pnpm workspace and Turborepo arrangement.

- Backend commands run from `animaunity-backend`.
- Android commands run from `animaunity-android-rust`.
- Web commands run from `animaunity-web`.
- Infrastructure commands use the Compose configuration in `animaunity-infrastructure`.
- Legacy Expo commands are explicitly separated in the root Makefile.

Do not assume that historical paths such as `apps/mobile`, `apps/web-portal`, `apps/backend-kotlin`, or `packages/*` still represent the active project layout.

---

## 4. Backend API Overview

### 4.1 Base URL

| Environment | Base URL |
|---|---|
| Local development | `http://localhost:8080/api/v1` |
| Production | Not specified in this document |

The following routes are representative examples based on the current controller mappings. They are not a complete OpenAPI specification.

### 4.2 Authentication and Identity

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register an account |
| POST | `/auth/login` | Authenticate |
| GET | `/auth/me` | Retrieve authenticated user information |
| POST | `/auth/logout` | Log out |
| POST | `/auth/refresh` | Refresh authentication |
| POST | `/auth/oauth2/login` | OAuth2 login |
| POST | `/auth/mfa/setup` | Configure MFA |
| POST | `/auth/mfa/verify` | Verify MFA |
| POST | `/auth/email/verify` | Verify email |
| POST | `/auth/password/forgot` | Request password reset |
| POST | `/auth/password/reset` | Reset password |

### 4.3 User and Session Management

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/users/me/profile` | Retrieve own profile |
| PUT | `/users/me/profile` | Update own profile |
| POST | `/users/me/avatar` | Upload profile avatar |
| GET | `/auth/sessions` | List sessions |
| DELETE | `/auth/sessions/{sessionId}` | Revoke a session |
| DELETE | `/auth/sessions/others` | Revoke other sessions |

### 4.4 Community

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/community/posts` | List posts |
| GET | `/community/posts/{postId}` | Retrieve a post |
| POST | `/community/posts` | Create a post |
| DELETE | `/community/posts/{postId}` | Delete a post |
| GET | `/community/posts/{postId}/replies` | Retrieve replies |
| POST | `/community/posts/{postId}/replies` | Create a reply |
| POST | `/community/posts/{postId}/upvote` | Upvote a post |
| POST | `/community/posts/{postId}/bookmark` | Bookmark a post |

### 4.5 Other Feature Routes

| Feature | Base route |
|---|---|
| Pet management | `/pets` |
| Shelter management | `/shelters` |
| Veterinary services | `/vets` |
| Notifications | `/notifications` |
| Administrative operations | `/admin` |
| Donation campaigns | `/pawhelp/campaigns` |
| Adoption workflows | `/pets/{id}/adopt`, `/adoption-requests`, `/adoption-agreements` |

For exact request and response schemas, use the backend OpenAPI documentation exposed by the running application where available.

---

## 5. Database and Persistence

### 5.1 Database

PostgreSQL is the primary relational database.

The local Docker Compose configuration defines a persistent PostgreSQL volume named `postgres_data`.

Redis is provided as a supporting service. MailHog is provided for local email testing.

### 5.2 Migration History

The current repository contains the following Flyway migration files:

| Migration | Scope |
|---|---|
| `V1__init_complete_schema.sql` | Initial database schema |
| `V2__add_doctor_reply_to_vet_reviews.sql` | Doctor reply support for veterinary reviews |
| `V3__add_banner_url_to_vet_clinics.sql` | Veterinary clinic banner URL |
| `V4__fix_appointment_unique_constraint_for_cancelled.sql` | Appointment uniqueness constraint adjustment |
| `V5__expand_encrypted_user_phone_columns.sql` | Encrypted user phone column expansion |

The migration inventory currently reaches V5. Older documentation referring to V1–V20 is not an accurate description of the migration files currently present in the repository.

Migration file presence does not establish which migrations have been applied to a particular database. Verify the Flyway history table in the target environment when checking database state.

---

## 6. Security Architecture

The backend contains dedicated authentication and identity components.

### 6.1 Authentication Capabilities

Current controller mappings include:

- Account registration and login.
- Authenticated user lookup.
- JWT refresh and revocation flows.
- OAuth2 login.
- MFA setup, verification, status, and disable operations.
- Email verification and resend operations.
- Password reset.
- Session listing and revocation.

### 6.2 Security Configuration

Security-related configuration includes environment-driven values for:

- JWT signing and token expiration.
- Refresh token expiration and maximum token count.
- Cryptographic key material.
- Redis connection and rate-limit settings.
- Database credentials.
- S3-compatible storage credentials.

Sensitive values must be supplied through the appropriate environment or deployment secret mechanism. Do not commit production secrets or real credentials to the repository.

The presence of configuration keys or security-related classes is not, by itself, proof of a completed security audit. Review the implementation and deployment configuration before making production security claims.

---

## 7. Environment Configuration

The backend and infrastructure use environment-driven configuration.

The following variables are referenced by the current application and infrastructure configuration. Exact requirements depend on the selected Spring profile and enabled integration.

| Variable | Purpose |
|---|---|
| `SPRING_PROFILE` | Spring application profile |
| `SERVER_PORT` | Backend server port |
| `DB_URL` | Database connection URL |
| `DB_USER` | Database username |
| `DB_PASSWORD` | Database password |
| `DB_NAME` | Local PostgreSQL database name |
| `JWT_SECRET` | JWT signing secret |
| `JWT_EXPIRATION` | Access token expiration |
| `JWT_REFRESH_EXPIRATION` | Refresh token expiration |
| `JWT_MAX_REFRESH_TOKENS` | Maximum refresh token count |
| `CRYPTO_KEY` | Cryptographic key configuration |
| `REDIS_HOST` | Redis hostname |
| `REDIS_PORT` | Redis port |
| `REDIS_PASSWORD` | Redis password |
| `RATE_LIMIT_RPM` | Rate-limit request setting |
| `RATE_LIMIT_BURST` | Rate-limit burst setting |
| `FRONTEND_URL` | Frontend URL configuration |
| `GOOGLE_CLIENT_ID` | Google OAuth client identifier |
| `MAIL_HOST` | SMTP host |
| `MAIL_PORT` | SMTP port |
| `MAIL_USERNAME` | SMTP username |
| `MAIL_PASSWORD` | SMTP password |
| `MAIL_FROM` | Sender email address |
| `S3_ENDPOINT` | S3-compatible endpoint |
| `S3_REGION` | Storage region |
| `S3_BUCKET` | Storage bucket |
| `S3_ACCESS_KEY` | Storage access key |
| `S3_SECRET_KEY` | Storage secret key |

Do not assume every variable is mandatory for every environment. Consult the active Spring configuration and deployment environment before provisioning secrets.

For local Docker Compose, copy the root `.env.example` to `.env` and set a non-empty, unique `DB_PASSWORD` before running `make infra-up` or invoking Compose. Compose intentionally fails when `DB_USER` or `DB_PASSWORD` is missing instead of silently starting PostgreSQL with a predictable default. Keep `.env` out of version control. This change affects container creation configuration only; it does not rotate credentials in an existing PostgreSQL data volume. For an existing database, rotate the database role password through a controlled database operation and update dependent application configuration before restarting services.

---

## 8. Development Workflow

The root Makefile provides a convenience interface for the standalone projects.

### 8.1 Prerequisites

The global `make setup` target checks for:

- Java
- Docker
- pnpm
- Anvil

It then runs backend setup verification, Android environment diagnostics, and Web dependency installation.

The Android project currently targets JDK 17 compatibility. Consult each project's own configuration for additional prerequisites.

### 8.2 Common Commands

| Command | Purpose |
|---|---|
| `make setup` | Check global tools and prepare active projects |
| `make infra-up` | Start local infrastructure |
| `make infra-down` | Stop infrastructure without deleting volumes |
| `make infra-ps` | Show infrastructure service status |
| `make dev-api` | Run backend development server |
| `make dev-android` | Build, install, and launch Android through Anvil |
| `make dev-web` | Run Web development server |
| `make build-api` | Build backend and run tests |
| `make build-android` | Build Android through Anvil |
| `make build-web` | Build Web application |
| `make test-api` | Run backend tests |
| `make test-android` | Run Android unit tests |
| `make lint` | Run available Android and Web lint checks |
| `make type-check` | Run available Web TypeScript checks |

Legacy Expo commands are explicitly named `legacy-setup-mobile`, `legacy-dev-mobile`, and `legacy-dev-mobile-tunnel`. They are not part of the official native Android workflow.

---

## 9. CI/CD Inventory

The repository currently contains these GitHub Actions workflow files:

| Workflow file | Scope indicated by filename |
|---|---|
| `commitlint.yml` | Commit message validation |
| `discord.yml` | Discord notifications |
| `kotlin-ci.yml` | Kotlin-related CI |
| `release.yml` | Release workflow |

This table records workflow file presence only. It does not certify that every workflow is passing, covers every project, or is ready for production releases. Check the workflow definitions and recent GitHub Actions runs for their actual triggers and results.

---

## 10. Implementation Status and Verification

This section intentionally avoids broad completion claims.

| Component | Repository evidence | Verification boundary |
|---|---|---|
| Native Android | Kotlin/Compose project, Rust core, UniFFI integration, Anvil configuration | End-to-end release readiness must be verified separately |
| Backend | Spring Boot application, feature modules, controller mappings, Gradle build | Runtime behavior and integration tests must be checked |
| Web Portal | Next.js application and package manifest | Production build and API integration must be checked |
| Infrastructure | PostgreSQL, Redis, and MailHog Compose services | Deployment and environment-specific connectivity must be checked |
| Legacy Expo | Existing Expo project retained in repository | Reference only; not the official mobile target |

### Known documentation boundaries

- The API route list in this document is representative, not exhaustive.
- The migration inventory describes files in the repository, not the state of a live database.
- Workflow filenames do not establish CI success.
- Source code presence does not establish end-to-end functionality.
- Production URLs, hosting topology, and deployment-specific configuration must be documented when they are established and verified.

---

## 11. Architecture Decision References

| ADR | Decision |
|---|---|
| ADR-036 | Standalone project structure within one Git repository |
| ADR-037 | Native Android as the official mobile platform |

ADR-037 supersedes the earlier Expo mobile mapping for the official mobile target. It does not erase the historical ADRs or require deleting the legacy Expo project.

For platform-specific decisions, consult the corresponding ADR rather than treating this overview as a replacement for the decision record.
