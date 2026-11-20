# AUTH API Test Specification

| Metadata | Value |
|---|---|
| Project | AnimaUnity HQ |
| Module | Authentication API |
| API base path | `/api/v1/auth` |
| Status | Initial specification — pending implementation |
| Branch | `develop` |
| Scope | Positive, negative, security, regression, and boundary tests |

## 1. Purpose

Define the expected behavior and test scenarios for every authentication API
endpoint. This document is the functional test specification; executable tests
belong in the backend test source tree.

The specification distinguishes:
- **Target behavior:** expected secure and correct API behavior.
- **Audit finding:** behavior or risk observed during source inspection.
- **Test status:** must be tracked separately from specification approval.

A test must not encode an existing defect as the expected contract.

## 2. Test principles

1. Every endpoint must have positive and negative coverage.
2. Authentication and authorization must be tested independently.
3. Tests must use isolated test data and must not depend on production services.
4. Tokens, passwords, OTPs, and secrets must never be printed in test logs.
5. Time-dependent tests must use controllable clocks where practical.
6. Security tests must verify both the HTTP response and the resulting database state.
7. Every fixed defect must have a regression test.
8. Tests must be deterministic and safe to run repeatedly.
9. Do not assert implementation details when an observable API contract is sufficient.
10. Never use real user credentials, real email addresses, or production tokens.

## 3. Priority definitions

| Priority | Meaning |
|---|---|
| P0 | Critical security or account-compromise risk; release blocker |
| P1 | High-impact security, authorization, or authentication defect |
| P2 | Important functional, validation, or reliability behavior |
| P3 | Lower-risk edge case, response consistency, or usability behavior |

## 4. Common test fixtures

Prepare isolated fixtures for:

- A verified user with a valid password and no MFA.
- An unverified user.
- A user with MFA enabled and a valid TOTP secret.
- A locked user.
- A deleted user.
- Two independent users for cross-account authorization tests.
- Valid, expired, revoked, and previously consumed refresh tokens.
- Valid, expired, used, and invalid email-verification tokens.
- Valid, expired, used, and invalid password-reset tokens.
- Valid, expired, used, and invalid MFA-reset OTPs.
- Users with zero, one, and maximum active sessions.

All fixture credentials and tokens must be generated specifically for the test.

## 5. Endpoint inventory and scenarios

### 5.1 Registration

**POST** `/register`

Positive:
- AUTH-REG-001: Register with valid email, password, and confirmation.
- AUTH-REG-002: Register with valid boundary-length password.
- AUTH-REG-003: Verify the persisted password is encoded, never plaintext.
- AUTH-REG-004: Verify the new account receives the expected initial verification state.

Negative:
- AUTH-REG-005: Reject malformed email.
- AUTH-REG-006: Reject blank or missing required fields.
- AUTH-REG-007: Reject password below the minimum length.
- AUTH-REG-008: Reject password above the maximum length.
- AUTH-REG-009: Reject password without required character classes.
- AUTH-REG-010: Reject password confirmation mismatch.
- AUTH-REG-011: Reject duplicate email.
- AUTH-REG-012: Reject malformed JSON and invalid content type.

Security:
- AUTH-REG-013: Verify repeated registration is rate-limited.
- AUTH-REG-014: Verify concurrent registration cannot create duplicate accounts.
- AUTH-REG-015: Verify response and logs do not disclose password or password hash.

### 5.2 Login

**POST** `/login`

Positive:
- AUTH-LOGIN-001: Login using valid credentials for a verified account.
- AUTH-LOGIN-002: Verify access token claims and expiration.
- AUTH-LOGIN-003: Verify refresh token is issued and persisted correctly.
- AUTH-LOGIN-004: Login with valid MFA code when MFA is enabled.
- AUTH-LOGIN-005: Verify successful login resets applicable failed-attempt state.

