# adr-007: API Documentation Strategy

> **Status:** `Accepted` · **Date:** 2026-05-16 · **Project:** Anima Unity Backend

---

## Table of Contents

- [Context](#context)
- [Problem Statement](#problem-statement)
- [Decision](#decision)
  - [1. SpringDoc OpenAPI](#1-springdoc-openapi)
  - [2. Scalar UI](#2-scalar-ui)
  - [3. Redocly CLI](#3-redocly-cli)
  - [4. GitHub Actions Integration](#4-github-actions-integration)
- [Architecture Overview](#architecture-overview)
- [Consequences](#consequences)
- [Compliance Checklist](#compliance-checklist)
- [References](#references)

---

## Visual Docs



![ADR-007 Architecture & CI/CD Flow](images/ADR-007.png)

## Context

Anima Unity backend dibangun di atas **Kotlin + Spring Boot** dengan tiga environment:

| Environment | Purpose |
|-------------|---------|
| `development` | Active development, docs enabled |
| `staging` | Pre-release validation, docs enabled |
| `production` | Live traffic, **docs disabled** |

Kebutuhan utama yang mendorong keputusan ini:

- Dokumentasi harus **auto-generate dari kode** — single source of truth, tidak ada drift antara docs dan implementasi
- UI yang **bersih dan intuitif** untuk konsumsi tim internal
- Dapat di-**lint dan di-enforce via CI/CD** — gagal lint = gagal merge
- **Zero additional infrastructure cost** — semua tooling open source
- Docs **tidak ter-expose di production** — keamanan by default

---

## Problem Statement

Tanpa standar dokumentasi yang di-enforce secara otomatis, tim cenderung mengalami:

1. **Docs drift** — implementasi berubah, dokumentasi tidak ikut update
2. **Inkonsistensi naming** — `/getUser`, `/create_order`, `/DeleteItem` campur aduk
3. **Missing context** — endpoint tanpa summary atau response schema membebani reviewer
4. **Manual overhead** — menulis dan menjaga docs secara manual tidak sustainable

---

## Decision

Mengadopsi stack dokumentasi berikut sebagai standar resmi Anima Unity:

### 1. SpringDoc OpenAPI

Auto-generate OpenAPI 3.x spec langsung dari anotasi Kotlin di runtime.

```kotlin
// Contoh anotasi pada controller
@Tag(name = "Animals", description = "Animal rescue and management endpoints")
@RestController
@RequestMapping("/api/v1/animals")
class AnimalController {

    @Operation(
        summary = "Get animal by ID",
        description = "Retrieve a single animal record by its unique identifier"
    )
    @ApiResponses(value = [
        ApiResponse(responseCode = "200", description = "Animal found"),
        ApiResponse(responseCode = "404", description = "Animal not found"),
        ApiResponse(responseCode = "401", description = "Unauthorized")
    ])
    @GetMapping("/{id}")
    fun getAnimalById(@PathVariable id: UUID): ResponseEntity<AnimalResponse> { ... }
}
```

**Spec endpoint:** `GET /v3/api-docs`

---

### 2. Scalar UI

Render dokumentasi interaktif di `/docs`. Embedded langsung di Spring Boot — tidak membutuhkan server atau deployment terpisah.

```properties
# application-development.properties
springdoc.swagger-ui.enabled=false
springdoc.api-docs.enabled=true
scalar.docs.enabled=true
scalar.docs.path=/docs

# application-production.properties
springdoc.api-docs.enabled=false
scalar.docs.enabled=false
```

> **Security note:** Scalar UI dan `/v3/api-docs` di-whitelist di `SecurityConfig.kt` **hanya** untuk profile non-production.

---

### 3. Redocly CLI

Lint OpenAPI spec via CI/CD menggunakan ruleset yang di-define di `redocly.yaml`.

```yaml
# redocly.yaml
apis:
  anima-unity:
    root: openapi.yaml

rules:
  operation-summary: error        # Semua endpoint wajib punya summary
  no-ambiguous-paths: error       # Path tidak boleh ambigu
  no-http-verbs-in-paths: error   # Larang /getUser, /createOrder, /deleteItem
  path-kebab-case: warn           # Konsistensi: /animal-records bukan /animalRecords
```

| Rule | Level | Rationale |
|------|-------|-----------|
| `operation-summary` | `error` | Tanpa summary, endpoint tidak terdokumentasi dengan baik |
| `no-ambiguous-paths` | `error` | Path ambigu menyebabkan routing conflict |
| `no-http-verbs-in-paths` | `error` | Melanggar prinsip RESTful resource naming |
| `path-kebab-case` | `warn` | Konsistensi naming — tidak memblokir merge |

---

### 4. GitHub Actions Integration

Workflow terintegrasi dalam `kotlin-ci-cd.yml` sebagai bagian dari pipeline utama:

```yaml
# .github/workflows/kotlin-ci-cd.yml (relevant steps)

services:
  postgres:
    image: postgres:15
    env:
      POSTGRES_DB: anima_unity
      POSTGRES_USER: ${{ secrets.DB_USER }}
      POSTGRES_PASSWORD: ${{ secrets.DB_PASSWORD }}

steps:
  - name: Boot Spring Boot (development profile)
    run: ./gradlew bootRun --args='--spring.profiles.active=development' &
    
  - name: Wait for application ready
    run: ./scripts/wait-for-health.sh http://localhost:8080/actuator/health

  - name: Export OpenAPI spec
    run: curl -s http://localhost:8080/v3/api-docs -o openapi.yaml

  - name: Lint OpenAPI spec via Redocly
    run: npx @redocly/cli lint openapi.yaml

  - name: Upload spec artifact
    uses: actions/upload-artifact@v4
    with:
      name: openapi-spec-${{ github.sha }}
      path: openapi.yaml
```

> **Build overhead:** Step `bootRun` menambahkan ~30–40 detik pada total waktu CI.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                  Kotlin + Spring Boot                │
│                                                     │
│  Controllers ──► @Tag @Operation @ApiResponses      │
│                         │                           │
│                         ▼                           │
│              SpringDoc OpenAPI (runtime)            │
│                         │                           │
│              GET /v3/api-docs → openapi.yaml        │
│                         │                           │
│              ┌──────────┴──────────┐                │
│              ▼                     ▼                │
│         Scalar UI            Redocly CLI            │
│       GET /docs              (CI/CD lint)           │
│    [dev + staging only]    [blocks merge on error]  │
└─────────────────────────────────────────────────────┘
                             │
                             ▼
                  GitHub Actions Artifact
               openapi-spec-{commit-sha}.yaml
                   (audit trail per commit)
```

---

## Consequences

### ✅ Positive

| Outcome | Detail |
|---------|--------|
| **Single source of truth** | Docs selalu sync dengan kode — tidak ada manual maintenance |
| **Zero cost** | Semua tooling open source, tidak ada SaaS subscription |
| **CI enforcement** | PR tidak bisa di-merge jika lint gagal |
| **Production safety** | Docs otomatis disabled di production profile |
| **Audit trail** | OpenAPI spec tersimpan sebagai artifact per commit SHA |

### ⚠️ Negative

| Trade-off | Impact |
|-----------|--------|
| **Annotation overhead** | Setiap endpoint baru wajib ditambah `@Tag`, `@Operation`, `@ApiResponses` |
| **CI build time** | `bootRun` di CI menambah ~30–40 detik per pipeline run |
| **PostgreSQL config** | Service container harus match dengan credentials `application-development.properties` |

### ➖ Neutral

- Scalar menggantikan Swagger UI default dari SpringDoc — UI lebih modern, behavior sama
- Redocly CLI digunakan **hanya untuk linting** — Redocly Cloud/hosting tidak digunakan

---

## Compliance Checklist

Setiap endpoint baru **wajib** memenuhi semua item berikut sebelum PR dapat di-merge:

```
□  @Tag ditambahkan di class level controller
□  @Operation ditambahkan di setiap endpoint function
□  @ApiResponses mendefinisikan minimal: 200, 400, 401, 404 (sesuai konteks)
□  GroupedOpenApi bean didaftarkan di OpenApiConfig.kt
□  CI lint pass (redocly lint openapi.yaml — zero errors)
□  Tidak ada HTTP verb dalam path (/getX, /createY, /deleteZ)
□  Path menggunakan kebab-case
```

> Checklist ini juga tersedia sebagai PR template di `.github/pull_request_template.md`.

---

## References

| Resource | Link |
|----------|------|
| SpringDoc OpenAPI | https://springdoc.org |
| Scalar | https://scalar.com |
| Redocly CLI | https://redocly.com/docs/cli |
| CI/CD Workflow | `.github/workflows/kotlin-ci-cd.yml` |
| Redocly Config | `apps/backend-kotlin/redocly.yaml` |
| Security Whitelist | `apps/backend-kotlin/src/.../SecurityConfig.kt` |
| OpenAPI Config | `apps/backend-kotlin/src/.../OpenApiConfig.kt` |

---

*ADR ini berlaku untuk semua module dan service dalam monorepo Anima Unity. Pertanyaan atau perubahan keputusan didiskusikan via GitHub Discussion atau langsung di PR yang relevan.*
