# ADR-006 - API-First Architecture Migration

## Status
**Accepted** - In Progress

## Tanggal: 2026-05-07

## Decision Maker: Ozi (via Discord)

---

## Context

Project AnimaUnityHQ saat ini menggunakan mixed approach:
- **Web:** Blade templates + traditional Laravel routes
- **Mobile:** REST API via Laravel Sanctum

Beberapa masalah teridentifikasi:
1. Route web (`/auth`, `/admin`, `/doctor`) masih pakai Blade, tidak bisa diakses dari mobile
2. Endpoint API (`/api/v1/auth`) tidak lengkap - beberapa fitur tidak ada di API
3. Inkonsistensi antara web dan mobile endpoints
4. Maintenance dua codebase yang类似

---

## Decision

**Adopsi API-First Architecture:**

1. Semua fungsionalitas baru HARUS dibuat di API terlebih dahulu
2. Web akan consume API yang sama (BFF - Backend for Frontend pattern)
3. Mobile dan Web menggunakan endpoint yang identical
4. Secara bertahap migrasi route web ke API consumers

---

## Alternative Considerations

### Alternative 1: Keep Mixed (Current State)
- **Pros:** Tidak perlu refactor besar
- **Cons:** Inkonsisten, double maintenance, mobile tidak bisa akses semua fitur

### Alternative 2: Full API-First (CHOSEN)
- **Pros:** Single source of truth, consistent, mobile-first
- **Cons:** Butuh refactor, learning curve

### Alternative 3: GraphQL
- **Pros:** Flexibility, single endpoint
- **Cons:** Complex, overkill untuk project ini

---

## Route Mapping: Auth

| Feature | Web Route | API Route | Status |
|---------|-----------|-----------|--------|
| Register Page | GET /register | - | Blade |
| Register | POST /register | POST /api/v1/register | ✅ Done |
| Login Page | GET /login | - | Blade |
| Login | POST /login | POST /api/v1/login | ✅ Done |
| Forgot Password Page | GET /forgot-password | - | Blade |
| Forgot Password | POST /forgot-password | POST /api/v1/forgot-password | ❌ Missing |
| Reset Password Page | GET /reset-password/{token} | - | Blade |
| Reset Password | POST /reset-password | POST /api/v1/reset-password | ❌ Missing |
| Verify Email | GET /verify-email/{id}/{hash} | GET /api/v1/verify-email/{id}/{hash} | ✅ Done |
| Verify Email Prompt | GET /verify-email | GET /api/v1/verification-notice | ⚠️ Different |
| Resend Verification | POST /email/verification-notification | POST /api/v1/verification-resend | ⚠️ Different |
| Confirm Password | GET /confirm-password | GET /api/v1/confirm-password | ❌ Missing |
| Update Password | PUT /password | PUT /api/v1/password | ❌ Missing |
| Logout | POST /logout | POST /api/v1/logout | ⚠️ Different |

---

## Route Mapping: User

| Feature | Web Route | API Route | Status |
|---------|-----------|-----------|--------|
| Home | GET /home | GET /api/v1/home | ❌ Missing |
| Profile | GET /profile | GET /api/v1/profile | ❌ Missing |
| Update Profile | PATCH /profile | PATCH /api/v1/profile | ❌ Missing |
| Pets List | GET /pets | GET /api/v1/pets | ❌ Missing |
| Pet Detail | GET /pets/{pet} | GET /api/v1/pets/{pet} | ❌ Missing |
| Create Pet | POST /pets | POST /api/v1/pets | ❌ Missing |
| Update Pet | PUT /pets/{pet} | PUT /api/v1/pets/{pet} | ❌ Missing |
| Delete Pet | DELETE /pets/{pet} | DELETE /api/v1/pets/{pet} | ❌ Missing |
| Appointments | GET /appointments | GET /api/v1/appointments | ❌ Missing |

---

## Route Mapping: Doctor

