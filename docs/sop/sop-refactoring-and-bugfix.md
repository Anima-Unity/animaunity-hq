# SOP: Protokol Refactoring & Resolusi Bug

Dokumen ini menetapkan prosedur standar untuk menganalisis, memperbaiki, memvalidasi, dan mendokumentasikan perubahan kode di seluruh ekosistem AnimaUnity.

SOP ini berlaku untuk:

- `animaunity-backend` — Kotlin dan Spring Boot.
- `animaunity-android-rust` — Kotlin, Jetpack Compose, Rust, dan UniFFI.
- `animaunity-web` — Next.js, React, dan TypeScript.
- `animaunity-infrastructure` — Docker Compose dan konfigurasi infrastruktur.
- Dokumentasi arsitektur dan kontrak integrasi lintas proyek.

SOP ini melengkapi [SOP Development Workflow](sop-dev-workflow.md). Jika terdapat perbedaan, gunakan SOP Development Workflow untuk alur kerja umum dan dokumen ini untuk prosedur teknis refactoring serta perbaikan bug.

---

## 1. Tujuan dan Prinsip Utama

### 1.1 Tujuan

Memastikan setiap perubahan teknis:

- Menyelesaikan akar masalah, bukan sekadar menyembunyikan gejala.
- Mempertahankan perilaku sistem yang sudah benar.
- Mengurangi kompleksitas dan technical debt.
- Tidak merusak kontrak API atau integrasi antarmodul.
- Dapat diuji, ditinjau, dan ditelusuri.
- Tidak mengganggu pekerjaan lain yang belum selesai.

### 1.2 Prinsip yang wajib dipatuhi

1. **Preserve existing work:** jangan menghapus, menimpa, atau mengubah pekerjaan lokal yang tidak berkaitan.
2. **Understand before changing:** pahami alur eksekusi dan dependency sebelum mengedit kode.
3. **Minimal effective change:** pilih perubahan terkecil yang benar-benar menyelesaikan masalah.
4. **Behavior preservation:** refactoring tidak boleh mengubah perilaku eksternal tanpa persetujuan.
5. **Explicit scope:** jangan memperluas pekerjaan ke modul lain tanpa alasan teknis yang jelas.
6. **Evidence-based validation:** klaim keberhasilan harus didukung hasil pemeriksaan yang benar-benar dijalankan.
7. **Reversible changes:** perubahan harus memiliki strategi pemulihan yang masuk akal.

### 1.3 Batas kewenangan

SOP ini tidak memberikan izin otomatis untuk:

- Mengubah kontrak API atau skema database di luar kebutuhan yang disetujui.
- Menghapus file, modul, fitur, atau konfigurasi yang dianggap tidak digunakan tanpa verifikasi.
- Mengganti teknologi atau arsitektur proyek.
- Menjalankan operasi destruktif terhadap database, Git, atau environment.
- Mengubah secret, kredensial, dan konfigurasi deployment tanpa otorisasi.
- Melakukan commit, push, merge, atau release tanpa instruksi dan prosedur yang berlaku.

---

## 2. Preparation & Isolation

### 2.1 Inspeksi kondisi repository

Sebelum melakukan perubahan, periksa kondisi Git dan struktur proyek.

```bash
git status --short
git branch --show-current
git diff --stat
git diff --check
```

Periksa juga apakah terdapat:

- Perubahan yang belum di-commit.
- File baru yang belum dilacak.
- Perubahan yang sudah di-stage.
- Pekerjaan lain yang sedang berlangsung.
- File konfigurasi lokal atau environment yang tidak boleh disentuh.

Jangan mengasumsikan seluruh perubahan di working tree merupakan bagian dari pekerjaan yang sedang dilakukan.

### 2.2 Isolasi pekerjaan

Gunakan branch sesuai jenis pekerjaan dan konvensi branching pada SOP Development Workflow.

Contoh kategori:

