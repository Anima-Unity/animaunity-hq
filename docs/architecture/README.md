# Anima Unity — Architecture Overview

> **Last Updated:** 23 Agustus 2026
> **Status:** Living document — diperbarui seiring evolusi arsitektur sistem

---

## 1. Tech Stack

### 1.1 Backend

| Layer | Technology |
|---|---|
| Language | Kotlin 1.9 |
| Framework | Spring Boot 3.x |
| Database | PostgreSQL |
| Authentication | JWT (Stateless) + OAuth2 + MFA |
| Migration | Flyway |
| Realtime | Spring WebSocket (STOMP) |

### 1.2 Mobile

| Layer | Technology |
|---|---|
| Framework | React Native + Expo |
| Routing | Expo Router |
| State Management | Zustand (Store Split) / Context API |
| Data Fetching | Axios + Custom Hooks (Tree-Based Lazy Loading Pagination) |
| Styling | Neo-Pop Brutalism Design System |

### 1.3 Infrastructure

| Layer | Technology |
|---|---|
| Hosting | *TBD* |
| CI/CD | GitHub Actions (commitlint, Discord alerts, kotlin-ci, mobile-build) |
| Containerization | Docker |
| Storage | S3-Compatible Storage |

---

## 2. Project Structure

```
animaunity-hq/
├── apps/
│   ├── backend-kotlin/          # Kotlin Spring Boot API (Feature-Driven Packaging)
│   │   ├── src/
│   │   │   ├── main/kotlin/com/animaunity/animaunity/
│   │   │   │   ├── config/      # Security, CORS, WebSocket, Audit, S3
│   │   │   │   ├── controller/  # General REST endpoints (Health)
│   │   │   │   ├── core/        # Core business logic (Audit Logging)
│   │   │   │   ├── features/    # Feature modules (Auth, Community, Admin, etc.)
│   │   │   │   └── service/     # Shared services (Security, Storage, RateLimit)
│   │   │   └── resources/
│   │   │       ├── db/migration/            # Flyway migrations (V1–V20)
│   │   │       └── application-*.properties # Environment configs
│   │   └── build.gradle.kts
│   │
│   └── mobile/                  # React Native + Expo
│       ├── src/
│       │   ├── app/             # Expo Router pages (Tabs, Auth, Profile, Community)
│       │   ├── components/      # Reusable UI components (Brutalist, Global Alert)
│       │   ├── constants/       # Theme & Colors
│       │   ├── features/        # Feature-scoped components, hooks, types
│       │   ├── hooks/           # Global hooks
│       │   ├── services/        # API client configurations
│       │   └── store/           # Zustand stores (Auth, Profile, Notification, Alert)
│       └── package.json
│
├── docs/
│   ├── adr/                     # Architecture Decision Records (ADR-000–033)
│   ├── api/                     # API Documentation (OpenAPI/Swagger)
│   ├── ci-cd/                   # CI/CD Documentation
│   ├── security/                # Security audits and policies
│   ├── sop/                     # Standard Operating Procedures
│   └── architecture/            # Architecture docs
│
├── infra/
│   └── docker/                  # Docker configurations (PostgreSQL, Redis, etc.)
│
└── .github/
    └── workflows/                # GitHub Actions
```

---

## 3. API Endpoints

**Base URL**
- Development: `http://localhost:8080/api/v1`
- Production: *TBD*

### 3.1 Authentication & Security

| Method | Endpoint | Auth Required | Status |
|---|---|:---:|:---:|
| POST | `/auth/register` | No | ✅ |
| POST | `/auth/login` | No | ✅ |
| POST | `/auth/refresh` | No | ✅ |
| POST | `/auth/oauth2/*` | No | ✅ |
| POST | `/auth/mfa/*` | Partial | ✅ |
| POST | `/auth/password-reset` | No | ✅ |

### 3.2 Community Forum

| Method | Endpoint | Auth Required | Status |
|---|---|:---:|:---:|
| GET | `/community/posts` | No | ✅ |
| GET | `/community/posts/{id}` | No | ✅ |
| POST | `/community/posts` | Yes | ✅ |
| DELETE | `/community/posts/{id}` | Yes | ✅ |
| GET | `/community/posts/{id}/replies` | No | ✅ |
| GET | `/community/replies/{id}/children` | No | ✅ |
| POST | `/community/posts/{id}/replies` | Yes | ✅ |
| POST | `/community/posts/{id}/upvote` | Yes | ✅ |
| POST | `/community/posts/{id}/bookmark` | Yes | ✅ |