Negative:
- AUTH-LOGIN-006: Reject unknown email.
- AUTH-LOGIN-007: Reject incorrect password.
- AUTH-LOGIN-008: Reject unverified account.
- AUTH-LOGIN-009: Reject deleted account.
- AUTH-LOGIN-010: Reject locked account.
- AUTH-LOGIN-011: Reject missing MFA code when MFA is enabled.
- AUTH-LOGIN-012: Reject invalid MFA code.
- AUTH-LOGIN-013: Reject malformed request and missing fields.
- AUTH-LOGIN-014: Verify lockout behavior after the configured failed-attempt threshold.
- AUTH-LOGIN-015: Verify lockout expires according to the configured duration.

Security:
- AUTH-LOGIN-016: Verify the configured request limit and 429 response.
- AUTH-LOGIN-017: Verify failed login does not issue access or refresh tokens.
- AUTH-LOGIN-018: Verify session limit enforcement and oldest-session policy.
- AUTH-LOGIN-019: Verify credentials and tokens are not exposed in logs.

### 5.3 Current user

**GET** `/me`

Positive:
- AUTH-ME-001: Return the authenticated user's profile.
- AUTH-ME-002: Verify returned identity matches the JWT subject.

Negative:
- AUTH-ME-003: Reject missing access token.
- AUTH-ME-004: Reject malformed, invalid, or expired access token.
- AUTH-ME-005: Reject revoked or otherwise invalidated authentication state where applicable.

Security:
- AUTH-ME-006: Verify one user's token cannot retrieve another user's profile.
- AUTH-ME-007: Verify response does not expose password hashes, MFA secrets, or internal credentials.

### 5.4 Logout

**POST** `/logout`

Positive:
- AUTH-LOGOUT-001: Logout an authenticated user successfully.
- AUTH-LOGOUT-002: Verify the user's refresh tokens are revoked according to the logout contract.
- AUTH-LOGOUT-003: Verify repeated logout is handled safely.

Negative:
- AUTH-LOGOUT-004: Reject unauthenticated logout.
- AUTH-LOGOUT-005: Return a failure response if token revocation fails.

Security:
- AUTH-LOGOUT-006: Verify revoked refresh tokens cannot be used again.
- AUTH-LOGOUT-007: Verify logout does not affect another user's tokens.

### 5.5 Refresh token

**POST** `/refresh`

Positive:
- AUTH-REFRESH-001: Exchange a valid refresh token for a new access token.
- AUTH-REFRESH-002: Verify refresh-token rotation issues a new refresh token.
- AUTH-REFRESH-003: Verify the old refresh token is revoked after rotation.
- AUTH-REFRESH-004: Verify returned user identity matches the token owner.

Negative:
- AUTH-REFRESH-005: Reject unknown refresh token.
- AUTH-REFRESH-006: Reject expired refresh token.
- AUTH-REFRESH-007: Reject revoked refresh token.
- AUTH-REFRESH-008: Reject empty or malformed token.
- AUTH-REFRESH-009: Reject refresh for a deleted or otherwise ineligible account.

Security:
- AUTH-REFRESH-010: Verify old token cannot be reused after rotation.
- AUTH-REFRESH-011: Verify concurrent refresh requests cannot both successfully consume the same token.
- AUTH-REFRESH-012: Verify refresh rotation is atomic.
- AUTH-REFRESH-013: Verify refresh-token limits are enforced consistently with session policy.

### 5.6 Revoke refresh token

**POST** `/revoke`

Positive:
- AUTH-REVOKE-001: Revoke a valid refresh token owned by the authenticated user.
- AUTH-REVOKE-002: Verify the revoked token cannot be refreshed.

Negative:
- AUTH-REVOKE-003: Reject missing or malformed refresh token.
- AUTH-REVOKE-004: Reject unknown or already revoked token.
- AUTH-REVOKE-005: Reject unauthenticated request.

Security:
- AUTH-REVOKE-006: User A must not be able to revoke User B's refresh token.
- AUTH-REVOKE-007: Verify ownership is checked before token mutation.

### 5.7 Email availability check

**GET** `/email/check`

Positive:
- AUTH-EMAIL-CHECK-001: Return the documented result for an existing email.
- AUTH-EMAIL-CHECK-002: Return the correct verification state.

Negative:
- AUTH-EMAIL-CHECK-003: Handle malformed email query.
- AUTH-EMAIL-CHECK-004: Return the documented not-found response for unknown email.

