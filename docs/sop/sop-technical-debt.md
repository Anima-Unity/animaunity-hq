# SOP: Technical Debt Management

Dokumen ini menetapkan prosedur identifikasi, klasifikasi, pencatatan, prioritisasi, penyelesaian, dan evaluasi technical debt di seluruh ekosistem AnimaUnity.

Cakupan proyek:

- `animaunity-backend` — Kotlin dan Spring Boot.
- `animaunity-android-rust` — Kotlin, Jetpack Compose, Rust, dan UniFFI.
- `animaunity-web` — Next.js, React, dan TypeScript.
- `animaunity-infrastructure` — Docker Compose dan konfigurasi infrastruktur.
- Dokumentasi, kontrak integrasi, dan keputusan arsitektur lintas proyek.

SOP ini melengkapi [SOP Development Workflow](sop-dev-workflow.md) dan [SOP Refactoring & Resolusi Bug](sop-refactoring-and-bugfix.md).

---

## 1. Purpose & Scope

### 1.1 Tujuan

Technical debt management bertujuan untuk:

- Mengidentifikasi kompromi teknis yang menimbulkan beban pemeliharaan.
- Mengurangi risiko operasional dan keamanan.
- Menjaga maintainability dan evolusi arsitektur.
- Menghindari akumulasi workaround yang tidak terdokumentasi.
- Membantu menentukan investasi teknis berdasarkan dampak dan risiko.
- Memastikan penyelesaian debt dapat diverifikasi.

### 1.2 Definisi Technical Debt

Technical debt adalah konsekuensi jangka pendek atau jangka panjang dari keputusan teknis, implementasi, atau keterbatasan yang meningkatkan biaya perubahan, pemeliharaan, atau operasional di masa mendatang.

Technical debt dapat muncul secara sengaja maupun tidak sengaja.

Perbedaan penting:

| Jenis | Pengertian |
|---|---|
| Bug | Perilaku sistem tidak sesuai dengan perilaku yang diharapkan |
| Technical debt | Kondisi teknis yang meningkatkan biaya atau risiko perubahan di masa mendatang |
| Feature request | Kemampuan baru yang belum tersedia |
| Operational incident | Gangguan atau kegagalan operasional yang membutuhkan penanganan |
| Technical debt discovered through incident | Debt yang ditemukan ketika investigasi incident mengungkap kelemahan sistem |

Satu masalah dapat termasuk lebih dari satu kategori. Contohnya, security bug dapat sekaligus mengungkap architectural debt.

### 1.3 Prinsip Pengelolaan

1. Catat debt berdasarkan bukti, bukan asumsi.
2. Prioritaskan risiko dan dampak, bukan sekadar usia atau jumlah baris kode.
3. Jangan memperluas scope pekerjaan tanpa alasan dan persetujuan.
4. Jangan menunda penanganan security issue kritis hanya karena tercatat sebagai debt.
5. Hindari solusi sementara tanpa konteks dan rencana evaluasi.
6. Pertahankan kompatibilitas dan pekerjaan yang sudah berjalan.
7. Jangan menyelesaikan debt dengan menciptakan debt baru yang lebih besar.

---

## 2. Technical Debt Classification

Setiap debt harus memiliki satu kategori utama. Kategori tambahan dapat digunakan jika masalah mencakup beberapa area.

| Kategori | Deskripsi | Contoh |
|---|---|---|
| `architecture` | Batas modul atau keputusan desain yang menghambat evolusi sistem | Circular dependency, coupling antardomain |
| `security` | Kelemahan desain atau implementasi keamanan | Token generation yang tidak aman, authorization boundary yang lemah |
| `performance` | Inefisiensi penggunaan resource atau pemrosesan | N+1 query, operasi blocking, rendering tidak efisien |
| `reliability` | Risiko kestabilan dan pemulihan sistem | Tidak ada retry policy yang tepat, kegagalan dependency tidak tertangani |
| `maintainability` | Kode sulit dipahami, diuji, atau dikembangkan | God class, duplikasi logic, abstraksi yang tidak konsisten |
| `cleanup` | Komponen yang tidak lagi dibutuhkan atau perlu dirapikan | Dead code, dependency tidak terpakai, konfigurasi usang |
| `ux` | Keterbatasan teknis yang berdampak pada pengalaman pengguna | State tidak konsisten, navigation flow yang rapuh |
| `documentation` | Dokumentasi tidak lengkap atau berbeda dari implementasi | API reference usang, keputusan teknis tidak tercatat |