| Prefix | Penggunaan |
|---|---|
| `fix/` | Perbaikan bug |
| `refactor/` | Refactoring tanpa perubahan perilaku yang disengaja |
| `feat/` | Perubahan yang menambahkan kemampuan |
| `hotfix/` | Perbaikan masalah kritis |

Sebelum berpindah branch, pastikan perubahan lokal telah diamankan dengan cara yang sesuai. Jangan menjalankan reset, checkout paksa, clean, atau operasi lain yang dapat menghilangkan pekerjaan tanpa persetujuan.

### 2.3 Tetapkan baseline

Identifikasi kondisi awal sebelum perubahan:

- Perilaku yang sedang terjadi.
- Perilaku yang diharapkan.
- Modul dan file yang terlibat.
- Error atau warning yang sudah ada.
- Pengujian yang sudah gagal sebelum perubahan.
- Dependency dan kontrak yang terdampak.

Baseline diperlukan untuk membedakan masalah lama dari regresi baru.

---

## 3. Root Cause Analysis

### 3.1 Reproduksi masalah

Untuk setiap bug, dokumentasikan:

1. Kondisi awal.
2. Langkah untuk mereproduksi.
3. Input atau kondisi pemicu.
4. Perilaku aktual.
5. Perilaku yang diharapkan.
6. Error, log, stack trace, atau bukti pendukung.

Jika bug tidak dapat direproduksi, jangan langsung melakukan perubahan spekulatif. Kumpulkan bukti tambahan dan identifikasi kondisi yang belum diketahui.

### 3.2 Telusuri alur eksekusi

Analisis alur dari titik masuk hingga sumber masalah.

Contoh:

- Backend: Controller → Service → Repository → Database.
- Android: UI → ViewModel/state holder → Rust bridge (jika digunakan) → domain logic.
- Web: Page/Component → hooks/state → API client → Backend.
- Infrastructure: Compose service → network → dependency → application.

Alur di atas merupakan panduan konseptual. Tidak semua fitur harus menggunakan seluruh lapisan tersebut.

### 3.3 Identifikasi akar masalah

Kelompokkan penyebab sebelum menentukan solusi:

- Logic error.
- State inconsistency.
- Data validation error.
- API contract mismatch.
- Authentication atau authorization error.
- Concurrency atau race condition.
- Resource lifecycle dan memory management.
- Dependency atau configuration error.
- Database migration atau persistence error.
- Network dan infrastructure failure.
- UI lifecycle atau navigation error.

Jangan memperbaiki gejala di satu lapisan jika penyebab sebenarnya berada di lapisan lain.

### 3.4 Analisis dampak

Sebelum mengedit, identifikasi:

- File dan modul yang akan berubah.
- Pemanggil atau konsumen dari komponen yang diubah.
- API, DTO, interface, dan schema yang bergantung padanya.
- Pengaruh terhadap authentication dan authorization.
- Dampak terhadap database dan data yang sudah tersimpan.
- Dampak terhadap Android, backend, web, dan infrastructure.
- Risiko kompatibilitas terhadap versi yang sudah digunakan.

Gunakan pencarian referensi dan pemeriksaan kode aktual. Jangan mengasumsikan seluruh dependency sudah diketahui hanya dari nama file.

---

## 4. Refactoring Principles

### 4.1 Single Responsibility Principle

Setiap komponen harus memiliki tanggung jawab yang jelas.

Hindari:

- Service yang menangani terlalu banyak domain.
- Controller dengan business logic kompleks.
- UI component yang mengelola seluruh alur aplikasi.
- Modul Rust yang mencampur domain logic dengan integrasi platform tanpa batas yang jelas.
- Utility global yang menjadi tempat penampungan fungsi tidak berkaitan.

### 4.2 Separation of Concerns

Pisahkan tanggung jawab berdasarkan kebutuhan dan batas arsitektur masing-masing proyek.

