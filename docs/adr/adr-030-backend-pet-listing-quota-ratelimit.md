# ADR-030: Batasi Kuota Listing Hewan Akun Reguler

> **Format:** `adr-030-backend-pet-listing-quota-ratelimit.md`  
> **Domain:** `backend`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-030 |
| **Date** | 2026-06-13 |
| **Status** | Proposed |
| **Deciders** | @zi, @gemini |
| **Domain** | backend |
| **Tags** | `anti-abuse`, `rate-limiting`, `jpa` |

---

## Context

Platform Anima Unity didesain eksklusif untuk memfasilitasi adopsi hewan non-komersial berbasis organik (U2U) serta kemitraan dengan penampungan resmi (Shelter). Namun pada fase MVP ini, terdapat risiko eksploitasi platform oleh *backyard breeders* (peternak komersial ilegal) yang menyamar sebagai akun individu biasa. 

Mereka berpotensi membanjiri (*flooding*) platform dengan *listing* hewan dalam jumlah besar untuk tujuan komersial terselubung. Guna menegakkan aturan tata kelola **P-02 (Pembatasan Kuota Listing)** pada dokumen dewan **BC-2026-002**, sistem membutuhkan *guardrail* di level aplikasi untuk membatasi jumlah pembuatan entitas `Pet` baru berdasarkan identitas pembuat dalam rentang waktu bulanan.

---

## Decision

**We will** menerapkan pembatasan kuota pembuatan listing hewan (*Rolling-Window Quota Rate-Limiter*) pada lapisan `PetService` secara sinkron sebelum proses persistensi ke database dilakukan.

---

## Rationale

Pendekatan ini dipilih karena integrasi langsung di level *service layer* berbasis query database PostgreSQL (`COUNT`) menjamin validitas data jangka panjang (30 hari). Hal ini jauh lebih andal dibanding pengecekan berbasis memori sementara. 

Dengan memisahkan aturan *threshold* berdasarkan *role* pengguna, pengguna reguler (`USER`) dapat dibatasi secara ketat, sementara mitra penyelamat resmi (`SHELTER`) yang telah melewati verifikasi legalitas pada Isu #11 tetap mendapatkan hak akses tanpa batasan (*unlimited*).

---

## Alternatives Considered

### Option A: Rolling-Window Database Count *(Selected)*

Pengecekan kuota dengan melakukan query aggregasi `COUNT` pada database PostgreSQL untuk melihat jumlah *listing* aktif yang dibuat oleh `createdBy` dalam 30 hari terakhir.

**Pros:**
- Akurasi data 100% konsisten dan *persistent* terhadap kondisi database yang sebenarnya.
- Tidak membutuhkan infrastruktur tambahan di luar komponen JPA/PostgreSQL yang sudah ada.

**Cons:**
- Memerlukan tambahan eksekusi query `COUNT` setiap kali pengguna reguler membuat *listing* baru.

---

### Option B: Redis Token Bucket / Sliding Window

Penyimpanan data hitungan kuota bulanan menggunakan *in-memory data store* Redis.

**Pros:**
- Proses pengecekan sangat cepat karena dilakukan sepenuhnya di memori (RAM).

**Cons:**
- Rentan kehilangan data hitungan kuota jangka panjang jika klaster Redis mengalami *restart*, *crash*, atau *flush*.
- Menambah kompleksitas *state management* untuk menyinkronkan data antara Redis dan PostgreSQL.

---

## Consequences

### Positive
- Platform terlindungi dari aksi *flooding* iklan komersial oleh akun penipu atau peternak ilegal.
- Struktur data *role-based* tetap terjaga secara bersih di level layanan.

### Negative / Trade-offs
- Sedikit meningkatkan beban pembacaan database akibat adanya query agregasi tambahan sebelum operasi *insert*.

### Risks
- Berpotensi menurunkan performa aplikasi jika tabel `pets` membesar tanpa adanya optimasi indeks yang tepat pada kolom pencarian waktu.

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | #30 |
| **Target Release** | v1.1.0 |
| **Migration Required** | Yes (Membutuhkan pembuatan Composite B-Tree Index pada kolom `created_by` dan `created_at` di tabel `pets`) |

---

## References

- Kebijakan Tata Kelola Platform Anima Unity (BC-2026-002)
- Related: [ADR-031: Formalisasi Hukum Perdata via Perjanjian Adopsi Digital](adr-031-backend-digital-adoption-agreement.md)
