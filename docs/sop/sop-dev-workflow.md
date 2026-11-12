# SOP Development Workflow — AnimaUnity HQ

Dokumen ini menetapkan alur kerja pengembangan AnimaUnity HQ untuk menjaga konsistensi arsitektur, kualitas implementasi, keamanan, dan keterlacakan perubahan.

SOP ini mengikuti struktur proyek dan tooling yang tersedia di repository. Perintah atau integrasi yang belum tersedia tidak dianggap sebagai kewajiban.

## 1. Prinsip Pengembangan

Setiap pekerjaan harus mengikuti prinsip berikut:

1. **Scope before code** — pahami masalah, tujuan, batasan, dan dampak sebelum implementasi.
2. **Architecture consistency** — gunakan arsitektur resmi setiap proyek, bukan asumsi dari proyek lama.
3. **Small and traceable changes** — utamakan perubahan terfokus yang mudah ditinjau dan diverifikasi.
4. **Verify before claim** — jangan menyatakan fitur selesai, test lolos, atau keamanan terjamin tanpa bukti.
5. **Preserve existing work** — jangan menghapus atau menimpa perubahan lokal yang belum menjadi bagian pekerjaan.
6. **Document significant decisions** — keputusan arsitektur yang berdampak jangka panjang dicatat melalui ADR.

## 2. Arsitektur dan Batas Proyek

Repository menggunakan struktur proyek independen dalam satu Git repository.

| Project | Teknologi | Tanggung jawab |
|---|---|---|
| `animaunity-android-rust` | Kotlin, Jetpack Compose, Rust, UniFFI, Anvil | Aplikasi Android dan native core |
| `animaunity-backend` | Kotlin, Spring Boot, Gradle | REST API, autentikasi, domain, dan integrasi backend |
| `animaunity-web` | Next.js, React, TypeScript | Web application |
| `animaunity-infrastructure` | Docker Compose | Infrastruktur pengembangan lokal |
| `animaunity-mobile` | Expo / React Native | Legacy reference, bukan target mobile resmi |

### 2.1 Aturan lintas proyek

- Android menggunakan Kotlin dan Jetpack Compose untuk UI/application layer.
- Rust digunakan untuk native core melalui UniFFI.
- Anvil menjadi tooling build dan development Android.
- Backend dan web tetap merupakan proyek mandiri dengan dependency serta workflow masing-masing.
- Integrasi antarkomponen harus mengikuti kontrak API dan dokumentasi arsitektur.
- Jangan memperkenalkan dependency, workspace, atau shared build orchestration lintas proyek tanpa keputusan arsitektur yang jelas.
- Expo hanya dipelihara jika memang diperlukan untuk referensi atau pekerjaan legacy. Jangan menjadikannya jalur implementasi fitur mobile baru.

Referensi: `docs/architecture/README.md` dan ADR-037.

## 3. Phase 1 — Initiation & Planning

### 3.1 Pahami kebutuhan

Sebelum implementasi, identifikasi:

- Masalah yang ingin diselesaikan.
- Pengguna atau domain yang terdampak.
- Perilaku yang diharapkan.
- Batasan fungsional dan non-fungsional.
- Dampak terhadap API, database, keamanan, dan proyek lain.
- Kriteria penerimaan yang dapat diverifikasi.

Hindari memperluas pekerjaan ke fitur yang tidak diperlukan untuk menyelesaikan tujuan utama.

### 3.2 Domain modeling

Untuk perubahan yang menyentuh domain bisnis:

- Identifikasi entity, value object, service, dan relasi yang relevan.
- Gunakan istilah domain secara konsisten.
- Tentukan sumber kebenaran data.
- Analisis alur transaksi dan kegagalan yang mungkin terjadi.
- Gunakan diagram bila kompleksitas interaksi memang membutuhkannya.

### 3.3 Architecture Decision Record

Buat ADR untuk keputusan teknis yang signifikan, terutama keputusan yang:

- Mengubah struktur atau batas proyek.
- Mengubah teknologi atau framework utama.
- Mengubah pola integrasi antarkomponen.
- Memengaruhi keamanan, penyimpanan, atau konsistensi data.
- Sulit dibatalkan setelah implementasi meluas.

Simpan di `docs/adr/` menggunakan template yang tersedia.

Status ADR mengikuti siklus keputusan yang terdokumentasi: Proposed, Accepted, Rejected, atau Superseded. Jangan mengubah ADR historis hanya untuk membuat keputusan lama terlihat seolah-olah tidak pernah ada.

### 3.4 Secrets dan konfigurasi lokal

