# AUTH API Test Matrix

## 1. Purpose

Traceability matrix for all test cases defined in `AUTH_API_TEST_SPEC.md`.
This document tracks coverage, priority, implementation, execution, and defects.

## 2. Coverage summary

| Metric | Count |
|---|---:|
| HTTP endpoint mappings | 25 |
| Unique test case IDs | 279 |
| Test case groups | 30 |
| Explicitly prioritized cases | 26 |
| Cases with priority TBD | 253 |

## 3. Status definitions

| Status | Meaning |
|---|---|
| Not Implemented | Automated or manual test is not yet implemented |
| Implemented | Test exists but has not been verified as passing |
| Passing | Latest recorded execution passed |
| Failing | Latest recorded execution failed |
| Blocked | Execution cannot proceed because of a dependency or defect |
| Not Applicable | Reviewed and formally determined not applicable |

Initial statuses are deliberately `Not Implemented`; no execution is implied.

## 4. Priority definitions

| Priority | Meaning |
|---|---|
| P0 | Critical security or account-compromise risk; release blocker |
| P1 | High-impact security, authorization, or authentication defect |
| P2 | Important functional, validation, or reliability behavior |
| TBD | Priority not explicitly assigned in the source specification |

## 5. Test case traceability

Each scenario below is sourced from `AUTH_API_TEST_SPEC.md`.
Update status and evidence only after an actual test implementation or execution.

### Registration

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-REG-001` | `POST /register` | Positive | Register with valid email, password, and confirmation. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-002` | `POST /register` | Positive | Register with valid boundary-length password. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-003` | `POST /register` | Positive | Verify the persisted password is encoded, never plaintext. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-004` | `POST /register` | Positive | Verify the new account receives the expected initial verification state. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-005` | `POST /register` | Negative | Reject malformed email. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-006` | `POST /register` | Negative | Reject blank or missing required fields. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-007` | `POST /register` | Negative | Reject password below the minimum length. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-008` | `POST /register` | Negative | Reject password above the maximum length. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-009` | `POST /register` | Negative | Reject password without required character classes. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-010` | `POST /register` | Negative | Reject password confirmation mismatch. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-011` | `POST /register` | Negative | Reject duplicate email. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-012` | `POST /register` | Negative | Reject malformed JSON and invalid content type. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-013` | `POST /register` | Security | Verify repeated registration is rate-limited. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-014` | `POST /register` | Security | Verify concurrent registration cannot create duplicate accounts. | TBD | Not Implemented | — | — | — |
| `AUTH-REG-015` | `POST /register` | Security | Verify response and logs do not disclose password or password hash. | TBD | Not Implemented | — | — | — |

### Login

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-LOGIN-001` | `POST /login` | Positive | Login using valid credentials for a verified account. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-002` | `POST /login` | Positive | Verify access token claims and expiration. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-003` | `POST /login` | Positive | Verify refresh token is issued and persisted correctly. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-004` | `POST /login` | Positive | Login with valid MFA code when MFA is enabled. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-005` | `POST /login` | Positive | Verify successful login resets applicable failed-attempt state. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-006` | `POST /login` | Negative | Reject unknown email. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-007` | `POST /login` | Negative | Reject incorrect password. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-008` | `POST /login` | Negative | Reject unverified account. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-009` | `POST /login` | Negative | Reject deleted account. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-010` | `POST /login` | Negative | Reject locked account. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-011` | `POST /login` | Negative | Reject missing MFA code when MFA is enabled. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-012` | `POST /login` | Negative | Reject invalid MFA code. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-013` | `POST /login` | Negative | Reject malformed request and missing fields. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-014` | `POST /login` | Negative | Verify lockout behavior after the configured failed-attempt threshold. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-015` | `POST /login` | Negative | Verify lockout expires according to the configured duration. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-016` | `POST /login` | Security | Verify the configured request limit and 429 response. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-017` | `POST /login` | Security | Verify failed login does not issue access or refresh tokens. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-018` | `POST /login` | Security | Verify session limit enforcement and oldest-session policy. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGIN-019` | `POST /login` | Security | Verify credentials and tokens are not exposed in logs. | TBD | Not Implemented | — | — | — |

### Current user

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-ME-001` | `GET /me` | Positive | Return the authenticated user's profile. | TBD | Not Implemented | — | — | — |
| `AUTH-ME-002` | `GET /me` | Positive | Verify returned identity matches the JWT subject. | TBD | Not Implemented | — | — | — |
| `AUTH-ME-003` | `GET /me` | Negative | Reject missing access token. | TBD | Not Implemented | — | — | — |
| `AUTH-ME-004` | `GET /me` | Negative | Reject malformed, invalid, or expired access token. | TBD | Not Implemented | — | — | — |
| `AUTH-ME-005` | `GET /me` | Negative | Reject revoked or otherwise invalidated authentication state where applicable. | TBD | Not Implemented | — | — | — |
| `AUTH-ME-006` | `GET /me` | Security | Verify one user's token cannot retrieve another user's profile. | TBD | Not Implemented | — | — | — |
| `AUTH-ME-007` | `GET /me` | Security | Verify response does not expose password hashes, MFA secrets, or internal credentials. | TBD | Not Implemented | — | — | — |

