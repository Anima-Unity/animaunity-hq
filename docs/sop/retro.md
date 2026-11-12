# AnimaUnity Weekly Retrospective

## 1. Purpose & Scope

Weekly Retrospective adalah evaluasi berkala untuk memahami apa yang berjalan baik, mengidentifikasi hambatan, dan menentukan perbaikan yang realistis pada workflow pengembangan AnimaUnity.

Retrospective berfokus pada perbaikan proses dan sistem kerja, bukan mencari pihak yang harus disalahkan.

Cakupan evaluasi meliputi:

- Backend: Kotlin dan Spring Boot.
- Android: Kotlin, Jetpack Compose, Rust, UniFFI, dan Anvil.
- Web: Next.js, React, dan TypeScript.
- Infrastructure: Docker Compose, environment, deployment workflow, dan CI/CD.
- Kolaborasi, dokumentasi, kualitas kode, dan pengambilan keputusan arsitektur.

## 2. Cadence & Duration

- **Frekuensi:** satu kali setiap minggu.
- **Waktu yang disarankan:** Sabtu pagi.
- **Durasi:** sekitar 15 menit.
- **Peserta:** individu atau seluruh anggota tim yang terlibat dalam pekerjaan selama periode evaluasi.

Jadwal tersebut merupakan rekomendasi. Retrospective dapat dilakukan pada waktu lain jika diperlukan.

Evaluasi harus tetap proporsional dengan jumlah pekerjaan dan kompleksitas masalah yang ditemukan.

## 3. Preparation

Sebelum memulai retrospective, tinjau aktivitas selama periode evaluasi.

Gunakan sumber informasi yang tersedia, seperti:

- Git history dan perubahan worktree yang relevan.
- Pull request dan code review.
- GitHub Issues atau catatan pekerjaan jika digunakan.
- Hasil test, lint, type-check, dan CI yang benar-benar dijalankan.
- Perubahan dokumentasi dan Architecture Decision Records (ADR).
- Hambatan development, integrasi, build, dan infrastructure.

Jangan menganggap semua aktivitas tersebut wajib tersedia. Gunakan bukti dan catatan yang memang ada.

## 4. Weekly Retrospective Template

Salin template berikut untuk setiap periode evaluasi.

### Weekly Retrospective

**Period:** YYYY-MM-DD — YYYY-MM-DD

**Date:** YYYY-MM-DD

#### 4.1 What Went Well?

Apa yang berjalan baik dan layak dipertahankan?

Contoh:
- Integrasi backend dan Android berjalan tanpa perubahan kontrak API yang berulang.
- Setup infrastructure menjadi lebih konsisten.
- Dokumentasi arsitektur membantu mempercepat proses onboarding.

#### 4.2 What Didn't Go Well?

Apa yang gagal, tertunda, atau menghasilkan pekerjaan ulang?

Contoh:
- Perubahan API tidak diikuti pembaruan dokumentasi.
- Implementasi fitur belum memiliki regression test yang memadai.
- Perubahan lintas proyek menyebabkan konflik integrasi.

#### 4.3 What Slowed Us Down?

Hambatan operasional atau teknis apa yang paling banyak menghabiskan waktu?

Contoh:
- Proses build Android membutuhkan investigasi konfigurasi Rust dan UniFFI.
- CI gagal karena perbedaan environment.
- Kontrak API belum jelas ketika implementasi mobile dimulai.

#### 4.4 What Did We Learn?

Pembelajaran teknis atau proses apa yang diperoleh?

Contoh:
- Perubahan kontrak lintas proyek perlu dikoordinasikan sebelum implementasi.
- Perubahan database membutuhkan strategi migrasi yang aman.
- Keputusan arsitektur yang berdampak luas perlu dicatat melalui ADR.

#### 4.5 What Should We Improve?

Perbaikan apa yang paling bernilai untuk periode berikutnya?

Prioritaskan perbaikan yang menyelesaikan akar masalah, bukan sekadar workaround sementara.

## 5. Cross-Project Evaluation

