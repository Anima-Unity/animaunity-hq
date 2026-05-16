# ADR-001 — Monorepo Structure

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

## Consequences
- ✅ Single repository for all applications
- ✅ Easy coordination of cross-app changes
- ✅ `api-types` shared without publishing to npm registry
- ✅ CI/CD with path filtering per app
- ⚠️ No built-in caching from monorepo tooling
- ✅ Successful migration from Laravel to Kotlin

## Date
May 2026

## Last Updated
May 16, 2026 - Updated tech stack after Laravel → Kotlin migration