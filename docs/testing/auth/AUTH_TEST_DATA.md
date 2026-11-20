# AUTH Test Data Catalogue

| Attribute | Value |
|---|---|
| Document type | Authentication Test Data and Fixture Standard |
| Scope | Functional and security testing for the AUTH API |
| Related specification | [AUTH_API_TEST_SPEC.md](./AUTH_API_TEST_SPEC.md) |
| Related matrix | [AUTH_TEST_MATRIX.md](./AUTH_TEST_MATRIX.md) |
| Related security suite | [AUTH_SECURITY_TESTS.md](./AUTH_SECURITY_TESTS.md) |
| Data classification | Synthetic test data only |
| Initial status | Design baseline; fixtures require implementation |

## 1. Purpose

This document defines reusable synthetic data, logical fixture identities, lifecycle states, and cleanup requirements for authentication tests.

It is the common data reference for functional and security test implementations. It does not prescribe database entity layouts or API payload fields that have not been verified against the implementation.

## 2. Data management principles

1. Use synthetic identities and credentials exclusively.
2. Never copy production users, credentials, tokens, OTPs, or personal information into test fixtures.
3. Generate unique values for every test run unless a test explicitly requires a stable fixture.
4. Keep passwords, signing keys, OAuth credentials, and encryption keys in the test secret provider or environment.
5. Never commit usable secrets or live token values.
6. Use isolated databases and mail infrastructure for tests that mutate state or send messages.
7. Record fixture identifiers, not raw credentials or secret values, in test evidence.
8. Use deterministic clocks and controlled random sources only in isolated test environments.
9. Ensure parallel test workers cannot unintentionally share mutable accounts, tokens, or sessions.
10. Restore or remove test data after execution, including after failed tests.

## 3. Fixture naming convention

Use stable logical aliases in test code and reports. The aliases below do not represent literal database IDs, email addresses, or passwords.

| Alias | Purpose |
|---|---|
| `user_a` | Primary verified account without MFA |
| `user_b` | Independent verified account for cross-account authorization tests |
| `user_c` | Verified account with MFA enabled |
| `user_d` | Account in a locked or deactivated state |
| `user_e` | Additional account for concurrency and multi-session tests |
| `admin_user` | Account with an administrative role, when supported by the test environment |
| `unverified_user` | Registered account whose email is not verified |
| `deleted_user` | Account representing the deleted-account state |
| `unknown_user` | Nonexistent account identifier used for negative tests |

Fixture aliases must resolve to unique records within the test namespace. Do not rely on fixed UUIDs or email addresses being globally unused.

## 4. Account fixture catalogue

### 4.1 Account baseline

| Fixture | Required state | Intended use |
|---|---|---|
| `user_a` | Exists, active, verified, unlocked, MFA disabled | Login, refresh, logout, profile, and baseline authorization |
| `user_b` | Exists, active, verified, unlocked, MFA disabled | Ownership checks and cross-account isolation |
| `user_c` | Exists, active, verified, unlocked, MFA enabled | MFA verification, recovery, and protected operations |
| `user_d` | Exists in a locked or deactivated state | Login rejection and account-state enforcement |
| `user_e` | Exists, active, verified, unlocked | Concurrent requests and session lifecycle tests |
| `unverified_user` | Exists, active, email not verified | Verification gates and resend behavior |
| `deleted_user` | Represents a deleted account according to application semantics | Authentication and token rejection |
| `admin_user` | Exists with an administrative role | Role-based access-control tests, if the environment supports this role |

The setup layer must verify each fixture's effective state before a test begins. A fixture name alone is not proof that its state is correct.

### 4.2 Account attributes

Populate only fields required by the actual application model and test scenario:

- Unique synthetic email address.
- Display name containing non-sensitive test data.
- Password created through the application's supported password hashing path.
- Account verification state.
- Account lock, deletion, or activation state where applicable.
- Role or authority assigned through supported test setup.
- Failed-login counter and lock expiry when required.
- Creation and update timestamps controlled by the test clock where possible.

Do not assume that changing a database field directly exercises registration, verification, or password-hashing behavior. Use the application service or API when the behavior under test includes that workflow.

### 4.3 Password datasets

