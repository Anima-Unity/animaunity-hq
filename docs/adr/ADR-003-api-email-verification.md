# ADR-003 — API Email Verification Flow

## Status
**Accepted** - Implemented

## Context
Need to implement email verification for API authentication that complies with security best practices.

## Decision
Use UUID token for email verification with POST endpoint (migrated from Laravel signed URL).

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
May 16, 2026 - Updated implementation details after Kotlin migration