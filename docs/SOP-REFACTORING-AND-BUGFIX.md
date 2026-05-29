# SOP: Protokol Refactoring & Resolusi Bug (Enterprise Monorepo)

Dokumen ini mendefinisikan standar operasi prosedur (SOP) untuk penambahan fitur, *refactoring* arsitektur, dan perbaikan *bug* di seluruh ekosistem Anima Unity (Backend & Mobile).

## 1. Tahap Isolasi & Persiapan (Preparation)
- **Aturan Utama:** Dilarang keras melakukan *commit* langsung ke *branch* `main` atau `develop`.
- **Nomenklatur Branching:** Buat *branch* baru dengan format yang terstandarisasi:
  - `feat/nama-fitur` (Untuk penambahan fitur baru)
  - `fix/nama-bug` (Untuk perbaikan *bug/error*)
  - `refactor/nama-modul` (Untuk perombakan struktur kode tanpa mengubah fungsi)
  - `hotfix/nama-isu` (Untuk perbaikan kritis langsung ke produksi)
- **Kesehatan Lingkungan (Environment Health):** Pastikan *resource* lokal aman (bebas dari isu batas memori atau file *watcher* seperti `ENOSPC`). Hapus *cache* atau *restart daemon* secara berkala jika berpindah konteks yang berat.

## 2. Tahap Eksekusi (Implementation)
- **Single Responsibility Principle (SRP) & Separation of Concerns (SoC):**
  - Pisahkan secara tegas antara *Data Layer* (API/Database), *Business Logic Layer* (Service/Zustand Store), dan *Presentation Layer* (UI/Controllers).
- **Surgical Patching (Analisis Dampak):** Jika mengubah komponen global, variabel *state*, atau *DTO/Interface*, lacak dan perbarui semua file dependen di seluruh *monorepo* untuk mencegah regresi sistem (*Extraction Shock*).
- **Manajemen Dependensi:** - Hindari *Circular Dependency*. Jika dua modul saling membutuhkan, evaluasi ulang arsitekturnya atau gunakan teknik *Lazy Loading* / *Dependency Injection* (DI).
- **Rekam Jejak Arsitektur:** Jika perubahan berdampak pada struktur *core*, wajib membuat atau memperbarui dokumen *Architecture Decision Record* (ADR) di folder `docs/adr/`.

## 3. Tahap Validasi (Testing & QA)
- **Pembersihan Cache (Cold Start):**
  - Mobile: Selalu hentikan *bundler* dan jalankan dengan pembersihan *cache* (cth: `expo start -c`).
  - Backend: Hentikan *daemon* dan bersihkan *build* (cth: `./gradlew clean`).
- **Zero-Warning Policy:** Kode tidak boleh di-*commit* jika masih menyisakan *warning* level terminal (misal: *Deprecated API*, *Unused Variables*, atau *Missing/Invalid Assets*).
- **Verifikasi Lintas Modul:** Pastikan *endpoint* API (Backend) yang diubah sudah diuji dampaknya terhadap konsumsi data di Klien (Mobile).

## 4. Tahap Deployment & Integrasi (Commit & Merge)
- **Conventional Commits:** *Commit message* wajib menggunakan spesifikasi konvensional dengan mencantumkan cakupan (*scope*) direktori.
  - Contoh Backend: `fix(backend/auth): resolve token parsing error`
  - Contoh Mobile: `refactor(mobile/store): split auth store to implement SRP`
- **Merge Request (MR) / Pull Request (PR):** - Ajukan MR ke *branch* `develop`.
  - Pastikan seluruh *pipeline* CI/CD (GitHub Actions / GitLab CI) berstatus hijau (Lolos Linting & Build).
