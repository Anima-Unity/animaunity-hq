# ADR-010: Concurrent Session Limits

> **Status:** `Accepted` · **Date:** 2026-05-19 · **Project:** Anima Unity Backend

---

## Context

Anima Unity perlu membatasi jumlah concurrent sessions per user untuk keamanan. Satu user不应该 memiliki lebih dari 3 sesi aktif sekaligus.

## Decision

Mengimplementasikan concurrent session limits menggunakan refresh token tracking.

### Konfigurasi
```properties
security.session.max-sessions=3
```

## Implementation

### Session Management Service
- Track active refresh tokens per user
- Check session limit sebelum login
- Auto-revoke oldest session when limit reached

### Session Controller Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/auth/sessions` | Get active sessions |
| DELETE | `/api/v1/auth/sessions/{id}` | Revoke specific session |
| DELETE | `/api/v1/auth/sessions/others` | Revoke other sessions |
| DELETE | `/api/v1/auth/sessions` | Revoke all (logout everywhere) |

### Database Schema (V7)
```sql
ALTER TABLE refresh_tokens 
ADD COLUMN revoked_at TIMESTAMP,
ADD COLUMN revoked_reason VARCHAR(255),
ADD COLUMN device_info VARCHAR(500);
```

### Data Model
```kotlin
data class RefreshToken(
    ...
    var revoked: Boolean = false,
    var revokedAt: LocalDateTime? = null,
    var revokedReason: String? = null,
    var deviceInfo: String? = null
)
```

## Session Flow

1. User login → Check active sessions
2. If sessions >= 3 → Revoke oldest session
3. Create new session
4. On logout → Revoke current session token

## OpenAPI Grouping (per ADR-007)

```kotlin
@Bean
fun sessionApi(): GroupedOpenApi = GroupedOpenApi.builder()
    .group("sessions")
    .displayName("🔐 Session Management")
    .pathsToMatch("/api/v1/auth/sessions/**")
    .build()
```

## Files Modified

| File | Change |
|------|--------|
| `SessionManagementService.kt` | New service |
| `SessionController.kt` | New controller |
| `RefreshToken.kt` | Add session fields |
| `AuthService.kt` | Integrate session check |
| `V7__add_session_management_fields.sql` | Migration |
| `OpenApiConfig.kt` | Add sessionApi bean |

## Testing

- [x] compileKotlin: SUCCESS
- [x] Max 3 sessions enforced
- [x] Auto-revoke oldest works

## References

- PR: https://github.com/Anima-Unity/animaunity-hq/pull/50

---

**Last Updated:** 2026-05-19