### 3.3 User Management

| Method | Endpoint | Status |
|---|---|:---:|
| GET / PATCH | `/user/profile` | ✅ |
| POST | `/user/sessions/*` | ✅ |
| POST | `/user/deactivate` | ✅ |

### 3.4 Core Features (Implemented)

| Feature | Description | Status |
|---|---|:---:|
| Shelter | Register, Manage, Search | ✅ |
| Supply Chain | Pet Listings, Adoption Agreements, Quota/Rate Limits | ✅ |
| Donation | Campaigns, Transactions | ✅ |
| Notifications | WebSocket (STOMP), REST API | ✅ |
| Admin | User Moderation, Audit Logs | ✅ |

---

## 4. Database Schema

Sistem database telah bermigrasi melalui 20 skrip Flyway, mencakup ekstensi fitur kompleks.

### 4.1 Core Architecture Updates

- **Audit Trails** — Tabel `audit_logs` dan kolom `revinfo` untuk pelacakan perubahan data tingkat kolom (kepatuhan PDP).
- **Security** — Tabel token terpisah untuk *Email Verification*, *Password Reset*, MFA, dan *Refresh Token*; tabel `user_oauth_providers`.
- **Community** — Skema *Adjacency List* pada tabel `replies` (`parent_id`) untuk mendukung *nested threaded comments*; penambahan `reply_id` pada tabel `notifications` untuk dukungan *deep-linking*.
- **Supply Chain** — Tabel `pets`, `adoption_requests`, dan `digital_adoption_agreements` terintegrasi.
- **Transactions** — Tabel sentralisasi donasi dan transaksi platform.

---

## 5. Security

### 5.1 Authentication Architecture

- Stateless JWT authentication via `JwtAuthenticationFilter`.
- Rotasi token dengan *Refresh Token* terisolasi.
- *Multi-Factor Authentication* (MFA) didukung secara native.
- OAuth2 (Social Login) terintegrasi.

### 5.2 Defense Mechanisms

- Filter *Rate Limiting* berbasis Redis.
- *Column-Level Encryption* untuk data sensitif (kepatuhan PDP).
- Validasi kepemilikan data untuk operasi destruktif (*soft delete* pada komunitas).

---

## 6. Environment Variables

| Variable | Description | Required |
|---|---|:---:|
| `SPRING_PROFILE` | dev / staging / production | Yes |
| `DB_URL` | PostgreSQL connection URL | Yes |
| `DB_USER` | Database username | Yes |
| `DB_PASSWORD` | Database password | Yes |
| `JWT_SECRET` | JWT signing key | Yes |
| `REDIS_URL` | Redis connection URL | Yes |
| `AWS_S3_*` | S3 storage configuration | Yes |

---

## 7. Migration Status

### 7.1 Completed (V1–V20)

- ✅ Init Users
- ✅ Auth Tokens (Verification, Reset, MFA, Refresh)
- ✅ Security Fields & Session Management
- ✅ User Profile & OAuth Providers
- ✅ Audit Logs & Revinfo
- ✅ Core Business Modules
- ✅ Shelter, Vet, & Articles Module
- ✅ Supply Chain (Pets & Reports)
- ✅ Digital Adoption Agreement
- ✅ Community Forum (Posts, Replies, Upvotes)
- ✅ Parent-Child Tree Logic untuk Replies (`parent_id`)
- ✅ Notifikasi & Deep Linking (`reply_id`)

### 7.2 Pending

- 🔜 Integrasi Payment Gateway (Midtrans / Stripe)
- 🔜 Dashboard Analitik Lanjutan Admin

---

## 8. System Status Summary

| Component | Status |
|---|---|
| Backend Architecture | ✅ Stable & Feature-Driven |
| Auth & Security API | ✅ Complete (MFA, OAuth2, Audit) |
| Community API | ✅ Complete (Tree-Based Pagination) |
| Supply Chain API | ✅ Complete (Adoption Agreements) |
| Mobile Frontend | ✅ Complete (Neo-Pop UI, Infinite Scroll) |
| Admin Dashboard | ✅ Complete (Moderation) |
| Vet Module | 🔜 In Progress |

---

*Dokumen ini merupakan bagian dari `docs/architecture/` pada repository `animaunity-hq`.*
