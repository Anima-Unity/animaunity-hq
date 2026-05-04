# Anima Unity — API Reference

Base URL: `http://localhost:8000/api/v1`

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

## Status

| Domain    | Status      |
|-----------|-------------|
| Auth      | ✅ Live     |
| Shelter   | 🔜 Coming soon |
| Vet       | 🔜 Coming soon |
| Report    | 🔜 Coming soon |
| Community | 🔜 Coming soon |
