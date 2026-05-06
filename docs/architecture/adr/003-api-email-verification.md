# ADR 003 — API Email Verification Flow

**Date:** 2026-05-06
**Status:** Accepted

## Context

Perlu mengimplementasikan email verification untuk API authentication yang comply dengan security best practices.

## Decision

Menggunakan **signed URL** untuk verifikasi email dengan fallback ke **POST endpoint**.

### Implementation:
1. **Signed URL** (`GET /api/v1/verify-email/{id}/{hash}`) — dari Laravel's signed route
2. **POST Verification** (`POST /api/v1/verify-email`) — alternative tanpa signed URL
3. **Status Check** (`POST /api/v1/verification-status`) — public, cek status verifikasi

## Alasan

1. **Signed URL** — Aman, tidak perlu token, automatically expired
2. **POST fallback** — Untuk frontend yang tidak support signed URL
3. **POST status** — Menghindari konflik dengan Laravel Folio (route conflict)
4. **UUID user ID** — Compatible dengan Laravel 11's UUID primary key

## Alternative Considered

| Alternative | Alasan Ditolak |
|-------------|----------------|
| JWT verification token | Perlu extra token management |
| OTP via API | Kurang user-friendly |
| Only signed URL | Tidak semua frontend support |

## Consequences

- ✅ Secure dengan signed URL
- ✅ Flexible — signed URL + POST fallback
- ✅ Public status check tanpa auth
- ⚠️ Email sending belum diimplementasi (TODO)
- ⚠️ Rate limiting perlu ditambahkan untuk production

## References

- [Laravel Email Verification](https://laravel.com/docs/verification)
- [Signed URLs](https://laravel.com/docs/urls#signed-urls)