| Dataset | Characteristics | Intended use |
|---|---|---|
| `password_valid` | Meets the password policy enforced by the current application | Registration and login success |
| `password_invalid_short` | Below the configured minimum length | Validation rejection |
| `password_invalid_weak` | Violates an enforced complexity or strength rule | Password-policy validation |
| `password_wrong` | Valid-format password that does not match the account | Failed-login behavior |
| `password_previous` | Previously valid password retained only in isolated test memory | Password-change and reset lifecycle |
| `password_new` | New policy-compliant password | Password reset and subsequent login |

Derive exact length and complexity boundaries from the current validator implementation. Do not encode an assumed password policy in shared fixtures.

## 5. Authentication token fixtures

### 5.1 Access-token states

| Alias | State | Expected test purpose |
|---|---|---|
| `access_valid_a` | Valid token for `user_a` | Authenticated requests |
| `access_valid_b` | Valid token for `user_b` | Cross-account ownership checks |
| `access_valid_c` | Valid token for `user_c` | MFA-protected account operations |
| `access_expired` | Expired token | Expiration enforcement |
| `access_malformed` | Invalid token structure or signature | Invalid-token handling |
| `access_revoked` | Token associated with a revoked session or revocation operation | Revocation behavior |
| `access_wrong_subject` | Token whose subject does not match the target resource owner | Authorization isolation |
| `access_wrong_role` | Token with an insufficient role in an isolated test setup | Role enforcement |

Create tokens through the actual token service for normal lifecycle tests. Use controlled signing fixtures only when testing signature validation or claim tampering.

### 5.2 Refresh-token states

| Alias | State | Expected test purpose |
|---|---|---|
| `refresh_valid_a` | Active token owned by `user_a` | Refresh success |
| `refresh_valid_b` | Active token owned by `user_b` | Cross-account refresh isolation |
| `refresh_expired` | Expired token | Expiration rejection |
| `refresh_revoked` | Revoked token | Revocation rejection |
| `refresh_consumed` | Previously rotated or consumed token | Replay rejection |
| `refresh_unknown` | Unknown token value | Invalid-token rejection |
| `refresh_duplicate_request` | Same token submitted by concurrent requests | Atomic rotation and replay resistance |

Keep the raw refresh-token value only in the test process or secret fixture store. Persist only the minimum metadata needed for assertions in test reports.

### 5.3 Token lifecycle assertions

For each relevant test, capture:

- Token owner and associated account.
- Issued-at and expiry timestamps.
- Revocation or consumption state.
- Associated session identifier, when applicable.
- Whether a replacement token was issued.
- Whether replay or concurrent use changed persistent state.

A successful HTTP response alone does not prove correct token ownership, rotation, or revocation. Assert the persisted state and subsequent token usability.

## 6. MFA fixtures

### 6.1 MFA account states

| Alias | State | Intended use |
|---|---|---|
| `mfa_disabled` | No enabled MFA factor | Baseline login behavior |
| `mfa_pending` | Secret provisioned but not verified/enabled | Enrollment completion and cancellation |
| `mfa_enabled_c` | Verified active MFA factor for `user_c` | TOTP verification and protected login |
| `mfa_reset_pending` | Active recovery request with unexpired OTP | Recovery verification |
| `mfa_reset_expired` | Recovery request beyond its expiry | Expiry enforcement |
| `mfa_reset_used` | Recovery OTP already consumed | Replay rejection |
| `mfa_factor_replaced` | Previous and replacement factor states tracked separately | Re-enrollment and factor replacement protection |

### 6.2 TOTP data

- Generate MFA secrets using a cryptographically secure random generator.
- Keep the secret isolated from logs, console output, screenshots, and test reports.
- Use a controlled clock to generate valid and expired time-window codes.
- Generate invalid codes that do not match the active secret.
- Test boundary conditions around accepted time windows.
- Verify that a code cannot be reused when the application's policy requires one-time acceptance.

Do not commit a real authenticator secret or a reusable production-like MFA seed.

### 6.3 MFA recovery OTP data

Prepare the following logical cases:

- Correct OTP for the requesting account.
- Incorrect OTP.
- OTP belonging to a different account.
- Expired OTP.
- Previously consumed OTP.
- Unknown OTP.
- Multiple consecutive incorrect attempts.
- Concurrent verification attempts using the same OTP.

