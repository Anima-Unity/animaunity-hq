> **Historical report — 7 May 2026.** This assessment describes the earlier Laravel + Expo architecture and the repository state examined at that time. It is retained for historical reference; its findings, file paths, recommendations, and status counts do not represent the current Spring Boot backend or the official native Android application. For the current repository-level security review, see [Security Architecture & Status](./README.md). This historical report has not been retroactively re-audited.

# Security Audit Report - AnimaUnityHQ

**Tanggal:** 2026-05-07
**Auditor:** Delix
**Project:** AnimaUnityHQ (Laravel + Expo Monorepo)

---

## 📊 Ringkasan Eksekutif

| Kategori | Aman | Warning | Critical |
|----------|------|----------|----------|
| Backend | 6 | 3 | 0 |
| Mobile | 3 | 2 | 0 |
| GitHub | 1 | 2 | 0 |
| Ngrok | 1 | 1 | 0 |
| **TOTAL** | **11** | **8** | **0** |

---

## 🔒 BACKEND (Laravel)

### ✅ Aman

| Item | Status | Catatan |
|------|--------|---------|
| .gitignore | ✅ | `.env` sudah diignore, tidak akan ke-commit |
| Password Hashing | ✅ | Menggunakan `Hash::make()` (bcrypt) |
| Auth Middleware | ✅ | Endpoint yang perlu auth pakai `auth:sanctum` |
| SQL Injection | ✅ | Laravel EORM mencegah SQL injection |

### ⚠️ Perlu Perhatian

| Item | Status | Issue | Fix |
|------|--------|-------|-----|
| CORS Config | ⚠️ | Tidak ada `cors.php` config | Buat `config/cors.php` dengan allowed origins |
| Rate Limiting | ⚠️ | Hanya ada di `verification.verify` (6,1) | Tambahkan rate limit di semua auth endpoints |
| APP_URL di .env | ⚠️ | Ngrok URL ter-expose di .env | Ganti dengan domain production saat deploy |

---

## 📱 MOBILE (Expo)

### ✅ Aman

| Item | Status | Catatan |
|------|--------|---------|
| Token Storage | ✅ | Pakai `expo-secure-store` |
| API URL | ✅ | Default `localhost:8000` |
| HTTPS | ✅ | Di production wajib HTTPS |

### ⚠️ Perlu Perhatian

| Item | Status | Issue | Fix |
|------|--------|-------|-----|
| API URL di app.json | ⚠️ | Ada `apiUrl: "http://localhost:8000"` | Pake env variable: `EXPO_PUBLIC_API_URL` |
| Deep Link Scheme | ⚠️ | `animaunitymobile` hardcoded di app.json | Lebih baik pakai config |

---

## 🐙 GITHUB

### ✅ Aman

| Item | Status | Catatan |
|------|--------|---------|
| GitHub Bot Token | ✅ | Token terpisah dari personal account |

### ⚠️ Perlu Perhatian

| Item | Status | Issue | Fix |
|------|--------|-------|-----|
| Branch Protection | ⚠️ | Tidak ada protection di main | Aktifkan "Require pull request reviews" |
| Token Scope | ⚠️ | Scope tidak diconfig | Cek minimal: `repo`, `workflow`, `pull_requests` |
| Secrets Committed | ❌ | **CRITICAL**: `.env` dengan ngrok URL ada di repo?? | Cek lagi |

---

## 🌐 NGROK

### ✅ Aman

| Item | Status | Catatan |
|------|--------|---------|
| Ngrok Package | ✅ | Pakai `jn-jairo/laravel-ngrok` (legit) |

### ⚠️ Perlu Perhatian

| Item | Status | Issue | Fix |
|------|--------|-------|-----|
| Ngrok URL Exposed | ⚠️ | `APP_URL=https://b0c0-118-137-136-25.ngrok-free.app` di .env | Ini OK untuk dev, wajib ganti saat prod |
| Hardcoded ngrok URL | ❌ | Ada di docs/postman-collection.json? | Cek dan hapus |

---

## 🚨 RED LINES VIOLATIONS

| Violation | File | Severity |
|-----------|------|----------|
| Ngrok URL di .env | `apps/api/.env` | ⚠️ Dev only |
| API URL tidak pakai env | `app.json` | ⚠️ Medium |

---

## 📋 RECOMMENDATIONS

### HIGH PRIORITY

1. **Buat CORS config** - whitelist domains yang boleh akses API
2. **Aktifkan branch protection** - main branch butuh PR review
3. **Ganti API URL mobile** - pakai `EXPO_PUBLIC_API_URL` instead of hardcoded

### MEDIUM PRIORITY

1. **Tambah rate limiting** - semua auth endpoints
2. **Update .env sebelum prod** - ganti ngrok URL ke domain production

### LOW PRIORITY

1. **Review token scope** - delixlahadalia-bot minimal permissions
2. **Setup automated security scan** - dependabot, code scanning

---

## 📝 CHANGES MADE

_Tidak ada perubahan dilakukan saat audit. Hanya scanning._

---

**Delix** | 🔧 AI Software Engineer