# Architecture Overview

## Tech Stack

### Backend
- **Language:** Kotlin 1.9
- **Framework:** Spring Boot 3.x
- **Database:** PostgreSQL
- **Auth:** JWT (not Laravel Sanctum)
- **Migration:** Flyway

### Mobile
- **Framework:** React Native + Expo
- **Routing:** Expo Router
- **State Management:** Context API / Redux

### Infrastructure
- **Hosting:** (TBD)
- **CI/CD:** GitHub Actions
- **Container:** Docker

---

## Project Structure

```
animaunity-hq/
├── apps/
│   ├── backend-kotlin/     # Kotlin Spring Boot API
│   │   ├── src/
│   │   │   ├── main/kotlin/com/animaunity/animaunity/
│   │   │   │   ├── config/      # Security, CORS, etc
│   │   │   │   ├── controller/ # REST endpoints
│   │   │   │   ├── dto/        # Request/Response DTOs
│   │   │   │   ├── model/      # JPA entities
│   │   │   │   ├── repository/ # JPA repositories
│   │   │   │   └── service/    # Business logic
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── db/migration/ # Flyway migrations
│   │   └── build.gradle.kts
│   │
│   └── mobile/              # React Native + Expo
│       ├── app/             # Expo Router pages
│       ├── components/      # Reusable components
│       ├── utils/           # API, helpers
│       └── package.json
│
├── docs/
│   ├── adr/                 # Architecture Decision Records
│   ├── api/                 # API Documentation
│   ├── ci-cd/               # CI/CD Documentation
│   └── architecture/        # Architecture docs
│
├── infra/
│   └── docker/              # Docker configurations
│
└── .github/
    └── workflows/           # GitHub Actions
```

---

## API Endpoints

### Base URL
- Development: `http://localhost:8080/api/v1`
- Production: (TBD)

### Authentication

| Method | Endpoint | Auth Required | Status |
|--------|----------|---------------|--------|
| POST | `/auth/register` | No | ✅ |
| POST | `/auth/login` | No | ✅ |
| GET | `/auth/me` | Yes | ✅ |
| POST | `/auth/logout` | Yes | ✅ |
| GET | `/health` | No | ✅ |

### User (Coming Soon)
- GET/PATCH `/profile`
- GET/POST/PUT/DELETE `/pets`
- GET `/appointments`

### Doctor (Coming Soon)
- GET `/doctor/dashboard`
- GET/POST/DELETE `/doctor/schedules`

### Admin (Coming Soon)
- GET `/admin/dashboard`
- GET/PUT `/admin/users`

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    email_verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## Security

### JWT Configuration
- Secret: Via environment variable `JWT_SECRET`
- Expiration: 1 hour (3600000ms)
- Algorithm: HMAC-SHA256

### Spring Security
- Stateless JWT authentication
- CSRF disabled
- Public endpoints: `/auth/**`, `/health`, `/actuator/**`

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SPRING_PROFILE` | dev/staging/production | Yes |
| `DB_URL` | PostgreSQL connection URL | Yes |
| `DB_USER` | Database username | Yes |
| `DB_PASSWORD` | Database password | Yes |
| `JWT_SECRET` | JWT signing key | Yes |

---

## Migration Status

### Completed
- ✅ V1__init_users.sql

### Pending
- 🔜 User profile tables
- 🔜 Pet tables
- 🔜 Appointment tables
- 🔜 Doctor schedule tables

---

## Status

| Component | Status |
|-----------|---------|
| Backend (Kotlin) | ✅ Ready |
| Auth API | ✅ Complete |
| Health Endpoint | ✅ Complete |
| User API | 🔜 In Progress |
| Doctor API | 🔜 Planned |
| Admin API | 🔜 Planned |
| Mobile Integration | 🔜 Planned |

Last Updated: 13 Mei 2026