OTP values must be generated at runtime. Assert expiry, ownership, attempt limits, consumption, and MFA state changes independently.

## 7. Email verification and password recovery fixtures

### 7.1 Email verification

| Alias | State | Intended use |
|---|---|---|
| `email_verify_valid` | Valid, unexpired token | Successful verification |
| `email_verify_expired` | Expired token | Expiry rejection |
| `email_verify_used` | Already consumed token | Replay rejection |
| `email_verify_unknown` | Unknown token | Invalid-token handling |
| `email_verify_other_user` | Token associated with another account | Ownership enforcement |

### 7.2 Password reset

| Alias | State | Intended use |
|---|---|---|
| `password_reset_valid` | Valid, unexpired reset token | Successful password reset |
| `password_reset_expired` | Expired reset token | Expiry rejection |
| `password_reset_used` | Consumed reset token | Replay rejection |
| `password_reset_unknown` | Unknown token | Invalid-token handling |
| `password_reset_other_user` | Token associated with another account | Ownership enforcement |

### 7.3 Email delivery

Use a controllable SMTP test server with the following modes:

- Successful delivery.
- Temporary SMTP failure.
- Permanent SMTP rejection.
- Connection timeout.
- Delayed delivery.
- Captured message for link and content inspection.

Assert that delivery failures do not silently produce inconsistent recovery state. Avoid logging full message bodies when they contain verification links, reset tokens, or OTPs.

## 8. Session fixtures

| Alias | State | Intended use |
|---|---|---|
| `session_active_a1` | Active session owned by `user_a` | Current-session operations |
| `session_active_a2` | Second active session owned by `user_a` | Revoke-other-session behavior |
| `session_active_b1` | Active session owned by `user_b` | Cross-account revocation checks |
| `session_revoked_a` | Revoked session owned by `user_a` | Revocation persistence |
| `session_expired_a` | Expired session owned by `user_a` | Expiry handling |
| `session_limit_boundary` | Account at configured active-session limit | Session-cap enforcement |
| `session_limit_exceeded` | Attempt to create a session beyond the limit | Limit rejection |

Session setup must preserve real ownership relationships. Use actual session-management services when testing creation, rotation, or revocation behavior.

For session deletion tests, verify both the API result and the resulting session state. Include checks that a user cannot revoke another user's session by supplying its identifier.

The session limit used by fixtures must be read from the effective application configuration or verified service policy. Do not assume that a controller response field is the authoritative enforcement value.

## 9. Rate-limit and network fixtures

### 9.1 Request datasets

| Alias | Characteristics | Intended use |
|---|---|---|
| `rate_limit_under_threshold` | Requests below the configured threshold | Normal request acceptance |
| `rate_limit_at_threshold` | Requests reaching the threshold | Boundary behavior |
| `rate_limit_over_threshold` | Requests exceeding the threshold | Rejection behavior |
| `rate_limit_after_window` | Requests after the configured window resets | Recovery after expiry |
| `rate_limit_parallel` | Concurrent requests from one client identity | Atomic counter behavior |
| `rate_limit_many_clients` | Requests from multiple client identities | Isolation between clients |
| `rate_limit_spoofed_forwarded_ip` | Requests with controlled forwarding headers | Trusted-proxy behavior |

### 9.2 Network setup

- Use isolated client IP addresses or controlled request metadata.
- Configure a test reverse proxy with an explicit trusted-proxy allowlist.
- Test requests both through and outside the trusted proxy.
- Include absent, malformed, repeated, and spoofed forwarding headers.
- Verify the effective client identity used by the rate limiter.
- Test single-instance and multi-instance deployment modes separately.

Read rate thresholds and window durations from effective configuration. Tests must not assume that local defaults match production deployment settings.

## 10. OAuth2 fixtures

Use a mock identity provider or controlled signed test tokens. Never use personal Google accounts or production OAuth credentials.

