# ADR-017: Disable New Architecture untuk Stabilitas Navigasi Mobile

> **Format:** `adr-017-mobile-react-native-architecture.md`
> **Domain:** `mobile`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-017 |
| **Date** | 2026-05-30 |
| **Status** | Accepted |
| **Deciders** | @afauzi97 |
| **Domain** | mobile |
| **Tags** | `react-native`, `new-architecture`, `fabric`, `expo-router`, `navigation` |

---

## Context

Aplikasi mobile Anima Unity menggunakan Expo SDK 54 dan Expo Router 6, yang secara default mengaktifkan React Native New Architecture (Fabric + JSI) di Android.

Selama implementasi authentication flow (login, Google OAuth, MFA verification), ditemukan crash fatal yang konsisten:

java.lang.IllegalStateException: addViewAt: failed to insert view
Caused by: java.lang.IllegalStateException: The specified child already has a parent. 

Crash terjadi setiap kali `router.replace()` dipanggil setelah async operation (login, verifyMfa, loginWithOAuth) selesai. Berbagai workaround di level JavaScript dicoba namun semua gagal karena root cause ada di level native Fabric renderer, bukan di application logic.

Investigasi menunjukkan bahwa Expo Router 6 belum fully stable dengan Fabric pada skenario navigasi post-async-state-update, di mana multiple store updates (AuthStore + SecurityStore) terjadi bersamaan sebelum navigasi dieksekusi.

---

## Decision

**We will** menonaktifkan React Native New Architecture (`newArchEnabled: false`) di `app.json` dan menghapus dependency `react-native-reanimated` serta `react-native-worklets` yang tidak digunakan namun memaksa New Architecture tetap aktif.

---

## Rationale

Root cause crash adalah bug di Fabric renderer Expo Router 6 + Expo 54, bukan di application code. Menonaktifkan New Architecture adalah satu-satunya solusi yang:

1. Menyelesaikan crash secara permanen tanpa mengubah application logic
2. Tidak memerlukan refactor kode produksi di masa depan
3. Tidak mengorbankan fitur yang dibutuhkan aplikasi saat ini
4. Dapat di-revert dengan satu baris config ketika Expo Router versi lebih baru sudah stable di Fabric

`react-native-reanimated` dan `react-native-worklets` ditemukan terpasang di `package.json` namun tidak digunakan di codebase manapun. Keduanya secara eksplisit memaksa `newArchEnabled: true` via Gradle task `assertNewArchitectureEnabledTask`, sehingga harus dihapus agar konfigurasi `newArchEnabled: false` dapat berfungsi.

---

## Alternatives Considered

### Option A: Disable New Architecture (`newArchEnabled: false`) *(Selected)*

**Pros:**
- Menyelesaikan crash secara permanen
- Zero perubahan di application code
- Old Architecture mature dan production-proven
- Mudah di-revert saat upgrade Expo Router di masa depan

**Cons:**
- Tidak dapat menggunakan fitur New Architecture (concurrent rendering, JSI turbo modules)
- Perlu build ulang via EAS setiap perubahan konfigurasi native

---

### Option B: Workaround navigasi di level JavaScript

Mengganti semua `router.replace()` dengan pattern `useState` + `useEffect`, memisahkan sumber navigasi, dan menghapus routing guard dari `_layout.tsx`.

**Pros:**
- Tidak perlu build ulang
- Tetap menggunakan New Architecture

**Cons:**
- Tidak menyelesaikan root cause — crash tetap terjadi
- Menambah kompleksitas kode yang tidak perlu
- Membuat application logic lebih sulit dibaca dan di-maintain

---

### Option C: Downgrade Expo Router ke versi 5

**Pros:**
- Tetap menggunakan New Architecture
- Expo Router 5 lebih stable di Fabric

**Cons:**
- Breaking changes signifikan antara Expo Router 5 dan 6
- Memerlukan refactor routing di seluruh aplikasi
- Tidak sustainable — harus upgrade kembali di masa depan

---

## Consequences

### Positive
- Crash fatal pada authentication flow sepenuhnya terselesaikan
- Application code tetap bersih tanpa workaround navigasi
- Build stabil dan siap untuk development berlanjut
- Dependency tidak terpakai (`reanimated`, `worklets`) berhasil dibersihkan

### Negative / Trade-offs
- New Architecture features tidak tersedia (concurrent rendering, JSI turbo modules)
- Setiap perubahan konfigurasi native memerlukan EAS build ulang

### Risks
- Jika di masa depan ada library yang wajib New Architecture, perlu evaluasi ulang dan upgrade Expo Router terlebih dahulu sebelum re-enable

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | feat/imp-oauth2 |
| **Target Release** | v1.0.0 |
| **Migration Required** | Yes — EAS build ulang diperlukan |

Langkah implementasi:
1. Tambah `"newArchEnabled": false` di `app.json` dalam blok `expo`
2. `npm uninstall react-native-reanimated react-native-worklets-core`
3. `rm -rf node_modules && npm install`
4. `eas build --profile development --platform android`

Re-enable di masa depan:
1. Pastikan Expo Router versi terbaru sudah stable di Fabric
2. Set `"newArchEnabled": true` di `app.json`
3. Evaluasi kebutuhan library yang memerlukan New Architecture
4. Build ulang dan test seluruh navigation flow

---

## References

- [Expo New Architecture Documentation](https://docs.expo.dev/guides/new-architecture/)
- [Expo Router v6 Release Notes](https://expo.dev/changelog)
- [React Native New Architecture](https://reactnative.dev/docs/the-new-architecture/landing-page)
- Related: [ADR-013: Mobile State Management Store Split](adr-013-mobile-state-management-store-split.md)
- Related: [ADR-015: Mobile UI Architecture](adr-015-mobile-ui-architecture.md)
- Related: [ADR-016: Mobile Navigation Tab Bar](adr-016-mobile-navigation-tab-bar.md)