### Logout

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-LOGOUT-001` | `POST /logout` | Positive | Logout an authenticated user successfully. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGOUT-002` | `POST /logout` | Positive | Verify the user's refresh tokens are revoked according to the logout contract. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGOUT-003` | `POST /logout` | Positive | Verify repeated logout is handled safely. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGOUT-004` | `POST /logout` | Negative | Reject unauthenticated logout. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGOUT-005` | `POST /logout` | Negative | Return a failure response if token revocation fails. | P1 | Not Implemented | — | — | — |
| `AUTH-LOGOUT-006` | `POST /logout` | Security | Verify revoked refresh tokens cannot be used again. | TBD | Not Implemented | — | — | — |
| `AUTH-LOGOUT-007` | `POST /logout` | Security | Verify logout does not affect another user's tokens. | TBD | Not Implemented | — | — | — |

### Refresh token

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-REFRESH-001` | `POST /refresh` | Positive | Exchange a valid refresh token for a new access token. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-002` | `POST /refresh` | Positive | Verify refresh-token rotation issues a new refresh token. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-003` | `POST /refresh` | Positive | Verify the old refresh token is revoked after rotation. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-004` | `POST /refresh` | Positive | Verify returned user identity matches the token owner. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-005` | `POST /refresh` | Negative | Reject unknown refresh token. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-006` | `POST /refresh` | Negative | Reject expired refresh token. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-007` | `POST /refresh` | Negative | Reject revoked refresh token. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-008` | `POST /refresh` | Negative | Reject empty or malformed token. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-009` | `POST /refresh` | Negative | Reject refresh for a deleted or otherwise ineligible account. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-010` | `POST /refresh` | Security | Verify old token cannot be reused after rotation. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-011` | `POST /refresh` | Security | Verify concurrent refresh requests cannot both successfully consume the same token. | P1 | Not Implemented | — | — | — |
| `AUTH-REFRESH-012` | `POST /refresh` | Security | Verify refresh rotation is atomic. | TBD | Not Implemented | — | — | — |
| `AUTH-REFRESH-013` | `POST /refresh` | Security | Verify refresh-token limits are enforced consistently with session policy. | TBD | Not Implemented | — | — | — |

### Revoke refresh token

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-REVOKE-001` | `POST /revoke` | Positive | Revoke a valid refresh token owned by the authenticated user. | TBD | Not Implemented | — | — | — |
| `AUTH-REVOKE-002` | `POST /revoke` | Positive | Verify the revoked token cannot be refreshed. | TBD | Not Implemented | — | — | — |
| `AUTH-REVOKE-003` | `POST /revoke` | Negative | Reject missing or malformed refresh token. | TBD | Not Implemented | — | — | — |
| `AUTH-REVOKE-004` | `POST /revoke` | Negative | Reject unknown or already revoked token. | TBD | Not Implemented | — | — | — |
| `AUTH-REVOKE-005` | `POST /revoke` | Negative | Reject unauthenticated request. | TBD | Not Implemented | — | — | — |
| `AUTH-REVOKE-006` | `POST /revoke` | Security | User A must not be able to revoke User B's refresh token. | P0 | Not Implemented | — | — | — |
| `AUTH-REVOKE-007` | `POST /revoke` | Security | Verify ownership is checked before token mutation. | TBD | Not Implemented | — | — | — |

