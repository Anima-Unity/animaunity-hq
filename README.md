# AnimaUnity HQ

Platform adopsi dan kesejahteraan hewan berbasis komunitas.

## 🏗️ Arsitektur

```
animaunityHQ/
├── apps/
│   ├── api/        - Laravel 11 (Web + REST API)
│   ├── mobile/     - React Native (iOS + Android)
│   └── ai/         - AI Service (Python)
├── packages/
│   ├── api-types/  - Shared API contracts (TypeScript)
│   └── design-tokens/
├── infra/          - Infrastructure as Code (Terraform)
├── docs/           - Dokumentasi dan ADR
│   └── api/        - API Reference (Postman, OpenAPI)
└── tests/          - E2E tests
```

## 🚀 Quick Start

```bash
# Clone dan setup
cp .env.example .env
make setup

# Jalankan layanan
make dev-api      # Laravel API di port 8000
make dev-mobile   # React Native
```

## 📚 Dokumentasi

### API Reference

- **[Postman Collection](docs/api/postman-collection.json)** - Import ke Postman
- **[OpenAPI/Swagger](docs/api/openapi.yaml)** - OpenAPI 3.0 spec
- **[Auth Docs](docs/api/auth.md)** - Detail endpoint auth

### Lainnya

- **[CONTRIBUTING.md](CONTRIBUTING.md)** - Panduan kontribusi
- **[Makefile](Makefile)** - Perintah tersedia

## 🔧 Perintah

```bash
make help       # Lihat semua perintah
make test      # Jalankan semua tests
make lint      # Lint semua project
make db-fresh  # Reset dan seed database
make clean     # Bersihkan cache
```

## 🔐 Authentication

API menggunakan **Laravel Sanctum** dengan Bearer token.

### Endpoints

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| POST | `/api/v1/register` | ❌ | Daftar user baru |
| POST | `/api/v1/login` | ❌ | Login & dapat token |
| GET | `/api/v1/me` | ✅ | Get current user |
| POST | `/api/v1/logout` | ✅ | Logout & revoke token |
| GET | `/api/v1/verification-notice` | ✅ | Cek status verifikasi |
| POST | `/api/v1/verification-resend` | ✅ | Kirim ulang email verifikasi |
| POST | `/api/v1/verification-status` | ❌ | Cek status verifikasi (by user_id/email) |
| POST | `/api/v1/verify-email` | ❌ | Verifikasi email (by hash) |

### Contoh Penggunaan

```bash
# Register
curl -X POST http://localhost:8000/api/v1/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123","password_confirmation":"password123"}'

# Login
curl -X POST http://localhost:8000/api/v1/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get Current User (dengan token)
curl http://localhost:8000/api/v1/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Laravel 11, PHP 8.3 |
| API | Laravel Sanctum, REST |
| Database | PostgreSQL |
| Mobile | React Native, Expo |
| AI | Python, FastAPI |
| IaC | Terraform |

## 📄 License

 proprietary - All rights reserved