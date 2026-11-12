# ADR-037: Native Android as Official Mobile Platform

- **Status:** Accepted
- **Date:** 2026-11-11
- **Domain:** Mobile Architecture
- **Related:** ADR-017, ADR-036

## Context

Anima Unity sebelumnya menggunakan React Native + Expo sebagai platform
mobile. Dalam perkembangan proyek, implementasi native Android berbasis
Kotlin, Jetpack Compose, dan Rust melalui UniFFI dikembangkan sebagai
aplikasi utama.

Repository saat ini memiliki dua direktori mobile:

- `animaunity-mobile`: React Native + Expo.
- `animaunity-android-rust`: Kotlin + Jetpack Compose + Rust.

Keberadaan dua implementasi tersebut menimbulkan ambiguitas mengenai
platform resmi, ownership, build pipeline, dan target release.

ADR-036 menetapkan migrasi ke struktur standalone polyrepo di dalam satu
repository Git. Namun, pemetaan `apps/mobile` ke `animaunity-mobile`
tidak lagi mencerminkan keputusan platform mobile terbaru.

## Decision

Anima Unity menetapkan **Kotlin + Jetpack Compose + Rust sebagai platform
mobile resmi**.

Tanggung jawab teknologi:

- Kotlin + Jetpack Compose: Android application dan UI.
- Rust: native core dan business logic yang sesuai untuk native layer.
- UniFFI: interoperabilitas Rust dan Kotlin.
- Anvil: scaffolding, konfigurasi, dan build orchestration Android.

`animaunity-android-rust` menjadi canonical mobile project dan target
utama pengembangan serta release Android.

`animaunity-mobile` tetap dipertahankan sebagai legacy Expo reference,
bukan target release resmi.

Keputusan ini menggantikan pemetaan target mobile dalam ADR-036 saja.
Keputusan ADR-036 mengenai struktur standalone polyrepo tetap berlaku.

Keputusan ini tidak menetapkan dukungan iOS.

## Consequences

### Positive

- Satu platform mobile resmi dan jelas.
- Tidak ada ambiguitas target release antara Expo dan native Android.
- Build pipeline mobile mengikuti Gradle, Cargo, UniFFI, dan Anvil.
- Ownership kode Android dan native core lebih jelas.

### Trade-offs

- Implementasi Expo tidak otomatis kompatibel dengan native Android.
- Fitur yang masih tersedia hanya di Expo perlu dievaluasi sebelum
  migrasi atau penghentian.
- Kode Expo tetap membutuhkan pengelolaan selama masa transisi.

## Migration Notes

1. Perbarui dokumentasi arsitektur dan status project.
2. Pastikan CI/CD Android berdiri sendiri.
3. Verifikasi build Android melalui Anvil.
4. Petakan fitur Expo yang masih relevan.
5. Pertahankan kode Expo sampai keputusan pengarsipan atau penghentian
   dibuat secara terpisah.

## Acceptance Criteria

- `animaunity-android-rust` ditetapkan sebagai canonical mobile project.
- Android dapat dibangun secara independen.
- Integrasi Rust–Kotlin dapat diverifikasi.
- Dokumentasi aktif tidak lagi menyebut Expo sebagai platform mobile resmi.
- Expo tetap teridentifikasi sebagai legacy reference.
