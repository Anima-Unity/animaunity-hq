## Status
Accepted

## Context
Link verifikasi email yang dikirim ke user membuka halaman HTML di browser
(hosted di backend). Setelah verifikasi berhasil, halaman tersebut mencoba
me-redirect user kembali ke development APK via custom scheme `AnimaUnity://`.

Dua masalah ditemukan:
1. `intentFilters` di `app.json` menggunakan `autoVerify: true` dengan host
   `animaunity.com` yang belum memiliki `assetlinks.json`. Android gagal
   memverifikasi domain dan men-disable deep link handling untuk seluruh app.
2. Chrome Android memblokir redirect via `window.location.href` menggunakan
   custom scheme (`AnimaUnity://`) secara silent — tidak ada error, tidak ada
   respons.

## Decision
1. Update `intentFilters` di `app.json`:
   - `autoVerify: false`
   - Ganti HTTPS host `animaunity.com` ke custom scheme `AnimaUnity://verify-email`

2. Ganti format deep link di `EmailVerificationController.kt` dari custom
   scheme langsung ke **Android Intent URL**:
   ```
   intent://verify-email?email=...#Intent;scheme=AnimaUnity;package=com.anonymous.AnimaUnity;end
   ```
   Format ini explicitly menyebut package name sehingga Android dapat
   langsung membuka app tanpa ambiguitas, dan didukung penuh oleh Chrome Android.

## Consequences
- Email verification deep link berhasil membuka development APK dari Chrome Android
- Perubahan `app.json` (intent filters) memerlukan native rebuild via EAS
- Untuk production nanti, `autoVerify: true` dapat diaktifkan kembali setelah
  `assetlinks.json` dikonfigurasi di domain `animaunity.com`

## References
- Issue: #54
- Android Intent URL spec: https://developer.chrome.com/docs/android/intents
- Affected files:
  - `apps/mobile/app.json`
  - `apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/controller/EmailVerificationController.kt`