Security:
- AUTH-EMAIL-CHECK-005: Review and test account-enumeration exposure.
- AUTH-EMAIL-CHECK-006: Verify endpoint rate limiting.

### 5.8 Resend email verification

**POST** `/email/resend`

Positive:
- AUTH-EMAIL-RESEND-001: Send verification email for an existing unverified account.
- AUTH-EMAIL-RESEND-002: Replace or invalidate the previous verification token.
- AUTH-EMAIL-RESEND-003: Return the same public response for unknown and known unverified accounts where anti-enumeration is required.

Negative:
- AUTH-EMAIL-RESEND-004: Reject malformed email.
- AUTH-EMAIL-RESEND-005: Reject blank or missing email.
- AUTH-EMAIL-RESEND-006: Handle already-verified account according to the documented contract.
- AUTH-EMAIL-RESEND-007: Report delivery failure accurately without claiming successful delivery.

Security:
- AUTH-EMAIL-RESEND-008: Verify resend rate limit.
- AUTH-EMAIL-RESEND-009: Verify token is sufficiently unpredictable.
- AUTH-EMAIL-RESEND-010: Verify token and verification URL are never logged.

### 5.9 Email verification status

**GET** `/email/status`

Positive:
- AUTH-EMAIL-STATUS-001: Return the documented status for a verified account.
- AUTH-EMAIL-STATUS-002: Return the documented status for an unverified account.
- AUTH-EMAIL-STATUS-003: Handle omitted optional email parameter according to the contract.

Negative:
- AUTH-EMAIL-STATUS-004: Handle malformed email query.
- AUTH-EMAIL-STATUS-005: Handle unknown email consistently.

Security:
- AUTH-EMAIL-STATUS-006: Verify the endpoint does not disclose another user's private account state without an explicit product/security decision.
- AUTH-EMAIL-STATUS-007: Verify response does not expose internal account data.

### 5.10 Verify email using token

**POST** `/email/verify`

Positive:
- AUTH-EMAIL-VERIFY-001: Verify an account using a valid token.
- AUTH-EMAIL-VERIFY-002: Verify account state is persisted.
- AUTH-EMAIL-VERIFY-003: Verify token becomes unusable after successful consumption.

Negative:
- AUTH-EMAIL-VERIFY-004: Reject missing or blank token.
- AUTH-EMAIL-VERIFY-005: Reject invalid token.
- AUTH-EMAIL-VERIFY-006: Reject expired token.
- AUTH-EMAIL-VERIFY-007: Reject previously consumed token.

Security:
- AUTH-EMAIL-VERIFY-008: Verify concurrent requests cannot consume the same token more than once.
- AUTH-EMAIL-VERIFY-009: Verify token is not exposed in logs or error details.

### 5.11 Verify email using link

**GET** `/email/verify-link`

Positive:
- AUTH-EMAIL-LINK-001: Verify a valid token through the browser link.
- AUTH-EMAIL-LINK-002: Return the expected HTML content type and valid page.
- AUTH-EMAIL-LINK-003: Handle successful verification without exposing sensitive data.

Negative:
- AUTH-EMAIL-LINK-004: Handle missing, invalid, expired, and consumed token.
- AUTH-EMAIL-LINK-005: Handle malformed query parameters safely.

Security:
- AUTH-EMAIL-LINK-006: Escape account-controlled values inserted into HTML.
- AUTH-EMAIL-LINK-007: Prevent HTML injection and attribute injection.
- AUTH-EMAIL-LINK-008: Validate or safely encode values inserted into Android intent URLs.
- AUTH-EMAIL-LINK-009: Verify no token or personal data is leaked through error pages.

### 5.12 Password forgot

**POST** `/password/forgot`

Positive:
- AUTH-PASSWORD-FORGOT-001: Request reset for an existing account.
- AUTH-PASSWORD-FORGOT-002: Return a generic response for known and unknown email addresses.
- AUTH-PASSWORD-FORGOT-003: Verify only the intended reset workflow is triggered.

Negative:
- AUTH-PASSWORD-FORGOT-004: Reject malformed email.
- AUTH-PASSWORD-FORGOT-005: Reject blank or missing email.
- AUTH-PASSWORD-FORGOT-006: Handle email delivery failure without falsely reporting delivery success.

