# AUTH Security Test Suite

| Attribute | Value |
|---|---|
| Document type | Authentication and Authorization Security Test Plan |
| Scope | Authentication, MFA, OAuth2, tokens, sessions, rate limiting, information disclosure |
| Related specification | [AUTH_API_TEST_SPEC.md](./AUTH_API_TEST_SPEC.md) |
| Related test matrix | [AUTH_TEST_MATRIX.md](./AUTH_TEST_MATRIX.md) |
| Test case count | 24 |
| Initial execution status | Not Implemented |
| Classification | Security regression, vulnerability verification, abuse resistance |

## 1. Purpose

This document defines security-focused tests for the AnimaUnity authentication system. It supplements the functional test specification and matrix with explicit security objectives, attack procedures, expected security properties, and implementation evidence.

The suite is intended to:
- Detect authentication and authorization bypasses.
- Verify MFA enrollment, verification, and recovery protections.
- Verify ownership enforcement for tokens and sessions.
- Evaluate token entropy, confidentiality, expiration, and replay resistance.
- Verify rate limiting and resistance to client-IP spoofing.
- Detect sensitive information disclosure through logs and API responses.
- Verify that security failures do not silently produce successful outcomes.

A source-code observation is a reason to create a test, not proof that an exploit has been demonstrated. Runtime confirmation is required before classifying a suspected issue as an exploitable vulnerability.

## 2. Security test principles

1. Execute security tests only against isolated development or test environments.
2. Use synthetic accounts, generated credentials, and disposable tokens.
3. Never use production credentials, production tokens, or real users' personal information.
4. Verify HTTP responses and persistent database state.
5. Verify that failed operations do not partially mutate security-sensitive state.
6. Record sanitized request/response evidence; never store live secrets or OTP values in test reports.
7. Use deterministic clocks, controlled concurrency, and injected failures where possible.
8. Do not weaken production security configuration to make a test pass.
9. Mark tests requiring infrastructure or configuration not available in the test environment as Blocked, not Passed.
10. A test marked Not Implemented has not been executed and provides no assurance.

## 3. Severity definitions

| Severity | Meaning | Release handling |
|---|---|---|
| P0 | Critical account takeover, authentication bypass, or direct compromise of protected accounts | Release blocker |
| P1 | High-impact authorization, MFA, token, session, or abuse-control weakness | Must be resolved or explicitly risk-accepted |
| P2 | Security hardening, information disclosure, or defense-in-depth weakness | Track and remediate according to risk |
| P3 | Low-impact security hygiene or observability weakness | Planned remediation |

Severity is the initial assessment for the test objective. Final severity must be based on demonstrated impact, exploitability, exposure, and deployment configuration.

## 4. Test status definitions

| Status | Meaning |
|---|---|
| Not Implemented | Automated or manual test has not been implemented |
| Implemented | Test exists but has not completed execution |
| Passed | Test executed and expected security behavior was observed |
| Failed | Test executed and demonstrated a security defect |
| Blocked | Execution is prevented by missing infrastructure, fixture, or configuration |
| Needs Review | Result requires security or product-owner assessment |
| Not Applicable | Test is formally excluded with documented justification |

## 5. Common security fixtures

Prepare isolated fixtures as needed:

- User A and User B: separate verified accounts.
- User C: account with MFA enabled.
- User D: account with a locked or deactivated state.
- Valid, expired, revoked, and consumed access/refresh tokens.
- Active sessions with known ownership and creation timestamps.
- MFA secret and valid/invalid TOTP codes.
- Email-verification and password-reset tokens.
- MFA recovery OTPs.
- A controllable SMTP test server.
- A test log collector capable of inspecting application stdout/stderr.
- A multi-instance test deployment when testing distributed rate limiting.
- A test reverse proxy with explicitly configured trusted proxy addresses.

Never copy actual secret values into evidence or reports.

## 6. Security test cases

