# Anima Unity — CI/CD Pipeline Documentation

> **Last Updated:** 23 Agustus 2026
> **Status:** Living document — diperbarui seiring evolusi pipeline

---

## 1. Overview

AnimaUnity menggunakan **GitHub Actions** untuk *continuous integration* dan *deployment*. Seluruh workflow didefinisikan di `.github/workflows/`.

---

## 2. Workflows

### 2.1 Kotlin CI/CD (`kotlin-ci.yml`)

**Trigger**
- Push ke: `develop`, `staging`, `main`
- Pull Request ke: `develop`, `staging`, `main`

**Jobs**

| Job | Langkah |
|---|---|
| `build-and-test` | Setup Java 21 (Temurin) → Cache Gradle dependencies → `./gradlew compileKotlin` → `./gradlew test` → Comment PR status |

**Status:** ✅ Active

---

### 2.2 Commit Lint (`commitlint.yml`)

**Trigger**
- Pull Request ke: `develop`, `staging`, `main`

**Jobs**

| Job | Langkah |
|---|---|
| `validate-commit` | Setup Node.js 20 → Install commitlint → Validate PR title |

**Valid Formats**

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

### 2.3 Semantic Release (`release.yml`)

**Trigger**
- Push ke: `main` saja

**Jobs**

| Job | Langkah |
|---|---|
| `release` | Auto generate version (`v1.0.0`) → Auto generate `CHANGELOG.md` → Auto create GitHub Release |

**Versioning Rules**

| Commit Type | Version Bump |
|---|---|
| `feat` | MINOR (`x.1.0`) |
| `fix` | PATCH (`x.x.1`) |
| `BREAKING CHANGE` | MAJOR (`2.0.0`) |

**Status:** ✅ Active

---

### 2.4 Discord Notification (`discord.yml`)

**Trigger**
- Push ke: `main`
- Pull Request events

**Status:** ✅ Active

---

### 2.5 Mobile CI (`mobile.yml`)

**Trigger**
- Push ke: `develop`, `main`
- Pull Request

**Status:** ✅ Active

---

## 3. Branch Strategy

```
main (production)
  ↑
staging (pre-production)
  ↑
develop (development)
  ↑
feature branches (delix/feat-*)
```

### 3.1 Branch Naming Convention

| Prefix | Kegunaan |
|---|---|
| `delix/feat-*` | Fitur baru |
| `delix/fix-*` | Bug fix |
| `delix/docs-*` | Dokumentasi |
| `hotfix/*` | Production hotfix |

---

## 4. Environment Configuration

### 4.1 Profiles

- **development** — Local development
- **staging** — Staging environment
- **production** — Production environment

### 4.2 Environment Files

- `application-development.properties`
- `application-staging.properties`
- `application-production.properties`

---

## 5. Security

- Seluruh workflow berjalan dengan *minimal required permissions*.
- `GH_TOKEN` menggunakan `secrets.GITHUB_TOKEN`.
- Tidak ada secrets yang terekspos di logs.

---

## 6. Workflow Status Summary

| Workflow | Status | Trigger |
|---|:---:|---|
| `kotlin-ci.yml` | ✅ Active | Push/PR → `develop`, `staging`, `main` |
| `commitlint.yml` | ✅ Active | PR → `develop`, `staging`, `main` |
| `release.yml` | ✅ Active | Push → `main` |
| `discord.yml` | ✅ Active | Push → `main`, PR events |
| `mobile.yml` | ✅ Active | Push/PR → `develop`, `main` |

---

*Dokumen ini merupakan bagian dari `docs/ci-cd/` pada repository `animaunity-hq`.*