Security:
- AUTH-PASSWORD-FORGOT-007: Verify response timing and content do not trivially enumerate accounts.
- AUTH-PASSWORD-FORGOT-008: Verify duplicate service invocation does not send duplicate reset messages.
- AUTH-PASSWORD-FORGOT-009: Verify reset tokens are not logged.
- AUTH-PASSWORD-FORGOT-010: Verify abuse protection and rate limiting.

### 5.13 Verify password-reset token

**POST** `/password/verify`

Positive:
- AUTH-PASSWORD-VERIFY-001: Accept a valid, unused, unexpired token.
- AUTH-PASSWORD-VERIFY-002: Verify token lookup handles the documented normalization rules.

Negative:
- AUTH-PASSWORD-VERIFY-003: Reject blank or missing token.
- AUTH-PASSWORD-VERIFY-004: Reject unknown token.
- AUTH-PASSWORD-VERIFY-005: Reject expired token.
- AUTH-PASSWORD-VERIFY-006: Reject used token.

Security:
- AUTH-PASSWORD-VERIFY-007: Verify token guessing is rate-limited.
- AUTH-PASSWORD-VERIFY-008: Verify token is not exposed in logs or response diagnostics.

### 5.14 Reset password

**POST** `/password/reset`

Positive:
- AUTH-PASSWORD-RESET-001: Reset password with valid token and compliant password.
- AUTH-PASSWORD-RESET-002: Verify new password is encoded.
- AUTH-PASSWORD-RESET-003: Verify token is consumed after successful reset.
- AUTH-PASSWORD-RESET-004: Verify other reset tokens for the account are invalidated.
- AUTH-PASSWORD-RESET-005: Verify the new password can authenticate successfully.

Negative:
- AUTH-PASSWORD-RESET-006: Reject invalid, expired, or used token.
- AUTH-PASSWORD-RESET-007: Reject password confirmation mismatch.
- AUTH-PASSWORD-RESET-008: Reject password below or above allowed length.
- AUTH-PASSWORD-RESET-009: Reject password missing required character classes.
- AUTH-PASSWORD-RESET-010: Reject malformed request.

Security:
- AUTH-PASSWORD-RESET-011: Verify concurrent reset requests cannot consume the same token twice.
- AUTH-PASSWORD-RESET-012: Verify password reset invalidates existing sessions and refresh tokens according to the security policy.
- AUTH-PASSWORD-RESET-013: Verify password and reset token are not logged.
- AUTH-PASSWORD-RESET-014: Verify token guessing and reset attempts are rate-limited.

### 5.15 MFA setup

**POST** `/mfa/setup`

Positive:
- AUTH-MFA-SETUP-001: Authenticated user can initialize MFA setup.
- AUTH-MFA-SETUP-002: Return a valid provisioning URI and setup data.
- AUTH-MFA-SETUP-003: Verify MFA remains disabled until code verification succeeds.
- AUTH-MFA-SETUP-004: Verify setup data belongs only to the authenticated user.

Negative:
- AUTH-MFA-SETUP-005: Reject unauthenticated request.
- AUTH-MFA-SETUP-006: Handle setup generation failure safely.

Security:
- AUTH-MFA-SETUP-007: Repeated setup must not silently replace an already-active MFA secret.
- AUTH-MFA-SETUP-008: Require an appropriate re-authentication or existing-factor verification before replacing active MFA.
- AUTH-MFA-SETUP-009: Never expose another user's MFA secret.
- AUTH-MFA-SETUP-010: Never log MFA secret or provisioning URI.

### 5.16 MFA verification and activation

**POST** `/mfa/verify`

Positive:
- AUTH-MFA-VERIFY-001: Enable MFA using a valid TOTP code.
- AUTH-MFA-VERIFY-002: Verify MFA state is persisted as enabled.
- AUTH-MFA-VERIFY-003: Verify valid time-window behavior according to configured TOTP tolerance.

Negative:
- AUTH-MFA-VERIFY-004: Reject unauthenticated request.
- AUTH-MFA-VERIFY-005: Reject invalid code.
- AUTH-MFA-VERIFY-006: Reject missing or malformed code.
- AUTH-MFA-VERIFY-007: Reject verification when no setup is pending.