- Jangan commit password, token, private key, credential, atau secret produksi.
- Gunakan environment variable atau mekanisme secret management yang sesuai dengan environment.
- Jangan menganggap Doppler atau layanan secret manager tertentu wajib jika belum dikonfigurasi dalam proyek.
- Periksa file konfigurasi aktif sebelum menambahkan environment variable baru.
- Gunakan credential dummy khusus testing bila diperlukan dan jangan pernah menggunakan credential produksi di CI.

## 4. Phase 2 — Task Planning

### 4.1 Definisikan pekerjaan

Setiap pekerjaan sebaiknya memiliki:

- Goal: hasil yang ingin dicapai.
- In Scope: bagian yang akan dikerjakan.
- Non-Goals: bagian yang tidak termasuk.
- Acceptance Criteria: perilaku yang harus terpenuhi.
- Definition of Done: bukti bahwa pekerjaan selesai.
- Dependencies dan risiko: hal yang dapat menghambat implementasi.

GitHub Issues dapat digunakan untuk mencatat dan melacak pekerjaan. GitHub CLI tersedia sebagai pilihan operasional jika sudah terautentikasi.

Contoh:

```bash
gh issue list
gh issue view <issue-number>
```

Jangan mengasumsikan label, project board, atau status otomatis tertentu tersedia tanpa memeriksa konfigurasi repository.

### 4.2 Contoh Feature Brief

**Goal:** Menambahkan kemampuan autentikasi Google.

**In Scope:**
- Menentukan kontrak autentikasi antara aplikasi dan backend.
- Memvalidasi identitas Google di backend.
- Menghasilkan session atau token aplikasi sesuai mekanisme autentikasi yang berlaku.
- Mengintegrasikan alur login pada aplikasi Android Kotlin + Compose.
- Menggunakan penyimpanan credential yang sesuai untuk Android.

**Non-Goals:**
- Login Apple.
- Perubahan sistem autentikasi yang tidak diperlukan.
- Implementasi ulang seluruh profil pengguna.

**Definition of Done:**
- Token identitas divalidasi oleh backend.
- Backend mengembalikan hasil autentikasi sesuai kontrak.
- Android dapat menyelesaikan alur login.
- Penanganan kegagalan dan session diperiksa.
- Test relevan berhasil dijalankan.
- Dokumentasi kontrak diperbarui bila berubah.

## 5. Phase 3 — Development Workflow

### 5.1 Persiapkan repository

Periksa kondisi awal sebelum mengubah file:

```bash
git status --short
git branch --show-current
git log -5 --oneline
```

Jangan menghapus atau menimpa perubahan yang sudah ada dan tidak terkait pekerjaan.

Pastikan branch kerja sesuai kebijakan branch repository. Untuk perubahan terisolasi, gunakan feature branch yang mudah ditelusuri.

Contoh:

```bash
git switch develop
git pull --ff-only
git switch -c feat/<short-description>
```

Sesuaikan base branch dengan target integrasi yang benar. Jangan menjalankan reset atau clean secara otomatis untuk memulai pekerjaan.

### 5.2 Persiapkan tooling

Periksa kebutuhan tooling sesuai proyek yang akan dikerjakan.

| Kebutuhan | Perintah |
|---|---|
| Verifikasi tooling aktif | `make check-tools` |
| Persiapan proyek aktif | `make setup` |
| Verifikasi konfigurasi backend | `make setup-api` |
| Verifikasi Android dan Anvil | `make setup-android` |
| Instalasi dependency web | `make setup-web` |

`make setup` memerlukan Java, Docker, pnpm, dan Anvil karena menjalankan pemeriksaan tooling untuk proyek aktif.

### 5.3 Jalankan infrastruktur lokal

PostgreSQL, Redis, dan MailHog dijalankan melalui Docker Compose.

```bash
make infra-up
make infra-ps
make infra-logs
```

Untuk menghentikan layanan:

```bash
make infra-down
```

`make infra-down` menghentikan container tanpa menghapus volume. Jangan menghapus volume database kecuali memang ada kebutuhan eksplisit dan backup yang sesuai.

### 5.4 Implementasi berdasarkan proyek

**Android — `animaunity-android-rust`**

- Ikuti struktur Kotlin dan Jetpack Compose yang sudah ada.
- Tempatkan logika native core pada Rust sesuai batas tanggung jawabnya.
- Gunakan UniFFI untuk binding Rust-Kotlin.
- Gunakan Anvil untuk workflow Android.
- Jangan memindahkan tanggung jawab UI ke Rust tanpa alasan arsitektural.

Perintah:

```bash
make dev-android
make build-android
make test-android
make lint-android
```

Untuk detail konfigurasi proyek, lihat `animaunity-android-rust/README.md` dan `animaunity-android-rust/anvil.toml`.

**Backend — `animaunity-backend`**

- Ikuti feature/domain packaging yang sudah digunakan.
- Pertahankan pemisahan controller, service, repository, dan konfigurasi.
- Validasi autentikasi, otorisasi, input, error handling, serta transaksi.
- Perbarui dokumentasi API jika kontrak endpoint berubah.

