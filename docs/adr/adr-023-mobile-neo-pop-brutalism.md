# ADR-023: Standardisasi Visual Neo-Pop Brutalism Mobile
> **Format:** adr-023-mobile-neo-pop-brutalism.md
> **Domain:** mobile
> 
## Metadata
| Field | Value |
|---|---|
| **ID** | ADR-023 |
| **Date** | 2026-06-02 |
| **Status** | Accepted |
| **Deciders** | @akhmadfauzi, @architect_core |
| **Domain** | mobile |
| **Tags** | ui-ux, design-system, react-native, copywriting |
## Context
Aplikasi mobile Anima Unity sebelumnya mengadopsi gaya *Classic Cyberpunk Brutalism* yang ditandai dengan penggunaan border hitam tebal (2px - 3px) pada hampir setiap komponen mikro, teks *hardcoded* menggunakan format *uppercase snake_case* kapital kaku (ACTIVE_DISPATCHES, IN_PROGRESS), serta skema warna statis yang di-*hardcode* langsung dari token rumpun PALETTE.
Kondisi ini memicu beberapa kendala teknis dan fungsional:
 1. **Kegagalan Kontras Mode Gelap (Dark Mode Artifacts):** Komponen mikro dengan warna latar belakang solid pekat menyebabkan ikon internal menjadi tidak terlihat (*invisible*) akibat tidak adanya logika inversi kontras yang adaptif (seperti yang terdokumentasi pada kasus modul Community).
 2. **Keterbatasan Skalabilitas Layout (Grid Clipping):** Kalkulasi margin eksternal negatif bertabrakan dengan proyeksi bayangan kaku (*Hard Shadow Offset*), menyebabkan bayangan kartu bento terpotong (*clipped*) pada tepi layar perangkat *mobile*.
 3. **Penurunan Readability & User Empathy:** Penggunaan jargon militeristik-komputer jadul kurang selaras dengan misi sosial sebuah platform pelindung satwa yang menuntut pendekatan visual yang bersih, tepercaya, ramah, dan adaptif.
## Decision
**We will** mengimplementasikan arsitektur visual *Modern Neo-Pop Brutalism* dengan skema flat-tint berbasis opasitas (subtleBg), standarisasi tata letak grid dengan kompensasi *shadow offset*, serta mengonversi seluruh teks *snake_case* ke dalam *Context-Aware English Copywriting*.
## Rationale
Keputusan ini diambil untuk mengeliminasi batasan visual kaku pada *Classic Brutalism* tanpa kehilangan karakteristik identitas aplikasi yang berani (*bold*).
Dengan memindahkan pemetaan warna dari PALETTE statis ke *hook* dinamis useThemeColor, komponen atom kini memiliki kemampuan *cross-compatible* antara mode terang dan gelap secara otomatis. Penghapusan border mikro internal dan penerapan rona transparan lembut (subtleBg) secara signifikan meningkatkan kejelasan hierarki visual (*scannability*) dan keterbacaan teks deskripsi di atas elemen *watermark background*, sekaligus menyelesaikan masalah *accessibility contrast* (kontras warna) yang tidak lulus uji fungsional pada komponen navigasi dan dasbor utama.
## Alternatives Considered
### Option A: Modern Neo-Pop Brutalism Matrix *(Selected)*
Pendekatan visual dengan menyatukan ketegasan struktur Bento (menggunakan properti THEME.border.width global hanya pada kontainer makro) dan kelembutan saturasi rona warna transparan adaptif (subtleBgAccent, subtleBgPrimary, dll.).
**Pros:**
 * Mendukung penuh perubahan tema *Light/Dark Mode* secara organik tanpa merusak kontras.
 * Menghilangkan interferensi visual (*visual noise*) akibat tumpukan garis hitam mikro.
 * Meningkatkan empati pengguna melalui narasi tulisan bahasa Inggris yang lebih humanis dan universal.
**Cons:**
 * Membutuhkan penyesuaian ulang (*refactoring*) pada objek parameter di seluruh komponen *screen orchestrator*.
### Option B: Mempertahankan Classic Cyberpunk Brutalism
Tetap mempertahankan gaya visual bawaan dengan border hitam pekat di setiap elemen terkecil dan format penulisan teks kapital bersambung.
**Pros:**
 * Tidak membutuhkan waktu pengerjaan refaktorisasi pada struktur kode komponen yang sudah ada.
**Cons:**
 * Bug visual bayangan terpotong (*shadow clipping*) di tepi layar tetap terjadi jika tidak ada kompensasi grid horizontal.
 * Memerlukan konfigurasi manual berlapis (*hardcode conditional conditional switches*) untuk menangani kontras warna ikon mode malam.
 * Pengalaman pengguna terasa kaku dan intimidatif untuk aplikasi berbasis komunitas sosial.
## Consequences
### Positive
 * **Unified Layout Continuity:** Seluruh halaman (Profile, Radar, Reports, Pets, Community, Auth, dan Onboarding) kini memiliki ritme grid horizontal yang sejajar tegak lurus dari atas hingga bawah layar.
 * **Zero-Crash Physics Performance:** Implementasi animasi pegas menggunakan nilai *tension* dan *friction* yang tersentralisasi dari THEME.animation.spring menjamin transisi *liquid island* berjalan mulus tanpa memicu *lag* pada *runtime thread*.
 * **Internationalization (i18n) Readiness:** Pemisahan teks ke dalam kamus data (seperti PROFILE_COPY atau array objek SLIDES) mempermudah integrasi pustaka lokalisasi bahasa di masa mendatang.
### Negative / Trade-offs
 * Struktur properti (*props parsing*) pada sub-komponen menjadi lebih ketat karena harus menerima objek data copywriting dan token warna dinamis secara eksplisit.
### Risks
 * Pengembang harus disiplin menggunakan token useThemeColor dan melarang keras penulisan kode warna hex langsung (#FFFFFF / PALETTE.ink) pada file komponen baru agar tidak merusak konsistensi kontras visual.
## Implementation Notes
| Item | Detail |
|---|---|
| **PR / Ticket** | #PR-mobile-core-neopop-refactor |
| **Target Release** | v1.4.0-rc1 |
| **Migration Required** | Yes (Visual Style Sync & Copywriting Translation) |
## References
 * ADR-022: Standarisasi Path Alias Pengalamatan Berkas Modular React Native
 * W3C Web Content Accessibility Guidelines (WCAG) 2.1 - Contrast Ratio Standards