Security:
- AUTH-MFA-VERIFY-008: Verify a code cannot be replayed where replay prevention is part of the policy.
- AUTH-MFA-VERIFY-009: Verify brute-force protection and rate limiting.
- AUTH-MFA-VERIFY-010: Verify one user's code cannot affect another user's MFA state.

### 5.17 MFA status

**GET** `/mfa/status`

Positive:
- AUTH-MFA-STATUS-001: Return disabled status for a user without active MFA.
- AUTH-MFA-STATUS-002: Return enabled status for a user with active MFA.
- AUTH-MFA-STATUS-003: Return consistent state after setup, verification, disable, and reset.

Negative:
- AUTH-MFA-STATUS-004: Reject unauthenticated request.

Security:
- AUTH-MFA-STATUS-005: Verify status is scoped to the authenticated user.
- AUTH-MFA-STATUS-006: Verify response never exposes MFA secret or recovery material.

### 5.18 Disable MFA

**POST** `/mfa/disable`

Positive:
- AUTH-MFA-DISABLE-001: Disable MFA using a valid current TOTP code.
- AUTH-MFA-DISABLE-002: Verify MFA state and associated secret are removed or invalidated.
- AUTH-MFA-DISABLE-003: Verify subsequent login follows the updated MFA policy.

Negative:
- AUTH-MFA-DISABLE-004: Reject unauthenticated request.
- AUTH-MFA-DISABLE-005: Reject invalid code.
- AUTH-MFA-DISABLE-006: Reject missing or malformed code.
- AUTH-MFA-DISABLE-007: Handle already-disabled MFA consistently.

Security:
- AUTH-MFA-DISABLE-008: Verify failed verification does not disable MFA.
- AUTH-MFA-DISABLE-009: Verify another user's MFA cannot be disabled.
- AUTH-MFA-DISABLE-010: Verify brute-force protection.

### 5.19 MFA reset request

**POST** `/mfa/reset-request`

Positive:
- AUTH-MFA-RESET-REQUEST-001: Request MFA reset for an eligible account.
- AUTH-MFA-RESET-REQUEST-002: Verify reset OTP expiry is enforced.
- AUTH-MFA-RESET-REQUEST-003: Return a generic response where account enumeration is not intended.

Negative:
- AUTH-MFA-RESET-REQUEST-004: Reject blank email.
- AUTH-MFA-RESET-REQUEST-005: Reject malformed email.
- AUTH-MFA-RESET-REQUEST-006: Handle unknown account safely.
- AUTH-MFA-RESET-REQUEST-007: Handle delivery failure accurately.

Security:
- AUTH-MFA-RESET-REQUEST-008: Verify OTP uses a cryptographically secure random generator.
- AUTH-MFA-RESET-REQUEST-009: Verify OTP is never logged.
- AUTH-MFA-RESET-REQUEST-010: Verify request rate limiting and abuse protection.
- AUTH-MFA-RESET-REQUEST-011: Verify repeated requests invalidate or safely supersede prior OTPs.
- AUTH-MFA-RESET-REQUEST-012: Verify reset request does not disable MFA by itself.

### 5.20 MFA reset verification

**POST** `/mfa/reset-verify`

Positive:
- AUTH-MFA-RESET-VERIFY-001: Accept a valid OTP associated with the requested account.
- AUTH-MFA-RESET-VERIFY-002: Verify successful reset consumes the OTP.
- AUTH-MFA-RESET-VERIFY-003: Verify the expected MFA state after reset.

Negative:
- AUTH-MFA-RESET-VERIFY-004: Reject blank email or OTP.
- AUTH-MFA-RESET-VERIFY-005: Reject malformed email.
- AUTH-MFA-RESET-VERIFY-006: Reject incorrect OTP.
- AUTH-MFA-RESET-VERIFY-007: Reject expired OTP.
- AUTH-MFA-RESET-VERIFY-008: Reject used OTP.
- AUTH-MFA-RESET-VERIFY-009: Reject OTP belonging to a different account.