Evaluasi proyek berdasarkan aktivitas aktual. Bagian yang tidak relevan atau tidak mengalami perubahan dapat dilewati.

| Area | Fokus evaluasi |
|---|---|
| Backend | API contract, business logic, security, database migration, testing |
| Android | Compose UI, navigation, lifecycle, authentication, integration |
| Rust & UniFFI | FFI boundary, error handling, memory safety, Kotlin integration |
| Web | UI, API integration, TypeScript, accessibility, testing |
| Infrastructure | Docker Compose, environment configuration, deployment, CI/CD |
| Architecture | Batas tanggung jawab proyek, dependency, ADR, konsistensi kontrak |
| Documentation | Akurasi, kelengkapan, dan kesesuaian dengan implementasi aktual |

Gunakan evaluasi lintas proyek untuk mengidentifikasi masalah integrasi yang tidak terlihat ketika setiap proyek dinilai secara terpisah.

## 6. Action Items

Setiap retrospective sebaiknya menghasilkan sedikit action items yang jelas dan realistis.

Gunakan format berikut:

| Field | Description |
|---|---|
| Action | Tindakan konkret yang akan dilakukan |
| Reason | Masalah atau pembelajaran yang mendasarinya |
| Priority | P1, P2, P3, atau P4 sesuai dampak dan urgensi |
| Owner | Individu atau pihak yang bertanggung jawab |
| Target | Tanggal atau periode penyelesaian |
| Status | Open, In Progress, Blocked, atau Done |

Contoh:

| Action | Reason | Priority | Owner | Target | Status |
|---|---|---|---|---|---|
| Menambahkan regression test untuk session restoration | Mencegah regresi autentikasi | P1 | TBD | YYYY-MM-DD | Open |
| Memperbarui dokumentasi kontrak API | Mengurangi ketidaksesuaian integrasi | P2 | TBD | YYYY-MM-DD | Open |

Panduan:
- Pilih tindakan yang dapat diverifikasi hasilnya.
- Tentukan owner dan target yang realistis.
- Jangan membuat action item hanya demi memenuhi jumlah tertentu.
- Hindari memasukkan pekerjaan besar tanpa memecahnya menjadi langkah yang dapat dikelola.
- Gunakan issue tracker yang tersedia jika tindakan memerlukan pelacakan lintas periode.
- Eskalasikan masalah keamanan atau risiko data sesuai tingkat risikonya; jangan menunggu retrospective berikutnya.

## 7. Follow-up

Pada retrospective berikutnya, tinjau action items dari periode sebelumnya.

Untuk setiap tindakan, evaluasi:

- Apakah tindakan sudah selesai?
- Apakah hasilnya menyelesaikan masalah yang dituju?
- Jika belum selesai, apa hambatannya?
- Apakah prioritas atau target perlu disesuaikan?
- Apakah diperlukan issue, technical debt entry, atau ADR?

Tindakan yang belum selesai tidak otomatis dianggap gagal. Evaluasi alasannya dan tentukan langkah berikutnya secara eksplisit.

## 8. Definition of Done

Satu sesi retrospective dianggap selesai apabila:

- [ ] Periode evaluasi dan aktivitas utama telah ditinjau.
- [ ] Hal yang berjalan baik dan masalah utama telah dicatat.
- [ ] Pembelajaran yang relevan telah diidentifikasi.
- [ ] Action items yang dipilih memiliki tindakan dan alasan yang jelas.
- [ ] Owner dan target ditentukan jika tindakan memerlukannya.
- [ ] Action items periode sebelumnya telah ditinjau.
- [ ] Catatan disimpan agar dapat digunakan pada evaluasi berikutnya.

Retrospective yang baik tidak harus menghasilkan banyak tindakan. Fokus utamanya adalah menghasilkan pembelajaran dan perbaikan yang benar-benar dapat dilaksanakan.

## References

- [Development Workflow](sop-dev-workflow.md)
- [Refactoring & Bugfix](sop-refactoring-and-bugfix.md)
- [Technical Debt Management](sop-technical-debt.md)
- [Architecture Decision Records](../adr/README.md)