| Proyek | Pemisahan tanggung jawab |
|---|---|
| Backend | HTTP/API, application service, domain logic, persistence, security |
| Android | UI Compose, state/application logic, platform integration, native core |
| Rust | Domain/native logic, FFI boundary, error handling, data conversion |
| Web | UI, application state, API integration, presentation |
| Infrastructure | Service definitions, networking, volumes, environment configuration |

Jangan memaksakan struktur atau design pattern dari satu proyek ke proyek lainnya.

### 4.3 Dependency management

- Hindari circular dependency.
- Pertahankan dependency direction yang jelas.
- Gunakan dependency injection jika sesuai dengan arsitektur.
- Hindari ketergantungan langsung antarmodul yang seharusnya berkomunikasi melalui kontrak.
- Evaluasi abstraksi sebelum menambahkan interface atau layer baru.
- Jangan menggunakan lazy loading hanya untuk menutupi dependency yang salah.

### 4.4 API dan data contract stability

Perubahan pada endpoint, DTO, serialization, error response, atau authentication contract harus dianalisis terhadap seluruh konsumennya.

Jika perubahan breaking diperlukan:

1. Identifikasi konsumen terdampak.
2. Dokumentasikan perubahan kontrak.
3. Tentukan strategi transisi.
4. Perbarui implementasi konsumen yang termasuk dalam scope.
5. Tambahkan pengujian kontrak atau integrasi yang relevan.
6. Dokumentasikan perubahan yang memerlukan koordinasi release.

### 4.5 Database safety

Perubahan schema harus mempertimbangkan data yang sudah tersimpan dan versi aplikasi yang masih aktif.

Gunakan prinsip Expand-Migrate-Contract jika perubahan membutuhkan transisi bertahap:

1. **Expand:** tambahkan struktur yang kompatibel.
2. **Migrate:** pindahkan atau sesuaikan data secara terkontrol.
3. **Contract:** hapus struktur lama setelah seluruh konsumen tidak lagi membutuhkannya.

Ketentuan:

- Jangan mengubah migration yang sudah diterapkan pada environment bersama tanpa strategi koreksi yang disetujui.
- Buat migration baru untuk perubahan schema berikutnya.
- Evaluasi rollback dan konsekuensi kehilangan data.
- Jangan menjalankan migration destruktif terhadap environment bersama tanpa otorisasi.

### 4.6 Architecture Decision Record

Buat atau perbarui ADR ketika perubahan:

- Mengubah batas atau tanggung jawab proyek.
- Mengganti teknologi atau pendekatan arsitektur.
- Mengubah kontrak lintas proyek secara signifikan.
- Memperkenalkan pola integrasi baru.
- Memiliki konsekuensi jangka panjang yang tidak mudah dibalik.
- Menyelesaikan konflik desain yang membutuhkan keputusan eksplisit.

Refactoring lokal yang tidak mengubah keputusan arsitektur tidak wajib memiliki ADR.

---

## 5. Project-Specific Implementation

### 5.1 Backend — Kotlin & Spring Boot

Fokus pemeriksaan:

- Controller hanya menangani HTTP concerns.
- Business logic berada pada lapisan yang sesuai.
- Validasi input dilakukan secara konsisten.
- Authorization diterapkan pada jalur yang benar.
- Error handling tidak membocorkan informasi sensitif.
- Transaction boundary dan persistence behavior tetap benar.
- Perubahan DTO dan serialization tidak merusak API contract.
- Logging tidak mengungkap password, token, OTP, atau secret.

Validasi mengikuti kebutuhan perubahan dan target yang tersedia:

```bash
make test-api
make build-api
```

Untuk pemeriksaan detail, jalankan Gradle task yang relevan di proyek backend.

### 5.2 Android — Kotlin & Jetpack Compose

Platform mobile resmi AnimaUnity adalah native Android.

Fokus pemeriksaan:

- State ownership dan lifecycle.
- Navigation dan session restoration.
- UI state: loading, success, empty, dan error.
- Recomposition dan kestabilan state.
- Coroutine lifecycle dan cancellation.
- Permission dan platform integration.
- Authentication dan token persistence.
- Integrasi Kotlin dengan Rust melalui UniFFI jika terdampak.
- Error propagation dan konversi data pada FFI boundary.

Jangan memindahkan business logic ke UI hanya untuk mempercepat implementasi.

Validasi yang tersedia:

```bash
make test-android
make lint-android
make build-android
```

Untuk perubahan Rust atau UniFFI, periksa pula binding, tipe data, error mapping, dan jalur pemanggilan native yang terdampak. Jangan menganggap Android lint sudah memvalidasi seluruh perilaku Rust.

### 5.3 Rust — Native Core & UniFFI

Fokus pemeriksaan:

- Ownership dan borrowing.
- Error handling dan panic boundary.
- Thread safety dan concurrency.
- Memory/resource lifecycle.
- Validitas tipe dan konversi data lintas FFI.
- Konsistensi interface UniFFI dengan pemanggil Kotlin.
- Dependency dan konfigurasi build native.

Setiap perubahan pada public FFI interface harus ditelusuri hingga seluruh pemanggilnya.

Jangan menganggap perubahan Rust selesai hanya karena kode Kotlin dapat dikompilasi.

### 5.4 Web — Next.js, React & TypeScript

Fokus pemeriksaan:

- Component responsibility.
- React state dan lifecycle.
- Server/client component boundary.
- Type safety.
- API request dan response handling.
- Authentication dan session behavior.
- Error, loading, serta empty state.
- Accessibility dan responsive behavior.

Validasi yang tersedia:

```bash
make lint-web
make type-check-web
make build-web
```

Jangan menganggap lint atau type-check membuktikan seluruh alur runtime telah benar.

### 5.5 Infrastructure — Docker Compose

Fokus pemeriksaan:

- Service dependency dan startup order.
- Port dan network configuration.
- Volume persistence.
- Health check.
- Environment variable dan secret handling.
- Resource configuration.
- Compatibility antarservice.

Periksa perubahan Compose sebelum menjalankan atau mengubah environment.

Gunakan:

```bash
make infra-ps
make infra-logs
```

Jangan menghapus volume atau melakukan reset database sebagai langkah troubleshooting standar.

---

## 6. Regression & Validation

### 6.1 Strategi pengujian

Pengujian dilakukan berdasarkan risiko dan cakupan perubahan.

Urutan yang disarankan:

1. Reproduksi kasus yang bermasalah.
2. Tambahkan atau perbarui regression test.
3. Jalankan pengujian unit pada modul terkait.
4. Jalankan pengujian integrasi jika boundary terdampak.
5. Jalankan pemeriksaan lint dan type-check yang relevan.
6. Verifikasi build jika perubahan memengaruhi kompilasi atau packaging.
7. Periksa diff dan efek samping perubahan.

Tidak semua perubahan membutuhkan seluruh rangkaian pengujian. Pilihan validasi harus dapat dijelaskan berdasarkan dampak perubahan.

### 6.2 Root Makefile targets

Target utama yang tersedia:

| Target | Cakupan |
|---|---|
| `make test-api` | Backend tests |
| `make test-android` | Android tests |
| `make test` | Backend dan Android tests |
| `make lint-android` | Android lint |
| `make lint-web` | Web lint |
| `make lint` | Android dan Web lint |
| `make type-check-web` | Web TypeScript check |
| `make build-api` | Backend build |
| `make build-android` | Android build melalui Anvil |
| `make build-web` | Web production build |

Gunakan target sesuai kebutuhan. Periksa `make help` jika target berubah.

Catatan:

