# ADR-019: Silent Token Refresh via Axios Response Interceptor

## Status
Accepted

## Context
Access token JWT memiliki masa berlaku terbatas (3600 detik). Sebelum implementasi
ini, ketika token expired, semua API request gagal dengan status 403 dan user
terpaksa logout manual. Tidak ada mekanisme otomatis untuk memperbarui sesi.

Backend sudah memiliki infrastruktur refresh token lengkap:
- `POST /auth/refresh` — tukar refresh token dengan access token baru
- `POST /auth/revoke` — cabut refresh token saat logout
- Model `RefreshToken` dengan UUID sebagai identifier

## Decision
Implementasi silent refresh menggunakan Axios response interceptor di `utils/api.ts`:

1. Interceptor menangkap response dengan status 401 atau 403
2. Skip untuk auth endpoints (`/auth/login`, `/auth/refresh`, `/auth/oauth2`)
3. Ambil `refresh_token` dari SecureStore
4. POST ke `/auth/refresh` dengan body `{ refresh_token: "..." }`
5. Simpan `access_token` baru ke SecureStore
6. Update store via `useAuthStore.setToken()`
7. Retry semua request yang gagal dengan token baru
8. Jika refresh gagal → force logout

Request yang datang saat proses refresh sedang berjalan di-queue dan
di-retry setelah token baru tersedia, mencegah multiple refresh calls.

`refresh_token` disimpan dan dihapus dari SecureStore bersamaan dengan
`auth_token` di semua auth flows (login, OAuth, MFA verify, logout).

## Consequences
- User tidak perlu login ulang saat access token expired
- Sesi tetap aktif selama refresh token masih valid
- Logout otomatis jika refresh token expired atau dicabut
- `auth_provider` dan `mfa_session_verified` flags ikut di-clear saat logout

## References
- Backend: `RefreshTokenController.kt`, `RefreshTokenService.kt`
- Frontend: `utils/api.ts`, `store/useAuthStore.ts`, `store/useSecurityStore.ts`
- Related ADR: ADR-002 (backend authentication), ADR-008 (MFA)
