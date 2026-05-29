# adr-001 — Monorepo Structure

## Status
**Accepted** - Still valid

## Context
Project AnimaUnity HQ consists of multiple applications with different stacks. Originally planned with Laravel (PHP), now migrated to Kotlin/Spring Boot.

## Decision
Use manual monorepo without special tooling like Turborepo or Nx.

## Tech Stack (Current)
- **Backend:** Kotlin + Spring Boot 3.x (migrated from Laravel)
- **Database:** PostgreSQL
- **Auth:** JWT (not Laravel Sanctum)
- **Mobile:** React Native + Expo
- **CI/CD:** GitHub Actions

## Project Structure
```
animaunity-hq/
├── apps/
│   ├── backend-kotlin/     # Kotlin Spring Boot API
│   └── mobile/              # React Native + Expo
├── docs/
│   ├── adr/                 # Architecture Decision Records
│   ├── api/                 # API Documentation
│   ├── ci-cd/               # CI/CD Documentation
│   └── security/            # Security Documentation
└── .github/
    └── workflows/           # GitHub Actions
```

## Consequences
- ✅ Single repository for all applications
- ✅ Easy coordination of cross-app changes
- ✅ API types shared without publishing to npm registry
- ✅ CI/CD with path filtering per app
- ✅ Successful migration from Laravel to Kotlin

## Date
May 2026

## Last Updated
May 17, 2026 - Updated tech stack after Laravel → Kotlin migration