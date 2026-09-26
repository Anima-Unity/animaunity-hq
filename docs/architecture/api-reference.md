# API Reference

This document provides a comprehensive detailed reference of all available API endpoints in the Anima Unity ecosystem.

## 🛡️ General Information

**Base URL:** `http://localhost:8080/api/v1`
**Content-Type:** `application/json`
**Authentication:** Bearer Token (JWT) required for protected endpoints.

---

## 🔑 1. Authentication & System
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | ❌ | Register a new user account |
| `POST` | `/auth/login` | ❌ | Authenticate user and return JWT |
| `POST` | `/auth/refresh` | ❌ | Refresh expired access token |
| `POST` | `/auth/oauth2/*` | ❌ | Social login via Google/Apple/etc |
| `POST` | `/auth/mfa/setup` | 👤 | Initialize Multi-Factor Authentication |
| `POST` | `/auth/mfa/verify` | Partial | Verify MFA token for login |
| `POST` | `/auth/password-reset` | ❌ | Initiate password recovery flow |
| `GET` | `/health` | ❌ | System health check and status |

---

## 🐾 2. Pet & Medical Management
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/pets` | 👤 | List all pets (paginated) |
| `POST` | `/pets` | 👤 | Register a new pet |
| `GET` | `/pets/{id}/public-medical-record` | ❌ | Publicly accessible medical summary (filtered) |
| `POST` | `/pets/{id}/medical-records` | 👤/🩺 | Add a new medical record (Owners/Vets) |
| `PUT` | `/pets/{id}` | 👤 | Update pet basic information |

---

## 🩺 3. Vet & Clinic Services
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/vets/clinics` | ❌ | List all verified veterinary clinics |
| `POST` | `/vets/clinics` | 👤 | Submit clinic registration for verification |
| `GET` | `/vets/doctors` | ❌ | List all available licensed veterinarians |
| `POST` | `/vets/appointments` | 👤 | Book a medical appointment |
| `PUT` | `/vets/appointments/{id}/status` | 🩺 | Update appointment status (Confirmed/Completed) |
| `POST` | `/vets/reviews` | 👤 | Submit a review for a clinic or doctor |

---

## 💰 4. Donation & Funding
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/donations/campaigns` | ❌ | List all active donation campaigns |
| `POST` | `/donations/campaigns` | 👤 | Create a new funding campaign |
| `POST` | `/donations` | 👤 | Process a donation transaction |

---

## 📦 5. Supply Chain & Adoption
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/supply-chain/adoption-requests` | 👤 | Submit a request to adopt a pet |
| `POST` | `/supply-chain/adoption-agreements/sign` | 👤 | Digitally sign the adoption agreement |
| `GET` | `/supply-chain/adoption-status/{id}` | 👤 | Track adoption request progress |

---

## 💬 6. Community & Social
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/community/posts` | ❌ | View public feed of posts |
| `POST` | `/community/posts` | 👤 | Create a new community post |
| `POST` | `/community/replies` | 👤 | Reply to a specific post |
| `POST` | `/community/posts/{id}/upvote` | 👤 | Upvote a post |

---

## 👑 7. Admin Operations
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/admin/users` | 👑 | Manage all registered users |
| `POST` | `/admin/moderation/approve-adoption` | 👑 | Approve/Reject adoption requests |
| `POST` | `/admin/moderation/verify-shelter` | 👑 | Verify shelter legitimacy |
| `GET` | `/admin/audit-logs` | 👑 | View system-wide audit trails |
