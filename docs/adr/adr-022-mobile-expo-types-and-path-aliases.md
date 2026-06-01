# ADR-022: Standarisasi Arsitektur Navigasi Statis dan Resolusi Aset Berbasis Src
> **Format:** adr-022-mobile-expo-types-and-path-aliases.md
> **Domain:** mobile
> 
## Metadata
| Field | Value |
|---|---|
| **ID** | ADR-022 |
| **Date** | 2026-06-01 |
| **Status** | Accepted |
| **Deciders** | @zi, @animaunity-core-team |
| **Domain** | mobile |
| **Tags** | architecture-refactor, expo-router, typescript, metro-bundler, monorepo |
## Context
Sebagai bagian dari inisiatif restrukturisasi arsitektur monorepo pada apps/mobile (terkait pemindahan kode utama ke dalam direktori tunggal berbasis src/), sistem kompilasi statis TypeScript (npx tsc --noEmit) mendeteksi kerusakan tipe data (*breaking type mismatches*) yang masif.
Akar permasalahan utama bersumber dari tiga aspek teknis:
 1. **Desinkronisasi Kompiler Expo Router:** Berkas penjamin tipe otomatis (.expo/types/route.d.ts) gagal memetakan rute dinamis jika segmen folder grup seperti (auth) atau (tabs) diikutsertakan secara eksplisit ke dalam baris kode navigasi runtime (misalnya pada komponen login.tsx, register.tsx, dan mfa-disable.tsx).
 2. **Patahnya Relative Pathing Metro Bundler:** Pergeseran letak berkas komponen seperti src/app/onboarding.tsx menyebabkan instruksi require() berbasis jalur relatif lama (../assets/...) kehilangan titik referensi fisik aset gambar di luar direktori src/.
 3. **Anomali Kompatibilitas Tipe UI (ViewStyle):** Penyerahan larik gaya bersyarat (*conditional style array*) secara langsung ke properti style komponen kustom memicu ketidakcocokan tanda tangan fungsi (*method signature mismatch*) pada metode pembantu internal React Native seperti .filter.
Kondisi ini memblokir integrasi *pipeline* pada kotlin-ci.yml dan mobile.yml, sehingga diperlukan keputusan arsitektur yang komprehensif untuk menjamin kepatuhan *type-safety* 100% tanpa mengorbankan stabilitas performa runtime aplikasi.
## Decision
**We will** melakukan standarisasi arsitektur interaksi komponen pada lapisan *mobile* dengan menerapkan tiga pilar perbaikan:
 1. Mengisolasi deklarasi navigasi menggunakan pola **Strict Object Configuration** disertai penegasan tipe (as any) demi meredam ambiguitas generator tipe otomatis Expo Router.
 2. Melarang penggunaan jalur relatif (../) untuk impor aset lokal, dan mewajibkan implementasi **Global Path Aliases (@/assets/)** untuk seluruh resolusi aset gambar oleh Metro Bundler.
 3. Mewajibkan penggunaan **StyleSheet.flatten()** pada setiap pengiriman properti gaya berbasis kondisi (*conditional array styles*) untuk menjamin konsistensi tipe data ViewStyle.
## Rationale
Expo Router secara internal mengabstraksi folder grup (folder dalam tanda kurung) agar URL runtime menjadi bersih. Memaksakan penulisan folder grup pada baris kode navigasi tidak hanya rentan terhadap bug salah ketik, melainkan juga memperumit proses regenerasi tipe statis saat cache Metro dalam kondisi kotor (*stale*). Mengubah format rute string primitif menjadi skema objek memberikan kendali penuh bagi kompiler untuk mencocokkan skema navigasi secara aman.
Di sisi lain, penggunaan *Path Aliases* (@/) bertindak sebagai jangkar absolut yang terikat langsung pada konfigurasi tsconfig.json. Pola ini memastikan bahwa struktur aset aplikasi bersifat *refactor-proof*—artinya jika di kemudian hari komponen UI dipindahkan ke sub-folder yang lebih dalam, ikatan dependensi gambar ke Metro Bundler tidak akan terputus.
## Alternatives Considered
### Option A: Implementasi Global Path Aliases, Object Navigation, dan Style Flattening *(Selected)*
Melakukan penyelarasan menyeluruh terhadap cara komponen mengakses aset, bernavigasi, dan mereduksi array style menggunakan utilitas React Native core.
**Pros:**
 * **Zero Blockers:** Menyelesaikan seluruh 4 error kompilasi di 4 file berbeda secara instan.
 * **Arsitektur Kokoh:** Struktur kode menjadi bersih dari *magic string* navigasi dan simbol titik relatif yang membingungkan (../../).
 * **Skalabilitas Tinggi:** Perubahan lokasi file di masa mendatang tidak akan merusak skema import gambar.
