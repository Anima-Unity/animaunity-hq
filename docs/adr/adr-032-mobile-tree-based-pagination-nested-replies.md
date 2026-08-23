# ADR-032: Menggunakan Tree-Based Lazy Loading untuk Nested Replies

> **Format:** `adr-032-mobile-tree-based-pagination-nested-replies.md`  
> **Domain:** `mobile`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-032 |
| **Date** | 2026-08-23 |
| **Status** | Accepted |
| **Deciders** | @engineering-team |
| **Domain** | mobile |
| **Tags** | `pagination`, `performance`, `react-native`, `community` |

---

## Context

Pada pengembangan fitur Community Forum, sistem harus menampilkan komentar yang memiliki balasan bercabang (*nested replies*). 

Awalnya, sistem menggunakan arsitektur *Global Flat Pagination*. Backend mengembalikan seluruh komentar (induk dan anak) dalam satu daftar *flat*, kemudian frontend (`usePostDetail.ts`) menggunakan *Depth-First Search* (DFS) untuk menyusun ulang struktur menjadi *tree* secara dinamis.

Hasil pengujian (*stress test*) dengan data >50 balasan anak menunjukkan dua kelemahan fatal:
1. **Chunking Issue:** Balasan anak yang dibuat lebih baru terdorong ke halaman (*page*) yang lebih dalam. Frontend gagal merakit *tree* secara utuh pada pemuatan awal karena data anaknya belum ditarik dari *backend*.
2. **Performance Bottleneck:** Merender puluhan balasan anak sekaligus di dalam satu antrean `FlatList` pada React Native memicu *re-render* masif dan menurunkan *frame rate* secara drastis.

---

## Decision

**We will** mengimplementasikan arsitektur *Tree-Based Lazy Loading* dengan memisahkan *state* pagination komentar induk (Root) dan komentar anak (Child) melalui komponen UI independen.

---

## Rationale

Pendekatan *Tree-Based Lazy Loading* menyelesaikan masalah *chunking* dengan memastikan *endpoint* utama hanya menarik komentar level teratas. Balasan anak dikelola secara lokal oleh masing-masing kartu komentar melalui *endpoint* terpisah. Hal ini mengisolasi proses *re-render* di React Native, sehingga `FlatList` utama tetap ringan meskipun ada ratusan balasan di dalam sebuah *thread*. Pendekatan ini juga selaras dengan standar UX industri (misal: Reddit atau X).

---

## Alternatives Considered

### Option A: Tree-Based Lazy Loading dengan Komponen Independen *(Selected)*

**Pros:**
- Masalah *chunking* terselesaikan sepenuhnya.
- Performa `FlatList` sangat optimal karena *re-render* terisolasi pada komponen anak.
- Penggunaan memori lebih efisien karena data anak hanya ditarik saat diminta (*on-demand*).

**Cons:**
- Membutuhkan penambahan *endpoint* khusus di backend (`GET /replies/{replyId}/children`).
- Kompleksitas *prop drilling* di frontend meningkat (fungsi hapus/balas harus diteruskan ke komponen terdalam).

---

### Option B: Global Flat Pagination dengan Frontend DFS

**Pros:**
- Arsitektur backend lebih sederhana (hanya butuh 1 *endpoint* balasan).

**Cons:**
- Algoritma DFS rusak jika balasan anak berada di *page* yang belum dimuat.
- Performa rendering UI sangat buruk saat memuat banyak balasan bertingkat secara bersamaan.

---

### Option C: Menggunakan Library State Management Eksternal (React Query)

**Pros:**
- *Caching* dan *infinite scrolling* terkelola otomatis oleh *library*.

**Cons:**
- *Overkill* untuk *pattern* aplikasi saat ini yang sudah stabil menggunakan *native state* (`useState`).
- Tidak menyelesaikan akar masalah *chunking* dari sisi struktur pengiriman data backend.

---

## Consequences

### Positive
- Tidak ada lagi balasan anak yang terpotong atau hilang dari *thread* UI.
- *Scroll performance* pada halaman detail post menjadi sangat mulus.
- Backend dapat menghitung jumlah `childCount` secara akurat melalui *query* langsung dari *database*.

### Negative / Trade-offs
- Meningkatnya jumlah *request* HTTP ke backend karena setiap ekspansi "Show replies" akan memicu panggilan API baru.

### Risks
- *Race condition* jika komentar induk dihapus (Soft Delete) saat pengguna sedang mencoba memuat komentar anaknya. (Dimitigasi dengan pengamanan 404/422 pada backend dan *error handling* pada frontend).

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | TBD |
| **Target Release** | TBD |
| **Migration Required** | Yes (Penambahan fungsi `childCount` pada Repository Backend dan modifikasi struktur UI Mobile). |

---

## References

- Praktik UI *Nested Comments* standar industri.
- Dokumentasi optimasi React Native `FlatList`.