| Feature | Web Route | API Route | Status |
|---------|-----------|-----------|--------|
| Dashboard | GET /doctor/dashboard | GET /api/v1/doctor/dashboard | ❌ Missing |
| Schedules List | GET /doctor/schedules | GET /api/v1/doctor/schedules | ❌ Missing |
| Create Schedule | POST /doctor/schedules | POST /api/v1/doctor/schedules | ❌ Missing |
| Delete Schedule | DELETE /doctor/schedules/{id} | DELETE /api/v1/doctor/schedules/{id} | ❌ Missing |
| Appointments | GET /doctor/appointments | GET /api/v1/doctor/appointments | ❌ Missing |
| Update Appointment | PATCH /doctor/appointments/{id} | PATCH /api/v1/doctor/appointments/{id} | ❌ Missing |

---

## Route Mapping: Admin

| Feature | Web Route | API Route | Status |
|---------|-----------|-----------|--------|
| Dashboard | GET /admin/dashboard | GET /api/v1/admin/dashboard | ❌ Missing |
| User Management | GET /admin/users | GET /api/v1/admin/users | ❌ Missing |
| Update User | PUT /admin/users/{user} | PUT /api/v1/admin/users/{user} | ❌ Missing |
| Report Management | GET /admin/reports | GET /api/v1/admin/reports | ❌ Missing |
| Update Report | PUT /admin/reports/{report} | PUT /api/v1/admin/reports/{report} | ❌ Missing |
| Shelter Management | GET /admin/shelters | GET /api/v1/admin/shelters | ❌ Missing |
| Approve Shelter | PATCH /admin/shelters/{id}/approve | PATCH /api/v1/admin/shelters/{id}/approve | ❌ Missing |
| Doctor Management | GET /admin/doctors | GET /api/v1/admin/doctors | ❌ Missing |
| Approve Doctor | PATCH /admin/doctors/{id}/approve | PATCH /api/v1/admin/doctors/{id}/approve | ❌ Missing |

---

## Implementation Plan

### Phase 1: Auth APIs (Week 1-2) - ✅ Kotlin Implementation Complete
- [x] POST /api/v1/auth/register
- [x] POST /api/v1/auth/login
- [x] POST /api/v1/auth/logout
- [x] GET /api/v1/auth/me
- [x] POST /api/v1/auth/email/verify
- [x] POST /api/v1/auth/email/resend
- [x] GET /api/v1/auth/email/status
- [x] POST /api/v1/auth/password/forgot
- [x] POST /api/v1/auth/password/reset
- [x] POST /api/v1/auth/refresh
- [x] POST /api/v1/auth/revoke

### Phase 2: User APIs (Week 2-3)
- [ ] GET /api/v1/home
- [ ] GET/PATCH /api/v1/profile
- [ ] GET/POST /api/v1/pets
- [ ] GET/PUT/DELETE /api/v1/pets/{id}
- [ ] GET /api/v1/appointments

### Phase 3: Doctor APIs (Week 3)
- [ ] GET /api/v1/doctor/dashboard
- [ ] GET/POST /api/v1/doctor/schedules
- [ ] DELETE /api/v1/doctor/schedules/{id}
- [ ] GET/PATCH /api/v1/doctor/appointments

### Phase 4: Admin APIs (Week 3-4)
- [ ] GET /api/v1/admin/dashboard
- [ ] GET /api/v1/admin/users
- [ ] PUT /api/v1/admin/users/{id}
- [ ] GET /api/v1/admin/reports
- [ ] PUT /api/v1/admin/reports/{id}
- [ ] GET/PATCH /api/v1/admin/shelters

### Phase 5: BFF Layer (Week 4+)
- Create internal API calls from Blade controllers
- Web routes consume same API logic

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

## Notes

- Token: JWT (Kotlin/Spring Boot implementation) - Migrated from Laravel Sanctum
- Mobile: Bearer token
- Error handling: Consistent JSON with RFC 7807 format
- Security: Rate limiting, account lockout, password strength validation

## Last Updated
May 16, 2026 - Phase 1 (Auth APIs) complete in Kotlin, updated route mapping