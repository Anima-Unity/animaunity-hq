# adr-012: Avatar Upload — Supabase Storage (S3-Compatible)

> **Status:** `Accepted` · **Date:** 2026-05-29 · **Project:** Anima Unity

---

## Context

Anima Unity membutuhkan kemampuan bagi user untuk mengupload foto profil (avatar) secara langsung dari mobile app. Sebelum fitur ini, avatar seluruhnya di-generate secara otomatis menggunakan DiceBear Avataaars API berdasarkan nama user — tidak ada identitas visual nyata yang bisa dipersonalisasi.

Kebutuhan yang muncul:
- User perlu bisa mengambil foto dari kamera atau memilih dari galeri
- File perlu disimpan secara persistent di cloud storage
- URL hasil upload harus disimpan di database dan dapat di-resolve lintas layar (home, profile, dll.)
- Storage harus terintegrasi dengan infrastruktur yang sudah ada (Supabase) tanpa menambah vendor baru

## Decision

Mengimplementasikan avatar upload end-to-end menggunakan **Supabase Storage** dengan akses via **S3-compatible API** (protokol AWS S3) pada backend Kotlin, serta **expo-image-picker** pada mobile React Native.

### Alasan Memilih Supabase Storage

| Kriteria | Supabase Storage | AWS S3 Murni |
|----------|-----------------|--------------|
| Vendor baru | ❌ Tidak (sudah pakai Supabase) | ✅ Tambah vendor |
| S3-compatible | ✅ Ya | ✅ Ya |
| Auth integration | ✅ Built-in RLS | Manual |
| Cost (early stage) | ✅ Free tier cukup | 💰 Berbayar |
| Setup complexity | ✅ Minimal | Medium |

Supabase Storage mengekspos endpoint S3-compatible sehingga AWS SDK (`software.amazon.awssdk`) dapat digunakan langsung tanpa mengubah kode jika kelak migrasi ke S3 murni diperlukan.

## Architecture

```
Mobile (expo-image-picker)
        │
        │ multipart/form-data  POST /api/v1/auth/avatar
        ▼
Backend Kotlin (AuthController)
        │
        │ uploadFile(bytes, filename)
        ▼
StorageService.kt
        │
        │ AWS SDK S3Client (endpoint: Supabase S3)
        ▼
Supabase Storage Bucket: "avatars"
        │
        │ Public URL
        ▼
AuthService.kt → update user.avatar_url di DB
        │
        ▼
Response: { avatar_url: "https://..." }
        │
        ▼
Mobile useAuthStore → update state → re-render Image
```

## Implementation

### Dependencies

```kotlin
// build.gradle.kts
implementation("software.amazon.awssdk:s3:2.25.x")
implementation("software.amazon.awssdk:auth:2.25.x")
```

### New Components

| Component | Path | Description |
|-----------|------|-------------|
| `S3Config.kt` | `config/S3Config.kt` | Bean konfigurasi `S3Client` pointing ke Supabase S3 endpoint |
| `StorageService.kt` | `service/StorageService.kt` | Abstraksi upload/delete file ke Supabase Storage via S3 SDK |

### Modified Components

| Component | Change |
|-----------|--------|
| `User.kt` | Tambah field `avatar_url: String?` |
| `AuthDto.kt` | Tambah `avatarUrl` pada `UserResponse` |
| `AuthService.kt` | Tambah fungsi `updateAvatar(userId, imageUri)` |
| `AuthController.kt` | Tambah endpoint `POST /api/v1/auth/avatar` |
| `useAuthStore.ts` | Tambah action `updateAvatar(imageUri)` + update state |
| `profile.tsx` | Avatar picker UI, upload flow, LIVE/AI badge indicator |
| `index.tsx` (home) | `resolveAvatarUri` helper — prioritas `avatar_url` → DiceBear fallback |

### Endpoint

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/v1/auth/avatar` | Bearer JWT | Upload avatar, returns `avatar_url` |

**Request:** `multipart/form-data` — field `file` (image/jpeg, image/png, image/webp)

**Response:**
```json
{
  "avatar_url": "https://<project>.supabase.co/storage/v1/object/public/avatars/<userId>/<filename>"
}
```

### S3Config — Supabase Endpoint

```kotlin
@Configuration
class S3Config {
    @Value("\${supabase.storage.endpoint}") private lateinit var endpoint: String
    @Value("\${supabase.storage.access-key}") private lateinit var accessKey: String
    @Value("\${supabase.storage.secret-key}") private lateinit var secretKey: String
    @Value("\${supabase.storage.region}") private lateinit var region: String

