# ADR-036: Migrasi dari Monorepo Workspace ke Standalone Polyrepo

> **Format:** `adr-036-infra-polyrepo-standalone-migration.md`  
> **Domain:** `infra`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-036 |
| **Date** | 2026-11-06 |
| **Status** | Accepted |
| **Deciders** | @developer |
| **Domain** | infra |
| **Tags** | `monorepo`, `polyrepo`, `architecture`, `refactoring` |

> *Supersedes [ADR-001](adr-001-infra-monorepo-structure.md) dan [ADR-035](adr-035-infra-shared-workspace-packages-and-caching.md)*

---

## Context

Sebelumnya proyek `animaunity-hq` menggunakan arsitektur Monorepo yang dikelola dengan `pnpm workspace`, `Turborepo`, dan pustaka bersama (`packages/api-client`, `packages/config-*`).

Seiring perkembangan proyek, arsitektur monorepo menimbulkan overhead konfigurasi yang tinggi, hambatan pada build pipeline individual (terutama bundler Expo/React Native dan Next.js), serta kompleksitas skrip orchestrator root. Diperlukan struktur proyek yang *standalone* dan independen untuk setiap aplikasi, tetapi tetap berada dalam satu wadah repositori `animaunity-hq`.

---

## Decision

**We will** menghapus seluruh orchestrator monorepo root (`turbo.json`, `pnpm-workspace.yaml`, `package.json` root, dan direktori `packages/`) dan mengubah sub-aplikasi menjadi proyek *standalone* independen di direktori root `animaunity-hq`.

Langkah eksekusi utama:
1. Memindahkan lokasi direktori utama:
   - `apps/mobile` $\rightarrow$ `animaunity-mobile`
   - `apps/backend-kotlin` $\rightarrow$ `animaunity-backend`
   - `apps/web-portal` $\rightarrow$ `animaunity-web`
   - `infra` $\rightarrow$ `animaunity-infrastructure`
2. Meng-inline kode `packages/api-client` langsung ke masing-masing proyek (`animaunity-mobile/src/services/api-client` dan `animaunity-web/src/lib/api-client`).
3. Memandirikan seluruh konfigurasi tooling (`tsconfig.json`, `package.json`, `.gitignore`, `Makefile`, `.watchmanconfig`, dan GitHub Actions).

---

## Rationale

Menghapus layer pnpm workspace dan Turborepo mengeliminasi kerumitan *hoisting dependency* pada React Native/Expo, menyederhanakan siklus build Next.js dan Gradle, serta menghilangkan ketergantungan antar-folder. Meskipun terdapat duplikasi kode pada pustaka `api-client`, dampak pemeliharaannya lebih rendah dibandingkan overhead pemeliharaan monorepo tooling untuk proyek ini.

---

## Alternatives Considered

### Option A: Standalone In-Repo Polyrepo *(Selected)*

**Pros:**
- Build dan test 100% terisolasi tanpa ketergantungan pada root orchestrator.
- Tetap berada dalam satu repositori Git `animaunity-hq` untuk kemudahan pencarian dan manajemen VCS solo/tim.
- Konfigurasi CI/CD dan bundler (Expo, Next.js, Gradle) menjadi standar tanpa trik workspace.

**Cons:**
- Duplikasi kode `api-client` di folder mobile dan web.

---

### Option B: Multiple Git Remote Repositories (Polyrepo Terpisah Total)

**Pros:**
- Isolasi total hak akses dan riwayat repository VCS per proyek.

**Cons:**
- Membutuhkan manajemen 5 repositori Git terpisah, penyesuaian remote VCS, serta setup pipeline CI/CD yang terfragmentasi.

---

### Option C: Pertahankan Monorepo Workspace (Turborepo + pnpm)

**Pros:**
- Kode `api-client` dapat di-share secara native via `workspace:*`.

**Cons:**
- Overhead konfigurasi tinggi, sering terjadi *resolution conflict* pada bundler Metro (React Native) dan Next.js.

---

## Consequences

### Positive
- Setiap proyek (`animaunity-mobile`, `animaunity-web`, `animaunity-backend`) dapat di-build, dites, dan dijalankan secara 100% independen.
- Konfigurasi CI/CD dan tooling pengujian menjadi lebih sederhana dan mudah dirawat.

### Negative / Trade-offs
- Terdapat duplikasi kode `api-client` antara `animaunity-mobile` dan `animaunity-web` yang harus disinkronkan secara manual jika ada perubahan API contract backend.

### Risks
- Risiko terjadinya desinkronisasi tipe data `api-client` antar aplikasi frontend jika tidak ada proses verifikasi API contract yang jelas.

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | `refactor/migrate-to-polyrepo` |
| **Target Release** | v1.0.0-polyrepo |
| **Migration Required** | Yes (Restrukturisasi direktori & inlining package) |

---

## References

- Related: [ADR-001: Infra Monorepo Structure](adr-001-infra-monorepo-structure.md) *(Superseded)*
- Related: [ADR-035: Infra Shared Workspace Packages and Caching](adr-035-infra-shared-workspace-packages-and-caching.md) *(Superseded)*
