# ADR 013: Implementasi Single Responsibility Principle (SRP) pada Zustand Stores

## Status
**Accepted**

## Konteks
Pada arsitektur awal modul *mobile* (`apps/mobile`), aplikasi Anima Unity menggunakan satu *store* monolitik (`useAuthStore`) untuk menangani seluruh logika sesi pengguna, pengaturan profil (Avatar), dan keamanan lanjutan (Multi-Factor Authentication & Password Recovery). 

Seiring bertambahnya fitur, *store* ini menjadi *bottleneck* dan menyebabkan efek domino (regresi) pada UI saat terjadi perubahan. Selain itu, ukuran file yang besar dan ketergantungan antar-modul memicu *Require Cycles* dan isu `ENOSPC` (System limit for file watchers) pada *environment development* *mobile* yang dijalankan via Termux.

## Keputusan
Memecah arsitektur *state management* menjadi tiga modul terisolasi berdasarkan domain fungsionalnya di dalam direktori `apps/mobile/store/`:
1. `useAuthStore.ts`: Eksklusif untuk *Core Session* (Login, Register, Logout, Token Management).
2. `useSecurityStore.ts`: Eksklusif untuk *Security Node* (MFA Setup, MFA Verify, Password Reset).
3. `useProfileStore.ts`: Eksklusif untuk *User Identity* (Avatar Upload, Profile Management).

Untuk menghindari *Circular Dependency* (Require Cycle) antar *store* yang saling membutuhkan data (misal: otentikasi MFA yang membutuhkan data *session*), diputuskan untuk menerapkan pola **Lazy Require** (memanggil modul secara dinamis menggunakan `require()` hanya saat fungsinya dieksekusi, bukan di level global *import*).

## Konsekuensi
- **Positif:** Isolasi *bug* yang sangat baik. Kerusakan pada fitur *upload avatar* tidak akan melumpuhkan gerbang otentikasi MFA atau sebaliknya.
- **Positif:** Kode komponen UI (*Dark Bento*) menjadi lebih bersih dan ringan karena hanya mengimpor *store* yang relevan dengan tanggung jawabnya.
- **Negatif (Mitigasi):** Memerlukan sinkronisasi manual antar *store*. Jika `useSecurityStore` memvalidasi MFA, ia harus secara eksplisit menyuntikkan (inject) sesi JWT dan objek *User* baru ke dalam `useAuthStore` menggunakan *Lazy Require* sesaat sebelum melempar *user* ke Halaman Utama.