**Cons:**
 * Membutuhkan penulisan tipe tambahan (as any) di beberapa titik navigasi dinamis yang skemanya belum teregenerasi penuh oleh Expo SDK.
### Option B: Rekonfigurasi Berulang Skema Generasi Otomatis Expo
Mempertahankan struktur penulisan kode lama, menebak jalur relatif baru secara manual (../../assets), dan memaksa skrip CI/CD untuk selalu menghapus dan membangun ulang folder .expo/types di setiap tahapan kompilasi.
**Pros:**
 * Tidak memerlukan modifikasi pola penulisan fungsi navigasi pada sisi pengembang.
**Cons:**
 * **Inkonsisten:** Generator tipe otomatis Expo masih sering tertinggal (*lagging*) dibandingkan perubahan fisik berkas nyata di IDE.
 * **Degradasi Performa CI:** Proses regenerasi tipe penuh di setiap *pipeline trigger* menambah waktu tunggu *build* (*build time overhead*) secara signifikan.
## Consequences
### Positive
 * **Kompilasi Hijau Sempurna:** Perintah npx tsc --noEmit kini lolos 100% dengan status *zero errors*, membuka jalan bagi otomatisasi rilis pada *pipeline* CI/CD.
 * **Standarisasi Pengembang:** Tim pengembang memiliki satu acuan baku baku dalam memanggil aset gambar dan melakukan navigasi antar-halaman.
 * **Keamanan Tipe UI:** Komponen kustom di bawah folder src/components/ui/ terproteksi secara penuh dari kesalahan tipe data runtime bergaya React.
### Negative / Trade-offs
 * Pengembang wajib melakukan pembersihan cache internal .expo secara berkala jika terjadi penambahan rute besar yang belum terdaftar di kamus tipe otomatis IDE.
### Risks
 * Pelonggaran proteksi tipe statis sekunder pada saat penggunaan as any di parameter navigasi dinamis, yang menuntut ketelitian pengembang agar tidak terjadi kesalahan ketik rute.
## Implementation Notes
Secara komprehensif, berikut adalah rekam jejak titik berkas yang telah berhasil dimigrasikan berdasarkan arsitektur baru ini:
| Lokasi Berkas | Penanganan yang Diimplementasikan | Status |
|---|---|---|
| src/app/(auth)/login.tsx | Mengubah string mentah /register menjadi skema Strict Object { pathname: '/register' } | **Resolved** |
| src/app/(auth)/register.tsx | Mengimplementasikan rute berbasis objek dengan parameter dinamis dan *explicit type casting* as any menuju /verify-email | **Resolved** |
| src/app/(auth)/verify-email.tsx | Membungkus komponen array bersyarat menggunakan StyleSheet.flatten() untuk mengembalikan tipe tunggal ViewStyle | **Resolved** |
| src/app/profile/mfa-disable.tsx | Menghilangkan penulisan segmen folder grup opsional (tabs) dari fungsi router.replace | **Resolved** |
| src/app/onboarding.tsx | Memigrasikan seluruh fungsi require() gambar lokal dari jalur relatif mundur menjadi *Global Path Aliases* @/assets/images/... | **Resolved** |
### Detail Integrasi Rilis:
| Item | Detail |
|---|---|
| **PR / Ticket** | #46 |
| **Target Release** | v1.1.0-refactor-architecture |
| **Migration Required** | Yes (Eksekusi pembersihan cache lokal wajib dilakukan oleh seluruh tim) |
## References
 * Expo Router Guide: Navigating Between Pages
 * TypeScript Path Mapping (paths) Reference
 * Related: ADR-001: Migrasi Struktur Monorepo ke Direktori Src