### Email availability check

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-EMAIL-CHECK-001` | `GET /email/check` | Positive | Return the documented result for an existing email. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-CHECK-002` | `GET /email/check` | Positive | Return the correct verification state. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-CHECK-003` | `GET /email/check` | Negative | Handle malformed email query. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-CHECK-004` | `GET /email/check` | Negative | Return the documented not-found response for unknown email. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-CHECK-005` | `GET /email/check` | Security | Review and test account-enumeration exposure. | P2 | Not Implemented | — | — | — |
| `AUTH-EMAIL-CHECK-006` | `GET /email/check` | Security | Verify endpoint rate limiting. | TBD | Not Implemented | — | — | — |

### Resend email verification

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-EMAIL-RESEND-001` | `POST /email/resend` | Positive | Send verification email for an existing unverified account. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-RESEND-002` | `POST /email/resend` | Positive | Replace or invalidate the previous verification token. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-RESEND-003` | `POST /email/resend` | Positive | Return the same public response for unknown and known unverified accounts where anti-enumeration is required. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-RESEND-004` | `POST /email/resend` | Negative | Reject malformed email. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-RESEND-005` | `POST /email/resend` | Negative | Reject blank or missing email. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-RESEND-006` | `POST /email/resend` | Negative | Handle already-verified account according to the documented contract. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-RESEND-007` | `POST /email/resend` | Negative | Report delivery failure accurately without claiming successful delivery. | P1 | Not Implemented | — | — | — |
| `AUTH-EMAIL-RESEND-008` | `POST /email/resend` | Security | Verify resend rate limit. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-RESEND-009` | `POST /email/resend` | Security | Verify token is sufficiently unpredictable. | P1 | Not Implemented | — | — | — |
| `AUTH-EMAIL-RESEND-010` | `POST /email/resend` | Security | Verify token and verification URL are never logged. | P1 | Not Implemented | — | — | — |

### Email verification status

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-EMAIL-STATUS-001` | `GET /email/status` | Positive | Return the documented status for a verified account. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-STATUS-002` | `GET /email/status` | Positive | Return the documented status for an unverified account. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-STATUS-003` | `GET /email/status` | Positive | Handle omitted optional email parameter according to the contract. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-STATUS-004` | `GET /email/status` | Negative | Handle malformed email query. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-STATUS-005` | `GET /email/status` | Negative | Handle unknown email consistently. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-STATUS-006` | `GET /email/status` | Security | Verify the endpoint does not disclose another user's private account state without an explicit product/security decision. | P2 | Not Implemented | — | — | — |
| `AUTH-EMAIL-STATUS-007` | `GET /email/status` | Security | Verify response does not expose internal account data. | TBD | Not Implemented | — | — | — |

### Verify email using token

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-EMAIL-VERIFY-001` | `POST /email/verify` | Positive | Verify an account using a valid token. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-VERIFY-002` | `POST /email/verify` | Positive | Verify account state is persisted. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-VERIFY-003` | `POST /email/verify` | Positive | Verify token becomes unusable after successful consumption. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-VERIFY-004` | `POST /email/verify` | Negative | Reject missing or blank token. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-VERIFY-005` | `POST /email/verify` | Negative | Reject invalid token. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-VERIFY-006` | `POST /email/verify` | Negative | Reject expired token. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-VERIFY-007` | `POST /email/verify` | Negative | Reject previously consumed token. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-VERIFY-008` | `POST /email/verify` | Security | Verify concurrent requests cannot consume the same token more than once. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-VERIFY-009` | `POST /email/verify` | Security | Verify token is not exposed in logs or error details. | TBD | Not Implemented | — | — | — |

