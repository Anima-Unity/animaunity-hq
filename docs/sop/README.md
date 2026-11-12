# Standard Operating Procedures (SOP)

## 1. Purpose & Scope

Direktori ini berisi Standard Operating Procedures (SOP) untuk menjaga konsistensi workflow pengembangan AnimaUnity.

SOP menjadi panduan operasional untuk aktivitas pengembangan, perbaikan, pengelolaan technical debt, dan evaluasi proses kerja.

Cakupan proyek:

- Backend: Kotlin dan Spring Boot.
- Android: Kotlin, Jetpack Compose, Rust, UniFFI, dan Anvil.
- Web: Next.js, React, dan TypeScript.
- Infrastructure: Docker Compose, environment configuration, dan CI/CD.

Implementasi aktual, konfigurasi proyek, dan keputusan arsitektur yang telah disetujui tetap menjadi acuan ketika terdapat perbedaan.

## 2. SOP Index

| Document | Description | When to Use |
|---|---|---|
| [Development Workflow](sop-dev-workflow.md) | Persiapan environment, menjalankan proyek, build, test, lint, dan workflow pengembangan. | Saat memulai pekerjaan development. |
| [Refactoring & Bugfix](sop-refactoring-and-bugfix.md) | Analisis akar masalah, refactoring, regression prevention, validasi, dan recovery. | Saat memperbaiki bug atau mengubah implementasi. |
| [Technical Debt Management](sop-technical-debt.md) | Identifikasi, klasifikasi, prioritas, pencatatan, dan penyelesaian technical debt. | Saat menemukan risiko kualitas atau pekerjaan perbaikan jangka panjang. |
| [Weekly Retrospective](retro.md) | Evaluasi mingguan, pembelajaran, hambatan, dan action items. | Saat mengevaluasi proses kerja secara berkala. |

## 3. Recommended Usage

1. Mulai dengan **Development Workflow** untuk memahami prosedur development.
2. Gunakan **Refactoring & Bugfix** ketika melakukan perubahan atau investigasi masalah.
3. Catat dan prioritaskan masalah jangka panjang melalui **Technical Debt Management**.
4. Gunakan **Weekly Retrospective** untuk mengevaluasi efektivitas proses dan menindaklanjuti perbaikan.

Satu pekerjaan dapat menggunakan lebih dari satu SOP apabila ruang lingkupnya saling berkaitan.

## 4. Related Documentation

Dokumentasi terkait dapat digunakan sebagai referensi tambahan.

- [Architecture](../architecture/README.md)
- [CI/CD](../ci-cd/README.md)
- [Security](../security/README.md)

Dokumen terkait yang belum tersedia tidak dicantumkan sebagai tautan. Indeks ini dapat diperbarui ketika dokumentasi baru ditambahkan.

## 5. Maintenance

Ketika SOP ditambahkan, dipindahkan, diganti nama, atau dihapus:

- Perbarui daftar pada bagian **SOP Index**.
- Pastikan deskripsi dan rekomendasi penggunaannya tetap akurat.
- Periksa seluruh tautan relatif agar mengarah ke file yang tersedia.
- Hindari menduplikasi isi SOP ke dalam indeks.
- Pastikan perubahan indeks sesuai dengan struktur dokumentasi aktual.

Setiap SOP harus mencerminkan workflow dan arsitektur AnimaUnity yang berlaku, bukan asumsi dari implementasi lama.
