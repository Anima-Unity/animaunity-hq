# ADR-031: Formalisasi Perjanjian Adopsi Hukum Digital

> **Format:** `adr-031-backend-digital-adoption-agreement.md`  
> **Domain:** `backend`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-031 |
| **Date** | 2026-06-13 |
| **Status** | Proposed |
| **Deciders** | @zi, @gemini |
| **Domain** | backend |
| **Tags** | `legal-compliance`, `cryptography`, `envers` |

---

## Context

Untuk mematuhi aturan tata kelola **P-03 (Formalisasi Hukum)** pada dokumen **BC-2026-002**, platform Anima Unity wajib membebaskan diri dari segala tuntutan hukum perdata maupun pidana yang muncul di kemudian hari antara pihak pemilik lama (Adopter/Shelter) dan pemilik baru (Adopter). 

Segala bentuk sengketa pasca-adopsi—seperti klaim kondisi kesehatan hewan, penipuan identitas, atau perebutan hak milik—harus diselesaikan secara mandiri oleh kedua belah pihak. Oleh karena itu, platform membutuhkan sebuah bukti hitam-di-atas-putih elektronik yang sah dan tidak dapat disangkal (*non-repudiation*) untuk merekam persetujuan adopsi tersebut.

---

## Decision

**We will** membentuk modul khusus `AdoptionAgreement` yang memproduksi entitas kontrak digital *immutable* (tidak dapat diubah) yang dilengkapi segel kriptografi hash SHA-256 sebagai representasi tanda tangan digital perdata.

---

## Rationale

Pembuatan entitas terdedikasi `AdoptionAgreement` dengan skema *read-only* setelah berstatus `SIGNED` memberikan kepastian hukum yang mutlak bagi perusahaan. 

Penggunaan teknik kriptografi hash (`digitalSignature`) menjamin bahwa data perjanjian yang telah disetujui tidak dapat dimanipulasi oleh pihak manapun, termasuk oleh administrator database (*data integrity protection*).

---

## Alternatives Considered

### Option A: Immutable AdoptionAgreement Entity & Cryptographic Hashing *(Selected)*

Membuat tabel khusus `adoption_agreements` yang merekam teks klausul hukum statis, data para pihak, dan token SHA-256 hasil enkripsi gabungan data sebagai sidik digital terautentikasi.

**Pros:**
- Memiliki kekuatan hukum perdata elektronik yang sangat kuat karena menerapkan prinsip *non-repudiation*.
- Data kontrak bersifat kekal dan tidak terpengaruh jika entitas `Pet` mengalami *soft-delete*.

**Cons:**
- Membutuhkan alokasi penyimpanan tambahan di database untuk menyimpan teks klausul kesepakatan per transaksi.

---

### Option B: Status Logging pada Tabel Pet Saja

Hanya menambahkan kolom flag boolean atau teks ringkas (misal: `is_agreement_accepted`) pada tabel `pets` yang sudah ada tanpa membuat tabel baru.

**Pros:**
- Sangat mudah diimplementasikan tanpa perlu mengubah struktur relasi database secara masif.

**Cons:**
- Tidak memiliki kekuatan pembuktian hukum yang kokoh jika teks syarat dan ketentuan platform berubah di masa depan.
- Rentan kehilangan riwayat audit jika data hewan tersebut tidak sengaja terhapus secara permanen dari database.

---

## Consequences

### Positive
- Anima Unity bersih secara hukum dari segala bentuk sengketa kepemilikan hewan pasca-adopsi.
- Memiliki jalur audit yang transparan berkat integrasi dengan modul `@Audited` (Hibernate Envers).

### Negative / Trade-offs
- Alur transaksi adopsi menjadi sedikit lebih panjang bagi pengguna karena wajib melewati langkah konfirmasi regulasi hukum (*explicit consent*).

### Risks
- Jika kunci salt rahasia sistem untuk hashing bocor, integritas validasi tanda tangan digital yang belum tersimpan dapat dipertanyakan di pengadilan.

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | #31 |
| **Target Release** | v1.2.0 |
| **Migration Required** | Yes (Membuat tabel baru `adoption_agreements` dan tabel audit pendukungnya) |

---

## References

- UU ITE RI (Tanda Tangan Elektronik & Sertifikasi Digital)
- Kebijakan Tata Kelola Platform Anima Unity (BC-2026-002)
- Related: [ADR-030: Batasi Kuota Listing Hewan Akun Reguler](adr-030-backend-pet-listing-quota-ratelimit.md)
