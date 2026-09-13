# AnimaUnity HQ

[![CI/CD](https://github.com/Anima-Unity/animaunity-hq/actions/workflows/kotlin-ci.yml/badge.svg)](https://github.com/Anima-Unity/animaunity-hq/actions)
[![License](https://img.shields.io/badge/License-Proprietary-red)](#license)
[![Contributors](https://img.shields.io/github/contributors/Anima-Unity/animaunity-hq)](https://github.com/Anima-Unity/animaunity-hq/graphs/contributors)

Platform adopsi dan kesejahteraan hewan berbasis komunitas.

## 📋 Table of Contents

- [Vision](#vision)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Documentation](#documentation)
- [Commands](#commands)
- [API Reference](#api-reference)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Vision

Membangun platform yang menghubungkan hewan peliharaan yang membutuhkan rumah baru dengan keluarga yang tepat, berbasis teknologi dan komunitas.

## 🏗️ Architecture

```
animaunity-hq/
├── apps/
│   ├── backend-kotlin/   - Kotlin/Spring Boot (REST API, Feature-Driven Packaging)
│   ├── mobile/           - React Native + Expo (pnpm workspace member)
│   └── web-portal/       - Next.js 16 App Router (pnpm workspace member)
├── packages/             - Shared JS/TS workspace packages (ADR-035)
│   ├── api-client/        - @animaunity/api-client — shared API contracts/types
│   ├── config-typescript/ - @animaunity/config-typescript — shared tsconfig
│   └── config-eslint/     - @animaunity/config-eslint — shared ESLint config
├── infra/
│   └── docker/           - Docker Compose (PostgreSQL, Redis)
├── docs/                 - Dokumentasi, ADR, dan SOP
├── package.json          - Root pnpm workspace entry point
├── pnpm-workspace.yaml   - Workspace package globs (apps/*, packages/*)
├── turbo.json            - Turborepo task graph
└── Makefile              - Developer CLI (Gradle + Docker + Turbo orchestration)
```

### High-Level Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Mobile    │────▶│   Backend   │────▶│  Database   │
│ (React      │     │  (Kotlin/   │     │ (PostgreSQL)│
│  Native)    │     │   Spring)   │     │             │
└─────────────┘     └─────────────┘     └─────────────┘
                           ▲
                           │
                    ┌─────────────┐
                    │ Web Portal  │
                    │ (Next.js —  │
                    │  Dokter/    │
                    │  Klinik/    │
                    │  Admin)     │
                    └─────────────┘
```

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Backend | Kotlin | 1.9.x |
| Framework | Spring Boot | 3.x |
| Database | PostgreSQL | — |
| Auth | JWT + OAuth2 + MFA | — |
| Migration | Flyway | — |
| Realtime | Spring WebSocket (STOMP) | — |
| Mobile | React Native | 0.81.5 |
| Mobile Framework | Expo | ~54.0.35 |
| Mobile Routing | Expo Router | ~6.0.24 |
| Mobile State | Zustand | ^5.0.12 |
| Web Portal | Next.js (App Router) | 16.3.3 |
| Web UI | Radix UI / shadcn, Tailwind CSS | 4.x |
| Web Data Fetching | TanStack Query, Axios | — |
| Web Forms | React Hook Form + Zod | — |
| Package Manager | pnpm (root workspace) | 10.30.2 |
| Task Orchestration | Turborepo | 2.10.12 |

## 🚀 Getting Started

### Prerequisites

| Tool | Minimum Version |
|------|-----------------|
| Java | 21 (Temurin) |
| Gradle | via `./gradlew` wrapper |
| Node.js | 20.x |
| pnpm | 10.30.2 |
| PostgreSQL | via Docker Compose |
| Docker | 24.x |

### 1. Clone & Setup

```bash
# Clone repository
git clone git@github.com:Anima-Unity/animaunity-hq.git
cd animaunity-hq

# Copy environment file
cp .env.example .env

# Edit .env sesuai konfigurasi lokal
nano .env
```

### 2. Setup Seluruh Project

```bash
make setup
```

Perintah ini akan build backend (skip test) dan install seluruh dependency JS/TS workspace (`apps/mobile`, `apps/web-portal`, `packages/*`) via `pnpm install` dari root.

### 3. Jalankan Infrastruktur (Docker)

```bash
make infra-up      # PostgreSQL, Redis, dll via Docker Compose
```

### 4. Jalankan Backend

```bash
make dev-api
```

### 5. Jalankan Mobile (Development)

```bash
make dev-mobile             # Metro bundler
make dev-mobile-tunnel      # Metro via Ngrok (bypass firewall)
```

### 6. Jalankan Web Portal (Development)

```bash
make dev-web
```

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [Architecture Overview](docs/architecture/README.md) | Tech stack, project structure, system status |
| [Architecture Decision Records](docs/adr/) | Technical decisions (ADR-000 hingga terbaru) |
| [CI/CD Pipeline](docs/ci-cd/README.md) | GitHub Actions workflows |
| [Security](docs/security/) | Security audits and policies |
| [SOP](docs/sop/) | Standard Operating Procedures |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidelines |

## 🔧 Commands

```bash
make help                # Lihat semua perintah tersedia

# Infrastructure
make infra-up            # Jalankan Docker Compose
make infra-down          # Matikan Docker Compose

# Backend (Kotlin/Gradle)
make dev-api             # Jalankan Spring Boot dev server
make dev-api-build       # Build JAR (skip test)
make db-info             # Cek status Flyway migration
make api-docs            # Lihat semua endpoint tersedia

# Mobile & Web Portal
make dev-mobile          # Jalankan Metro
make dev-mobile-tunnel   # Metro via Ngrok
make dev-web             # Jalankan Next.js dev server

# Quality (delegated to Turborepo)
make test                # Backend (Gradle) + JS/TS workspace (Turbo)
make lint                # Lint seluruh JS/TS workspace (mobile, web-portal, packages)
make type-check          # Type-check seluruh JS/TS workspace

# Maintenance
make setup               # Setup seluruh project
make clean               # Bersihkan build artifacts backend
make clean-mobile        # Bersihkan cache mobile
```

## 🔐 API Reference

Base URL: `http://localhost:8080/api/v1`

### Authentication

API menggunakan **JWT** (JSON Web Token). Include token di header:

```
Authorization: Bearer <token>
```

### Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | ❌ | Register new user |
| POST | `/auth/login` | ❌ | Login & get token |
| POST | `/auth/refresh` | ❌ | Refresh access token |
| POST | `/auth/oauth2/*` | ❌ | OAuth2 social login |
| POST | `/auth/mfa/*` | Partial | Multi-factor authentication |
| POST | `/auth/password-reset` | ❌ | Password reset flow |

Daftar endpoint lengkap tersedia via `make api-docs`, atau lihat [Architecture Overview](docs/architecture/README.md#3-api-endpoints).

### Example Usage

```bash
# Register
curl -X POST http://localhost:8080/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

## 🔒 Security

### Environment Variables

Never commit sensitive data. Lihat `.env.example` untuk daftar variabel yang dibutuhkan (database, JWT, Redis, S3, dll).

### Security Policy

Jika menemukan vulnerability, jangan buat issue publik. Contact langsung maintainer.

## 🤝 Contributing

Silakan baca [CONTRIBUTING.md](CONTRIBUTING.md) sebelum berkontribusi.

### Git Workflow

1. Buat branch sesuai konvensi: `feat/nama-fitur`, `fix/nama-bug`, `chore/nama-task`, `refactor/nama-refactor`
2. Commit dengan conventional commits: `feat(scope): description`
3. Sebelum PR: `make test` dan `make lint` harus lulus
4. Push dan buat Pull Request
5. Minta review minimal 1 orang

## 📄 License

Proprietary - All rights reserved

---

<p align="center">
  Made with ❤️ by AnimaUnity Team
</p>
