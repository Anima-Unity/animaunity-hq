# adr-002.1 - Kotlin Spring Boot Migration

## Status: Accepted

## Tanggal: 2026-05-07

## Decision Maker: Ozi

---

## Context

Project AnimaUnityHQ migrasi dari Laravel ke Kotlin Spring Boot karena:

1. **Type Safety** - Kotlin provide compile-time type safety
2. **Performance** - JVM-based apps generally lebih performant
3. **Enterprise Scalability** - Spring Boot ecosystem sangat mature untuk enterprise
4. **Mobile-first API** - Lebih natural integration dengan React Native

---

## Decision

**Full Rewrite Backend ke Kotlin Spring Boot:**

1. Setup project baru `apps/backend-kotlin/`
2. Spring Boot 3.x (latest stable)
3. Spring Security + JWT untuk authentication
4. Spring Data JPA + PostgreSQL
5. Gradle sebagai build tool

---

## Alternative Considered

### Alternative 1: Keep Laravel ❌
- **Pros:** Established, fast development, good PHP ecosystem
- **Cons:** Type safety issues, performance limitations

### Alternative 2: Node.js/Express ❌
- **Pros:** JavaScript everywhere, good for real-time
- **Cons:** Type safety issues, less enterprise-ready

### Alternative 3: Go ❌
- **Pros:** High performance, compiled
- **Cons:** Learning curve, less enterprise ecosystem

### Alternative 4: Kotlin Spring Boot ✅ CHOSEN
- **Pros:** Type safety, enterprise scalability, JVM performance
- **Cons:** Learning curve untuk tim

---

## Implementation Details

### Project Structure
```
apps/backend-kotlin/
├── src/main/kotlin/com/animaunity/animaunity/
│   ├── AnimaUnityApplication.kt
│   ├── config/          # Security, CORS, etc
│   ├── controller/    # REST endpoints
│   ├── service/        # Business logic
│   ├── repository/    # JPA repositories
│   ├── model/         # JPA entities
│   ├── dto/           # Request/Response DTOs
│   └── exception/    # Exception handling
├── build.gradle.kts
├── settings.gradle.kts
└── gradlew
```

### Dependencies (Kotlin/Spring Boot)
- Spring Boot 3.x
- Spring Security
- Spring Data JPA
- PostgreSQL Driver
- JWT (jjwt)
- Kotlin reflect
- Spring Mail (SMTP)

---

## Implemented Features (May 17, 2026)

### Auth APIs (Complete)
- ✅ POST /auth/register
- ✅ POST /auth/login
- ✅ POST /auth/logout
- ✅ GET /auth/me
- ✅ POST /auth/email/verify
- ✅ POST /auth/email/resend
- ✅ GET /auth/email/status
- ✅ POST /auth/password/forgot
- ✅ POST /auth/password/reset
- ✅ POST /auth/refresh
- ✅ POST /auth/revoke

### Security Features
- ✅ Password Strength Validation (PR #34)
- ✅ Account Lockout (5 attempts → 15 min lockout) (PR #34)
- ✅ Rate Limiting (60 req/min per IP) (PR #35)
- ✅ Email Verification (PR #32)
- ✅ Password Reset Flow (PR #36)
- ✅ Refresh Token Rotation (PR #38)
- ✅ **NEW: Refresh token returned on register/login** (May 17, 2026)

### Database Migrations
- ✅ V1__init_users.sql
- ✅ V2__create_email_verification_tokens.sql
- ✅ V3__add_security_fields.sql
- ✅ V4__create_password_reset_tokens.sql (idempotent)

---

## Consequences

### Positive
- Type safety - compile-time error detection
- Performance - JVM-based, generally faster
- Enterprise-ready - mature ecosystem
- Better mobile API consistency
- Comprehensive security features

### Negative
- Initial development lebih lama
- Learning curve untuk tim
- Two backends running parallel during transition

---

**Author:** Delix
**Accepted by:** Ozi
**Last Updated:** 2026-05-17 - Added JWT fix (PR #42), refresh token in response