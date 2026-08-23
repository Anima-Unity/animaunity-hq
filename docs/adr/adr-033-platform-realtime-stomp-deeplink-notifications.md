# ADR-033: Real-Time STOMP Notifications dengan Dukungan Deep-Linking

> **Format:** `adr-033-platform-realtime-stomp-deeplink-notifications.md`  
> **Domain:** `platform`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-033 |
| **Date** | 2026-08-23 |
| **Status** | Accepted |
| **Deciders** | @engineering-team |
| **Domain** | platform |
| **Tags** | `websocket`, `stomp`, `notifications`, `deep-linking`, `ux` |

---

## Context

Platform AnimaUnity memiliki fitur komunitas yang sangat interaktif. Pengguna perlu diberi tahu secara langsung (secepat mungkin) ketika ada interaksi baru, seperti balasan pada postingan atau komentar mereka. 

Selain kecepatan pengiriman, dengan adanya arsitektur *nested replies* yang kompleks (ADR-032), notifikasi generik seperti "Seseorang membalas komentar Anda" tidak lagi cukup. Pengguna akan kesulitan mencari di mana letak balasan tersebut di dalam *thread* yang panjang. Aplikasi membutuhkan cara untuk merutekan pengguna secara spesifik ke titik interaksi dan memberikan petunjuk visual.

---

## Decision

**We will** mengimplementasikan notifikasi *real-time* in-app menggunakan protokol STOMP di atas WebSocket, serta menyertakan *contextual metadata* (`postId`, `reply_id`) dalam *payload* untuk memfasilitasi *deep-linking* dan *visual highlighting* di klien seluler.

---

## Rationale

Menggunakan STOMP/WebSocket memungkinkan platform untuk mendorong (*push*) notifikasi secara instan (low-latency) ke klien seluler saat pengguna sedang aktif di dalam aplikasi, tanpa membebani server dengan *HTTP Polling*. 

Penambahan *metadata* relasional (`postId` dan `reply_id`) secara langsung di *payload* notifikasi mengizinkan *frontend* untuk melakukan navigasi presisi (contoh: me- *routing* layar ke `/community/[id]?highlightReplyId=...`). Ini menciptakan UX yang mulus di mana pengguna tidak hanya dibawa ke halaman diskusi, tetapi layar akan otomatis men- *scroll* ke balasan spesifik dan memutar animasi sorotan (glow) pada komentar tersebut.

---

## Alternatives Considered

### Option A: STOMP WebSocket dengan Contextual Payload *(Selected)*

**Pros:**
- Pengiriman pesan instan secara *real-time* saat aplikasi aktif.
- Membuka jalan untuk interaksi UX tingkat lanjut (auto-scroll dan animasi sorotan komentar).
- Beban server lebih ringan dibanding *polling*.

**Cons:**
- Membutuhkan manajemen koneksi (koneksi terputus/menyambung kembali) di klien seluler.
- *State management* untuk mengurai (*parse*) ID dan meneruskannya ke React Navigation sedikit lebih kompleks.

---

### Option B: HTTP Polling Berjangka (Short/Long Polling)

**Pros:**
- Implementasi sangat sederhana.
- Bersifat *stateless*, tidak perlu repot mengurus koneksi persisten.

**Cons:**
- Pemborosan *resource* server (banyak *request* kosong jika tidak ada notifikasi baru).
- Menguras baterai perangkat seluler dengan cepat.
- Terdapat jeda (*delay*) antara kejadian interaksi dan kemunculan notifikasi.

---

### Option C: Mengandalkan Push Notification (FCM/APNs) Sepenuhnya

**Pros:**
- Bekerja meskipun aplikasi berada di *background* atau ditutup.

**Cons:**
- *Latency* pengiriman tidak bisa diandalkan secepat koneksi *socket* in-app.
- Agak *overkill* jika pengguna sedang aktif menatap layar aplikasi (interupsi OS terlalu berat).
- *Catatan: Opsi ini tidak dibuang sepenuhnya, namun akan dijadikan lapisan (layer) kedua khusus untuk notifikasi saat pengguna sedang offline/background, bukan sebagai pengganti notifikasi in-app.*

---

## Consequences

### Positive
- UX sangat responsif dan interaktif; pengguna langsung menemukan konteks dari notifikasi yang mereka terima berkat *auto-scroll* dan *highlight*.
- Arsitektur pengiriman pesan bersifat *event-driven* murni di sisi backend (menggunakan `SimpMessagingTemplate`).

### Negative / Trade-offs
- Membutuhkan penanganan *edge case* di *frontend*: Bagaimana jika notifikasi ditekan, namun komentar aslinya ternyata sudah dihapus (*soft delete*)? Aplikasi harus menangani navigasi *fallback* dan menampilkan pesan "Komentar telah dihapus" dengan mulus.

### Risks
- Kebocoran memori (memory leak) di *frontend* jika koneksi STOMP tidak di-*cleanup* saat pengguna *logout* atau aplikasi ditutup.

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | TBD |
| **Target Release** | TBD |
| **Migration Required** | Yes (Skema database tabel `notifications` diperbarui dengan penambahan kolom `reply_id`). |

---

## References

- Protokol STOMP dan Spring WebSocket Documentation.
- React Navigation Deep Linking Guides.
- Terkait: [ADR-032: Menggunakan Tree-Based Lazy Loading untuk Nested Replies](adr-032-mobile-tree-based-pagination-nested-replies.md)