### Verify email using link

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-EMAIL-LINK-001` | `GET /email/verify-link` | Positive | Verify a valid token through the browser link. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-LINK-002` | `GET /email/verify-link` | Positive | Return the expected HTML content type and valid page. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-LINK-003` | `GET /email/verify-link` | Positive | Handle successful verification without exposing sensitive data. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-LINK-004` | `GET /email/verify-link` | Negative | Handle missing, invalid, expired, and consumed token. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-LINK-005` | `GET /email/verify-link` | Negative | Handle malformed query parameters safely. | TBD | Not Implemented | — | — | — |
| `AUTH-EMAIL-LINK-006` | `GET /email/verify-link` | Security | Escape account-controlled values inserted into HTML. | P1 | Not Implemented | — | — | — |
| `AUTH-EMAIL-LINK-007` | `GET /email/verify-link` | Security | Prevent HTML injection and attribute injection. | P1 | Not Implemented | — | — | — |
| `AUTH-EMAIL-LINK-008` | `GET /email/verify-link` | Security | Validate or safely encode values inserted into Android intent URLs. | P1 | Not Implemented | — | — | — |
| `AUTH-EMAIL-LINK-009` | `GET /email/verify-link` | Security | Verify no token or personal data is leaked through error pages. | TBD | Not Implemented | — | — | — |

### Password forgot

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-PASSWORD-FORGOT-001` | `POST /password/forgot` | Positive | Request reset for an existing account. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-FORGOT-002` | `POST /password/forgot` | Positive | Return a generic response for known and unknown email addresses. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-FORGOT-003` | `POST /password/forgot` | Positive | Verify only the intended reset workflow is triggered. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-FORGOT-004` | `POST /password/forgot` | Negative | Reject malformed email. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-FORGOT-005` | `POST /password/forgot` | Negative | Reject blank or missing email. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-FORGOT-006` | `POST /password/forgot` | Negative | Handle email delivery failure without falsely reporting delivery success. | P1 | Not Implemented | — | — | — |
| `AUTH-PASSWORD-FORGOT-007` | `POST /password/forgot` | Security | Verify response timing and content do not trivially enumerate accounts. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-FORGOT-008` | `POST /password/forgot` | Security | Verify duplicate service invocation does not send duplicate reset messages. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-FORGOT-009` | `POST /password/forgot` | Security | Verify reset tokens are not logged. | P1 | Not Implemented | — | — | — |
| `AUTH-PASSWORD-FORGOT-010` | `POST /password/forgot` | Security | Verify abuse protection and rate limiting. | TBD | Not Implemented | — | — | — |

### Verify password-reset token

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-PASSWORD-VERIFY-001` | `POST /password/verify` | Positive | Accept a valid, unused, unexpired token. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-VERIFY-002` | `POST /password/verify` | Positive | Verify token lookup handles the documented normalization rules. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-VERIFY-003` | `POST /password/verify` | Negative | Reject blank or missing token. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-VERIFY-004` | `POST /password/verify` | Negative | Reject unknown token. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-VERIFY-005` | `POST /password/verify` | Negative | Reject expired token. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-VERIFY-006` | `POST /password/verify` | Negative | Reject used token. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-VERIFY-007` | `POST /password/verify` | Security | Verify token guessing is rate-limited. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-VERIFY-008` | `POST /password/verify` | Security | Verify token is not exposed in logs or response diagnostics. | TBD | Not Implemented | — | — | — |

### Reset password

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-PASSWORD-RESET-001` | `POST /password/reset` | Positive | Reset password with valid token and compliant password. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-002` | `POST /password/reset` | Positive | Verify new password is encoded. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-003` | `POST /password/reset` | Positive | Verify token is consumed after successful reset. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-004` | `POST /password/reset` | Positive | Verify other reset tokens for the account are invalidated. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-005` | `POST /password/reset` | Positive | Verify the new password can authenticate successfully. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-006` | `POST /password/reset` | Negative | Reject invalid, expired, or used token. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-007` | `POST /password/reset` | Negative | Reject password confirmation mismatch. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-008` | `POST /password/reset` | Negative | Reject password below or above allowed length. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-009` | `POST /password/reset` | Negative | Reject password missing required character classes. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-010` | `POST /password/reset` | Negative | Reject malformed request. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-011` | `POST /password/reset` | Security | Verify concurrent reset requests cannot consume the same token twice. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-012` | `POST /password/reset` | Security | Verify password reset invalidates existing sessions and refresh tokens according to the security policy. | P1 | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-013` | `POST /password/reset` | Security | Verify password and reset token are not logged. | TBD | Not Implemented | — | — | — |
| `AUTH-PASSWORD-RESET-014` | `POST /password/reset` | Security | Verify token guessing and reset attempts are rate-limited. | TBD | Not Implemented | — | — | — |