Security:
- AUTH-MFA-RESET-VERIFY-010: Verify brute-force protection and attempt limits.
- AUTH-MFA-RESET-VERIFY-011: Verify concurrent requests cannot consume the same OTP twice.
- AUTH-MFA-RESET-VERIFY-012: Verify reset cannot be used to affect another account.

### 5.21 OAuth2 login

**POST** `/oauth2/login`

Positive:
- AUTH-OAUTH-001: Login with a valid Google ID token for a mapped identity.
- AUTH-OAUTH-002: Verify provider normalization is consistent.
- AUTH-OAUTH-003: Verify successful response contains valid access and refresh tokens.
- AUTH-OAUTH-004: Verify valid MFA code completes login for an MFA-enabled account.
- AUTH-OAUTH-005: Verify missing MFA code returns a challenge without issuing tokens.
- AUTH-OAUTH-006: Verify challenge response does not create an authenticated session.

Negative:
- AUTH-OAUTH-007: Reject missing or blank ID token.
- AUTH-OAUTH-008: Reject malformed, expired, or invalid ID token.
- AUTH-OAUTH-009: Reject unsupported provider.
- AUTH-OAUTH-010: Reject token with invalid issuer, audience, or signature.
- AUTH-OAUTH-011: Reject unverified email claim.
- AUTH-OAUTH-012: Reject missing subject or email claim.
- AUTH-OAUTH-013: Reject an existing email without a linked provider identity; do not auto-link by email.
- AUTH-OAUTH-014: Reject deleted or locked account.
- AUTH-OAUTH-015: Reject invalid MFA code.
- AUTH-OAUTH-016: Reject malformed request.

Security:
- AUTH-OAUTH-017: Verify provider identity is keyed by provider and subject, not email alone.
- AUTH-OAUTH-018: Verify identities from different providers cannot be confused.
- AUTH-OAUTH-019: Verify token replay policy and identity isolation.
- AUTH-OAUTH-020: Verify MFA challenge and failed MFA never issue access or refresh tokens.
- AUTH-OAUTH-021: Verify OAuth login enforces the same session limit as password login.
- AUTH-OAUTH-022: Verify token claims identify the correct account.
- AUTH-OAUTH-023: Verify provider errors and ID tokens are not leaked in logs.

### 5.22 List sessions

**GET** `/sessions`

Positive:
- AUTH-SESSIONS-001: Return active sessions for the authenticated user.
- AUTH-SESSIONS-002: Return accurate active count and maximum session metadata.
- AUTH-SESSIONS-003: Verify session list changes after revocation.

Negative:
- AUTH-SESSIONS-004: Reject unauthenticated request.

Security:
- AUTH-SESSIONS-005: Verify a user cannot list another user's sessions.
- AUTH-SESSIONS-006: Verify response does not expose refresh-token secrets.

### 5.23 Revoke one session

**DELETE** `/sessions/{sessionId}`

Positive:
- AUTH-SESSION-REVOKE-001: Revoke an active session owned by the authenticated user.
- AUTH-SESSION-REVOKE-002: Verify revoked session is no longer active.

Negative:
- AUTH-SESSION-REVOKE-003: Reject unauthenticated request.
- AUTH-SESSION-REVOKE-004: Return not found for unknown session.
- AUTH-SESSION-REVOKE-005: Return not found or forbidden for another user's session according to the non-disclosure policy.
- AUTH-SESSION-REVOKE-006: Handle malformed UUID with a client error, not an unhandled server error.
- AUTH-SESSION-REVOKE-007: Handle repeated revocation consistently.

Security:
- AUTH-SESSION-REVOKE-008: Verify ownership is checked before mutation.
- AUTH-SESSION-REVOKE-009: Verify session ID manipulation cannot revoke another user's session.

### 5.24 Revoke other sessions

**DELETE** `/sessions/others`

Positive:
- AUTH-SESSION-OTHERS-001: Revoke all other sessions for the authenticated user.
- AUTH-SESSION-OTHERS-002: Preserve the current authenticated session.
- AUTH-SESSION-OTHERS-003: Verify other users' sessions remain unchanged.

