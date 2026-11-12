# Security Architecture & Status — AnimaUnity

> **Last reviewed:** 11 November 2026
> **Scope:** Repository-level review of the Spring Boot backend implementation and its configuration.
> **Status:** Security hardening required.
>
> This document describes observed implementation, not a certification or completed penetration test. The presence of a class, endpoint, or configuration property does not by itself establish that a security control is effective in production.

---

## 1. Purpose and Audit Boundaries

This document records the security mechanisms currently visible in the AnimaUnity backend, their limitations, and areas requiring further verification.

The review covered selected implementation files, including:

- Spring Security configuration and JWT authentication.
- Password encoding and account lockout.
- Rate limiting.
- Refresh-token handling and session management.
- MFA and MFA recovery.
- Audit logging and WebSocket delivery.
- Encryption utilities.
- Application configuration for development, staging, production, and tests.

This was a source-code review based on inspected files. It did not include:

- A complete review of every backend service and dependency.
- Runtime testing or penetration testing.
- Infrastructure, reverse-proxy, DNS, firewall, or production deployment verification.
- Database access-control and backup verification.
- A complete review of email verification, password-reset, OAuth2, and every token lifecycle.
- Confirmation that production secrets are correctly provisioned or rotated.

Treat unverified areas as unknown, not as secure.

## 2. Current Security Status

| Area | Observed status | Notes |
|---|---|---|
| Password hashing | Implemented | Uses Spring BCrypt encoder with its default configuration |
| JWT authentication | Implemented | Signed tokens, default access-token lifetime of one hour |
| Account lockout | Implemented | Five failed password attempts trigger a 15-minute lockout |
| Rate limiting | Partially implemented | In-memory fixed-window counter; proxy and concurrency limitations |
| Refresh-token rotation | Implemented, hardening required | Token generation uses Kotlin `Random`; revocation and replay handling need further review |
| MFA / TOTP | Partially implemented | Random generation and recovery-flow weaknesses observed |
| Password reset | Needs verification | Controller inspected; service implementation not fully reviewed |
| Email verification | Needs verification | Related components exist; complete token lifecycle not audited |
| OAuth2 | Needs verification | Related components exist; provider and callback security not fully audited |
| Session management | Partially implemented | Session limit and refresh-token limit are separate mechanisms |
| Audit logging | Implemented, hardening required | Database and Redis event publishing exist; WebSocket access control is missing |
| Data encryption | Implemented, hardening required | AES-GCM v2 with legacy AES/ECB decryption compatibility |
| Distributed rate limiting | Not implemented in inspected code | Current limiter uses process-local memory |
| WebSocket authorization | Not implemented in inspected handler | Audit events are broadcast without an observed role check |

## 3. Implemented Security Mechanisms

### 3.1 Password Hashing

The backend configures `BCryptPasswordEncoder()`.

- Passwords are hashed before persistence.
- The encoder is created without an explicit strength argument.
- Do not treat the framework default as a separately verified security policy.

**Recommended follow-up**
- Set and document the intended BCrypt strength explicitly.
- Review password policy and validation against the actual registration and password-change flows.
- Verify password hashes are never exposed through API responses or logs.

### 3.2 JWT Authentication

The inspected implementation:

- Signs JWTs using a key derived from the configured `JWT_SECRET`.
- Includes user ID, email, and role claims.
- Uses a default access-token lifetime of 3,600,000 milliseconds.
- Parses signed claims and validates token expiration.
- Loads the user during authentication and rejects missing or deleted accounts.

The inspected code does not show a check against refresh-token revocation or a server-side access-token denylist during JWT authentication.

The signing algorithm should not be documented as a fixed HMAC variant without verifying the effective algorithm selected for the configured key.

**Recommended follow-up**
- Enforce and document an explicit signing algorithm and minimum key requirements.
- Define access-token revocation behavior for logout, account disablement, and security-sensitive changes.
- Review key rotation and token invalidation procedures.

### 3.3 Account Lockout

The inspected login flow:

- Tracks failed password attempts.
- Locks an account after five failed attempts.
- Uses a 15-minute lockout period.
- Resets failed-attempt counters after a successful password check.

This is an account-level control. It should be complemented by robust IP/client-level throttling and monitoring.

### 3.4 Refresh Tokens

The inspected service:

- Uses a default refresh-token lifetime of seven days.
- Issues a replacement refresh token when refreshing an access token.
- Revokes the previous token during rotation.
- Limits stored refresh tokens through a separate cleanup mechanism.