- `make test` tidak otomatis menjalankan seluruh pengujian web dan Rust secara terpisah.
- `make lint` tidak mencakup backend lint.
- CI backend saat ini menjalankan pemeriksaan Kotlin, Gradle tests, dan validasi OpenAPI.
- Workflow CI tidak boleh dianggap sebagai pengganti validasi lokal untuk seluruh platform.

### 6.3 Cold start dan cache

Pembersihan cache bukan prosedur wajib setiap kali melakukan refactoring.

Lakukan hanya jika terdapat indikasi kuat bahwa cache atau generated artifact menyebabkan masalah, setelah memastikan tindakan tersebut aman.

Sebelum menjalankan clean:

- Identifikasi direktori yang akan dihapus.
- Pastikan tidak ada pekerjaan atau artifact penting yang terdampak.
- Hindari penghapusan dependency cache yang tidak relevan.
- Jangan menghapus database volume atau data lokal sebagai bagian dari clean build biasa.

### 6.4 Warning dan error policy

Tidak semua warning memiliki tingkat risiko yang sama.

Kategorikan temuan:

- **Blocking:** compile error, test failure, security issue, broken contract, atau regresi yang terbukti.
- **High priority:** warning baru yang menunjukkan potensi bug, unsafe behavior, atau deprecated API yang berdampak.
- **Non-blocking:** warning lama atau keterbatasan tooling yang tidak terkait dengan perubahan, selama terdokumentasi dan tidak menimbulkan risiko yang diketahui.

Jangan memperkenalkan warning baru yang dapat dihindari. Jangan pula menyembunyikan warning dengan suppression tanpa memahami penyebabnya.

### 6.5 Cross-project regression

Jika perubahan memengaruhi lebih dari satu proyek, validasi seluruh boundary yang relevan.

Contoh:

| Perubahan | Verifikasi lintas proyek |
|---|---|
| Backend endpoint/DTO | Backend, Android, Web |
| Authentication/session | Backend dan seluruh klien yang menggunakan alur tersebut |
| Rust public interface | Rust, UniFFI bindings, Kotlin caller |
| Database schema | Backend dan seluruh consumer data terdampak |
| Infrastructure networking | Service yang berkomunikasi melalui network terkait |
| API error contract | Backend dan consumer yang menangani error tersebut |

Tidak perlu menguji proyek yang tidak memiliki hubungan dengan perubahan. Namun, alasan pengecualian harus jelas.

---

## 7. Commit & Pull Request

### 7.1 Conventional Commits

Gunakan Conventional Commits sesuai aturan repository dan workflow CI.

Contoh:

```text
fix(backend): handle expired refresh tokens
fix(android): restore authenticated navigation state
fix(rust): propagate native validation errors
refactor(web): separate pet profile data handling
refactor(infrastructure): clarify service health checks
docs(architecture): document authentication boundary
```

Gunakan scope yang mencerminkan konteks perubahan. Hindari scope yang tidak sesuai dengan struktur proyek.

### 7.2 Pull Request

Sebelum membuat PR:

- Periksa perubahan staged dan unstaged.
- Pastikan tidak ada file rahasia atau artifact lokal.
- Pastikan perubahan tidak memasukkan pekerjaan yang tidak berkaitan.
- Jalankan validasi yang relevan.
- Perbarui dokumentasi dan ADR jika diperlukan.
- Jelaskan risiko dan keterbatasan pengujian.

PR harus menjelaskan:

1. Masalah atau kebutuhan.
2. Root cause.
3. Solusi yang diterapkan.
4. Area dan proyek yang terdampak.
5. Pengujian yang dijalankan beserta hasilnya.
6. Risiko kompatibilitas atau migration.
7. Hal yang belum diverifikasi.

Ikuti target branch dan aturan review yang ditentukan oleh GitHub repository workflow. Jangan mengasumsikan merge otomatis atau deployment produksi hanya karena CI berhasil.

---

## 8. Rollback & Recovery

### 8.1 Ketika perubahan menimbulkan regresi