### MFA setup

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-MFA-SETUP-001` | `POST /mfa/setup` | Positive | Authenticated user can initialize MFA setup. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-SETUP-002` | `POST /mfa/setup` | Positive | Return a valid provisioning URI and setup data. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-SETUP-003` | `POST /mfa/setup` | Positive | Verify MFA remains disabled until code verification succeeds. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-SETUP-004` | `POST /mfa/setup` | Positive | Verify setup data belongs only to the authenticated user. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-SETUP-005` | `POST /mfa/setup` | Negative | Reject unauthenticated request. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-SETUP-006` | `POST /mfa/setup` | Negative | Handle setup generation failure safely. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-SETUP-007` | `POST /mfa/setup` | Security | Repeated setup must not silently replace an already-active MFA secret. | P0 | Not Implemented | — | — | — |
| `AUTH-MFA-SETUP-008` | `POST /mfa/setup` | Security | Require an appropriate re-authentication or existing-factor verification before replacing active MFA. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-SETUP-009` | `POST /mfa/setup` | Security | Never expose another user's MFA secret. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-SETUP-010` | `POST /mfa/setup` | Security | Never log MFA secret or provisioning URI. | TBD | Not Implemented | — | — | — |

### MFA verification and activation

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-MFA-VERIFY-001` | `POST /mfa/verify` | Positive | Enable MFA using a valid TOTP code. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-VERIFY-002` | `POST /mfa/verify` | Positive | Verify MFA state is persisted as enabled. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-VERIFY-003` | `POST /mfa/verify` | Positive | Verify valid time-window behavior according to configured TOTP tolerance. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-VERIFY-004` | `POST /mfa/verify` | Negative | Reject unauthenticated request. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-VERIFY-005` | `POST /mfa/verify` | Negative | Reject invalid code. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-VERIFY-006` | `POST /mfa/verify` | Negative | Reject missing or malformed code. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-VERIFY-007` | `POST /mfa/verify` | Negative | Reject verification when no setup is pending. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-VERIFY-008` | `POST /mfa/verify` | Security | Verify a code cannot be replayed where replay prevention is part of the policy. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-VERIFY-009` | `POST /mfa/verify` | Security | Verify brute-force protection and rate limiting. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-VERIFY-010` | `POST /mfa/verify` | Security | Verify one user's code cannot affect another user's MFA state. | TBD | Not Implemented | — | — | — |

### MFA status

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-MFA-STATUS-001` | `GET /mfa/status` | Positive | Return disabled status for a user without active MFA. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-STATUS-002` | `GET /mfa/status` | Positive | Return enabled status for a user with active MFA. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-STATUS-003` | `GET /mfa/status` | Positive | Return consistent state after setup, verification, disable, and reset. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-STATUS-004` | `GET /mfa/status` | Negative | Reject unauthenticated request. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-STATUS-005` | `GET /mfa/status` | Security | Verify status is scoped to the authenticated user. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-STATUS-006` | `GET /mfa/status` | Security | Verify response never exposes MFA secret or recovery material. | TBD | Not Implemented | — | — | — |

### Disable MFA

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-MFA-DISABLE-001` | `POST /mfa/disable` | Positive | Disable MFA using a valid current TOTP code. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-DISABLE-002` | `POST /mfa/disable` | Positive | Verify MFA state and associated secret are removed or invalidated. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-DISABLE-003` | `POST /mfa/disable` | Positive | Verify subsequent login follows the updated MFA policy. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-DISABLE-004` | `POST /mfa/disable` | Negative | Reject unauthenticated request. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-DISABLE-005` | `POST /mfa/disable` | Negative | Reject invalid code. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-DISABLE-006` | `POST /mfa/disable` | Negative | Reject missing or malformed code. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-DISABLE-007` | `POST /mfa/disable` | Negative | Handle already-disabled MFA consistently. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-DISABLE-008` | `POST /mfa/disable` | Security | Verify failed verification does not disable MFA. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-DISABLE-009` | `POST /mfa/disable` | Security | Verify another user's MFA cannot be disabled. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-DISABLE-010` | `POST /mfa/disable` | Security | Verify brute-force protection. | TBD | Not Implemented | — | — | — |