| Alias | Characteristics | Intended use |
|---|---|---|
| `oauth_valid_google` | Valid signature, configured audience, verified email | Successful provider authentication |
| `oauth_invalid_signature` | Invalid signature | Token verification rejection |
| `oauth_wrong_audience` | Audience not configured for the application | Audience enforcement |
| `oauth_unverified_email` | Provider reports email as unverified | Verification enforcement |
| `oauth_missing_subject` | Required provider subject absent | Claim validation |
| `oauth_unknown_provider` | Unsupported provider identifier | Provider validation |
| `oauth_existing_email` | Provider identity uses an email already associated with a local account | Account-linking isolation |
| `oauth_locked_account` | Provider identity maps to a locked account | Account-state enforcement |
| `oauth_mfa_required` | Existing account has MFA enabled | MFA enforcement |
| `oauth_session_limit` | Account is at its session limit | Session-cap enforcement |

Ensure mock signing keys, issuer values, and audience values are specific to the isolated test environment.

## 11. Concurrency and fault-injection fixtures

Prepare controllable synchronization barriers and service stubs for:

- Two simultaneous refresh requests using the same refresh token.
- Two simultaneous MFA recovery verifications using the same OTP.
- Concurrent rate-limit requests at the threshold.
- Concurrent session creation at the configured limit.
- Token persistence failure during rotation.
- Database failure during revocation.
- SMTP failure during verification or recovery delivery.
- Delayed provider verification during OAuth2 login.

For every concurrency test, capture the final persistent state and the number of successful operations. Do not infer atomicity from response timing alone.

Fault injection must be scoped to the test process or isolated test environment and reset after each test.

## 12. Database assertions and isolation

Use the actual application persistence model when asserting:

- Account ownership and account state.
- MFA secret and enabled/verified state.
- Token owner, expiry, revocation, and consumption state.
- Session owner, status, and revocation timestamp.
- Failed-login counters and lock expiry.
- Recovery-token ownership and usage state.

Requirements:

1. Each test must know which records it creates or mutates.
2. Tests must not depend on execution order.
3. Parallel workers must use separate fixture namespaces or isolated databases.
4. Assertions must distinguish missing records from records in revoked or consumed states.
5. Cleanup must not delete records owned by another test.
6. Tests involving asynchronous delivery or background jobs must wait on explicit completion conditions, not arbitrary long sleeps.

## 13. Fixture lifecycle and cleanup

Use this lifecycle for each test or isolated test group:

1. **Provision** — create the minimum required synthetic accounts and dependent records.
2. **Verify** — assert the initial account, token, MFA, and session states.
3. **Execute** — run the test using the intended API or service boundary.
4. **Assert** — inspect responses, persistent state, emitted messages, and sanitized logs.
5. **Cleanup** — revoke generated tokens, remove test-owned records, clear queued messages, and reset mocks.
6. **Verify cleanup** — confirm no active test-owned credentials or sessions remain.

Prefer transaction rollback for tests where it accurately represents application behavior. Use explicit cleanup for tests involving asynchronous workers, external services, or transaction boundaries that prevent rollback.

## 14. Sensitive data and evidence handling

Never include the following in committed fixtures, logs, screenshots, or test reports:

- Plaintext passwords.
- Access or refresh token values.
- MFA secrets or recovery OTP values.
- Email verification and password reset tokens.
- OAuth client secrets or private signing keys.
- Full email bodies containing active credentials or recovery links.

Permitted evidence includes:

- Logical fixture aliases.
- Redacted or irreversible token fingerprints.
- Synthetic account identifiers.
- Token state and expiry metadata.
- HTTP status and sanitized response fields.
- Database assertion outcomes.
- Redacted log excerpts and correlation identifiers.

Any temporary secret captured during a test must be discarded after the test completes.

## 15. Coverage and traceability

Map each test case to the fixture aliases it consumes. Keep this mapping in test code or the test report so fixture changes can be traced to affected tests.

At minimum, verify that the following test areas have suitable fixtures:

- Registration, login, account verification, and account lockout.
- Password reset and credential lifecycle.
- Access-token and refresh-token validation, rotation, and revocation.
- MFA enrollment, verification, disablement, and recovery.
- OAuth2 provider validation and account association.
- Session creation, ownership, limits, and revocation.
- Rate-limit thresholds, client identity, and deployment topology.
- Information disclosure and sensitive logging.
- Concurrent operations and injected infrastructure failures.

The security test suite remains the authority for security-specific objectives and expected outcomes. This catalogue defines reusable data requirements; it does not mark any test as implemented or passed.

## 16. Change history

| Version | Change |
|---|---|
| 1.0 | Initial shared AUTH test data and fixture catalogue |
