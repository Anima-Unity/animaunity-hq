# AnimaUnity HQ

[![CI/CD](https://github.com/Anima-Unity/animaunity-hq/actions/workflows/ci.yml/badge.svg)](https://github.com/Anima-Unity/animaunity-hq/actions)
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
animaunityHQ/
├── apps/
│   ├── backend-kotlin/ - Kotlin/Spring Boot (REST API)
│   ├── mobile/          - React Native + Expo
│   └── ai/              - AI Service (Python)
├── packages/
│   └── api-types/       - Shared API contracts (TypeScript)
├── infra/               - Infrastructure as Code (Terraform)
├── docs/                - Dokumentasi dan ADR
└── tests/               - E2E tests
```

### High-Level Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Mobile   │────▶│   Backend   │────▶│  Database   │
│  (React    │     │  (Kotlin/   │     │ (PostgreSQL)│
│   Native)  │     │   Spring)   │     │             │
└─────────────┘     └─────────────┘     └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │     AI      │
                    │  Service    │
                    │  (Python)   │
                    └─────────────┘
```

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Backend | Kotlin | 1.9.x |
| Framework | Spring Boot | 3.x |
| Database | PostgreSQL | 15+ |
| ORM | Spring Data JPA / Hibernate | 6.x |
| Auth | JWT (jjwt) | 0.12.x |
| Migration | Flyway | 10.x |
| Mobile | React Native | 0.76.x |
| Framework | Expo | 52.x |
| AI | Python | 3.11+ |
| IaC | Terraform | 1.7+ |

## 🚀 Getting Started

### Prerequisites

| Tool | Minimum Version |
|------|-----------------|
| Java | 21 (Temurin) |
| Gradle | 8.5+ |
| Node.js | 20.x |
| PostgreSQL | 15.x |
| Docker | 24.x (optional) |

### 1. Clone & Setup

```bash
# Clone repository
git clone git@github.com:Anima-Unity/animaunity-hq.git
cd animaunityHQ

# Copy environment file
cp .env.example .env

# Edit .env sesuai konfigurasi lokal
nano .env
```

### 2. Database Setup

```bash
# Menggunakan Docker (recommended)
docker run -d \
  --name animaunity-db \
  -e POSTGRES_DB=animaunity \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  postgres:15-alpine

# Atau gunakan existing database
# Pastikan DATABASE_URL di .env sesuai
```

### 3. Jalankan Backend

```bash
# Menggunakan Makefile
make dev-backend

# Atau langsung
cd apps/backend-kotlin
./gradlew bootRun
```

### 4. Jalankan Mobile (Development)

```bash
# Install dependencies
cd apps/mobile
npm install

# Jalankan Metro bundler
npx expo start -c
```

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [API Reference](docs/api/openapi.yaml) | OpenAPI 3.0 specification |
| [Auth Documentation](docs/api/auth.md) | Authentication endpoints |
| [Architecture Decision Records](docs/adr/) | Technical decisions |
| [Security Audit](docs/security-audit.md) | Security assessment |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidelines |

## 🔧 Commands

```bash
make help           # Lihat semua perintah tersedia
make dev-backend    # Jalankan Spring Boot dev server (port 8080)
make dev-mobile     # Jalankan Expo Metro bundler
make test           # Jalankan semua tests
make test-backend   # Jalankan backend tests saja
make test-mobile    # Jalankan mobile tests saja
make lint           # Lint semua project
make lint-backend   # Lint Kotlin code
make lint-mobile    # Lint React Native code
make db-migrate     # Jalankan Flyway migration
make db-info        # Cek status migration
make clean          # Bersihkan build cache
make build          # Build production JAR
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
| GET | `/me` | ✅ | Get current user |
| POST | `/auth/logout` | ✅ | Logout & revoke token |
| GET | `/auth/verification-notice` | ✅ | Check verification status |
| POST | `/auth/verification-resend` | ✅ | Resend verification email |
| GET | `/auth/verification-status/{userId}` | ❌ | Check status by user ID |
| GET | `/auth/verify-email/{hash}` | ❌ | Verify email by hash |

### Example Usage

```bash
# Register
curl -X POST http://localhost:8080/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123","password_confirmation":"password123"}'

# Login
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get Current User
curl http://localhost:8080/api/v1/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🔒 Security

### Environment Variables

Never commit sensitive data. Use these environment variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `JWT_SECRET` | JWT signing key (min 32 chars) | ✅ |
| `JWT_EXPIRATION` | Token expiry in ms | ✅ |
| `MAILTRAP_*` | Email sandbox configuration | ❌ |

### Security Policy

Jika menemukan vulnerability, jangan buat issue publik. Contact langsung maintainer.

## 🤝 Contributing

Silakan baca [CONTRIBUTING.md](CONTRIBUTING.md) sebelum berkontribusi.

### Git Workflow

1. Fork repository
2. Buat branch fitur: `delix/feature-name`
3. Commit dengan conventional commits: `feat(scope): description`
4. Push dan buat Pull Request
5. Tunggu review dari maintainer

## 📄 License

 proprietary - All rights reserved

---

<p align="center">
  Made with ❤️ by AnimaUnity Team
</p>