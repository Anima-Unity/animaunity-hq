# adr-002: Implementation of Custom Floating Brutalist Tab Bar

**Date:** 2026-05-04  
**Status:** Accepted  

## 1. Context
Aplikasi Anima Unity menggunakan Expo Router untuk sistem navigasi (*file-based routing*). Secara *default*, Expo Router menggunakan Tab Bar bawaan sistem operasi (*native* iOS/Android). Hal ini menciptakan masalah visual: tab bar bawaan terlihat sangat polos, memecah imersi desain Neo-Brutalism/Folk-Art yang sudah kita bangun (yang memiliki ciri khas *hard shadow*, garis tebal, dan warna kontras), serta tidak terhubung dengan sistem *haptic feedback* yang sudah disetel pada `BentoCard`.

## 2. Decision
Membuat komponen Custom Tab Bar di dalam file `app/(tabs)/_layout.tsx` yang akan mengambil alih (*override*) *rendering default* dari `<Tabs>`. 
1. **Visual:** Tab bar didesain melayang (*floating*) di bagian bawah layar, dibungkus dengan *hard shadow*, garis batas tebal (`borderWidth`), dan warna dari `PALETTE`.
2. **Behavior:** Menggunakan *dynamic styling* di mana hanya tab yang aktif (sedang dibuka) yang menampilkan label teks (menggunakan *Space Grotesk*), sementara tab lainnya hanya menampilkan ikon.
3. **Sensory:** Memanggil `expo-haptics` secara manual setiap kali terjadi perpindahan tab.

## 3. Consequences

### Positive
* **100% Cohesive Design:** Seluruh elemen layar dari ujung atas hingga bawah kini mematuhi hukum arsitektur visual Neo-Brutalism.
* **Modern UX:** Efek "Floating" dan animasi transisi label membuat aplikasi terasa jauh lebih dinamis dan premium (*dynamic island vibe*).
* **Unified Feedback:** Perpindahan tab kini memberikan sensasi getaran (*tactile response*) yang seragam dengan tombol-tombol lain di dalam aplikasi.

### Negative / Risks
* Tab bar melayang ini menutupi area konten paling bawah. **Mitigasi:** Seluruh `ScrollView` di setiap *screen* wajib memiliki `paddingBottom` minimal `110` hingga `120` agar konten tidak tertutup (sudah diimplementasikan sejak awal *refactoring*).