Negative:
- AUTH-SESSION-OTHERS-004: Reject unauthenticated request.
- AUTH-SESSION-OTHERS-005: Handle a user with no other sessions.
- AUTH-SESSION-OTHERS-006: Handle repeated request safely.

Security:
- AUTH-SESSION-OTHERS-007: Verify current session identity is correctly identified.
- AUTH-SESSION-OTHERS-008: Verify this operation cannot revoke sessions belonging to another user.

### 5.25 Revoke all sessions

**DELETE** `/sessions`

Positive:
- AUTH-SESSIONS-DELETE-001: Revoke all sessions belonging to the authenticated user.
- AUTH-SESSIONS-DELETE-002: Verify all corresponding refresh tokens are invalidated.
- AUTH-SESSIONS-DELETE-003: Handle repeated revocation safely.

Negative:
- AUTH-SESSIONS-DELETE-004: Reject unauthenticated request.

Security:
- AUTH-SESSIONS-DELETE-005: Verify no other user's sessions are affected.
- AUTH-SESSIONS-DELETE-006: Verify revoked refresh tokens cannot be reused.

## 6. Cross-cutting security and reliability tests

### Authentication and authorization
- AUTH-CROSS-001: Every protected endpoint rejects requests without authentication.
- AUTH-CROSS-002: Reject malformed, expired, and invalid JWTs.
- AUTH-CROSS-003: Verify JWT subject and account ownership on every user-scoped operation.
- AUTH-CROSS-004: Verify revoked sessions and tokens follow the documented invalidation policy.
- AUTH-CROSS-005: Verify public endpoints do not accidentally expose protected data.

### Input validation
- AUTH-CROSS-006: Test missing, null, blank, oversized, and malformed fields.
- AUTH-CROSS-007: Test malformed JSON and unsupported content types.
- AUTH-CROSS-008: Verify validation errors do not expose stack traces or internal details.
- AUTH-CROSS-009: Verify consistent error response structure.

### Rate limiting
- AUTH-CROSS-010: Verify configured limits at the boundary and one request beyond the limit.
- AUTH-CROSS-011: Verify rate-limit window reset.
- AUTH-CROSS-012: Verify concurrent requests cannot bypass limits.
- AUTH-CROSS-013: Verify client-supplied forwarding headers cannot spoof trusted client identity.
- AUTH-CROSS-014: Verify rate-limit behavior across application instances if horizontally scaled.
- AUTH-CROSS-015: Verify rate-limit storage does not grow without bounds.

### Token and OTP lifecycle
- AUTH-CROSS-016: Verify expiration boundaries.
- AUTH-CROSS-017: Verify single-use consumption.
- AUTH-CROSS-018: Verify rotation invalidates previous credentials.
- AUTH-CROSS-019: Verify concurrent consumption is atomic.
- AUTH-CROSS-020: Verify secure random generation for security-sensitive values.
- AUTH-CROSS-021: Verify secrets are not written to logs, traces, or error responses.

### Availability and failure handling
- AUTH-CROSS-022: Simulate database failures.
- AUTH-CROSS-023: Simulate email provider failures.
- AUTH-CROSS-024: Verify failures are reported accurately and do not produce false success responses.
- AUTH-CROSS-025: Verify transaction rollback leaves token and account state consistent.
- AUTH-CROSS-026: Verify repeated requests do not create duplicate side effects.

## 7. Audit findings requiring regression coverage

The following are source-audit findings, not approved API behavior. Confirm each against the implementation and add a regression test before marking it resolved.

