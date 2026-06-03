# ADR-026: Reset Profile Store on Logout Prevent Stale State

> **Format:** `adr-026-mobile-auth-session-stale-state.md`
> **Domain:** `mobile`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-026 |
| **Date** | 2026-06-03 |
| **Status** | Accepted |
| **Deciders** | @ozi |
| **Domain** | mobile |
| **Tags** | `auth`, `session`, `zustand`, `store`, `bug-fix` |

---

## Context

Ditemukan bug pada alur multi-account login di aplikasi mobile Anima Unity. Reproduksi:

1. Login dengan akun A → navigasi ke Home → data akun A tampil
2. Logout
3. Login dengan akun B (manual atau OAuth)
4. Navigasi ke Home → **data akun A masih tampil**
5. Klik tab Profile → data akun B tampil dengan benar
6. Kembali ke Home → data akun B baru tampil

Bug ini terjadi karena dua store Zustand — `useAuthStore` dan `useProfileStore` — tidak dikelola sebagai satu unit sesi yang kohesif. `useProfileStore` menyimpan data profil user secara in-memory (sebelumnya dengan `persist` middleware via `AsyncStorage`), dan tidak ikut di-reset saat `logout()` dipanggil. Selain itu, `useHomeUser` hanya melakukan fetch jika `profileUser` bernilai `null`, sehingga data lama dari store yang tidak ter-reset tidak pernah di-replace oleh data akun baru.

Keputusan ini perlu dibuat untuk memastikan isolasi sesi antar user terjamin dan tidak ada data residual yang bocor antar login session.

---

## Decision

**We will** mereset seluruh state `useProfileStore` secara eksplisit di dalam `useAuthStore.logout()`, menghapus penggunaan `persist` middleware pada `useProfileStore`, dan menghilangkan guard `!profileUser` pada `useHomeUser` agar fetch selalu dijalankan ulang setiap `authUser?.id` berubah.

---

## Rationale

Terdapat tiga titik kegagalan yang saling berkaitan:

1. **`useAuthStore.logout()` tidak memanggil `useProfileStore.reset()`** — sehingga data profil user lama tetap hidup di memori setelah logout.

2. **`useProfileStore` menggunakan `persist` middleware dengan `AsyncStorage`** — data profil di-persist ke disk. Bahkan jika in-memory state ter-reset, data dari storage dapat di-rehydrate kembali pada sesi berikutnya tanpa validasi ownership.

3. **Guard `!profileUser` di `useHomeUser`** — kondisi ini mencegah fetch ulang jika store masih berisi data lama, karena `profileUser !== null` meski data tersebut milik akun yang sudah logout.

Ketiganya harus diperbaiki bersama. Memperbaiki salah satu saja tidak cukup untuk memutus rantai kegagalan.

---

## Alternatives Considered

### Option A: Reset `useProfileStore` di `logout()` + Hapus persist + Fix guard `useHomeUser` *(Selected)*

Memperbaiki ketiga titik kegagalan secara serentak. `useProfileStore` ditambahkan method `reset()` yang di-set ke `initialState`. `persist` middleware dihapus karena data profil bersifat session-scoped dan tidak memerlukan persistensi disk. Guard `!profileUser` dihapus dari `useEffect` di `useHomeUser`.

**Pros:**
- Isolasi sesi antar user terjamin secara menyeluruh
- Tidak ada data residual dari `AsyncStorage` yang dapat di-rehydrate
- Home selalu menampilkan data fresh milik user yang sedang aktif
- `initialState` yang dipisah sebagai konstanta memudahkan reset dan pengujian

**Cons:**
- Setiap navigasi ke Home akan trigger satu network request ke `/users/me/profile`
- Perlu memastikan semua consumer `useProfileStore` tidak bergantung pada perilaku persist

---

### Option B: Hanya reset `useProfileStore` di `logout()`

Memanggil `useProfileStore.getState().reset()` di dalam `logout()` tanpa mengubah guard di `useHomeUser` dan tanpa menghapus `persist`.

**Pros:**
- Perubahan minimal, risiko regresi rendah

**Cons:**
- `persist` middleware tetap ada — data dapat di-rehydrate dari `AsyncStorage` sebelum `reset()` sempat dipanggil pada cold start berikutnya
- Guard `!profileUser` tetap bermasalah jika timing reset dan re-render tidak sinkron
- Tidak menyelesaikan root cause secara tuntas

---

### Option C: Gunakan Zustand `subscribeWithSelector` untuk reaktif reset lintas store

Membuat subscription di `useProfileStore` yang otomatis reset jika `useAuthStore.user` berubah menjadi `null`.

**Pros:**
- Decoupled — tidak ada circular dependency antar store
- Reset terjadi secara reaktif tanpa perlu dipanggil manual

**Cons:**
- Menambah kompleksitas arsitektur store
- Subscription lintas store sulit di-trace saat debugging
- Over-engineering untuk masalah yang dapat diselesaikan dengan pendekatan eksplisit
- `persist` issue tetap tidak terselesaikan

---

## Consequences

### Positive
- Data profil user selalu akurat dan sesuai dengan session aktif
- Alur multi-account login (manual maupun OAuth) berjalan benar tanpa stale state
- `useProfileStore` lebih predictable — tidak ada hidden state dari disk
- `initialState` sebagai konstanta terpisah memudahkan unit testing store

### Negative / Trade-offs
- `useHomeUser` kini selalu melakukan satu fetch ke `/users/me/profile` setiap `authUser?.id` berubah — overhead kecil namun dapat dimitigasi dengan response caching di level API jika diperlukan
- Data profil tidak lagi persisten di disk — user tidak mendapat benefit offline profile data (namun ini memang tidak pernah menjadi requirement)

### Risks
- Jika ada screen lain yang bergantung pada `profileUser !== null` sebagai sinyal "sudah pernah fetch", perlu audit consumer `useProfileStore` di seluruh codebase mobile

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **Files Changed** | `store/useAuthStore.ts`, `store/useProfileStore.ts`, `features/home/hooks/useHomeUser.ts` |
| **PR / Ticket** | - |
| **Target Release** | - |
| **Migration Required** | No — namun perlu audit consumer `useProfileStore` jika ada guard `!profileUser` di tempat lain |

**Perubahan teknis per file:**

- **`useProfileStore.ts`** — Tambah konstanta `initialState`, tambah method `reset()`, hapus `persist` middleware dan `AsyncStorage` import
- **`useAuthStore.ts`** — Tambah `useProfileStore.getState().reset()` di awal blok `logout()`, sebelum `try` block agar reset terjadi bahkan jika server request gagal
- **`useHomeUser.ts`** — Hapus kondisi `!profileUser` dari dependency guard `useEffect`

---

## References

- Related: [ADR-013: Mobile State Management Store Split](adr-013-mobile-state-management-store-split.md)
- Related: [ADR-019: Mobile Silent Token Refresh](adr-019-mobile-silent-token-refresh.md)
- [Zustand — Slices Pattern & Reset](https://zustand.docs.pmnd.rs/guides/slices-pattern)
- [Zustand — persist middleware](https://zustand.docs.pmnd.rs/integrations/persisting-store-data)
