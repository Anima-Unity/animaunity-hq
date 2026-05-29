# adr-006 - API-First Architecture Migration

## Status
**Accepted** - In Progress

## Tanggal: 2026-05-07

## Decision Maker: Ozi (via Discord)

---

## Context

Project AnimaUnityHQ migrasi dari mixed approach ke API-First Architecture dengan Kotlin/Spring Boot:

1. Semua fungsionalitas baru HARUS dibuat di API terlebih dahulu
2. Web akan consume API yang sama (BFF - Backend for Frontend pattern)
3. Mobile dan Web menggunakan endpoint yang identical
4. Secara bertahap migrasi route web ke API consumers

---

## Decision

**Adopsi API-First Architecture:**

1. Semua fungsionalitas baru HARUS dibuat di API terlebih dahulu
2. Web akan consume API yang sama (BFF pattern)
3. Mobile dan Web menggunakan endpoint yang identical
4. Bertahap migrasi route web ke API consumers

---

## Auth APIs (Phase 1) - ✅ COMPLETE in Kotlin

| Feature | API Endpoint | Status |
|---------|--------------|--------|
| Register | POST /api/v1/auth/register | ✅ Done |
| Login | POST /api/v1/auth/login | ✅ Done |
| Logout | POST /api/v1/auth/logout | ✅ Done |
| Get Current User | GET /api/v1/auth/me | ✅ Done |
| Email Verify | POST /api/v1/auth/email/verify | ✅ Done |
| Email Resend | POST /api/v1/auth/email/resend | ✅ Done |
| Email Status | GET /api/v1/auth/email/status | ✅ Done |
| Password Forgot | POST /api/v1/auth/password/forgot | ✅ Done |
| Password Reset | POST /api/v1/auth/password/reset | ✅ Done |
| Refresh Token | POST /api/v1/auth/refresh | ✅ Done |
| Revoke Token | POST /api/v1/auth/revoke | ✅ Done |

---

## User APIs (Phase 2) - 🔜 Planned

| Feature | API Endpoint | Status |
|---------|--------------|--------|
| Profile | GET/PATCH /api/v1/profile | 🔜 Planned |
| Pets | GET/POST /api/v1/pets | 🔜 Planned |
| Appointments | GET /api/v1/appointments | 🔜 Planned |

---

## Doctor APIs (Phase 3) - 🔜 Planned

| Feature | API Endpoint | Status |
|---------|--------------|--------|
| Dashboard | GET /api/v1/doctor/dashboard | 🔜 Planned |
| Schedules | GET/POST/DELETE /api/v1/doctor/schedules | 🔜 Planned |

---

## Admin APIs (Phase 4) - 🔜 Planned

| Feature | API Endpoint | Status |
|---------|--------------|--------|
| Dashboard | GET /api/v1/admin/dashboard | 🔜 Planned |
| Users | GET/PUT /api/v1/admin/users | 🔜 Planned |
| Reports | GET/PUT /api/v1/admin/reports | 🔜 Planned |

---

## Tech Stack
- **Backend:** Kotlin + Spring Boot 3.x
- **Database:** PostgreSQL
- **Auth:** JWT with refresh token rotation
- **Error Handling:** RFC 7807 format

---

## Consequences

### Positive
- Mobile bisa akses semua fitur web
- Konsisten - single source of truth
- Easier maintenance
- Enable future features (PWA, third-party)

### Negative
- Initial development lebih lama
- Perlu refactor existing code
- Risk jika tidak di-test dengan benar

---

## Last Updated
May 17, 2026 - Phase 1 (Auth APIs) complete in Kotlin, updated route mapping