### MFA reset request

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-MFA-RESET-REQUEST-001` | `POST /mfa/reset-request` | Positive | Request MFA reset for an eligible account. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-002` | `POST /mfa/reset-request` | Positive | Verify reset OTP expiry is enforced. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-003` | `POST /mfa/reset-request` | Positive | Return a generic response where account enumeration is not intended. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-004` | `POST /mfa/reset-request` | Negative | Reject blank email. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-005` | `POST /mfa/reset-request` | Negative | Reject malformed email. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-006` | `POST /mfa/reset-request` | Negative | Handle unknown account safely. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-007` | `POST /mfa/reset-request` | Negative | Handle delivery failure accurately. | P1 | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-008` | `POST /mfa/reset-request` | Security | Verify OTP uses a cryptographically secure random generator. | P1 | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-009` | `POST /mfa/reset-request` | Security | Verify OTP is never logged. | P1 | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-010` | `POST /mfa/reset-request` | Security | Verify request rate limiting and abuse protection. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-011` | `POST /mfa/reset-request` | Security | Verify repeated requests invalidate or safely supersede prior OTPs. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-REQUEST-012` | `POST /mfa/reset-request` | Security | Verify reset request does not disable MFA by itself. | TBD | Not Implemented | — | — | — |

### MFA reset verification

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-MFA-RESET-VERIFY-001` | `POST /mfa/reset-verify` | Positive | Accept a valid OTP associated with the requested account. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-002` | `POST /mfa/reset-verify` | Positive | Verify successful reset consumes the OTP. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-003` | `POST /mfa/reset-verify` | Positive | Verify the expected MFA state after reset. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-004` | `POST /mfa/reset-verify` | Negative | Reject blank email or OTP. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-005` | `POST /mfa/reset-verify` | Negative | Reject malformed email. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-006` | `POST /mfa/reset-verify` | Negative | Reject incorrect OTP. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-007` | `POST /mfa/reset-verify` | Negative | Reject expired OTP. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-008` | `POST /mfa/reset-verify` | Negative | Reject used OTP. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-009` | `POST /mfa/reset-verify` | Negative | Reject OTP belonging to a different account. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-010` | `POST /mfa/reset-verify` | Security | Verify brute-force protection and attempt limits. | P1 | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-011` | `POST /mfa/reset-verify` | Security | Verify concurrent requests cannot consume the same OTP twice. | TBD | Not Implemented | — | — | — |
| `AUTH-MFA-RESET-VERIFY-012` | `POST /mfa/reset-verify` | Security | Verify reset cannot be used to affect another account. | TBD | Not Implemented | — | — | — |

### OAuth2 login

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-OAUTH-001` | `POST /oauth2/login` | Positive | Login with a valid Google ID token for a mapped identity. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-002` | `POST /oauth2/login` | Positive | Verify provider normalization is consistent. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-003` | `POST /oauth2/login` | Positive | Verify successful response contains valid access and refresh tokens. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-004` | `POST /oauth2/login` | Positive | Verify valid MFA code completes login for an MFA-enabled account. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-005` | `POST /oauth2/login` | Positive | Verify missing MFA code returns a challenge without issuing tokens. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-006` | `POST /oauth2/login` | Positive | Verify challenge response does not create an authenticated session. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-007` | `POST /oauth2/login` | Negative | Reject missing or blank ID token. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-008` | `POST /oauth2/login` | Negative | Reject malformed, expired, or invalid ID token. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-009` | `POST /oauth2/login` | Negative | Reject unsupported provider. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-010` | `POST /oauth2/login` | Negative | Reject token with invalid issuer, audience, or signature. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-011` | `POST /oauth2/login` | Negative | Reject unverified email claim. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-012` | `POST /oauth2/login` | Negative | Reject missing subject or email claim. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-013` | `POST /oauth2/login` | Negative | Reject an existing email without a linked provider identity; do not auto-link by email. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-014` | `POST /oauth2/login` | Negative | Reject deleted or locked account. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-015` | `POST /oauth2/login` | Negative | Reject invalid MFA code. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-016` | `POST /oauth2/login` | Negative | Reject malformed request. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-017` | `POST /oauth2/login` | Security | Verify provider identity is keyed by provider and subject, not email alone. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-018` | `POST /oauth2/login` | Security | Verify identities from different providers cannot be confused. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-019` | `POST /oauth2/login` | Security | Verify token replay policy and identity isolation. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-020` | `POST /oauth2/login` | Security | Verify MFA challenge and failed MFA never issue access or refresh tokens. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-021` | `POST /oauth2/login` | Security | Verify OAuth login enforces the same session limit as password login. | P1 | Not Implemented | — | — | — |
| `AUTH-OAUTH-022` | `POST /oauth2/login` | Security | Verify token claims identify the correct account. | TBD | Not Implemented | — | — | — |
| `AUTH-OAUTH-023` | `POST /oauth2/login` | Security | Verify provider errors and ID tokens are not leaked in logs. | TBD | Not Implemented | — | — | — |

