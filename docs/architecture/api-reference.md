# API Reference

Referensi endpoint HTTP untuk backend AnimaUnity. Dokumentasi ini disusun dari
mapping controller dan aturan otorisasi Spring Security yang ada di repository.

> **Verification boundary:** daftar method dan path di bawah berasal dari source
> code. Ini bukan bukti bahwa seluruh endpoint telah diuji melalui runtime,
> integrasi, atau end-to-end test. Perilaku request, response, dan business rules
> dapat berubah mengikuti implementasi service.

## 1. General Information

| Item | Value |
|---|---|
| Local base URL | `http://localhost:8080` |
| API prefix | `/api/v1` |
| Default request content type | `application/json` |
| Authentication | Bearer JWT for protected endpoints |
| Application model | Stateless HTTP security |

Endpoint path pada tabel menggunakan prefix `/api/v1` agar dapat dibaca langsung
dan dicoba dengan base URL server.

### Authentication labels

| Label | Meaning |
|---|---|
| Public | Tidak memerlukan JWT menurut konfigurasi HTTP security |
| Authenticated | Memerlukan autentikasi JWT |
| Admin | Memerlukan authority admin menurut aturan security atau method-level authorization |
| Conditional | Akses bergantung pada profile aplikasi atau aturan tambahan |

Hak akses pada level resource, misalnya kepemilikan pet, klinik, atau appointment,
dapat memiliki pemeriksaan tambahan di controller/service. Label di sini tidak
menggantikan pemeriksaan tersebut.

## 2. Authentication & Account

### 2.1 Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/register` | Public | Register an account |
| `POST` | `/api/v1/auth/login` | Public | Authenticate an account |
| `GET` | `/api/v1/auth/me` | Authenticated | Get the current authenticated user |
| `POST` | `/api/v1/auth/logout` | Authenticated | Log out the current user |
| `POST` | `/api/v1/auth/refresh` | Public | Exchange a refresh token for renewed tokens |
| `POST` | `/api/v1/auth/revoke` | Authenticated | Revoke a refresh token |
| `POST` | `/api/v1/auth/oauth2/login` | Public | Authenticate through the OAuth2 login endpoint |
| `POST` | `/api/v1/auth/me/avatar` | Authenticated | Upload the current user's avatar |

The avatar endpoint uses `multipart/form-data`.

### 2.2 Email verification

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/email/verify` | Public | Verify an email using the submitted verification data |
| `GET` | `/api/v1/auth/email/verify-link` | Public | Verify an email through a tokenized HTML link |
| `POST` | `/api/v1/auth/email/resend` | Public | Request another verification email |
| `GET` | `/api/v1/auth/email/check` | Public | Check verification status using an email query parameter |
| `GET` | `/api/v1/auth/email/status` | Public | Retrieve email verification status |

### 2.3 Multi-factor authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/mfa/setup` | Authenticated | Initialize MFA enrollment |
| `POST` | `/api/v1/auth/mfa/verify` | Authenticated | Verify an MFA code |
| `GET` | `/api/v1/auth/mfa/status` | Authenticated | Retrieve MFA status |
| `POST` | `/api/v1/auth/mfa/disable` | Authenticated | Disable MFA |
| `POST` | `/api/v1/auth/mfa/reset-request` | Public | Request an MFA recovery code |
| `POST` | `/api/v1/auth/mfa/reset-verify` | Public | Verify an MFA recovery request |

The reset endpoints are public recovery flows. Their public status does not imply
that the recovery operation is unrestricted; application-level validation still
applies.