Perintah:

```bash
make dev-api
make build-api
make test-api
make api-docs
```

**Web — `animaunity-web`**

- Gunakan Next.js, React, dan TypeScript.
- Ikuti struktur dan pola komponen yang sudah ada.
- Validasi integrasi API dan penanganan state/error.
- Hindari memasukkan logika backend atau native Android ke web layer.

Perintah:

```bash
make dev-web
make build-web
make lint-web
make type-check-web
```

**Infrastructure**

- Perubahan service, port, volume, dan konfigurasi container harus disesuaikan dengan kebutuhan proyek.
- Dokumentasikan perubahan yang memengaruhi developer lain.
- Jangan memasukkan secret ke file Compose atau konfigurasi yang akan di-commit.

### 5.5 Database migration

Semua perubahan schema database harus menggunakan Flyway sesuai pola migrasi backend.

Aturan:

1. Jangan mengubah migration yang sudah diterapkan pada environment bersama.
2. Tambahkan migration baru dengan nomor dan nama yang mengikuti urutan aktual.
3. Periksa kompatibilitas perubahan terhadap aplikasi yang sedang berjalan.
4. Pertimbangkan pola Expand-Migrate-Contract untuk perubahan yang memerlukan transisi bertahap.
5. Verifikasi migration pada database pengembangan dan test.
6. Perhatikan rollback, nullability, constraint, index, dan integritas data.

Contoh konseptual perubahan nama kolom:

- **Expand:** tambahkan kolom baru tanpa langsung menghapus kolom lama.
- **Migrate:** salin data historis dan transisikan proses tulis/baca dengan strategi kompatibilitas.
- **Contract:** hapus kolom lama hanya setelah seluruh consumer tidak lagi menggunakannya.

Nomor migration dalam contoh tidak boleh dianggap sebagai nomor migration aktual. Periksa direktori Flyway sebelum membuat migration baru.

### 5.6 API dan integrasi

Jika perubahan memengaruhi API:

- Periksa controller mapping dan security matcher.
- Pastikan HTTP method, path, request, response, dan error contract konsisten.
- Periksa otorisasi endpoint, bukan hanya autentikasi.
- Perbarui OpenAPI atau dokumentasi terkait.
- Periksa dampak pada Android dan web.
- Jangan menganggap endpoint tersedia hanya karena tercantum pada dokumentasi lama.

## 6. Phase 4 — Local Verification

Jalankan pemeriksaan yang relevan dengan ruang lingkup perubahan.

### 6.1 Pemeriksaan gabungan

```bash
make test
make lint
make type-check
```

Target tersebut mencakup:

- `make test`: backend tests dan Android unit tests.
- `make lint`: Android lint dan Web ESLint.
- `make type-check`: Web TypeScript check.

### 6.2 Pemeriksaan spesifik

| Proyek | Test | Lint / Type check | Build |
|---|---|---|---|
| Backend | `make test-api` | — | `make build-api` |
| Android | `make test-android` | `make lint-android` | `make build-android` |
| Web | Belum ada target test pada Makefile | `make lint-web`, `make type-check-web` | `make build-web` |

Tidak semua target harus dijalankan untuk setiap perubahan. Pilih berdasarkan dampak perubahan, tetapi jangan melewatkan pemeriksaan yang diperlukan oleh acceptance criteria.

Catat test yang dijalankan, hasilnya, dan pemeriksaan yang belum dilakukan. Jangan mengklaim seluruh proyek lolos test jika hanya satu proyek yang diperiksa.

## 7. Phase 5 — Commit & Pull Request

### 7.1 Review perubahan lokal

Sebelum commit:

```bash
git status --short
git diff --check
git diff --stat
git diff
```

Pastikan:

- Tidak ada perubahan yang tidak berkaitan.
- Tidak ada secret atau credential yang ikut ter-commit.
- Dokumentasi sesuai dengan implementasi.
- Test dan pemeriksaan relevan telah dijalankan.
- Tidak ada file generated atau build artifact yang tidak diperlukan.

### 7.2 Commit convention

Gunakan Conventional Commits agar perubahan mudah dibaca dan kompatibel dengan release workflow.

Contoh:

```bash
git add <file-or-directory>
git commit -m "feat(auth): add Google authentication"
```

Jenis commit yang umum:

- `feat`: fitur baru.
- `fix`: perbaikan bug.
- `docs`: dokumentasi.
- `refactor`: perubahan struktur tanpa mengubah perilaku yang dimaksud.
- `test`: perubahan atau penambahan test.
- `build`: konfigurasi build dan dependency.
- `ci`: konfigurasi CI.
- `chore`: pemeliharaan umum.