### 6.1 MFA enrollment and recovery

#### AUTH-SEC-001 — MFA re-enrollment must not silently replace an existing factor

| Field | Definition |
|---|---|
| Severity | P0 |
| Type | Authentication factor replacement / account takeover |
| Evidence | `MfaService.generateMfaSecret()` calls `deleteByUserId(userId)` before creating a new MFA secret. |
| Preconditions | User C has enabled MFA and possesses the original authenticator. |
| Procedure | Authenticate as User C; attempt to initialize MFA again without providing the existing TOTP; inspect the persisted MFA record and test both old and newly generated secrets. |
| Expected result | Existing MFA protection must not be silently replaced. Re-enrollment must require an explicitly authorized recovery or re-authentication flow. A failed attempt must preserve the original active factor. |
| Status | Not Implemented |

#### AUTH-SEC-002 — MFA recovery OTP must be cryptographically unpredictable

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Weak random number generation |
| Evidence | `MfaService.generateOtp()` uses `kotlin.random.Random.nextInt()` to generate a six-digit OTP. |
| Preconditions | Ability to request MFA recovery in an isolated environment. |
| Procedure | Generate multiple recovery OTPs using controlled test execution; inspect the generation implementation and verify the use of a cryptographically secure random source. |
| Expected result | OTP generation must use a cryptographically secure random generator. Statistical sampling alone must not be treated as proof of cryptographic security. |
| Status | Not Implemented |

#### AUTH-SEC-003 — MFA recovery must resist brute-force attempts

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | OTP brute force |
| Evidence | `MfaService.verifyMfaResetOtp()` validates the OTP and its expiration. The inspected `RateLimitFilter` applies stricter limits only to login, registration, and email resend paths. |
| Preconditions | User C has MFA enabled and a valid recovery request. |
| Procedure | Submit repeated invalid OTPs within the recovery validity window; inspect rate-limit behavior, attempt counters, token state, and account state. |
| Expected result | Attempts must be bounded per account and source, with appropriate throttling or temporary lockout. Invalid attempts must not disable MFA or consume another user's recovery token. |
| Status | Not Implemented |

#### AUTH-SEC-004 — MFA recovery must be bound to the requesting account

| Field | Definition |
|---|---|
| Severity | P0 |
| Type | Cross-account authorization |
| Evidence | `MfaService.verifyMfaResetOtp()` checks both `resetToken.userId` and the requested user's ID. |
| Preconditions | User A and User B have separate MFA recovery records. |
| Procedure | Request recovery for User A; submit User A's OTP with User B's email; inspect both MFA records and token states. |
| Expected result | Cross-account recovery must fail. Neither account's MFA state may be changed, and the token must not be usable against another account. |
| Status | Not Implemented |

#### AUTH-SEC-005 — MFA recovery OTP must be single-use and expire

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | OTP replay / expiration |
| Evidence | Recovery tokens are assigned a ten-minute expiry and `used` is set during successful verification. |
| Preconditions | A valid recovery OTP for User C. |
| Procedure | Submit the OTP successfully, then replay it. Separately test an expired OTP and concurrent submissions of the same OTP. |
| Expected result | An OTP must be accepted at most once, must be rejected after expiration, and concurrent submissions must not both complete successfully. |
| Status | Not Implemented |

### 6.2 OAuth2 and authentication controls

#### AUTH-SEC-006 — OAuth2 login must enforce the account session limit

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Session policy bypass |
| Evidence | `OAuth2Service.processOAuth2Login()` generates a refresh token but the inspected flow does not call `SessionManagementService.canCreateSession()`. |
| Preconditions | An OAuth-linked account already has the configured maximum number of active sessions. |
| Procedure | Authenticate through Google OAuth2 repeatedly while the account is at its session limit; inspect active refresh-token records. |
| Expected result | OAuth2 authentication must enforce the same session policy as password login. The number of active sessions must not exceed the configured limit. |
| Status | Not Implemented |