### 2.4 Password recovery

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/password/forgot` | Public | Request password recovery |
| `POST` | `/api/v1/auth/password/reset` | Public | Submit a password reset |

## 3. User Profile & Sessions

### 3.1 User profile

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/users/me/profile` | Authenticated | Retrieve the current user's profile |
| `PUT` | `/api/v1/users/me/profile` | Authenticated | Update the current user's profile |
| `POST` | `/api/v1/users/me/avatar` | Authenticated | Upload the current user's avatar |
| `PUT` | `/api/v1/users/me/account/password` | Authenticated | Change the current account password |
| `POST` | `/api/v1/users/me/account/deactivate` | Authenticated | Deactivate the current account |
| `GET` | `/api/v1/users/{id}/profile` | Public | Retrieve a public user profile |

The profile avatar endpoint uses `multipart/form-data`.

### 3.2 Session management

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/auth/sessions` | Authenticated | List the current user's sessions |
| `DELETE` | `/api/v1/auth/sessions/{sessionId}` | Authenticated | Revoke a selected session |
| `DELETE` | `/api/v1/auth/sessions/others` | Authenticated | Revoke other sessions |
| `DELETE` | `/api/v1/auth/sessions` | Authenticated | Revoke all sessions |

## 4. Pets & Medical Records

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/pets` | Public | Browse the pet catalog |
| `GET` | `/api/v1/pets/{id}` | Public | Retrieve a pet detail |
| `GET` | `/api/v1/pets/my-pets` | Authenticated | List the current user's pets |
| `POST` | `/api/v1/pets` | Authenticated | Register a pet |
| `PUT` | `/api/v1/pets/{id}` | Authenticated | Update pet information |
| `DELETE` | `/api/v1/pets/{id}` | Authenticated | Delete a pet |
| `POST` | `/api/v1/pets/{id}/photos` | Authenticated | Upload pet photos |
| `DELETE` | `/api/v1/pets/{id}/photos/{photoId}` | Authenticated | Delete a pet photo |
| `GET` | `/api/v1/pets/{id}/medical-summary` | Authenticated | Retrieve a pet's medical summary |
| `GET` | `/api/v1/pets/{id}/medical-records` | Authenticated | List a pet's medical records |
| `POST` | `/api/v1/pets/{id}/medical-records` | Authenticated | Add a medical record |
| `DELETE` | `/api/v1/pets/{id}/medical-records/{recordId}` | Authenticated | Delete a medical record |

Photo upload uses `multipart/form-data`.

The catalog and pet detail GET routes are configured as public. Medical subroutes
are not covered by that public-read rule and therefore require authentication.

## 5. Veterinary Services

### 5.1 Clinics

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/vets` | Public | Browse the clinic directory |
| `POST` | `/api/v1/vets` | Authenticated | Create a clinic |
| `GET` | `/api/v1/vets/clinics/{clinicId}` | Authenticated | Retrieve clinic details |
| `PUT` | `/api/v1/vets/clinics/{clinicId}` | Authenticated | Update clinic information |
| `POST` | `/api/v1/vets/clinics/{clinicId}/image` | Authenticated | Upload a clinic image |
| `POST` | `/api/v1/vets/clinics/{clinicId}/banner` | Authenticated | Upload a clinic banner |
| `PATCH` | `/api/v1/vets/clinics/{clinicId}/verify` | Authenticated* | Verify a clinic |
| `GET` | `/api/v1/vets/admin/clinics` | Authenticated* | List clinics for administration |

Image and banner uploads use `multipart/form-data`.

### 5.2 Doctors

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/vets/clinics/{clinicId}/doctors` | Authenticated | List doctors assigned to a clinic |
| `POST` | `/api/v1/vets/clinics/{clinicId}/doctors` | Authenticated | Add a doctor to a clinic |
| `DELETE` | `/api/v1/vets/clinics/{clinicId}/doctors/{doctorId}` | Authenticated | Remove a doctor from a clinic |
| `PATCH` | `/api/v1/vets/clinics/{clinicId}/lead-doctor` | Authenticated | Change the clinic's lead doctor |
| `GET` | `/api/v1/vets/admin/doctors` | Authenticated* | List doctors for administration |
| `PATCH` | `/api/v1/vets/admin/doctors/{doctorId}/verify` | Authenticated* | Verify a doctor |
| `GET` | `/api/v1/vets/doctors/{doctorId}/schedules` | Authenticated | Retrieve a doctor's schedules |
| `PUT` | `/api/v1/vets/doctors/{doctorId}/schedules` | Authenticated | Update a doctor's schedules |
| `POST` | `/api/v1/vets/doctors/register` | Authenticated | Register a doctor profile |
| `GET` | `/api/v1/vets/doctors/me` | Authenticated | Retrieve the current doctor's profile |
| `PUT` | `/api/v1/vets/doctors/me` | Authenticated | Update the current doctor's profile |
| `POST` | `/api/v1/vets/doctors/me/photo` | Authenticated | Upload the current doctor's photo |
| `POST` | `/api/v1/vets/doctors/sip-document` | Authenticated | Upload a doctor's SIP document |