### List sessions

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-SESSIONS-001` | `GET /sessions` | Positive | Return active sessions for the authenticated user. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-002` | `GET /sessions` | Positive | Return accurate active count and maximum session metadata. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-003` | `GET /sessions` | Positive | Verify session list changes after revocation. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-004` | `GET /sessions` | Negative | Reject unauthenticated request. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-005` | `GET /sessions` | Security | Verify a user cannot list another user's sessions. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-006` | `GET /sessions` | Security | Verify response does not expose refresh-token secrets. | TBD | Not Implemented | — | — | — |

### Revoke one session

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-SESSION-REVOKE-001` | `DELETE /sessions/{sessionId}` | Positive | Revoke an active session owned by the authenticated user. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-REVOKE-002` | `DELETE /sessions/{sessionId}` | Positive | Verify revoked session is no longer active. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-REVOKE-003` | `DELETE /sessions/{sessionId}` | Negative | Reject unauthenticated request. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-REVOKE-004` | `DELETE /sessions/{sessionId}` | Negative | Return not found for unknown session. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-REVOKE-005` | `DELETE /sessions/{sessionId}` | Negative | Return not found or forbidden for another user's session according to the non-disclosure policy. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-REVOKE-006` | `DELETE /sessions/{sessionId}` | Negative | Handle malformed UUID with a client error, not an unhandled server error. | P2 | Not Implemented | — | — | — |
| `AUTH-SESSION-REVOKE-007` | `DELETE /sessions/{sessionId}` | Negative | Handle repeated revocation consistently. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-REVOKE-008` | `DELETE /sessions/{sessionId}` | Security | Verify ownership is checked before mutation. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-REVOKE-009` | `DELETE /sessions/{sessionId}` | Security | Verify session ID manipulation cannot revoke another user's session. | TBD | Not Implemented | — | — | — |

### Revoke other sessions

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-SESSION-OTHERS-001` | `DELETE /sessions/others` | Positive | Revoke all other sessions for the authenticated user. | P1 | Not Implemented | — | — | — |
| `AUTH-SESSION-OTHERS-002` | `DELETE /sessions/others` | Positive | Preserve the current authenticated session. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-OTHERS-003` | `DELETE /sessions/others` | Positive | Verify other users' sessions remain unchanged. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-OTHERS-004` | `DELETE /sessions/others` | Negative | Reject unauthenticated request. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-OTHERS-005` | `DELETE /sessions/others` | Negative | Handle a user with no other sessions. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-OTHERS-006` | `DELETE /sessions/others` | Negative | Handle repeated request safely. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-OTHERS-007` | `DELETE /sessions/others` | Security | Verify current session identity is correctly identified. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSION-OTHERS-008` | `DELETE /sessions/others` | Security | Verify this operation cannot revoke sessions belonging to another user. | TBD | Not Implemented | — | — | — |

### Revoke all sessions

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-SESSIONS-DELETE-001` | `DELETE /sessions` | Positive | Revoke all sessions belonging to the authenticated user. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-DELETE-002` | `DELETE /sessions` | Positive | Verify all corresponding refresh tokens are invalidated. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-DELETE-003` | `DELETE /sessions` | Positive | Handle repeated revocation safely. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-DELETE-004` | `DELETE /sessions` | Negative | Reject unauthenticated request. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-DELETE-005` | `DELETE /sessions` | Security | Verify no other user's sessions are affected. | TBD | Not Implemented | — | — | — |
| `AUTH-SESSIONS-DELETE-006` | `DELETE /sessions` | Security | Verify revoked refresh tokens cannot be reused. | TBD | Not Implemented | — | — | — |

### Authentication and authorization

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-CROSS-001` | `Cross-endpoint` | Cross-cutting | Every protected endpoint rejects requests without authentication. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-002` | `Cross-endpoint` | Cross-cutting | Reject malformed, expired, and invalid JWTs. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-003` | `Cross-endpoint` | Cross-cutting | Verify JWT subject and account ownership on every user-scoped operation. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-004` | `Cross-endpoint` | Cross-cutting | Verify revoked sessions and tokens follow the documented invalidation policy. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-005` | `Cross-endpoint` | Cross-cutting | Verify public endpoints do not accidentally expose protected data. | TBD | Not Implemented | — | — | — |

