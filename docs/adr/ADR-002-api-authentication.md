# ADR-002 — API Authentication Strategy

## Status
**Superseded by ADR-002-Kotlin-Migration** - JWT implementation

## Context
Need to determine a secure authentication strategy for REST API that meets enterprise standards. Originally planned with Laravel Sanctum, now migrated to JWT with Kotlin/Spring Boot.

## Previous Decision (Laravel - Deprecated)
Laravel Sanctum with Bearer token for authentication.

## Current Decision (Kotlin - Active)
Using JWT (JSON Web Token) with HMAC-SHA256 for authentication.

## Implementation Details
- **Token Type:** JWT (Bearer)
- **Algorithm:** HMAC-SHA256
- **Access Token Expiration:** 1 hour (3600000ms)
- **Refresh Token:** 7 days with rotation
- **Library:** jjwt (Java)

## Consequences
- ✅ Stateless and scalable
- ✅ Compatible with React Native
- ✅ Easy token revocation
- ✅ Automatic token expiration for security
- ✅ Refresh token rotation implemented (PR #38)
- ✅ Account lockout after 5 failed attempts (PR #34)
- ✅ Rate limiting 60 req/min per IP (PR #35)

## Related PRs
- #32 - Email Verification
- #34 - Password Strength + Account Lockout
- #35 - Rate Limiting
- #36 - Password Reset Flow
- #38 - Refresh Token Rotation

## Date
May 2026

## Last Updated
May 16, 2026 - Updated after Laravel → Kotlin migration, added related PRs