### 2.1 Cakupan per proyek

Contoh debt yang relevan:

- **Backend:** transaction handling, API contract, security configuration, database access, dan service boundaries.
- **Android:** state management, lifecycle, navigation, platform integration, dan session restoration.
- **Rust/UniFFI:** FFI contract, ownership, error propagation, thread safety, dan native resource lifecycle.
- **Web:** component coupling, type safety, API integration, dan client/server boundary.
- **Infrastructure:** service dependency, health checks, network configuration, volume management, dan secret handling.

Kategori harus mencerminkan masalah sebenarnya, bukan hanya nama proyek tempat masalah ditemukan.

---

## 3. Debt Discovery

### 3.1 Sumber identifikasi

Technical debt dapat ditemukan melalui:

1. Implementasi fitur dan bugfix.
2. Code review.
3. Architecture review.
4. Security audit.
5. Performance investigation.
6. Incident dan post-incident review.
7. Perubahan dependency atau platform.
8. Evaluasi dokumentasi dan kontrak integrasi.
9. Pengujian yang menunjukkan keterbatasan desain.

### 3.2 Aturan identifikasi

Ketika menemukan debt:

- Pastikan masalah bukan sekadar preferensi gaya coding.
- Identifikasi penyebab dan konsekuensi teknisnya.
- Cari bukti berupa kode, log, hasil pengujian, atau dokumentasi.
- Perkirakan proyek dan konsumen yang terdampak.
- Tentukan apakah masalah perlu segera ditangani atau dapat masuk backlog.

Debt di luar scope pekerjaan aktif sebaiknya dicatat untuk evaluasi terpisah. Jangan melakukan refactoring tambahan secara otomatis.

### 3.3 Workaround

Workaround yang masih diperlukan harus memiliki konteks yang cukup agar engineer berikutnya memahami:

- Mengapa workaround dibuat.
- Kondisi yang membuatnya diperlukan.
- Risiko atau keterbatasannya.
- Kondisi yang memungkinkan workaround dihapus.
- Referensi issue atau dokumentasi terkait jika tersedia.

Inline comment tidak diwajibkan untuk setiap debt. Gunakan hanya jika penjelasan tersebut benar-benar membantu memahami keputusan lokal yang tidak jelas dari kode.

Contoh:

```kotlin
// Temporary compatibility workaround.
// Re-evaluate after the dependent API contract is migrated.
// Tracking: <issue-or-documentation-reference>
```

Untuk bahasa lain, gunakan sintaks komentar yang sesuai.

Jangan menambahkan komentar yang hanya mengulang apa yang sudah jelas dari implementasi.

---

## 4. Debt Registration

### 4.1 Pencatatan

Gunakan GitHub Issue apabila repository dan workflow menyediakan mekanisme tersebut.

Jika issue tracker tidak tersedia, gunakan backlog teknis atau dokumentasi proyek yang dapat ditelusuri. Jangan menganggap label, milestone, atau GitHub Projects sudah dikonfigurasi.

Setiap catatan debt sebaiknya memiliki:

- Judul yang spesifik.
- Kategori.
- Proyek dan modul terdampak.
- Deskripsi kondisi saat ini.
- Root cause atau alasan debt muncul.
- Dampak dan risiko.
- Bukti atau referensi.
- Rekomendasi penyelesaian.
- Acceptance criteria.
- Prioritas.
- Owner, jika sudah ditentukan.
- Dependency dan estimasi, jika relevan.

### 4.2 Template Technical Debt Issue

```markdown
# [DEBT] Judul masalah teknis

## Context
Jelaskan kondisi saat ini dan alasan debt muncul.

## Location
- Project:
- Module/file:
- Related components:

## Root Cause
Jelaskan penyebab teknis berdasarkan bukti.

## Impact & Risk
- User impact:
- Operational impact:
- Security impact:
- Maintenance impact:

## Proposed Resolution
- Langkah penyelesaian 1
- Langkah penyelesaian 2

## Dependencies
- Dependency atau perubahan lain yang dibutuhkan.

## Acceptance Criteria
- [ ] Kriteria penyelesaian terukur.
- [ ] Regression test atau verifikasi relevan.
- [ ] Dokumentasi diperbarui jika diperlukan.

## References
- Related ADR:
- Related PR:
- Related issue:
- Evidence:
```

### 4.3 Hubungan dengan ADR

Tidak semua debt membutuhkan ADR.

Jika debt berkaitan dengan keputusan arsitektur:

- Hubungkan dengan ADR yang relevan.
- Jelaskan konsekuensi teknis yang belum terselesaikan.
- Catat risiko dan alternatif penyelesaian.
- Buat ADR baru jika diperlukan keputusan arsitektur baru.

Jangan mengubah status ADR secara otomatis ketika debt selesai.

Status `Superseded` hanya tepat jika keputusan tersebut benar-benar digantikan oleh keputusan baru. Jika keputusan tetap berlaku tetapi konsekuensinya telah ditangani, pertahankan status ADR dan perbarui catatan implementasinya bila diperlukan.

---

## 5. Risk-Based Prioritization

Prioritas ditentukan berdasarkan dampak, kemungkinan terjadi, eksposur, urgensi, dan biaya penundaan.

### 5.1 Priority levels

| Prioritas | Kriteria | Tindakan |
|---|---|---|
| `P1` | Risiko kritis terhadap keamanan, data, layanan produksi, atau integritas sistem | Eskalasi segera dan prioritaskan mitigasi |
| `P2` | Dampak tinggi atau risiko signifikan yang berpotensi berkembang menjadi masalah kritis | Jadwalkan sebagai pekerjaan prioritas tinggi |
| `P3` | Dampak terbatas tetapi meningkatkan biaya pemeliharaan atau risiko jangka menengah | Masukkan ke rencana teknis |
| `P4` | Dampak rendah dan belum memiliki urgensi signifikan | Pertahankan dalam backlog |

### 5.2 Faktor penilaian

Evaluasi pertimbangkan:

- **Impact:** seberapa besar dampak jika debt tidak diselesaikan?
- **Likelihood:** seberapa mungkin masalah muncul?
- **Exposure:** seberapa luas pengguna, service, atau data yang terdampak?
- **Urgency:** apakah terdapat deadline, perubahan dependency, atau risiko release?
- **Cost of delay:** apakah penundaan membuat penyelesaian lebih mahal?
- **Resolution risk:** apakah penyelesaian debt berpotensi memperkenalkan regresi?

P1 tidak berarti setiap pekerjaan harus menunggu sprint berikutnya. Security vulnerability atau risiko integritas data yang kritis memerlukan jalur eskalasi dan mitigasi tersendiri.

### 5.3 Aturan prioritas

- Prioritas harus memiliki alasan yang dapat dijelaskan.
- Prioritas dapat berubah berdasarkan bukti baru.
- Debt yang berdampak pada beberapa proyek harus mempertimbangkan keseluruhan sistem.
- Jangan menurunkan prioritas hanya karena penyelesaiannya sulit.
- Jangan menaikkan prioritas hanya karena debt sudah lama berada dalam backlog.

---

## 6. Effort & Planning

### 6.1 Estimasi

Estimasi digunakan untuk membantu perencanaan, bukan sebagai jaminan waktu penyelesaian.

Kategori estimasi yang dapat digunakan:

| Estimasi | Gambaran pekerjaan |
|---|---|
| `XS` | Perubahan kecil dan terisolasi |
| `S` | Perubahan terbatas pada satu modul |
| `M` | Beberapa komponen atau pengujian tambahan |
| `L` | Perubahan lintas modul atau membutuhkan koordinasi |
| `XL` | Perubahan besar, lintas proyek, atau memiliki dependency kompleks |

Jika pekerjaan `XL`, evaluasi kemungkinan pemecahan menjadi beberapa pekerjaan yang dapat diselesaikan dan diverifikasi secara independen.

### 6.2 Perencanaan

Sebelum debt dimasukkan ke rencana pengerjaan, periksa:

- Prioritas dan dampak.
- Estimasi effort.
- Dependency.
- Risiko regresi.
- Kebutuhan migration.
- Kebutuhan koordinasi lintas proyek.
- Kapasitas dan pekerjaan aktif.

Tidak semua debt harus diselesaikan dalam sprint. Penjadwalan harus mempertimbangkan risiko dan kebutuhan produk.

### 6.3 Debt yang ditunda

Debt yang sengaja ditunda harus tetap memiliki:

- Alasan penundaan.
- Risiko yang diterima.
- Kondisi yang memicu evaluasi ulang.
- Mitigasi sementara jika diperlukan.

Debt tidak boleh dianggap selesai hanya karena sudah tidak lagi menjadi prioritas.

---

## 7. Resolution Workflow

### 7.1 Persiapan

Sebelum menyelesaikan debt:

1. Baca issue atau catatan debt.
2. Periksa kondisi working tree dan branch.
3. Verifikasi bahwa masalah masih relevan.
4. Periksa implementasi aktual.
5. Tentukan scope dan dependency.
6. Tetapkan strategi validasi dan rollback.

Ikuti prosedur isolasi dalam SOP Refactoring & Resolusi Bug.

### 7.2 Branching

Pilih branch berdasarkan jenis perubahan:

| Jenis pekerjaan | Branch |
|---|---|
| Refactoring tanpa perubahan perilaku | `refactor/nama-debt` |
| Perbaikan bug yang ditemukan | `fix/nama-masalah` |
| Penambahan kemampuan yang disetujui | `feat/nama-fitur` |
| Perbaikan kritis | `hotfix/nama-isu` |

Contoh:

```text
refactor/simplify-auth-dependency
fix/refresh-token-validation
refactor/native-error-boundary
```

Jangan memaksakan prefix `refactor/` jika penyelesaian debt sebenarnya membutuhkan bugfix atau fitur baru.

### 7.3 Implementasi

Selama implementasi:

- Selesaikan scope yang disepakati.
- Hindari perubahan tidak berkaitan.
- Pertahankan API, database, dan FFI compatibility kecuali perubahan kontrak telah disetujui.
- Tambahkan regression test sesuai risiko.
- Perbarui ADR dan dokumentasi bila diperlukan.
- Jangan menghapus workaround sebelum kondisi penggantinya benar-benar tersedia.

### 7.4 Validasi

Gunakan pengujian berdasarkan proyek dan dampak perubahan.

Target yang tersedia pada root Makefile antara lain:

```bash
make test-api
make test-android
make test
make lint
make type-check-web
make build-api
make build-android
make build-web
```

Tidak semua target harus dijalankan untuk setiap debt. Catat pengujian yang relevan, hasilnya, dan keterbatasan yang belum diverifikasi.

Untuk detail prosedur, ikuti [SOP Refactoring & Resolusi Bug](sop-refactoring-and-bugfix.md).

### 7.5 Pull Request dan penutupan

PR penyelesaian debt harus menjelaskan:

- Debt yang diselesaikan.
- Root cause.
- Perubahan yang dilakukan.
- Proyek dan modul terdampak.
- Hasil validasi.
- Risiko atau keterbatasan yang tersisa.
- Dokumentasi yang diperbarui.

Jika menggunakan GitHub Issue, hubungkan PR dengan issue terkait. Gunakan kata kunci penutupan otomatis seperti `Closes #123` hanya jika issue memang telah sepenuhnya diselesaikan oleh PR tersebut.

### 7.6 Commit convention

Ikuti Conventional Commits yang berlaku di repository.

Contoh:

```text
refactor(backend): simplify authentication service dependencies
fix(android): correct session restoration behavior
refactor(rust): isolate native error conversion
refactor(web): reduce duplicated pet data handling
refactor(infrastructure): improve service health checks
docs(architecture): document deferred migration decision
```

Gunakan scope yang sesuai dengan proyek dan konteks perubahan.

---

## 8. Architecture & Security Debt

### 8.1 Architecture debt

Architecture debt perlu dievaluasi terhadap:

- Batas tanggung jawab proyek.
- Dependency direction.
- API dan data contract.
- Coupling antarmodul.
- Dampak terhadap pengembangan fitur.
- Biaya perubahan di masa depan.

Perubahan arsitektur yang signifikan harus melalui evaluasi ADR sesuai SOP arsitektur.

### 8.2 Security debt

Security debt memerlukan perlakuan khusus.

Contoh:

- Token atau credential handling yang tidak aman.
- Authorization boundary yang tidak konsisten.
- Weak randomness untuk security-sensitive operations.
- Secret yang terekspos.
- Logging data sensitif.
- Rate limiting yang tidak memadai.
- Dependency dengan vulnerability yang relevan.
- Validasi input yang tidak memadai pada boundary penting.

Ketentuan:

1. Identifikasi kemungkinan eksploitasi dan eksposur.
2. Tentukan kebutuhan mitigasi segera.
3. Jangan menunggu jadwal backlog biasa untuk risiko kritis.
4. Hindari workaround yang memperlemah kontrol keamanan.
5. Verifikasi perbaikan dengan pengujian dan pemeriksaan yang sesuai.
6. Jangan memasukkan secret atau detail eksploitasi sensitif ke issue publik.

### 8.3 Database dan data integrity debt

Perubahan yang menyangkut persistence harus mempertimbangkan:

