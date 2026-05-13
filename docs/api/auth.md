# Anima Unity — API Reference

> **Last Updated:** 13 Mei 2026
> **Status:** Kotlin/Spring Boot ready. Semua Auth endpoints working di local (Ozi's machine).
> **Base URL:** `http://localhost:8080/api/v1`

**Base URL:** 
- Kotlin: `http://localhost:8080/api/v1`
- Laravel: deprecated (sedang di-migrate ke Kotlin)

Selalu sertakan header berikut di setiap request:
```
Content-Type: application/json
Accept: application/json
```

---

## Authentication

API menggunakan **Laravel Sanctum** dengan Bearer token. Token didapat dari endpoint `/login` atau `/register`.

```
Authorization: Bearer {token}
```

---

## Auth Endpoints

### POST `/register`

Daftar akun baru. Tidak membutuhkan token.

**Request Body**
```json
{
  "name": "Test User",
  "email": "user@mail.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

**Response `201`**
```json
{
  "message": "Registration successful",
  "token": "1|3BBVVV632jWQQE414Lyf...",
  "user": {
    "id": "019df2ae-ad46-735d-...",
    "name": "Test User",
    "email": "user@mail.com",
    "role": "user"
  }
}
```

**Response `422`** — Validasi gagal
```json
{
  "message": "The email has already been taken.",
  "errors": {
    "email": ["The email has already been taken."]
  }
}
```

---

### POST `/login`

Login dan dapatkan Bearer token. Tidak membutuhkan token.

**Request Body**
```json
{
  "email": "user@mail.com",
  "password": "password123"
}
```

**Response `200`**
```json
{
  "message": "Login successful",
  "token": "2|EAvVOrT7wUQc6QvW2Ilc...",
  "user": {
    "id": "019df2ae-ad46-735d-...",
    "name": "Test User",
    "email": "user@mail.com",
    "role": "user"
  }
}
```

**Response `422`** — Kredensial salah
```json
{
  "message": "These credentials do not match our records.",
  "errors": {
    "email": ["These credentials do not match our records."]
  }
}
```

---

### GET `/me`

Ambil data user yang sedang login. **Butuh token.**

**Headers**
```
Authorization: Bearer {token}
```

**Response `200`**
```json
{
  "user": {
    "id": "019df2ae-ad46-735d-...",
    "name": "Test User",
    "email": "user@mail.com",
    "role": "user",
    "email_verified_at": null,
    "created_at": "2026-05-04T11:10:27.000000Z"
  }
}
```

**Response `401`** — Token tidak valid
```json
{
  "message": "Unauthenticated."
}
```

---

### POST `/logout`

Revoke token saat ini. **Butuh token.**

**Headers**
```
Authorization: Bearer {token}
```

**Response `200`**
```json
{
  "message": "Logged out successfully"
}
```

**Response `401`** — Token sudah tidak valid
```json
{
  "message": "Unauthenticated."
}
```

---

### GET `/verify-email/{id}/{hash}` (DEPRECATED - gunakan frontend redirect)

Verifikasi email via signed URL. Tidak butuh token (menggunakan signed URL).

> **Catatan:** Endpoint iniDipanggil dari frontend setelah redirect dari link email.
> Link yang dikirim ke email sudah signed otomatis oleh Laravel.

**Response `200`** — Berhasil verifikasi
```json
{
  "success": true,
  "message": "Email berhasil diverifikasi",
  "data": {
    "user": {
      "id": "019df2ae-ad46-735d-...",
      "name": "Test User",
      "email": "user@mail.com",
      "email_verified_at": "2026-05-06T01:30:00+00:00",
      "role": "user",
      "created_at": "2026-05-04T11:10:27+00:00"
    }
  }
}
```

**Response `200`** — Sudah terverifikasi sebelumnya
```json
{
  "success": true,
  "message": "Email sudah terverifikasi sebelumnya",
  "data": {
    "user": { ... }
  }
}
```

**Response `422`** — Link tidak valid
```json
{
  "success": false,
  "message": "Invalid verification link",
  "errors": {
    "verification": ["Link verifikasi tidak valid atau sudah expired"]
  }
}
```

---

### POST `/verify-email`

Verifikasi email via POST (alternatif tanpa signed URL). Tidak butuh token.

**Request Body**
```json
{
  "id": "019df2ae-ad46-735d-...",
  "hash": "a1b2c3d4e5f6..."
}
```

**Response `200`** — Berhasil verifikasi
```json
{
  "success": true,
  "message": "Email berhasil diverifikasi",
  "data": {
    "user": {
      "id": "019df2ae-ad46-735d-...",
      "name": "Test User",
      "email": "user@mail.com",
      "email_verified_at": "2026-05-06T01:30:00+00:00",
      "role": "user",
      "created_at": "2026-05-04T11:10:27+00:00"
    }
  }
}
```

---

### POST `/verification-status`

Cek status verifikasi email user (public, tidak perlu token). Menggunakan POST untuk menghindari konflik dengan Folio.

**Request Body** (pilih salah satu)
```json
{
  "user_id": "019df2ae-ad46-735d-..."
}
```
atau
```json
{
  "email": "user@mail.com"
}
```

**Response `200`**
```json
{
  "success": true,
  "message": "Status verifikasi email",
  "data": {
    "id": "019df2ae-ad46-735d-...",
    "email": "user@mail.com",
    "is_verified": true,
    "verified_at": "2026-05-06T01:30:00+00:00"
  }
}
```

**Response `404`** — User tidak ditemukan
```json
{
  "success": false,
  "message": "User tidak ditemukan",
  "errors": {
    "user": ["User dengan ID atau email tersebut tidak ditemukan"]
  }
}
```

---

### GET `/verification-notice`

Ambil info status verifikasi untuk user yang sedang login. **Butuh token.**

**Headers**
```
Authorization: Bearer {token}
```

**Response `200`** — Belum terverifikasi
```json
{
  "success": true,
  "message": "Status verifikasi email",
  "data": {
    "user": {
      "id": "019df2ae-ad46-735d-...",
      "name": "Test User",
      "email": "user@mail.com",
      "email_verified_at": null,
      "role": "user",
      "created_at": "2026-05-04T11:10:27+00:00"
    },
    "needs_verification": true
  }
}
```

**Response `200`** — Sudah terverifikasi
```json
{
  "success": true,
  "message": "Status verifikasi email",
  "data": {
    "user": { ... },
    "needs_verification": false
  }
}
```

---

### POST `/verification-resend`

Kirim ulang email verifikasi. **Butuh token.**

**Headers**
```
Authorization: Bearer {token}
```

**Response `200`** — Berhasil dikirim
```json
{
  "success": true,
  "message": "Email verifikasi telah dikirim ulang",
  "data": {
    "expires_in": 3600
  }
}
```

**Response `422`** — Email sudah terverifikasi
```json
{
  "success": false,
  "message": "Email already verified",
  "errors": {
    "email": ["Email Anda sudah terverifikasi"]
  }
}
```

---

---

## Health Check

### GET `/health`

Public endpoint (no auth required).

**Response `200` (OK):**
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2026-05-13T15:03:00Z"
}
```

**Response `503` (Degraded):**
```json
{
  "status": "degraded",
  "database": "disconnected",
  "timestamp": "2026-05-13T15:03:00Z",
  "error": "Connection refused"
}
```

---

## Status

| Domain    | Status      |
|-----------|-------------|
| Auth      | ✅ Live     |
| Health    | ✅ Live     |
| Shelter   | 🔜 Coming soon |
| Vet       | 🔜 Coming soon |
| Report    | 🔜 Coming soon |
| Community | 🔜 Coming soon |
