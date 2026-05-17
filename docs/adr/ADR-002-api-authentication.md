# ADR-002 — API Authentication Strategy

## Status
**Accepted** - JWT Implementation Active

## Context
Need a secure authentication strategy for REST API that meets enterprise standards. Migrated from Laravel Sanctum to JWT with Kotlin/Spring Boot.

## Tech Stack (Current)
- **Token Type:** JWT (Bearer)
- **Algorithm:** HMAC-SHA256
- **Access Token Expiration:** 1 hour (3600000ms)
- **Refresh Token:** 7 days with rotation
- **Library:** jjwt (Java)

## Previous (Deprecated)
Laravel Sanctum with Bearer token

## Implementation Details
- Access token returned in `/auth/register` and `/auth/login` response
- Refresh token also returned in same response (May 17, 2026 update)
- Refresh token rotation with max 5 tokens per user

## Endpoints
| Method | Endpoint | Auth Required |
|--------|----------|---------------|
| POST | `/api/v1/auth/register` | No |
| POST | `/api/v1/auth/login` | No |
| POST | `/api/v1/auth/refresh` | No |
| POST | `/api/v1/auth/revoke` | No |
| GET | `/api/v1/auth/me` | Yes (JWT) |

## Related PRs
- #32 - Email Verification
- #34 - Password Strength + Account Lockout
- #35 - Rate Limiting
- #36 - Password Reset Flow
- #38 - Refresh Token Rotation
- #40 - Refresh token in register/login response

## Consequences
- ✅ Stateless and scalable
- ✅ Compatible with React Native
- ✅ Automatic token expiration for security
- ✅ Refresh token rotation implemented
- ✅ Account lockout after 5 failed attempts
- ✅ Rate limiting 60 req/min per IP

## Date
May 2026

## Last Updated
May 17, 2026 - Updated after Laravel → Kotlin migration, added JWT fix (PR #42)