#### AUTH-SEC-007 — OAuth2 must reject invalid, expired, and wrong-audience ID tokens

| Field | Definition |
|---|---|
| Severity | P0 |
| Type | Federated authentication bypass |
| Evidence | `OAuth2Service` verifies Google ID tokens using a configured audience. |
| Preconditions | Test Google client ID and controlled valid/invalid ID-token fixtures. |
| Procedure | Submit malformed, expired, altered-signature, wrong-issuer, and wrong-audience ID tokens. |
| Expected result | Only valid Google ID tokens issued for the configured audience may authenticate. Invalid tokens must never create a session or issue application tokens. |
| Status | Not Implemented |

#### AUTH-SEC-008 — OAuth2 must not bypass MFA

| Field | Definition |
|---|---|
| Severity | P0 |
| Type | MFA bypass |
| Evidence | `OAuth2Service` checks MFA status and requires a valid MFA code when MFA is enabled. |
| Preconditions | An existing Google-linked account has MFA enabled. |
| Procedure | Authenticate using a valid Google ID token with no MFA code, an invalid code, and a valid code. |
| Expected result | Missing or invalid MFA must not issue access or refresh tokens. A valid MFA code may complete authentication. |
| Status | Not Implemented |

#### AUTH-SEC-009 — Deactivated and locked accounts must not authenticate through OAuth2

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Account-state bypass |
| Evidence | `OAuth2Service` checks `deletedAt` and `lockedUntil` before issuing tokens. |
| Preconditions | Separate OAuth-linked accounts in deactivated, locked, and active states. |
| Procedure | Attempt OAuth2 login for each account state and inspect token issuance and session persistence. |
| Expected result | Deactivated and currently locked accounts must not receive application tokens or new sessions. |
| Status | Not Implemented |

### 6.3 Session and token authorization

#### AUTH-SEC-010 — Revoking another user's session must be rejected

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Cross-account session authorization |
| Evidence | `SessionManagementService.revokeSession()` checks that the session's `userId` matches the authenticated user. |
| Preconditions | User A and User B each have at least one active session. |
| Procedure | Authenticate as User A and submit User B's session UUID to `DELETE /api/v1/auth/sessions/{sessionId}`. |
| Expected result | The operation must fail without changing User B's session state. User A's other sessions must remain unaffected. |
| Status | Not Implemented |

#### AUTH-SEC-011 — Revoke-other-sessions must preserve the current session

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Session revocation correctness |
| Evidence | `SessionController.revokeOtherSessions()` passes `UUID.randomUUID()` as the current session ID to `revokeOtherSessions()`. |
| Preconditions | One user has multiple active sessions, including the session used for the request. |
| Procedure | Call `DELETE /api/v1/auth/sessions/others`; inspect every session's revoked state and retry an authenticated request using the original access token. |
| Expected result | Only other sessions must be revoked. The current session must remain active according to the endpoint contract. |
| Status | Not Implemented |

#### AUTH-SEC-012 — Session management endpoints must require authentication

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Authentication enforcement |
| Evidence | `SecurityConfig` marks `/api/v1/auth/sessions/**` as authenticated. |
| Preconditions | No access token, malformed token, expired token, and valid token fixtures. |
| Procedure | Call session listing, individual revocation, revoke-others, and revoke-all endpoints with each authentication state. |
| Expected result | Missing, malformed, or expired credentials must not access protected session operations. Valid credentials may access only their own sessions. |
| Status | Not Implemented |

#### AUTH-SEC-013 — Refresh token ownership and rotation must be enforced

| Field | Definition |
|---|---|
| Severity | P0 |
| Type | Token theft / cross-account token use |
| Evidence | `RefreshTokenService` performs token lookup, expiration/revocation checks, rotation, and token revocation. |
| Preconditions | User A and User B have distinct refresh tokens. |
| Procedure | Attempt cross-account token use, replay a rotated token, use revoked and expired tokens, and submit concurrent refresh requests with the same token. |
| Expected result | Tokens must only authorize their associated user. A consumed token must not be reusable. Concurrent requests must not both successfully consume the same token. |
| Status | Not Implemented |

