# adr-011: OAuth2 / Social Login

> **Status:** `Accepted` · **Date:** 2026-05-19 · **Project:** Anima Unity Backend

---

## Context

Anima Unity perlu support login dengan social providers (Google, Apple) untuk meningkatkan user experience dan conversion.

## Decision

Mengimplementasikan OAuth2/Social Login menggunakan Spring Security OAuth2 Client.

### Providers
- **Google** - Menggunakan Google OAuth2
- **Apple** - Menggunakan Sign in with Apple

## Implementation

### Dependencies
```kotlin
implementation("org.springframework.boot:spring-boot-starter-oauth2-client")
```

### New Components

| Component | Description |
|-----------|-------------|
| OAuth2Dto.kt | DTOs for OAuth2 requests/responses |
| OAuth2Service.kt | Service for OAuth2 login processing |
| OAuth2Controller.kt | REST endpoints |

### Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/auth/oauth2/login` | OAuth2 login |
| GET | `/api/v1/auth/oauth2/url/{provider}` | Get OAuth2 URL |

### OpenAPI Grouping (per ADR-007)

```kotlin
@Bean
fun oauth2Api(): GroupedOpenApi = GroupedOpenApi.builder()
    .group("oauth2")
    .displayName("🔗 OAuth2 / Social Login")
    .pathsToMatch("/api/v1/auth/oauth2/**")
    .build()
```

## Current Status

**Foundation Only** - Full OAuth2 redirect flow requires:
1. Google Cloud Console - OAuth2 credentials setup
2. Apple Developer Program - Sign in with Apple setup
3. Redirect URI configuration
4. Client secrets in environment variables

## Files Added

| File | Change |
|------|--------|
| OAuth2Controller.kt | New controller |
| OAuth2Service.kt | New service |
| OAuth2Dto.kt | New DTOs |
| build.gradle.kts | Added oauth2-client |

## Testing

- [x] compileKotlin: SUCCESS
- [ ] Full OAuth2 flow - pending credentials setup

## References

- PR: https://github.com/Anima-Unity/animaunity-hq/pull/51
- Spring Security OAuth2: https://docs.spring.io/spring-security/reference/servlet/oauth2/login/index.html

---

**Last Updated:** 2026-05-19