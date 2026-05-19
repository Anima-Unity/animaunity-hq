# Security Best Practices - AnimaUnity

> **Last Updated:** 14 Mei 2026
> **Status:** In Progress

## Overview

Dokumen ini menjelaskan security measures yang diimplementasikan dan yang akan diimplementasikan untuk AnimaUnity backend.

---

## Implemented ✅

### 1. Password Hashing
- **Algo:** BCrypt
- **Work factor:** 10 (default Spring Security)
- **Status:** ✅ Done

### 2. JWT Authentication
- **Algo:** HMAC-SHA256
- **Expiration:** 1 hour (3600000ms)
- **Status:** ✅ Done

### 3. Email Verification
- **Token:** 64-char random string
- **Expiry:** 60 menit
- **Status:** ✅ Done

### 4. SMTP Configuration
- **Development:** Mailtrap
- **Status:** ✅ Done

---

## In Progress 🚧

### 1. Rate Limiting
- **Target:** 60 requests/minute per IP
- **Implementation:** Custom filter with in-memory storage
- **Status:** ✅ Done (PR #35)

### 2. Account Lockout
- **Max attempts:** 5
- **Lockout duration:** 15 menit
- **Status:** ✅ Done

### 3. Password Strength Validation
- **Min length:** 8 chars
- **Requirements:** Uppercase, lowercase, number, special char
- **Status:** ✅ Done

---

## Planned 📋

### 4. Password Reset Flow
- **Token:** One-time use, 15 min expiry
- **Endpoints:**
  - POST `/auth/password/forgot` - Request reset link
  - POST `/auth/password/reset` - Reset password
- **Status:** ✅ Done (PR #36)

### 5. Refresh Token Rotation
- **Lifetime:** 7 days
- **Rotation:** New token per request
- **Status:** ✅ Done (PR #44)

### 6. MFA (2FA)
- **Method:** TOTP (Google Authenticator compatible)
- **Status:** ✅ Done (PR #45)

### 7. Audit Logging
- **Events:** Login, logout, password change, email verification
- **Storage:** Database table
- **Status:** 🔜 Planned

### 8. Concurrent Session Limits
- **Max sessions:** 3 per user
- **Status:** 🔜 Planned

### 9. OAuth2/Social Login
- **Providers:** Google, Apple
- **Status:** ✅ Done (PR #51)

---

## Environment Variables

### Required for Production
```bash
# Database
DB_URL=postgresql://...
DB_USER=...
DB_PASSWORD=...

# JWT
JWT_SECRET=<256-bit-secret>

# SMTP
MAIL_HOST=smtp.provider.com
MAIL_PORT=587
MAIL_USERNAME=...
MAIL_PASSWORD=...

# App
FRONTEND_URL=https://animaunity.com
```

---

## Security Headers

Implemented in SecurityConfig:
- ✅ X-Content-Type-Options: nosniff
- ✅ X-Frame-Options: DENY
- ✅ X-XSS-Protection
- ✅ Strict-Transport-Security

---

## Future Enhancements

See [GitHub Issues](https://github.com/Anima-Unity/animaunity-hq/issues) for tracking.

---

## References

- OWASP Top 10: https://owasp.org/www-project-top-ten/
- Spring Security Reference: https://docs.spring.io/spring-security/reference/