#### AUTH-SEC-014 — Refresh-token revocation must enforce ownership

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Cross-account token revocation |
| Evidence | `RefreshTokenService.revokeToken()` performs token lookup; ownership enforcement must be confirmed through the complete controller/service path. |
| Preconditions | User A and User B have distinct active refresh tokens. |
| Procedure | Authenticate as User A and attempt to revoke User B's refresh token; inspect the token's persisted state and subsequent refresh behavior. |
| Expected result | A user must not be able to revoke another user's token. Unauthorized attempts must not mutate the target token. |
| Status | Not Implemented |

#### AUTH-SEC-015 — Password reset must invalidate existing sessions according to policy

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Persistent unauthorized access |
| Evidence | Password reset and refresh-token revocation behavior must be verified together. |
| Preconditions | User A has multiple active sessions and a valid password-reset token. |
| Procedure | Reset the password; attempt to use previously issued refresh tokens and existing access tokens. |
| Expected result | Existing sessions and refresh tokens must be invalidated according to the documented password-reset security policy. The expected access-token behavior must be explicitly defined and tested. |
| Status | Not Implemented |

### 6.4 Token entropy and sensitive information

#### AUTH-SEC-016 — Email verification tokens must use cryptographically secure randomness

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Weak token generation |
| Evidence | `EmailVerificationService.generateSecureToken()` uses `kotlin.random.Random.nextInt()` to select token characters. |
| Preconditions | Ability to generate email verification tokens in an isolated environment. |
| Procedure | Inspect the token-generation implementation and verify that the generator is cryptographically secure. Confirm token length and character-space requirements. |
| Expected result | Verification tokens must be generated using a cryptographically secure random source with sufficient entropy. |
| Status | Not Implemented |

#### AUTH-SEC-017 — Password reset tokens must use cryptographically secure randomness

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Weak recovery token generation |
| Evidence | `PasswordResetService.generateSecureToken()` uses `kotlin.random.Random.nextInt()` to generate a six-digit value. |
| Preconditions | Ability to request password recovery in a test environment. |
| Procedure | Inspect the generator, verify its cryptographic source, token lifetime, attempt limits, and account binding. |
| Expected result | Recovery credentials must use cryptographically secure randomness and sufficient entropy for the intended validity period and attempt policy. |
| Status | Not Implemented |

#### AUTH-SEC-018 — Refresh tokens must use cryptographically secure randomness

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Session credential prediction |
| Evidence | `RefreshTokenService.generateSecureToken()` imports and uses `kotlin.random.Random`. |
| Preconditions | Ability to generate refresh tokens in a test environment. |
| Procedure | Inspect the token generator and verify cryptographic randomness, token length, and uniqueness constraints. |
| Expected result | Refresh tokens must be generated using a cryptographically secure random source and must not be practically predictable. |
| Status | Not Implemented |

#### AUTH-SEC-019 — Authentication secrets must never appear in application logs

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Credential disclosure |
| Evidence | `EmailVerificationService`, `PasswordResetService`, and `MfaService` print verification tokens, reset tokens, and recovery OTPs to stdout. |
| Preconditions | Isolated environment with access to captured application logs. |
| Procedure | Trigger registration, email verification resend, password reset, and MFA recovery. Search captured stdout/stderr and application logs for tokens, OTPs, verification URLs, passwords, and authorization headers. |
| Expected result | No usable authentication secret or complete credential-bearing URL may appear in logs. Logging must redact sensitive values in both success and failure paths. |
| Status | Not Implemented |

#### AUTH-SEC-020 — Authentication responses must not disclose sensitive internal details

