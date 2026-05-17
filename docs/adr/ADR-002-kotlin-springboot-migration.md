# ADR-002 - Kotlin Spring Boot Migration

## Status: Accepted

## Tanggal: 2026-05-07

## Decision Maker: Ozi

---

## Context

Project AnimaUnityHQ saat ini menggunakan Laravel sebagai backend. Namun setelah evaluasi, tim memutuskan untuk migrasi ke Kotlin Spring Boot karena:

1. **Type Safety** - Kotlin provide compile-time type safety
2. **Performance** - JVM-based apps generally lebih performant
3. **Enterprise Scalability** - Spring Boot ecosystem sangat mature untuk enterprise
4. **Mobile-first API** - Lebih natural integration dengan React Native

---

## Decision

**Full Rewrite Backend ke Kotlin Spring Boot:**

1. Setup project baru `apps/backend-kotlin/`
2. Spring Boot 4.x (latest stable)
3. Spring Security + JWT untuk authentication
4. Spring Data JPA + PostgreSQL
5. Gradle sebagai build tool

---

## Alternative Considered

### Alternative 1: Keep Laravel
- **Pros:** Established, fast development, good PHP ecosystem
- **Cons:** Type safety issues, performance limitations

### Alternative 2: Node.js/Express
- **Pros:** JavaScript everywhere, good for real-time
- **Cons:** Type safety issues, less enterprise-ready

### Alternative 3: Go
- **Pros:** High performance, compiled
- **Cons:** Learning curve, less enterprise ecosystem

### Alternative 4: Kotlin Spring Boot (CHOSEN)
- **Pros:** Type safety, enterprise scalability, JVM performance
- **Cons:** Learning curve untuk PHP developers

---

## Implementation Details

### Project Structure
```
apps/backend-kotlin/
├── src/main/kotlin/com/animaunity/
│   ├── AnimaUnityApplication.kt
│   ├── config/
│   │   ├── SecurityConfig.kt
│   │   ├── JwtConfig.kt
│   │   └── DatabaseConfig.kt
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── model/
│   ├── dto/
│   └── exception/
├── build.gradle.kts
├── settings.gradle.kts
└── gradlew
```

### Dependencies
- Spring Boot 4.x
- Spring Security
- Spring Data JPA
- PostgreSQL Driver
- JWT (jjwt)
- Kotlin reflect

### Migration Strategy
1. Setup project structure terlebih dahulu
2. Implement auth module (JWT)
3. Migrate user/auth entities
4. Migrate API endpoints satu per satu
5. Test parallel dengan Laravel
6. Switch production setelah validated

---

## Consequences

### Positive
- Type safety - compile-time error detection
- Performance - JVM-based, generally faster
- Enterprise-ready - mature ecosystem
- Better mobile API consistency

### Negative
- Initial development lebih lama
- Learning curve untuk tim yang familiar dengan PHP
- Two backends running parallel selama transition

---

## Notes

- Mobile app akan tetap pakai REST API - tidak ada perubahan
- Laravel backend tetap running sampai Kotlin fully validated
- Token-based auth tetap (JWT instead of Sanctum)

## Updated Features (as of May 16, 2026)

### Implemented Security Features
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

**Author:** Delix
**Accepted by:** Ozi
**Last Updated:** 2026-05-17