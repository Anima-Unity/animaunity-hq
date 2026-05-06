# ADR 002 — API Authentication Strategy

**Date:** 2026-05-06
**Status:** Accepted

## Context

Perlu menentukan strategi authentication untuk REST API yang aman dan符合 enterprise standards.

## Decision

Menggunakan **Laravel Sanctum** dengan Bearer token untuk authentication.

### Stack:
- **Auth Driver:** Laravel Sanctum
- **Token Type:** Personal Access Token
- **Scope:** Full API access

## Alasan

1. **Laravel Sanctum** — Ringan, tidak perlu separate auth service
2. **Stateless** — Cocok untuk mobile app (React Native)
3. **Same-site cookies** — Bisa juga untuk web jika perlu
4. **Industry proven** — Sudah tested by Laravel community
5. **Simple migration** — Dari token-based ke OAuth jika needed

## Alternative Considered

| Alternative | Alasan Ditolak |
|-------------|----------------|
| JWT (tymon/jwt-auth) | Perlu manual token refresh, lebih kompleks |
| OAuth2/Passport | Overkill untuk internal API |
| Session-based | Tidak cocok untuk mobile |

## Consequences

- ✅ Stateless, scalable
- ✅ Compatible dengan React Native
- ✅ Easy to revoke tokens
- ⚠️ Token tidak expires (bisa di-revoke manual)
- ⚠️Perlu implementasi refresh token jika needed

## References

- [Laravel Sanctum Documentation](https://laravel.com/docs/sanctum)
- [API Auth best practices](https://laravel.com/docs/authentication#authentication Quickstart)