# CI/CD Pipeline Documentation

## Overview

AnimaUnity uses GitHub Actions for continuous integration and deployment. All workflows are defined in `.github/workflows/`.

## Workflows

### 1. Kotlin CI/CD (`kotlin-ci.yml`)

**Trigger:**
- Push to: `develop`, `staging`, `main`
- Pull Request to: `develop`, `staging`, `main`

**Jobs:**
1. **build-and-test**
   - Setup Java 21 (Temurin)
   - Cache Gradle dependencies
   - `./gradlew compileKotlin`
   - `./gradlew test`
   - Comment PR status

**Status:** ✅ Active

---

### 2. Commit Lint (`commitlint.yml`)

**Trigger:**
- Pull Request to: `develop`, `staging`, `main`

**Jobs:**
1. **validate-commit**
   - Setup Node.js 20
   - Install commitlint
   - Validate PR title

**Valid Formats:**
```
feat(scope): deskripsi
fix(scope): deskripsi
docs(scope): deskripsi
refactor(scope): deskripsi
test(scope): deskripsi
ci(scope): deskripsi
chore(scope): deskripsi
```

**Status:** ✅ Active

---

### 3. Semantic Release (`release.yml`)

**Trigger:**
- Push to: `main` only

**Jobs:**
1. **release**
   - Auto generate version (v1.0.0)
   - Auto generate CHANGELOG.md
   - Auto create GitHub Release

**Versioning:**
- `feat` → MINOR (x.1.0)
- `fix` → PATCH (x.x.1)
- `BREAKING CHANGE` → MAJOR (2.0.0)

**Status:** ✅ Active

---

### 4. Discord Notification (`discord.yml`)

**Trigger:**
- Push to: `main`
- Pull Request events

**Status:** ✅ Active

---

### 5. Mobile CI (`mobile.yml`)

**Trigger:**
- Push to: `develop`, `main`
- Pull Request

**Status:** ✅ Active

---

## Branch Strategy

```
main (production)
  ↑
staging (pre-production)
  ↑
develop (development)
  ↑
feature branches (delix/feat-*)
```

### Branch Naming Convention
- `delix/feat-*` - Feature baru
- `delix/fix-*` - Bug fix
- `delix/docs-*` - Dokumentasi
- `hotfix/*` - Production hotfix

---

## Environment Configuration

### Profiles
- **development** - Local development
- **staging** - Staging environment
- **production** - Production environment

### Environment Files
- `application-development.properties`
- `application-staging.properties`
- `application-production.properties`

---

## Security

- All workflows run with minimal required permissions
- GH_TOKEN using `secrets.GITHUB_TOKEN`
- No secrets exposed in logs

---

## Status

| Workflow | Status | Trigger |
|----------|--------|---------|
| kotlin-ci.yml | ✅ Active | Push/PR develop, staging, main |
| commitlint.yml | ✅ Active | PR develop, staging, main |
| release.yml | ✅ Active | Push main |
| discord.yml | ✅ Active | Push main, PR |
| mobile.yml | ✅ Active | Push/PR develop, main |

Last Updated: 13 Mei 2026