| Finding | Priority | Required regression coverage |
|---|---|---|
| Logout may return HTTP 200 when revocation fails | P1 | AUTH-LOGOUT-005 |
| Repeated MFA setup may replace an active secret without old-factor verification | P0 | AUTH-MFA-SETUP-007, 008 |
| OAuth login may bypass session-cap enforcement | P1 | AUTH-OAUTH-021 |
| Revoke-token flow may not enforce token ownership | P0 | AUTH-REVOKE-006, 007 |
| Revoke-other-sessions may fail to preserve current session | P1 | AUTH-SESSION-OTHERS-001, 002 |
| Email and password reset tokens may use non-cryptographic randomness | P1 | AUTH-EMAIL-RESEND-009, AUTH-CROSS-020 |
| MFA reset OTP may use non-cryptographic randomness | P1 | AUTH-MFA-RESET-REQUEST-008 |
| Email and password reset secrets may be logged | P1 | AUTH-EMAIL-RESEND-010, AUTH-PASSWORD-FORGOT-009 |
| MFA reset OTP may be logged | P1 | AUTH-MFA-RESET-REQUEST-009 |
| SMTP failure may be reported as successful delivery | P1 | AUTH-EMAIL-RESEND-007, AUTH-PASSWORD-FORGOT-006, AUTH-MFA-RESET-REQUEST-007 |
| Email verification link may interpolate unescaped account data into HTML | P1 | AUTH-EMAIL-LINK-006 to 008 |
| Password reset may not invalidate existing sessions | P1 | AUTH-PASSWORD-RESET-012 |
| Refresh rotation may have a concurrent-consumption race | P1 | AUTH-REFRESH-011, 012 |
| MFA reset may lack attempt limits | P1 | AUTH-MFA-RESET-VERIFY-010 |
| Public email status/check endpoints may disclose account information | P2 | AUTH-EMAIL-CHECK-005, AUTH-EMAIL-STATUS-006 |
| Rate limiting may trust unvalidated X-Forwarded-For | P1 | AUTH-CROSS-013 |
| Rate limiting may be in-memory and instance-local | P2 | AUTH-CROSS-014, 015 |
| Session UUID parsing may produce an unhandled server error | P2 | AUTH-SESSION-REVOKE-006 |
| Rate-limit path matching may use overly broad prefixes | P2 | AUTH-CROSS-010 |

## 8. Suggested execution layers

| Layer | Responsibility |
|---|---|
| Unit | Service rules, validation, token lifecycle, session policy |
| Integration | Controller, database, repositories, transactions |
| API/security | Authentication, authorization, ownership, rate limits |
| End-to-end | Complete registration, verification, login, MFA, reset, and logout journeys |

Prefer fast isolated tests for most scenarios. Reserve end-to-end tests for critical user journeys and cross-component behavior.

## 9. Release acceptance criteria

AUTH testing is not release-ready until:

- All 25 endpoints have positive and negative coverage.
- All P0 findings have passing regression tests.
- P1 security findings are fixed or explicitly accepted with documented risk.
- Authentication and ownership checks pass for all protected endpoints.
- Token rotation, expiry, revocation, and single-use behavior are verified.
- MFA setup, verification, disable, and recovery flows are verified.
- Rate-limit boundaries and abuse scenarios are tested.
- Tests are deterministic and do not use production data or secrets.
- Required CI checks pass.
- Remaining test gaps and accepted risks are documented.

## 10. Status tracking

This specification does not imply that tests have already been implemented or passed.

Track each test case with:
- Test ID
- Endpoint
- Priority
- Expected result
- Automated test reference
- Execution status
- Defect or issue reference
- Last verified commit

Recommended statuses: `Not Implemented`, `Implemented`, `Passing`, `Failing`, `Blocked`, `Not Applicable`.

## 11. Endpoint coverage checklist

- [ ] POST `/register`
- [ ] POST `/login`
- [ ] GET `/me`
- [ ] POST `/logout`
- [ ] POST `/refresh`
- [ ] POST `/revoke`
- [ ] GET `/email/check`
- [ ] POST `/email/resend`
- [ ] GET `/email/status`
- [ ] POST `/email/verify`
- [ ] GET `/email/verify-link`
- [ ] POST `/password/forgot`
- [ ] POST `/password/verify`
- [ ] POST `/password/reset`
- [ ] POST `/mfa/setup`
- [ ] POST `/mfa/verify`
- [ ] GET `/mfa/status`
- [ ] POST `/mfa/disable`
- [ ] POST `/mfa/reset-request`
- [ ] POST `/mfa/reset-verify`
- [ ] POST `/oauth2/login`
- [ ] GET `/sessions`
- [ ] DELETE `/sessions/{sessionId}`
- [ ] DELETE `/sessions/others`
- [ ] DELETE `/sessions`

Total: **25 HTTP endpoint mappings**, verified against the AUTH controller mappings.