    @Bean
    fun s3Client(): S3Client = S3Client.builder()
        .endpointOverride(URI.create(endpoint))
        .credentialsProvider(
            StaticCredentialsProvider.create(
                AwsBasicCredentials.create(accessKey, secretKey)
            )
        )
        .region(Region.of(region))
        .forcePathStyle(true) // Required untuk Supabase S3
        .build()
}
```

> ⚠️ `forcePathStyle(true)` wajib diset — Supabase S3 tidak support virtual-hosted style.

### Environment Variables

```properties
# application-development.properties
supabase.storage.endpoint=https://<project-ref>.supabase.co/storage/v1/s3
supabase.storage.access-key=<supabase-access-key>
supabase.storage.secret-key=<supabase-secret-key>
supabase.storage.region=ap-southeast-1
supabase.storage.bucket=avatars
```

> 🔒 Semua value di atas **tidak boleh di-commit** ke repository. Gunakan environment injection (CI/CD secrets atau `.env` lokal yang di-`.gitignore`).

### Mobile — resolveAvatarUri Helper

Fungsi ini diterapkan identik di `profile.tsx` dan `index.tsx` (home):

```typescript
function resolveAvatarUri(
  user: { name?: string | null; avatar_url?: string | null } | null
): string {
  if (user?.avatar_url && user.avatar_url.trim() !== '') {
    return user.avatar_url;
  }
  const seed = encodeURIComponent(user?.name || 'Anima');
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${seed}&backgroundColor=FFD166`;
}
```

**Priority chain:** `user.avatar_url` (Supabase CDN) → DiceBear fallback (generated)

### Supabase Storage Bucket Policy

Bucket `avatars` dikonfigurasi sebagai **public** untuk read access, sehingga URL dapat langsung di-embed di `<Image>` tanpa signed URL. Write access hanya via service role key (backend).

```sql
-- RLS policy pada Supabase Storage
CREATE POLICY "Public read access"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Authenticated upload"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'avatars' AND auth.role() = 'service_role');
```

## File Naming Convention

```
avatars/{userId}/{timestamp}_{original-filename}
```

Contoh: `avatars/a1b2c3d4/1716912000000_photo.jpg`

Timestamp prefix mencegah cache collision saat user mengupload ulang.

## Constraints & Limitations

| Constraint | Detail |
|-----------|--------|
| Max file size | 5MB (enforced di backend sebelum upload) |
| Format yang diterima | `image/jpeg`, `image/png`, `image/webp` |
| Lama URL | Permanent (public bucket, tidak expired) |
| Old avatar cleanup | ❌ Belum diimplementasi — file lama tidak dihapus otomatis |
| CDN caching | Supabase CDN — cache invalidation manual jika diperlukan |

## Files Changed

| File | Type | Change |
|------|------|--------|
| `S3Config.kt` | New | S3Client bean untuk Supabase |
| `StorageService.kt` | New | Upload/delete abstraction |
| `User.kt` | Modified | Tambah `avatar_url` field |
| `AuthDto.kt` | Modified | Tambah `avatarUrl` di response |
| `AuthService.kt` | Modified | Tambah `updateAvatar()` |
| `AuthController.kt` | Modified | Tambah `POST /avatar` endpoint |
| `build.gradle.kts` | Modified | Tambah AWS SDK S3 dependency |
| `useAuthStore.ts` | Modified | Tambah `updateAvatar` action |
| `profile.tsx` | Modified | Avatar picker, upload UX, LIVE/AI badge |
| `index.tsx` | Modified | `resolveAvatarUri` helper |
| `package.json` | Modified | Tambah `expo-image-picker` |

## Testing

- [x] `compileKotlin`: SUCCESS
- [x] Upload via Postman ke `POST /api/v1/auth/avatar` — returns `avatar_url`
- [x] Avatar tampil di home screen setelah upload
- [x] DiceBear fallback aktif saat `avatar_url` null
- [x] Camera picker — permission flow (iOS & Android)
- [x] Gallery picker — permission flow (iOS & Android)
- [ ] File size validation > 5MB — pending
- [ ] Old file deletion on re-upload — pending (lihat Consequences)
- [ ] E2E test — pending

## Consequences

### Positif
- Zero vendor addition — Supabase sudah digunakan untuk DB & Auth
- AWS SDK abstraksi memungkinkan migrasi ke S3 murni tanpa ubah `StorageService`
- Avatar konsisten di seluruh layar via shared `resolveAvatarUri` helper
- UX jelas: badge `LIVE` vs `AI` menginformasikan status avatar ke user

### Negatif / Trade-offs
- File lama di storage tidak dihapus otomatis saat user re-upload — perlu cleanup job atau implementasi delete-before-upload di iterasi berikutnya
- Public bucket = URL avatar dapat diakses siapa saja yang tahu path-nya — acceptable untuk foto profil, tapi perlu dikomunikasikan ke user dalam privacy policy
- `forcePathStyle` adalah workaround Supabase — jika vendor berubah, konfigurasi ini perlu di-review

## Current Implementation — 2026-11-18

> This section records the current implementation and supersedes historical
> endpoint, response-contract, and cleanup details above where they differ.

### Canonical API Contract

Avatar upload is owned by the User Profile API. The sole supported endpoint is:

| Method | Path | Auth | Multipart field |
|--------|------|------|-----------------|
| `POST` | `/api/v1/users/me/avatar` | Bearer JWT | `file` |

- Content type: `multipart/form-data`
- Accepted formats: JPEG, PNG, and WebP
- Maximum file size: 5 MB
- Success response: `data.avatar_url`, with response metadata under `meta`
- The legacy `POST /api/v1/auth/me/avatar` endpoint has been removed.
- Clients must not use `/api/v1/auth/avatar` as an alternative upload route.

### Current Backend Ownership and Persistence

- `ProfileController` handles the canonical upload endpoint.
- `ProfileService` owns avatar persistence and replacement behavior.
- The canonical `avatarUrl` field is updated for the authenticated user.
- Replacement cleanup is transaction-aware: the previous owned storage object
  is deleted after commit; a newly uploaded object is cleaned up on rollback.
- External URLs and objects belonging to other users are not deleted.

### Client Migration

Android Rust uploads to `/api/v1/users/me/avatar` using multipart field `file`.
The UniFFI-facing `auth_upload_avatar` function remains unchanged as a client API.
The mobile client already uses the canonical Users endpoint.

### Verification

The current implementation has targeted backend coverage for canonical upload,
validation, authentication, persistence, rollback cleanup, and rejection of the
removed legacy Auth endpoint. Historical test status above describes the
original implementation snapshot, not the current verification state.

## References

- Supabase S3 Compatibility: https://supabase.com/docs/guides/storage/s3/compatibility
- AWS SDK for Kotlin/Java S3: https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/examples-s3.html
- expo-image-picker: https://docs.expo.dev/versions/latest/sdk/imagepicker/

---

**Last Updated:** 2026-05-29