| Field | Definition |
|---|---|
| Severity | P2 |
| Type | Information disclosure |
| Evidence | OAuth2 error handling includes exception messages; other authentication services also expose error paths that require response review. |
| Preconditions | Test environment with controlled invalid inputs and injected dependency failures. |
| Procedure | Trigger invalid credentials, invalid tokens, OAuth2 verification errors, repository errors, and SMTP failures. Inspect response bodies and headers. |
| Expected result | Responses must not expose stack traces, internal exception details, secrets, token values, database details, or infrastructure configuration. |
| Status | Not Implemented |

### 6.5 Rate limiting and network trust

#### AUTH-SEC-021 — Sensitive authentication endpoints must have appropriate rate limits

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Brute force / automated abuse |
| Evidence | `RateLimitFilter.AUTH_PATHS` contains login, register, and email resend. Other sensitive endpoints use the general API limit in the inspected filter. |
| Preconditions | Rate limiting enabled in the test environment. |
| Procedure | Exercise login, registration, email check, password forgot/reset/verify, MFA verify/reset, email verification, and OAuth2 endpoints above their intended thresholds. |
| Expected result | Every abuse-sensitive endpoint must have an explicit and appropriate rate-limit policy. Rejected requests must return the documented throttling response and must not perform protected mutations. |
| Status | Not Implemented |

#### AUTH-SEC-022 — Client IP headers must not be trusted from arbitrary clients

| Field | Definition |
|---|---|
| Severity | P1 |
| Type | Rate-limit identity spoofing |
| Evidence | `RateLimitFilter.getClientIp()` and `AuthService.getClientIp()` directly use the first `X-Forwarded-For` value when present. |
| Preconditions | Test deployment with a known proxy topology and controlled direct-client access. |
| Procedure | Send requests with forged `X-Forwarded-For` values, multiple comma-separated addresses, empty values, and requests through trusted and untrusted proxy paths. |
| Expected result | Forwarded client identity must only be accepted from configured trusted proxies. Arbitrary clients must not be able to evade rate limits or forge audit IP addresses. |
| Status | Not Implemented |

#### AUTH-SEC-023 — Rate limiting must remain effective across application instances

| Field | Definition |
|---|---|
| Severity | P2 |
| Type | Distributed rate-limit bypass |
| Evidence | `RateLimitService` stores request counters in an in-memory `ConcurrentHashMap`. |
| Preconditions | Two or more application instances behind the same test load balancer. |
| Procedure | Distribute requests from the same client identity across instances and compare aggregate request counts with the configured limit. |
| Expected result | The effective rate limit must not be multiplied by the number of application instances. Production deployment must use shared rate-limit state or an explicitly accepted equivalent policy. |
| Status | Not Implemented |

### 6.6 WebSocket and failure handling

#### AUTH-SEC-024 — Administrative audit WebSocket must enforce authentication and authorization

| Field | Definition |
|---|---|
| Severity | P0 |
| Type | Administrative data exposure |
| Evidence | `SecurityConfig` explicitly permits `/ws/admin/audit/**` without authentication. |
| Preconditions | Test WebSocket endpoint and synthetic audit events. |
| Procedure | Attempt connection without credentials, with an invalid token, with a normal user token, and with an authorized administrator token. Attempt to subscribe to and receive administrative audit events. |
| Expected result | Only explicitly authorized administrators may access administrative audit data or privileged messages. A public handshake rule must not result in unrestricted administrative data access. |
| Status | Not Implemented |

## 7. Cross-cutting execution requirements

For every security test, capture the following evidence where applicable:

- Test ID and execution timestamp.
- Application build or commit identifier.
- Environment and relevant security configuration.
- Sanitized request method, path, and authentication state.
- HTTP status and sanitized response body.
- Relevant database state before and after execution.
- Relevant application log observations.
- Expected result and actual result.
- Test implementation reference.
- Defect or issue reference.
- Reviewer and verification date.

