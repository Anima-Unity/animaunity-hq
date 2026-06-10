# ADR-029: Filter Komersial Melalui Entity Lifecycle Hooks

> **Format:** `adr-029-backend-anti-commercialism-lifecycle-filter.md`  
> **Domain:** `backend`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-029 |
| **Date** | 2026-06-10 |
| **Status** | Proposed |
| **Deciders** | @akhmadfauzi, @raka-ai-board |
| **Domain** | backend |
| **Tags** | `anti-abuse`, `governance`, `jpa-lifecycle` |

---

## Context

Koridor tata kelola kebijakan platform nomor `P-01` pada dokumen `BC-2026-002` secara tegas melarang platform dijadikan sebagai ajang transaksi komersial jual-beli hewan berkedok adopsi. Hal ini diperlukan untuk menghindari sengketa hukum perdata, risiko regulasi perdagangan hewan ilegal, serta menjaga reputasi organisasi.

Sebagai *solo developer*, kita membutuhkan sistem penyaringan konten penyalahgunaan (*abuse filter*) otomatis yang bekerja secara andal di tingkat terendah aplikasi untuk meminimalkan beban moderasi manual (*zero-cost moderation stack*).

---

## Decision

**We will** memanfaatkan fungsi interseptor JPA Entity Lifecycle Hooks (`@PrePersist` dan `@PreUpdate`) pada model entitas `Pet` untuk menyaring dan mengisolasi iklan komersial terselubung secara otomatis sebelum masuk ke basis data.

---

## Rationale

Menaruh logika validasi dan penyaringan langsung pada siklus hidup entitas JPA menjamin aturan bisnis ini selalu dieksekusi secara konsisten, terlepas dari pintu masuk REST API mana pun data tersebut dikirim. Pendekatan ini menghemat sumber daya komputasi karena proses pencocokan teks menggunakan memori lokal server tanpa ketergantungan pada API moderasi pihak ketiga yang berbayar.

---

## Alternatives Considered

### Option A: JPA Entity Lifecycle Hooks (`@PrePersist` / `@PreUpdate`) *(Selected)*

Menyematkan metode validasi internal di dalam kelas entitas yang secara otomatis dipanggil oleh *framework* sebelum query `INSERT` atau `UPDATE` dikirim ke database.

**Pros:**
- Menjamin validasi di level terendah aplikasi (lapisan data), menutup celah bypass bypass dari modifikasi request API luar.
- Tanpa biaya operasional tambahan (*zero marginal cost*).

**Cons:**
- Kode entitas membawa sedikit logika bisnis, yang jika terlalu kompleks dapat mengurangi keterbacaan data model.

---

### Option B: Pembuatan Layanan Moderasi Terpisah (Asynchronous Worker)

Data disimpan terlebih dahulu ke database dengan status `PENDING`, lalu antrean pesan dikirim ke *background worker* untuk memeriksa teks menggunakan model AI/NLP sebelum diubah ke status `ACTIVE`.

**Pros:**
- Pemrosesan teks yang jauh lebih cerdas (dapat mendeteksi konteks kalimat, bukan sekadar kata kunci statis).

**Cons:**
- Menambah kompleksitas infrastruktur (butuh message broker seperti RabbitMQ/Kafka dan pekerja latar belakang terpisah).
- Melanggar koridor *lean execution* Fase 1 untuk *solo developer*.

---

### Option C: Validasi di Tingkat Controller Layer Menggunakan Custom Validator

Membuat anotasi validasi kustom (misalnya `@AntiCommercial`) yang dipasang pada objek Data Transfer Object (DTO) di tingkat Controller.

**Pros:**
- Gagal lebih cepat (*fail-fast*), langsung menolak request di pintu depan HTTP sebelum menyentuh lapisan servis.

**Cons:**
- Hanya melindungi data yang masuk melalui REST endpoint spesifik; jika ada manipulasi data internal dari skrip migrasi atau fungsi servis internal, filter tidak akan berjalan.

---

## Consequences

### Positive
- Perlindungan otomatis 24/7 dari eksploitasi pasar gelap hewan peliharaan terselubung.
- Menghemat kapasitas waktu kerja *founder* karena sistem melakukan filtrasi mandiri tanpa tim moderator manusia.

### Negative / Trade-offs
- Kamus kata kunci bersifat statis di dalam kode komersial (untuk sementara), sehingga penambahan kata baru membutuhkan proses *re-deployment* aplikasi.

### Risks
- Risiko kesalahan deteksi (*false positive*), di mana pengguna sah yang menulis deskripsi secara jujur (misal: "Saya merawatnya dari sejak lahir, tidak untuk dijual") bisa ikut tersaring ke status `SUSPENDED` karena mendeteksi kata "dijual".

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | #29 |
| **Target Release** | v2.0.0 |
| **Migration Required** | No |

---

## References

- [Hibernate ORM - Entity Lifecycle Events](https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html#events-jpa-callbacks)
- [BC-2026-002: Koridor Kebijakan P-01](docs/adr/../PULL_REQUEST_TEMPLATE.md)