Doctor photo and SIP document uploads use `multipart/form-data`.

### 5.3 Appointments, reviews & medical records

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/vets/appointments` | Authenticated | Book an appointment |
| `GET` | `/api/v1/vets/appointments/me` | Authenticated | List the current user's appointments |
| `GET` | `/api/v1/vets/doctors/{doctorId}/appointments` | Authenticated | List appointments for a doctor |
| `PATCH` | `/api/v1/vets/appointments/{appointmentId}/status` | Authenticated | Update appointment status |
| `POST` | `/api/v1/vets/reviews` | Authenticated | Submit a veterinary review |
| `GET` | `/api/v1/vets/clinics/{clinicId}/reviews` | Authenticated | List reviews for a clinic |
| `POST` | `/api/v1/vets/reviews/{reviewId}/reply` | Authenticated | Reply to a review |
| `POST` | `/api/v1/vets/appointments/{appointmentId}/medical-records` | Authenticated | Create a medical record from an appointment |
| `GET` | `/api/v1/vets/medical-records` | Authenticated | List medical records issued by the current doctor |

The `/api/v1/vets` directory root has a public GET rule. Nested veterinary routes
fall back to authenticated access unless a method-level admin authorization
applies. Resource ownership and role checks may impose additional restrictions.

## 6. Shelters & Adoption

### 6.1 Shelters

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/shelters/register` | Authenticated | Register a shelter |

### 6.2 Adoption

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/pets/{id}/adopt` | Authenticated | Submit an adoption application |
| `POST` | `/api/v1/adoption-requests/{requestId}/approve` | Authenticated | Approve an adoption request |
| `POST` | `/api/v1/adoption-agreements/{agreementId}/sign` | Authenticated | Sign an adoption agreement |
| `PUT` | `/api/v1/admin/adoption-requests/{requestId}/review` | Admin | Review an adoption request |
| `PUT` | `/api/v1/admin/shelters/{shelterId}/verify` | Admin | Verify a shelter |

The authenticated label reflects the HTTP security matcher. Application-level
authorization and eligibility checks may further restrict who can approve or
sign an adoption request.

## 7. Community

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/community/posts` | Public | Browse community posts |
| `GET` | `/api/v1/community/posts/{postId}` | Public | Retrieve a post |
| `GET` | `/api/v1/community/posts/{postId}/replies` | Public | List replies to a post |
| `POST` | `/api/v1/community/posts` | Authenticated | Create a post |
| `POST` | `/api/v1/community/posts/{postId}/upvote` | Authenticated | Toggle a post upvote |
| `POST` | `/api/v1/community/posts/{postId}/bookmark` | Authenticated | Toggle a post bookmark |
| `POST` | `/api/v1/community/posts/{postId}/replies` | Authenticated | Create a reply |
| `DELETE` | `/api/v1/community/posts/{postId}` | Authenticated | Delete a post |
| `DELETE` | `/api/v1/community/replies/{replyId}` | Authenticated | Delete a reply |