Never include actual passwords, bearer tokens, refresh tokens, OTPs, MFA secrets, or complete recovery URLs in committed test reports.

## 8. Confirmed implementation observations

The following observations were visible in the inspected source code when this document was prepared. They are implementation evidence and should be rechecked against the current branch before remediation decisions.

| ID | Observation | Source |
|---|---|---|
| OBS-001 | MFA enrollment deletes the existing MFA record before generating a replacement secret. | `features/auth/service/MfaService.kt` |
| OBS-002 | MFA recovery OTP generation uses `kotlin.random.Random`. | `features/auth/service/MfaService.kt` |
| OBS-003 | Password-reset token generation uses `kotlin.random.Random` and produces six digits. | `features/auth/service/PasswordResetService.kt` |
| OBS-004 | Email-verification token generation uses `kotlin.random.Random`. | `features/auth/service/EmailVerificationService.kt` |
| OBS-005 | Refresh-token generation uses `kotlin.random.Random`. | `features/auth/service/RefreshTokenService.kt` |
| OBS-006 | Email verification, password reset, and MFA recovery print sensitive token material to stdout. | Corresponding auth service files |
| OBS-007 | OAuth2 login issues a refresh token without an observed session-cap check in the inspected method. | `features/auth/service/OAuth2Service.kt` |
| OBS-008 | Revoke-other-sessions passes a random UUID instead of a resolved current session ID. | `features/user/controller/SessionController.kt` |
| OBS-009 | Rate-limit client IP resolution directly trusts the first `X-Forwarded-For` value. | `config/RateLimitFilter.kt`, `features/auth/service/AuthService.kt` |
| OBS-010 | Rate-limit counters are stored in an in-memory `ConcurrentHashMap`. | `service/RateLimitService.kt` |
| OBS-011 | The strict authentication path list contains login, registration, and email resend. | `config/RateLimitFilter.kt` |
| OBS-012 | `/ws/admin/audit/**` is configured as `permitAll`. | `config/SecurityConfig.kt` |
| OBS-013 | Session-specific revocation service checks session ownership. | `features/user/service/SessionManagementService.kt` |

These observations do not replace runtime tests. In particular, a WebSocket route being permitted at the HTTP security layer does not alone establish whether message-level authorization is also missing.

## 9. Risks requiring runtime or configuration verification

The following behaviors must not be classified as confirmed vulnerabilities until their complete execution paths and deployment settings have been examined:

1. Whether MFA recovery attempts have additional throttling outside the inspected filter.
2. Whether OAuth2 session creation is constrained by another interceptor or persistence-level policy.
3. Whether refresh-token ownership is enforced by the complete controller and service path.
4. Whether password reset revokes all refresh tokens and invalidates existing access tokens.
5. Whether WebSocket subscriptions and messages enforce role-based authorization independently of handshake authorization.
6. Whether trusted-proxy configuration exists outside the inspected request filters.
7. Whether rate limiting is intentionally per-instance in the current deployment topology.
8. Whether SMTP failure responses reveal account existence or create inconsistent recovery state.
9. Whether token consumption and refresh rotation are atomic under concurrent requests.
10. Whether access tokens remain usable after account-level session revocation, logout, or password reset.

## 10. Exit criteria

The security suite may be considered complete for a release candidate only when:

- All applicable P0 and P1 tests have been implemented and executed.
- No unresolved P0 security failure remains.
- P1 failures are fixed or have documented, approved risk acceptance.
- Cross-account access tests verify database state, not only response codes.
- MFA, token, and session lifecycle tests include replay and concurrency cases.
- Sensitive logging tests cover success and failure paths.
- Rate-limit tests cover the actual deployment topology.
- All blocked or not-applicable tests have documented reasons.
- Test evidence references the exact application commit tested.
- Security findings have traceable remediation and regression coverage.

## 11. Change history

| Version | Change |
|---|---|
| 1.0 | Initial security test suite based on AUTH API specification and inspected implementation |