**Limitations observed**
- Token generation uses `kotlin.random.Random`, not a cryptographically secure random generator.
- The inspected implementation stores the raw refresh-token value.
- No complete token-family reuse detection or replay response was observed.
- The inspected refresh path does not visibly reject a user based on account deletion status.
- Refresh-token cleanup and session management use different limits.

Refresh-token rotation exists, but its overall security properties have not been fully verified.

### 3.5 MFA / TOTP

The backend includes TOTP enrollment, verification, status, disablement, and email-based recovery endpoints.

**Limitations observed**
- MFA secret generation uses Kotlin's ordinary random selection.
- Recovery OTP generation uses `kotlin.random.Random`.
- Recovery OTP and email information are written to application logs.
- Email delivery failures are swallowed by the inspected recovery flow, which can produce a success response even when delivery fails.
- No effective failed-attempt throttling was observed in the inspected recovery verification method.

**Recommended follow-up**
- Use a cryptographically secure random generator for MFA secrets and recovery codes.
- Remove OTPs, secrets, and unnecessary personal information from logs.
- Add attempt limits and abuse protection to recovery endpoints.
- Review recovery identity verification, token invalidation, and notification behavior.
- Ensure recovery responses do not disclose whether an account exists.

### 3.6 Password Reset and Email Verification

The password-reset controller returns a generic response for forgot-password requests, which helps reduce account enumeration.

However, the underlying `PasswordResetService` was not fully reviewed. Token generation, expiry, one-time use, invalidation, and password-change side effects therefore remain unverified.

Email-verification components exist, but their complete token lifecycle was not audited.

Do not interpret controller or service presence as proof that either flow is fully secure.

### 3.7 Session Management

The inspected session-management service has a default maximum of three sessions per user and can revoke the oldest session when the limit is reached.

The login flow calls `canCreateSession()`, but that method returns `true`. The service's session-creation behavior and refresh-token cleanup are separate mechanisms.

The refresh-token service has a separate maximum of five tokens. This difference should be reconciled into one clearly defined session and token policy.

### 3.8 Audit Logging

The backend records authentication-related events, including login, failed login, logout, registration, password changes, password reset, email verification, and MFA changes.

The inspected implementation persists audit records and publishes events through Redis.

**Critical access-control finding**

The inspected audit WebSocket handler:

- Accepts connections without checking authentication or administrator role.
- Adds connected sessions to a shared collection.
- Broadcasts received audit events to all connected sessions.

The WebSocket endpoint is also permitted by the inspected Spring Security path rules, and the WebSocket configuration uses wildcard allowed origins.

This means application-level authorization was not observed on the audit event stream. Audit records may contain sensitive user and security information.

**Required follow-up**
- Require authenticated administrator authorization during the WebSocket handshake or connection establishment.
- Authorize every subscription and event delivery.
- Restrict allowed origins to trusted application origins.
- Avoid broadcasting sensitive audit payloads to unauthorized sessions.
- Add tests proving that unauthenticated and non-admin clients cannot receive audit events.

### 3.9 Data Encryption

The inspected `CryptoUtils` implementation uses:

- AES/GCM/NoPadding for the v2 ciphertext format.
- A 12-byte nonce.
- A 128-bit authentication tag.
- SHA-256 derivation from the configured secret to produce the AES key.

It also retains legacy AES/ECB/PKCS5Padding decryption for ciphertext without the v2 prefix.

**Recommended follow-up**
- Ensure `CRYPTO_KEY` is a high-entropy secret and is stored outside source control.
- Plan migration away from legacy ECB ciphertext.
- Define key rotation and data re-encryption procedures.
- Verify nonce uniqueness and authenticated-decryption failure handling.

A 32-character secret is not automatically guaranteed to have sufficient entropy.

## 4. Rate Limiting

The inspected `RateLimitFilter` applies different limits:

- Authentication-related paths such as login, registration, and email resend: five requests per minute.
- Other paths: 60 requests per minute.
- The filter returns HTTP 429 when the limit is exceeded.
- Rate-limit response headers are added.

**Limitations observed**

1. Counters are held in a process-local `ConcurrentHashMap`.
2. The fixed-window counter operations are not atomic as a complete consume/reset operation.
3. Expired client entries are not visibly cleaned up.
4. The first `X-Forwarded-For` value is trusted without an observed trusted-proxy boundary.
5. Configuration properties for burst capacity and public-endpoint-only behavior were not used in the inspected filter.

Redis is configured for cache and audit-event publishing, but the inspected rate limiter does not use Redis.