- Data yang sudah tersimpan.
- Konsistensi transaksi.
- Migration compatibility.
- Backup dan recovery.
- Perilaku versi aplikasi yang masih aktif.
- Risiko kehilangan atau korupsi data.

Gunakan prosedur database safety dalam SOP Refactoring & Resolusi Bug.

### 8.4 Cross-project debt

Debt yang berasal dari integrasi lintas proyek harus memiliki pemilik dan rencana koordinasi yang jelas.

Contoh:

- Backend API dan Android client.
- Backend API dan Web client.
- Kotlin dan Rust melalui UniFFI.
- Backend dan infrastructure services.
- Database migration dan seluruh consumer data.

Selesaikan berdasarkan boundary yang terdampak, bukan dengan membuat perubahan massal pada seluruh proyek.

---

## 9. Periodic Review & Metrics

### 9.1 Review berkala

Technical debt backlog perlu dievaluasi secara berkala sesuai kapasitas dan kebutuhan proyek.

| Frekuensi | Aktivitas |
|---|---|
| Saat pekerjaan aktif | Catat debt baru dan perubahan risikonya |
| Review berkala | Evaluasi P1/P2, debt yang tertunda, dan dependency |
| Saat milestone penting | Tinjau debt yang memengaruhi rencana milestone |
| Sebelum major release | Evaluasi debt yang berpotensi memengaruhi keamanan, stabilitas, dan kompatibilitas |
| Setelah incident | Identifikasi debt yang berkontribusi terhadap incident |

Frekuensi dapat disesuaikan dengan ritme pengembangan aktual. SOP ini tidak mengasumsikan semua proyek menggunakan sprint atau milestone yang sama.

### 9.2 Metrik evaluasi

Metrik berikut dapat digunakan untuk memahami kondisi debt backlog:

| Metrik | Tujuan |
|---|---|
| Open debt count | Memahami jumlah debt yang belum selesai |
| Priority distribution | Melihat konsentrasi risiko |
| Debt aging | Mengidentifikasi debt yang terlalu lama tertunda |
| Resolution lead time | Mengukur waktu penyelesaian |
| Reopened debt | Mengetahui penyelesaian yang belum tuntas |
| Recurring debt | Mengidentifikasi pola masalah yang berulang |
| Cross-project debt | Memahami risiko pada boundary integrasi |

Metrik tidak boleh digunakan secara terpisah sebagai ukuran kualitas engineering. Jumlah issue yang rendah tidak otomatis berarti kualitas sistem tinggi.

### 9.3 Evaluasi efektivitas

Review harus menghasilkan keputusan yang jelas:

- Diselesaikan.
- Dijadwalkan.
- Ditunda dengan alasan dan mitigasi.
- Dipecah menjadi pekerjaan lebih kecil.
- Ditutup karena tidak lagi relevan, disertai alasan.

---

## 10. Definition of Done

Technical debt dinyatakan selesai apabila kriteria yang relevan telah terpenuhi:

- [ ] Kondisi awal dan root cause telah dipahami.
- [ ] Scope penyelesaian sesuai dengan catatan debt.
- [ ] Dampak terhadap dependency dan consumer telah dianalisis.
- [ ] Perubahan tidak merusak perilaku yang harus dipertahankan.
- [ ] Regression test atau verifikasi yang relevan telah dilakukan.
- [ ] Risiko API, database, security, dan FFI telah dievaluasi jika terdampak.
- [ ] Workaround yang sudah tidak diperlukan telah dihapus dengan aman.
- [ ] Dokumentasi dan ADR diperbarui jika diperlukan.
- [ ] Hasil validasi dan keterbatasan dicatat.
- [ ] Issue atau backlog diperbarui sesuai hasil pekerjaan.
- [ ] Tidak ada pekerjaan lokal yang tidak berkaitan yang terhapus atau tertimpa.

Debt yang belum sepenuhnya terselesaikan harus tetap dicatat sebagai pekerjaan terbuka dengan status dan risiko yang jelas.

---

## Referensi

- [SOP Development Workflow](sop-dev-workflow.md)
- [SOP Refactoring & Resolusi Bug](sop-refactoring-and-bugfix.md)
- [Architecture Overview](../architecture/README.md)
- [API Reference](../architecture/api-reference.md)
- [Security Overview](../security/README.md)
- [ADR Directory](../adr/)

Implementasi aktual, konfigurasi repository, dan workflow CI merupakan sumber kebenaran. Verifikasi kondisi repository sebelum mengasumsikan mekanisme issue tracking, label, automation, atau release tertentu tersedia.
