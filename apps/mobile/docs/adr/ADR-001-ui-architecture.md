# ADR-001: Implementasi Neo-Brutalism UI & Atomic Component Architecture

**Date:** 2026-05-04  
**Status:** Accepted  

## 1. Context
Aplikasi Anima Unity pada fase awal menggunakan *styling* manual di setiap layarnya (seperti elemen `hardShadow` dengan `position: absolute` yang ditulis berulang kali). Hal ini menimbulkan beberapa isu teknis:
* Melanggar prinsip DRY (*Don't Repeat Yourself*).
* Membuat ukuran file komponen membengkak dan sulit dibaca.
* Sangat rentan terhadap inkonsistensi desain dan sulit untuk di-*scale* jika suatu saat ada perubahan tema warna atau metrik desain secara global.
* Aplikasi kurang memiliki umpan balik mekanis (fisik) saat berinteraksi.
* Menggunakan tipografi bawaan OS yang mengurangi karakteristik estetika *brand* Anima Unity.

## 2. Decision
Untuk mengatasi isu-isu di atas, kita menetapkan perombakan arsitektur *Front-End* dengan langkah-langkah berikut:

1. **Single Source of Truth:** Membuat `constants/Colors.ts` (menggunakan objek `PALETTE`) dan `constants/Theme.ts` untuk memusatkan semua variabel desain (ketebalan garis, radius, jarak bayangan, warna).
2. **Atomic UI Components:** Membuat komponen *wrapper* kustom `BentoCard.tsx` dan `BrutalistInput.tsx` yang secara otomatis mengelola `hardShadow` dan garis tepi tebal berdasarkan *Theme Engine*. Semua halaman wajib menggunakan komponen ini untuk struktur *card* dan *input*.
3. **Sensory Integration:** Menginjeksi *library* `expo-haptics` secara terpusat langsung ke dalam komponen `BentoCard` agar seluruh tombol dan interaksi kartu dalam aplikasi memiliki standar getaran yang seragam.
4. **Custom Typography:** Mengganti *font* sistem bawaan dengan **Space Grotesk** (untuk *Headline/Display*) dan **Space Mono** (untuk data teknis/log) via `expo-font` di *Root Layout*.

## 3. Consequences

### Positive
* **Maintainability:** Pengurangan *lines of code* (LOC) yang sangat drastis di file *screens*. Modifikasi metrik desain (misal: mengubah ketebalan *border* aplikasi dari 3 menjadi 2) sekarang hanya membutuhkan perubahan 1 baris kode di `Theme.ts`.
* **UX Enhancement:** Pengalaman pengguna (*User Experience*) meningkat drastis dengan adanya konsistensi visual yang kuat dan taktil (*haptic feedback*) yang memberikan kesan aplikasi lebih solid/mekanis.

### Negative / Risks
* **Learning Curve:** Anggota tim di masa depan (*developer* baru) harus mempelajari cara menggunakan komponen abstrak `BentoCard` dan *Theme Engine* terlebih dahulu, alih-alih menggunakan `<View>` dan *styling* standar bawaan React Native.

## 4. Notes & References
* File inti desain: `@/constants/Colors.ts`, `@/constants/Theme.ts`
* Komponen inti: `@/components/ui/BentoCard.tsx`, `@/components/ui/BrutalistInput.tsx`