Community GET routes are configured for public access. Mutations require
authentication; ownership and moderation rules may apply.

## 8. PawHelp Donations & Payment Callback

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/pawhelp/campaigns` | Authenticated | Create a donation campaign |
| `POST` | `/api/v1/pawhelp/campaigns/{campaignId}/donate` | Authenticated | Submit a donation |
| `POST` | `/api/v1/callback/midtrans` | Public | Receive a Midtrans payment callback |

The controller mapping currently exposes campaign creation and donation
submission. A public campaign-list GET endpoint is not defined in the inspected
controller and is therefore not listed here.

The payment callback is public at the HTTP security layer. Payment authenticity
must be validated by the callback implementation.

## 9. Notifications

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/notifications` | Authenticated | List the current user's notifications |
| `PATCH` | `/api/v1/notifications/{id}/read` | Authenticated | Mark a notification as read |
| `PATCH` | `/api/v1/notifications/read-all` | Authenticated | Mark all notifications as read |
| `DELETE` | `/api/v1/notifications/{id}` | Authenticated | Delete a notification |

## 10. Administration & Audit

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/admin/users` | Admin | List users |
| `PUT` | `/api/v1/admin/users/{id}` | Admin | Update a user |
| `PUT` | `/api/v1/admin/shelters/{shelterId}/verify` | Admin | Verify a shelter |
| `PUT` | `/api/v1/admin/adoption-requests/{requestId}/review` | Admin | Review an adoption request |
| `GET` | `/api/v1/admin/audit` | Admin | Retrieve audit logs |

Admin routes under `/api/v1/admin/**` require an accepted admin authority
in the Spring Security configuration.

The four veterinary administration routes marked `Authenticated*` declare
method-level `@PreAuthorize` restrictions for `ADMIN` or `SUPERADMIN`.
However, no `@EnableMethodSecurity` or `@EnableGlobalMethodSecurity`
configuration was found in the inspected Kotlin/Java source. Their
method-level role enforcement is therefore **not verified**; the inspected
HTTP security rules establish authentication for `/api/v1/vets/**`, not
confirmed admin-only access.

`Authenticated*` means authentication is required by the inspected HTTP
security rules, while the additional method-level role restriction remains
unverified.

## 11. Health & Operational Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/health` | Conditional | Application health response |
| `GET` | `/` | Conditional | Root application endpoint |

The root and health routes are explicitly public in non-production profiles.
In production, they fall through to the general authenticated rule unless
another deployment-level configuration changes that behavior.

Springdoc and actuator access are profile-dependent:
- Non-production profiles permit the configured docs and actuator paths.
- Production explicitly denies `/docs/**`, `/v3/api-docs/**`,
  `/swagger-ui/**`, and `/actuator/**`.

## 12. Request Content Types

Most JSON endpoints use `application/json`.

The following endpoints explicitly declare multipart upload handling:

- `POST /api/v1/auth/me/avatar`
- `POST /api/v1/users/me/avatar`
- `POST /api/v1/pets/{id}/photos`
- `POST /api/v1/vets/clinics/{clinicId}/image`
- `POST /api/v1/vets/clinics/{clinicId}/banner`
- `POST /api/v1/vets/doctors/me/photo`
- `POST /api/v1/vets/doctors/sip-document`

`GET /api/v1/auth/email/verify-link` produces an HTML response.

## 13. Documentation Scope & Maintenance

- Endpoint paths and HTTP methods are based on controller mapping annotations.
- Access labels are based on the inspected `SecurityConfig` and visible
  method-level authorization annotations.
- Controller mappings do not guarantee that a business flow is complete or
  operational in every environment.
- Request DTO fields, response schemas, validation constraints, pagination
  parameters, and error payloads are intentionally not specified here unless
  they have been separately verified.
- WebSocket routes are not HTTP REST endpoints and are outside this reference.
- Update this document when controller mappings or security rules change.