Jangan mengasumsikan Husky atau lint-staged aktif. Validasi commit message yang ditemukan pada repository dilakukan melalui workflow Commit Lint terhadap **judul Pull Request**, bukan bukti bahwa pre-commit hook lokal aktif.

### 7.3 Push dan Pull Request

Contoh:

```bash
git push -u origin <branch-name>
gh pr create
gh pr status
```

Sebelum membuat PR, sertakan:

- Ringkasan perubahan.
- Alasan dan konteks.
- Issue terkait jika ada.
- Test dan verifikasi yang telah dijalankan.
- Risiko atau keterbatasan yang masih tersisa.

### 7.4 Review dan merge

Sebelum merge:

- Tinjau seluruh Files Changed.
- Periksa perubahan yang tidak disengaja.
- Pastikan hasil CI sesuai dengan ruang lingkup.
- Selesaikan komentar review yang relevan.
- Pastikan target branch benar.

Jangan menganggap semua proyek sudah tercakup dalam GitHub CI. Workflow `kotlin-ci.yml` yang diperiksa menjalankan backend compile/test dan OpenAPI lint. Pemeriksaan Android dan web tersedia melalui Makefile untuk dijalankan secara lokal.

## 8. Phase 6 — CI, Release & Delivery

### 8.1 Workflow yang tersedia

Repository memiliki workflow:

| Workflow | Fungsi |
|---|---|
| `kotlin-ci.yml` | Backend compile/test dan OpenAPI lint |
| `commitlint.yml` | Validasi judul PR dengan Conventional Commits |
| `discord.yml` | Notifikasi push dan Pull Request ke Discord |
| `release.yml` | Semantic release ketika ada push ke `main` |

Detail implementasi tetap mengikuti file workflow aktual di `.github/workflows/`.

Status workflow dapat diperiksa menggunakan:

```bash
gh pr checks
gh run list
gh run view <run-id>
```

### 8.2 Release

Release otomatis dikonfigurasi melalui Semantic Release pada push ke branch `main`.

Workflow membuat release berdasarkan commit history dan konfigurasi plugin yang tersedia. Karena itu:

- Gunakan Conventional Commits secara konsisten.
- Jangan mengubah versi atau release artifact secara manual tanpa memahami workflow.
- Periksa hasil release dan changelog setelah workflow berjalan.
- Jangan menyatakan deployment produksi otomatis terjadi hanya karena semantic release berhasil.

## 9. Context & Progress Management

Ketika pekerjaan harus dihentikan atau dilanjutkan pada sesi lain, catat informasi secukupnya:

- Tujuan pekerjaan.
- File atau modul yang sedang dikerjakan.
- Perubahan yang sudah dilakukan.
- Pemeriksaan yang sudah dijalankan.
- Error atau keputusan yang belum selesai.
- Langkah berikutnya yang paling konkret.

Catatan dapat disimpan pada issue atau dokumen kerja yang relevan. Tidak ada kewajiban menggunakan `IDEA.md` atau `TODO.txt` jika mekanisme tersebut tidak menjadi bagian workflow aktual.

Jangan mengandalkan ingatan saja untuk perubahan yang kompleks atau lintas proyek.

## 10. Definition of Done

Pekerjaan dapat dinyatakan selesai apabila:

- [ ] Scope dan acceptance criteria terpenuhi.
- [ ] Implementasi sesuai batas arsitektur proyek.
- [ ] Tidak ada perubahan tidak terkait yang ikut disertakan.
- [ ] Keamanan dan otorisasi diperiksa sesuai dampak perubahan.
- [ ] Migration dan kontrak API diperbarui jika diperlukan.
- [ ] Test, lint, type check, atau build relevan telah dijalankan.
- [ ] Dokumentasi diperbarui bila perilaku atau kontrak berubah.
- [ ] Hasil verifikasi dan keterbatasan dicatat secara jujur.
- [ ] Commit dan Pull Request dapat ditinjau.
- [ ] CI dan proses integrasi sesuai dengan branch tujuan.

## 11. Referensi

- [Architecture Overview](../architecture/README.md)
- [API Reference](../architecture/api-reference.md)
- [Security Overview](../security/README.md)
- [ADR Directory](../adr/)
- [ADR-036 — Standalone Project Structure](../adr/adr-036-infra-polyrepo-standalone-migration.md)
- [ADR-037 — Official Native Android Platform](../adr/adr-037-native-android-official-mobile-platform.md)
- [Makefile](../../Makefile)
- [GitHub Workflows](../../.github/workflows/)

---

**Maintenance note:** SOP ini harus diperbarui ketika Makefile, workflow CI/CD, arsitektur proyek, atau prosedur operasional berubah secara signifikan. Dokumentasi harus tetap mencerminkan implementasi repository yang dapat diverifikasi.
