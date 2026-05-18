# ADR-008: MFA (2FA) Authentication

> **Status:** `Accepted` · **Date:** 2026-05-19 · **Project:** Anima Unity Backend

---

## Context

Anima Unity perlu support Two-Factor Authentication (2FA) untuk keamanan tambahan user account. Fitur ini wajib untuk compliance dan security best practices.

## Decision

Mengimplementasikan MFA menggunakan **TOTP (Time-based One-Time Password)** yang kompatibel dengan Google Authenticator dan aplikasi TOTP lainnya.

### Stack
- **Library:** `dev.samstevens.totp:totp:1.7.1`
- **Storage:** PostgreSQL table `mfa_tokens`
- **Setup:** QR Code URL (otpauth://totp/)

## Implementation

### New Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/auth/mfa/setup` | Generate MFA secret & QR code |
| POST | `/api/v1/auth/mfa/verify` | Verify code & enable MFA |
| GET | `/api/v1/auth/mfa/status` | Get MFA status |
| POST | `/api/v1/auth/mfa/disable` | Disable MFA |

### Database Schema

```sql
CREATE TABLE mfa_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    secret VARCHAR(255) NOT NULL,
    enabled BOOLEAN DEFAULT FALSE,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP
);
```

### Login Flow with MFA

```json
// POST /api/v1/auth/login (tanpa MFA)
{
  "email": "user@example.com",
  "password": "Password123!"
}

// Response
{
  "token": "eyJ...",
  "refresh_token": "..."
}

// POST /api/v1/auth/login (dengan MFA enabled)
{
  "email": "user@example.com",
  "password": "Password123!",
  "mfa_code": "123456"
}
```

### OpenAPI Annotations (per ADR-007)

```kotlin
@Tag(name = "MFA (2FA)", description = "Two-factor authentication management")
@RestController
@RequestMapping("/api/v1/auth/mfa")

@Operation(summary = "Setup MFA", description = "Generate MFA secret...")
@ApiResponses(value = [
    ApiResponse(responseCode = "200"),
    ApiResponse(responseCode = "401"),
    ApiResponse(responseCode = "500")
])
```

## Files Modified

| File | Change |
|------|--------|
| `MfaController.kt` | New controller |
| `MfaService.kt` | New service |
| `MfaToken.kt` | New entity |
| `MfaTokenRepository.kt` | New repository |
| `MfaDto.kt` | New DTOs |
| `AuthService.kt` | Add MFA check di login |
| `AuthDto.kt` | Add mfa_code ke LoginRequest |
| `SecurityConfig.kt` | Add MFA endpoint security |
| `PasswordEncoderConfig.kt` | New config |
| `V5__create_mfa_tokens.sql` | Migration |

## Testing

- [x] MFA Setup returns secret & qr_code_url
- [x] MFA Status returns enabled/verified
- [x] Login with MFA code works
- [x] Login without MFA code when enabled returns error
- [x] compileKotlin: SUCCESS

## Consequences

### ✅ Positive
- Keamanan user account meningkat
- Kompatibel dengan Google Authenticator
- QR code untuk easy setup
- MFA optional - tidak wajib

### ⚠️ Considerations
- User wajib punya authenticator app
- Must keep backup codes

## References

- PR: https://github.com/Anima-Unity/animaunity-hq/pull/45
- TOTP Library: https://github.com/samtools/commons-codec
- Google Authenticator: https://github.com/google/google-authenticator

---

**Last Updated:** 2026-05-19