### Input validation

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-CROSS-006` | `Cross-endpoint` | Cross-cutting | Test missing, null, blank, oversized, and malformed fields. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-007` | `Cross-endpoint` | Cross-cutting | Test malformed JSON and unsupported content types. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-008` | `Cross-endpoint` | Cross-cutting | Verify validation errors do not expose stack traces or internal details. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-009` | `Cross-endpoint` | Cross-cutting | Verify consistent error response structure. | TBD | Not Implemented | — | — | — |

### Rate limiting

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-CROSS-010` | `Cross-endpoint` | Cross-cutting | Verify configured limits at the boundary and one request beyond the limit. | P2 | Not Implemented | — | — | — |
| `AUTH-CROSS-011` | `Cross-endpoint` | Cross-cutting | Verify rate-limit window reset. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-012` | `Cross-endpoint` | Cross-cutting | Verify concurrent requests cannot bypass limits. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-013` | `Cross-endpoint` | Cross-cutting | Verify client-supplied forwarding headers cannot spoof trusted client identity. | P1 | Not Implemented | — | — | — |
| `AUTH-CROSS-014` | `Cross-endpoint` | Cross-cutting | Verify rate-limit behavior across application instances if horizontally scaled. | P2 | Not Implemented | — | — | — |
| `AUTH-CROSS-015` | `Cross-endpoint` | Cross-cutting | Verify rate-limit storage does not grow without bounds. | TBD | Not Implemented | — | — | — |

### Token and OTP lifecycle

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-CROSS-016` | `Cross-endpoint` | Cross-cutting | Verify expiration boundaries. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-017` | `Cross-endpoint` | Cross-cutting | Verify single-use consumption. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-018` | `Cross-endpoint` | Cross-cutting | Verify rotation invalidates previous credentials. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-019` | `Cross-endpoint` | Cross-cutting | Verify concurrent consumption is atomic. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-020` | `Cross-endpoint` | Cross-cutting | Verify secure random generation for security-sensitive values. | P1 | Not Implemented | — | — | — |
| `AUTH-CROSS-021` | `Cross-endpoint` | Cross-cutting | Verify secrets are not written to logs, traces, or error responses. | TBD | Not Implemented | — | — | — |

### Availability and failure handling

| Test ID | Endpoint / Scope | Type | Scenario | Priority | Status | Automated test reference | Defect / Issue | Last verified commit |
|---|---|---|---|---|---|---|---|---|
| `AUTH-CROSS-022` | `Cross-endpoint` | Cross-cutting | Simulate database failures. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-023` | `Cross-endpoint` | Cross-cutting | Simulate email provider failures. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-024` | `Cross-endpoint` | Cross-cutting | Verify failures are reported accurately and do not produce false success responses. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-025` | `Cross-endpoint` | Cross-cutting | Verify transaction rollback leaves token and account state consistent. | TBD | Not Implemented | — | — | — |
| `AUTH-CROSS-026` | `Cross-endpoint` | Cross-cutting | Verify repeated requests do not create duplicate side effects. | TBD | Not Implemented | — | — | — |

## 6. Execution and maintenance rules

- Keep test IDs stable; do not silently rename or reuse an ID.
- Update this matrix when the source specification adds, removes, or changes cases.
- Record automated test references using repository-relative paths and test names.
- Record defect references using the corresponding issue identifier or URL.
- Set `Passing` or `Failing` only after execution evidence exists.
- Record the exact commit SHA associated with the latest verified execution.
- Keep priority `TBD` until risk assessment explicitly assigns P0, P1, or P2.

## 7. Source of truth

- Scenario definitions: `docs/testing/auth/AUTH_API_TEST_SPEC.md`
- Endpoint inventory: AUTH controller mappings
- Execution evidence: automated test reports and CI runs