1. Hentikan perluasan perubahan.
2. Identifikasi perubahan terakhir yang berkaitan.
3. Reproduksi regresi.
4. Tentukan apakah masalah berada pada kode, konfigurasi, data, atau environment.
5. Susun strategi perbaikan atau rollback.
6. Verifikasi bahwa pemulihan tidak merusak pekerjaan lain.

### 8.2 Strategi rollback

Pilih strategi sesuai jenis perubahan:

- Code regression: revert perubahan yang relevan melalui prosedur Git yang disetujui.
- API contract: pulihkan kompatibilitas atau lakukan transisi kontrak.
- Database migration: gunakan migration korektif yang aman; jangan mengasumsikan rollback schema selalu dapat memulihkan data.
- Infrastructure: pulihkan konfigurasi service sebelumnya dan verifikasi dependency.
- Android/Rust integration: pastikan implementasi Kotlin dan interface native kembali kompatibel.

Jangan menjalankan `git reset --hard`, `git clean`, penghapusan volume, atau penghapusan data untuk menyelesaikan regresi tanpa otorisasi eksplisit.

### 8.3 Post-incident review

Untuk regresi yang berdampak signifikan, dokumentasikan:

- Kronologi kejadian.
- Root cause.
- Dampak terhadap pengguna dan sistem.
- Cara pemulihan.
- Pencegahan agar masalah tidak berulang.
- Pengujian atau monitoring yang perlu ditambahkan.

---

## 9. Documentation & Traceability

Dokumentasi diperbarui sesuai dampak perubahan.

| Perubahan | Dokumentasi yang diperiksa |
|---|---|
| API atau DTO | API reference dan kontrak terkait |
| Arsitektur | Architecture overview dan ADR |
| Database | Migration notes dan dokumentasi data |
| Security | Security documentation dan threat assumptions |
| Development workflow | SOP Development Workflow |
| Refactoring/bugfix process | SOP ini |
| Infrastruktur | Dokumentasi service dan konfigurasi |

Dokumentasi harus mencerminkan implementasi aktual. Jangan menulis fitur sebagai tersedia jika belum diimplementasikan atau diverifikasi.

---

## 10. Definition of Done

Refactoring atau bugfix dinyatakan selesai apabila seluruh kriteria yang relevan terpenuhi:

- [ ] Root cause telah diidentifikasi atau keterbatasan diagnosis dijelaskan.
- [ ] Scope perubahan sesuai kebutuhan.
- [ ] Perubahan lokal yang tidak berkaitan tetap terjaga.
- [ ] Tidak ada perubahan perilaku yang tidak disetujui.
- [ ] Dependency dan consumer terdampak telah dianalisis.
- [ ] Regression test ditambahkan atau alasan tidak menambahkannya dijelaskan.
- [ ] Validasi yang relevan berhasil dijalankan.
- [ ] Error dan warning baru telah dievaluasi.
- [ ] API, database, FFI, atau infrastructure contract tetap kompatibel atau memiliki rencana transisi.
- [ ] Dokumentasi dan ADR diperbarui jika diperlukan.
- [ ] Diff telah diperiksa.
- [ ] Hasil pengujian dan keterbatasan dicantumkan dalam PR atau laporan pekerjaan.

**Penting:** jangan menyatakan seluruh sistem telah tervalidasi jika hanya sebagian proyek yang diuji.

---

## 11. Referensi

- [SOP Development Workflow](sop-dev-workflow.md)
- [Architecture Overview](../architecture/README.md)
- [API Reference](../architecture/api-reference.md)
- [Security Overview](../security/README.md)
- [ADR Directory](../adr/)

Dokumen arsitektur, Makefile, konfigurasi proyek, dan GitHub Actions merupakan sumber kebenaran untuk implementasi aktual. Jika dokumentasi dan implementasi berbeda, verifikasi kondisi repository sebelum memperbarui prosedur.
