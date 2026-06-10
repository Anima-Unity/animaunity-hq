## 🎯 Executive Summary & Context
<!-- 
Jelaskan konteks bisnis dan teknis secara ringkas. 
- Mengapa fitur ini dibutuhkan?
- Dokumen kebijakan/ADR mana yang mendasari tugas ini?
- Pendekatan arsitektur apa yang digunakan?
-->
Issue ini berfungsi sebagai pelacak implementasi fitur **{Nama_Fitur}** pada platform **AnimaUnity**. Pengembangan dieksekusi mematuhi **ADR-{NNN}** dengan pendekatan **Feature-Driven Packaging** untuk menjaga isolasi domain, skalabilitas, dan kemudahan pengujian.

Semua sub-tugas di bawah ini wajib diselesaikan secara tuntas (lolos Unit/Integration Test dan peninjauan kode) sebelum digabungkan ke cabang utama.

---

## 🗺️ Enterprise Roadmap & Technical Specifications

### 🟢 TUGAS 1: {Nama_Sub_Komponen/Tugas_1}
<!-- Deskripsi singkat mengenai fokus teknis tugas 1 -->
- **File / Lokasi Target:** `apps/backend-kotlin/src/main/...` atau `apps/mobile/src/...`
- **Spesifikasi Teknis:**
  - {Spesifikasi_1: misal penggunaan algoritma, anotasi, atau skema data}
  - {Spesifikasi_2: misal integrasi dengan utility eksternal/internal}
  - {Spesifikasi_3: manajemen variabel lingkungan / properti keamanan}
- **Akses Kontrol / Proteksi:** {Sebutkan role security atau batasan akses jika ada}
- **Definition of Done (DoD):**
  - [ ] Kode berhasil dikompilasi oleh compiler tanpa peringatan kritis/error.
  - [ ] {Kriteria_Spesifik_Sukses_1}
  - [ ] {Kriteria_Spesifik_Sukses_2}

### 🟢 TUGAS 2: {Nama_Sub_Komponen/Tugas_2}
<!-- Deskripsi singkat mengenai fokus teknis tugas 2 -->
- **File / Lokasi Target:** `apps/...`
- **Spesifikasi Teknis:**
  - {Spesifikasi_Teknis_Tugas_2}
- **Definition of Done (DoD):**
  - [ ] Skenario pengujian (Unit Test) berhasil mencakup minimal 80% code coverage untuk kelas terkait.
  - [ ] {Kriteria_Spesifik_Sukses_1}

---

## 🧪 Testing Strategy & Validation Matrix
<!-- Jabarkan skenario pengujian minimal yang wajib dilewati -->
| Komponen | Skenario Pengujian | Hasil yang Diharapkan |
|----------|--------------------|-----------------------|
| {Komponen_1} | {Uji_Positif / Input Valid} | {Data tersimpan / response 200 OK} |
| {Komponen_1} | {Uji_Negatif / Input Manipulatif} | {Exception dilempar / response 4xx/5xx} |

---

## 📋 Traceability & Governance Compliance
<!-- Menghubungkan issue dengan dokumen kebijakan resmi dewan -->
- **Referensi Kebijakan Strategis:** `BC-2026-002` (Pasal / Aturan: {ID_Risiko/ID_Kebijakan})
- **Referensi Arsitektur:** [ADR-{NNN}](docs/adr/adr-{NNN}.md)
