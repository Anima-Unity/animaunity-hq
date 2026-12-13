# AnimaUnity HQ

[![CI/CD](https://github.com/Anima-Unity/animaunity-hq/actions/workflows/kotlin-ci.yml/badge.svg)](https://github.com/Anima-Unity/animaunity-hq/actions)
[![License](https://img.shields.io/badge/License-Pending-yellow)](#license)
[![Contributors](https://github.com/Anima-Unity/animaunity-hq/graphs/contributors)](https://github.com/Anima-Unity/animaunity-hq/graphs/contributors)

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

Repository menggunakan struktur standalone projects dalam satu repository Git. Setiap project memiliki konfigurasi, dependency, dan workflow build masing-masing.

```text
animaunity-hq/
├── animaunity-android-rust/       # Official Android application
│   ├── android/                   # Kotlin + Jetpack Compose
│   ├── rust/                      # Rust native core
│   ├── uniffi/                    # Kotlin-Rust bindings
│   └── anvil.toml                 # Anvil project configuration
│
├── animaunity-backend/            # Kotlin + Spring Boot REST API
├── animaunity-web/                # Next.js web portal
├── animaunity-infrastructure/     # Docker infrastructure
├── animaunity-mobile/             # Legacy Expo reference
│
├── docs/                          # Architecture, ADR, API, security, SOP
├── engineering/                   # Engineering documentation and status
├── .github/                       # GitHub Actions workflows
└── Makefile                       # Developer command interface
```

### Official Mobile Platform

Platform mobile resmi Anima Unity adalah native Android:

- **Kotlin + Jetpack Compose:** Android application dan user interface.
- **Rust:** Native core dan business logic yang sesuai untuk native layer.
- **UniFFI:** Interoperabilitas antara Rust dan Kotlin.
- **Anvil:** Android project tooling dan build orchestration.

`animaunity-android-rust` merupakan canonical mobile project dan target utama pengembangan serta release Android.

`animaunity-mobile` merupakan legacy Expo reference. Project tersebut dipertahankan untuk referensi dan bukan target release mobile resmi.

Keputusan platform mobile ini tercatat dalam [ADR-037](docs/adr/adr-037-native-android-official-mobile-platform.md).

### High-Level Architecture

```text
┌──────────────────────────┐
│     Android Application  │
│                          │
│  Kotlin + Jetpack Compose│
│            │             │
│         UniFFI            │
│            │             │
│       Rust Core           │
└────────────┬─────────────┘
             │ HTTPS / WebSocket
             ▼
┌──────────────────────────┐
│     Backend API          │
│     Kotlin + Spring Boot │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│     PostgreSQL           │
│     Redis                │
│     MailHog              │
└──────────────────────────┘

       ┌──────────────────┐
       │    Web Portal    │
       │      Next.js     │
       └────────┬─────────┘
                │
                └────── Backend API
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Kotlin + Spring Boot |
| Database | PostgreSQL |
| Authentication | JWT + OAuth2 + MFA |
| Migration | Flyway |
| Realtime | Spring WebSocket (STOMP) |
| Mobile UI | Kotlin + Jetpack Compose |
| Native Core | Rust |
| Native Interoperability | UniFFI |
| Android Tooling | Anvil |
| Web Portal | Next.js App Router |
| Web UI | Radix UI / shadcn, Tailwind CSS |
| Web Data Fetching | TanStack Query, Axios |
| Web Forms | React Hook Form + Zod |
| Infrastructure | Docker Compose |

### Project Tooling

Repository tidak lagi menggunakan root pnpm workspace atau Turborepo sebagai orchestrator.

Setiap project dikelola secara mandiri:
- Android: Gradle, Rust/Cargo, UniFFI, Anvil.
- Backend: Gradle.
- Web: Node.js dan package manager project.
- Infrastructure: Docker Compose.
- Developer commands: Makefile.

## 🚀 Getting Started

### Prerequisites

Tool yang diperlukan bergantung pada project yang ingin dijalankan.

| Tool | Purpose |
|------|---------|
| JDK 17 | Android build (backend mengikuti kebutuhan Gradle project) |
| Android SDK + NDK | Android build |
| Rust toolchain | Native core |
| cargo-ndk | Android Rust compilation |
| Anvil | Android project tooling |
| Node.js + pnpm | Web dan legacy Expo workflows |
| Docker | Local infrastructure |
| Git | Source control |

Gunakan versi toolchain yang ditentukan oleh masing-masing project dan konfigurasi build-nya.

### 1. Clone Repository

```bash
git clone git@github.com:Anima-Unity/animaunity-hq.git
cd animaunity-hq
```

### 2. Prepare Projects

```bash
make setup
```

Perintah ini memeriksa Java, Docker, pnpm, dan Anvil melalui `check-tools`, kemudian memverifikasi konfigurasi backend dan Android serta meng-install dependency web. Karena pemeriksaan tool bersifat global, seluruh tool tersebut tetap diperlukan ketika menjalankan target `make setup`.

### 3. Start Infrastructure

```bash
make infra-up
```

Memulai layanan infrastruktur lokal melalui Docker Compose.

Perintah terkait:

```bash
make infra-ps
make infra-logs
make infra-down
```

### 4. Run Backend

```bash
make dev-api
```

Backend Kotlin + Spring Boot dijalankan menggunakan Gradle.

### 5. Run Android Application

```bash
make setup-android
make dev-android
```

Build dan jalankan aplikasi Android melalui Anvil dan workflow yang didefinisikan di Makefile.

Untuk build saja:

```bash
make build-android
```

### 6. Run Web Portal

```bash
make setup-web
make dev-web
```

Web portal dijalankan secara independen dari root workspace.

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [Architecture Overview](docs/architecture/README.md) | Arsitektur, tech stack, dan struktur project |
| [Architecture Decision Records](docs/adr/) | Riwayat keputusan arsitektur |
| [ADR-037: Official Mobile Platform](docs/adr/adr-037-native-android-official-mobile-platform.md) | Penetapan native Android sebagai platform mobile resmi |
| [CI/CD Pipeline](docs/ci-cd/README.md) | Dokumentasi GitHub Actions |
| [Security](docs/security/) | Security audits and policies |
| [SOP](docs/sop/) | Standard Operating Procedures |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidelines |

## 🔧 Commands

```bash
make help                 # Lihat semua perintah tersedia

# Infrastructure
make infra-up             # Jalankan Docker Compose
make infra-down           # Matikan layanan tanpa menghapus volumes
make infra-ps             # Lihat status layanan
make infra-logs           # Lihat infrastructure logs

# Backend
make setup-api            # Verifikasi konfigurasi backend
make dev-api              # Jalankan Spring Boot development server
make build-api            # Build backend dan jalankan tests
make test-api             # Jalankan backend tests
make api-docs             # Tampilkan endpoint dari backend aktif

# Android
make setup-android        # Verifikasi Android dan Anvil environment
make dev-android          # Build, install, launch, dan stream logs
make build-android        # Build Android melalui Anvil
make test-android         # Jalankan Android unit tests
make lint-android         # Jalankan Android lint

# Web
make setup-web            # Install web dependencies
make dev-web              # Jalankan Next.js development server
make build-web            # Build web application
make lint-web             # Jalankan ESLint
make type-check-web       # Jalankan TypeScript checks

# Quality
make test                 # Backend dan Android tests
make lint                 # Android dan Web lint
make type-check           # Web type checks

# Maintenance
make setup                # Prepare active projects
make clean                # Clean active project build artifacts
make clean-api            # Clean backend
make clean-android        # Clean Android melalui Anvil
make clean-web            # Clean Next.js output

# Legacy Expo reference (bukan target release resmi)
make legacy-setup-mobile
make legacy-dev-mobile
make legacy-dev-mobile-tunnel
```

## 🔐 API Reference

Base URL: `http://localhost:8080/api/v1`

### Authentication

API menggunakan **JWT** (JSON Web Token). Include token di header:

```http
Authorization: Bearer <token>
```

### Endpoints Overview

Daftar lengkap endpoint tersedia di [API Reference](docs/architecture/api-reference.md).

| Category | Access | Description |
| :--- | :--- | :--- |
| **Auth & System** | Public/User | Registration, Login, MFA, and Health check |
| **Pet & Medical** | Public/User/Vet | Pet registration and medical records |
| **Vet & Clinic** | Public/User/Vet | Clinic listing and appointment booking |
| **Donation** | Public/User | Campaign management and funding |
| **Supply Chain** | User | Adoption requests and digital agreements |
| **Community** | Public/User | Social feed, posts, and replies |
| **Admin** | Admin | User management and system moderation |

## 🔒 Security

### Environment Variables

Never commit sensitive data. Lihat `.env.example` untuk daftar variabel yang dibutuhkan (database, JWT, Redis, S3, dll).

### Security Policy

Jika menemukan kerentanan keamanan, jangan membuat issue publik atau mengungkapkannya di diskusi publik. Ikuti prosedur pelaporan pada [SECURITY.md](.github/SECURITY.md).

## 🤝 Contributing

Silakan baca [CONTRIBUTING.md](CONTRIBUTING.md) sebelum berkontribusi.

### Git Workflow

1. Buat branch sesuai konvensi: `feat/nama-fitur`, `fix/nama-bug`, `chore/nama-task`, `refactor/nama-refactor`
2. Commit dengan conventional commits: `feat(scope): description`
3. Sebelum PR: `make test` dan `make lint` harus lulus
4. Push dan buat Pull Request
5. Minta review minimal 1 orang

## 📄 License

**Open-source licensing is being prepared; no license has been granted yet.** A license will be selected and added only after contributor permissions, third-party dependency obligations, and asset provenance have been reviewed. Until a `LICENSE` file is published, all rights remain reserved by the respective rights holders. Do not assume that public repository access grants permission to reuse, modify, or redistribute the code.

---

<p align="center">
  Made with ❤️ by AnimaUnity Team
</p>