**Recommended follow-up**
- Use a shared limiter for multi-instance deployments.
- Make counter updates atomic.
- Define trusted proxy handling and reject untrusted forwarded headers.
- Add bounded storage and cleanup.
- Align documented properties with actual filter behavior.
- Test limits across multiple application instances.

## 5. CORS and WebSocket Configuration

The inspected CORS configuration uses wildcard origin patterns together with credentials enabled, and permits broad methods and headers.

The WebSocket configuration also uses wildcard allowed origins.

These settings are too permissive for a production application handling authenticated user data.

**Recommended follow-up**
- Configure an explicit allowlist of trusted production origins.
- Restrict methods and headers to those required by the application.
- Review credentialed cross-origin behavior.
- Apply the same origin policy to WebSocket connections.
- Verify behavior through the actual deployed proxy and browser environment.

## 6. Environment and Secret Configuration

The application uses environment-backed configuration for sensitive production values.

The inspected production profile requires values including:

| Variable | Purpose |
|---|---|
| `DB_PASSWORD` | Database credentials |
| `REDIS_PASSWORD` | Redis credentials |
| `JWT_SECRET` | JWT signing secret |
| `CRYPTO_KEY` | Application encryption secret |
| `MAIL_PASSWORD` | SMTP credentials |
| `S3_ACCESS_KEY` | Object-storage access key |
| `S3_SECRET_KEY` | Object-storage secret key |

Other configuration includes `DB_URL`, `DB_USER`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, and `SERVER_PORT`.

The development profile contains fallback JWT and encryption secrets. These are development conveniences and must never be reused in production.

**Operational requirements**
- Supply production secrets through a secret manager or protected deployment environment.
- Never commit real credentials or production `.env` files.
- Rotate credentials after suspected exposure.
- Keep development, staging, and production credentials separate.
- Verify actual deployment configuration rather than relying only on property declarations.

The inspected production profile disables Springdoc and exposes only actuator health information, with health details hidden. Staging has a broader documentation and actuator exposure; ensure staging is not publicly accessible without appropriate controls.

## 7. Prioritized Security Work

### Critical

1. Secure the audit WebSocket with administrator authentication and authorization.
2. Prevent unauthorized clients from receiving audit events.
3. Remove sensitive MFA recovery data from logs.

### High

1. Replace ordinary Kotlin random generation for refresh tokens, MFA secrets, and recovery OTPs with a cryptographically secure generator.
2. Restrict CORS and WebSocket origins.
3. Harden forwarded-IP handling and rate-limit storage.
4. Add abuse protection to MFA recovery endpoints.
5. Review refresh-token storage, revocation, and replay detection.

### Medium

1. Reconcile session limits and refresh-token limits.
2. Define JWT revocation and key-rotation policies.
3. Complete password-reset and email-verification service reviews.
4. Review OAuth2 callback and account-linking behavior.
5. Plan migration away from legacy AES/ECB ciphertext.
6. Verify production and staging deployment controls.

## 8. Verification Checklist

The following items require explicit verification before security readiness can be claimed:

- [ ] Unauthenticated WebSocket clients cannot connect to or receive audit events.
- [ ] Non-admin users cannot subscribe to administrative audit events.
- [ ] CORS only permits approved origins.
- [ ] WebSocket origins are restricted.
- [ ] Refresh tokens use cryptographically secure generation.
- [ ] Refresh-token values are protected at rest.
- [ ] Refresh-token reuse and revocation behavior are tested.
- [ ] MFA secrets and recovery OTPs use secure randomness.
- [ ] MFA recovery attempts are throttled.
- [ ] Sensitive OTPs and credentials do not appear in logs.
- [ ] Rate limiting works across multiple backend instances.
- [ ] Forwarded client IPs are accepted only from trusted proxies.
- [ ] Password-reset and email-verification token lifecycles are reviewed.
- [ ] OAuth2 callback, state, and account-linking flows are reviewed.
- [ ] Production secrets are provisioned and rotated securely.
- [ ] Automated security tests cover authorization boundaries and abuse cases.

No item should be marked complete without implementation or runtime evidence.

## 9. Historical Audit

The report in [security-audit.md](./security-audit.md) is retained as a historical assessment dated 7 May 2026. It describes an earlier Laravel and Expo architecture and must not be used as the current backend security assessment.

## 10. References

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [Spring Security Reference](https://docs.spring.io/spring-security/reference/)
- [JSON Web Token Best Current Practices — RFC 8725](https://www.rfc-editor.org/rfc/rfc8725)
