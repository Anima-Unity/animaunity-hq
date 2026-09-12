# ADR-035: Shared Workspace Packages and Caching Strategy

> **Format:** `adr-035-infra-shared-workspace-packages-and-caching.md`
> **Domain:** `infra`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-035 |
| **Date** | 2026-09-12 |
| **Status** | Proposed |
| **Deciders** | @A-fauzi |
| **Domain** | infra |
| **Tags** | `monorepo`, `pnpm-workspace`, `turborepo`, `shared-packages`, `caching` |

---

## Context

Monorepo `animaunity-hq` saat ini menampung aplikasi `apps/backend-kotlin`, `apps/mobile`, dan `apps/web-portal`. Seiring pertumbuhan fitur MVP Phase 1 (terutama API contracts, DTO types, dan konfigurasi tooling), muncul beberapa tantangan infrastruktur codebase:

- **Duplikasi Tipe & Contract:** Definisi API DTO dan utility TypeScript terduplikasi di antara `apps/mobile` dan `apps/web-portal`.
- **Inefisiensi Build & Task Execution:** Perintah linting, type-checking, dan testing dieksekusi secara terisolasi di tiap app tanpa adanya *graph-aware task orchestration* atau *caching layer*.
- **Metro Watcher Overhead:** Metro Bundler pada `apps/mobile` berpotensi memindai file yang tidak relevan di luar konteks mobile, yang memicu masalah batas *file watcher* (`inotify`) pada lingkungan Linux/VM.

Perlu ditetapkan keputusan arsitektur standar untuk menstrukturkan *shared packages* internal dan sistem *build caching* berbasis grafik dependensi.

---

## Decision

**We will** mengadopsi struktur `packages/` internal di tingkat root monorepo menggunakan pnpm workspaces serta mengintegrasikan **Turborepo** (`turbo.json`) sebagai task runner dan caching engine terpusat.

Langkah ini mencakup:
1. Pembuatan direktori `packages/` untuk menampung internal shared libraries (`packages/api-client`, `packages/config-typescript`, `packages/config-eslint`).
2. Konfigurasi `turbo.json` untuk *pipeline execution* dan *incremental build caching* lintas aplikasi.
3. Penyesuaian `apps/mobile/metro.config.js` dengan `watchFolders` dan `blockList` eksplisit menuju `packages/` dan memblokir direktori non-mobile.

---

## Rationale

- **Pnpm Workspaces + Packages:** Mendukung konsumsi shared packages internal secara lokal tanpa perlu mempublikasikannya ke package registry eksternal.
- **Turborepo Performance:** Turborepo membaca *dependency graph* monorepo dan menyimpan cache hash dari input/output task. Jika kode di `apps/web-portal` tidak berubah, task validation untuk web-portal akan langsung mengembalikan *cache hit*, mempercepat CI/CD dan local development loop.
- **Isolasi Bundler:** Membatasi scope pemindaian Metro Bundler khusus ke `apps/mobile` dan `packages/*` mencegah error `inotify` pada environment dev berbasis Linux ARM64/Termux/QEMU.

---

## Alternatives Considered

### Option A: Shared Packages (`packages/`) + Turborepo *(Selected)*

**Pros:**
- *Build time* jauh lebih cepat dengan *incremental caching*.
- Beban komputasi lokal berkurang karena task yang sama tidak dieksekusi ulang.
- Standar arsitektur monorepo enterprise modern (ringan dan terintegrasi mulus dengan `pnpm`).

**Cons:**
- Membutuhkan penambahan 1 file konfigurasi baru (`turbo.json`) dan dependency `turbo` di root.

---

### Option B: Nx Monorepo Toolkit

**Pros:**
- Fitur tooling sangat lengkap dan ekosistem plugin yang luas.

**Cons:**
- Overhead konfigurasi dan ukuran *dependency graph* jauh lebih berat dibanding Turborepo.
- Terlalu kompleks untuk kebutuhan skala MVP tim saat ini.

---

### Option C: Tetap Menggunakan Structure Sekarang (Hanya `apps/`)

**Pros:**
- Tidak perlu refactoring folder atau migrasi task script.

**Cons:**
- Tipe/DTO API berisiko desinkronisasi antara Next.js dan React Native.
- Tidak ada kemampuan *caching* otomatis untuk task build/test.

---

## Consequences

### Positive
- DTO dan API client TypeScript cukup didefinisikan satu kali di `packages/api-client` dan dapat digunakan oleh `apps/mobile` serta `apps/web-portal`.
- Kecepatan eksekusi task (`make lint`, `make test`, `make build`) meningkat berkat caching lokal Turborepo.
- Penggunaan resource CPU dan RAM di environment development VM menjadi lebih efisien.

### Negative / Trade-offs
- Perlu melakukan refactoring minor pada impor tipe/module di `apps/mobile` dan `apps/web-portal` agar mengarah ke alias `@animaunity/*`.

### Risks
- Kesalahan konfigurasi `watchFolders` di Metro Bundler dapat menyebabkan *unresolved module error* saat React Native mengimpor komponen dari `packages/`.

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | #INFRA-035 |
| **Target Release** | v0.4.0 |
| **Migration Required** | Yes (Create `packages/`, update `pnpm-workspace.yaml`, add `turbo.json`) |

---

## References

- Related: [ADR-001: Monorepo Structure Strategy](adr-001-infra-monorepo-structure.md)
- Related: [ADR-022: Mobile Expo Types and Path Aliases](adr-022-mobile-expo-types-and-path-aliases.md)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Pnpm Workspace Documentation](https://pnpm.io/workspaces)
