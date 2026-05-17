# ADR-003 — API Email Verification Flow

## Status
**Accepted** - Implemented

## Context
Need to implement email verification for API authentication that complies with security best practices. Implemented in Kotlin/Spring Boot (migrated from Laravel).

## Implementation (Kotlin/Spring Boot)
- **Token:** 64-character random string
- **Expiry:** 60 minutes
- **Token Storage:** PostgreSQL table `email_verification_tokens`
- **Email Sending:** SMTP via Spring Mail (Mailtrap for development)

## Endpoints
| Method | Endpoint | Auth Required |
|--------|----------|---------------|
| POST | `/api/v1/auth/email/verify` | No |
| POST | `/api/v1/auth/email/resend` | No |
| GET | `/api/v1/auth/email/status` | Yes (JWT) |

## Response Format
Success:
```json
{
  "data": { "verified": true },
  "meta": { "timestamp": "2026-05-17T12:00:00", "version": "1.0" }
}
```

Error (RFC 7807):
```json
{
  "type": "https://animaunity.com/errors/invalid-token",
  "title": "Invalid Token",
  "status": 422,
  "detail": "Token expired or already used",
  "instance": "/api/v1/auth/email/verify"
}
```

## Related PRs
- #32 - Email Verification Implementation
- #33 - SMTP Configuration

## Consequences
- ✅ Secure with random token
- ✅ Flexible — POST endpoint
- ✅ Public status check without auth
- ✅ Email sending implemented via SMTP
- ✅ Rate limiting already in place (PR #35)

## Date
May 2026

## Last Updated
May 17, 2026 - Updated implementation details after Kotlin migration