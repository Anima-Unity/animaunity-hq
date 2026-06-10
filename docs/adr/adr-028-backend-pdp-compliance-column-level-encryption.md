# ADR-028: Enkripsi Kolom Database untuk Kepatuhan UU PDP

> **Format:** `adr-028-backend-pdp-compliance-column-encryption.md`  
> **Domain:** `backend`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-028 |
| **Date** | 2026-06-10 |
| **Status** | Proposed |
| **Deciders** | @akhmadfauzi, @raka-ai-board |
| **Domain** | backend |
| **Tags** | `security`, `pdp-compliance`, `jpa-converter` |

---

## Context

Berdasarkan dokumen arahan tata kelola strategis `BC-2026-002` pada Matriks Risiko R-04, platform Anima Unity diwajibkan untuk mematuhi Undang-Undang Pelindungan Data Pribadi (UU PDP) RI sebelum fase publik beta dijalankan. 

Kebocoran data identitas sensitif pengguna (seperti nomor telepon, alamat, dan data profil) merupakan ancaman eksistensial berperingkat tinggi (Skor 3/9) yang dapat menggagalkan proses *investor technical due diligence* untuk pembiayaan eksternal. Sistem membutuhkan mekanisme perlindungan data pada tingkat persistensi data (*data-at-rest*) yang kuat, namun tidak mengganggu kelancaran *business logic* pada lapisan servis.

---

## Decision

**We will** menerapkan enkripsi kolom dua arah secara otomatis berbasis algoritma Advanced Encryption Standard (AES-256) menggunakan mekanisme native Jakarta Persistence (JPA) Attribute Converter pada entitas pengguna backend Spring Boot.

---

## Rationale

Pendekatan ini dipilih karena menyediakan enkripsi transparan (*transparent data encryption*) pada tingkat aplikasi tanpa memerlukan lisensi atau dependensi eksternal yang kompleks. Mekanisme JPA Attribute Converter mencegat siklus penulisan dan pembacaan objek langsung di bawah *layer* JPA, sehingga lapisan *service* tidak perlu mengetahui bahwa data di bawahnya mengalami proses kriptografi. Hal ini sangat mendukung efisiensi pengerjaan untuk *solo developer*.

---

## Alternatives Considered

### Option A: JPA Attribute Converter *(Selected)*

Penerapan enkripsi deklaratif menggunakan implementasi kelas converter yang dipasang via anotasi `@Convert` pada kolom properti entitas.

**Pros:**
- Integrasi langsung dengan siklus hidup JPA tanpa library pihak ketiga.
- Logika bisnis di level *service* bersih dari fungsi enkripsi/dekripsi manual.
- Kunci enkripsi ditarik dinamis dari konfigurasi lingkungan (*environment properties*).

**Cons:**
- Kolom yang dienkripsi kehilangan kapabilitas pencarian teks parsial asli lewat query SQL standar (`LIKE`).

---

### Option B: Enkripsi Manual di Level Service Layer

Melakukan pemanggilan fungsi utility enkripsi/dekripsi secara eksplisit pada setiap method di kelas servis sebelum data disimpan ke repositori.

**Pros:**
- Alur kontrol enkripsi terlihat jelas di dalam kode penulisan servis.

**Cons:**
- Sangat rawan terjadi kesalahan akibat faktor kelalaian manusia (*human error*), di mana developer bisa lupa memanggil fungsi enkripsi pada fitur baru.
- Menyebabkan polusi kode (*code bloating*) dan melanggar prinsip *Separation of Concerns*.

---

### Option C: Database Native Encryption (TDE di PostgreSQL/MySQL)

Menggunakan fitur bawaan DBMS seperti pgcrypto di PostgreSQL untuk menangani enkripsi data langsung di dalam mesin database.

**Pros:**
- Performa enkripsi dioptimalkan langsung oleh mesin database.

**Cons:**
- Kunci enkripsi tersimpan di lingkungan database, meningkatkan risiko jika seluruh infrastruktur database terekspos.
- Mengikat arsitektur aplikasi pada vendor database tertentu, mengurangi fleksibilitas portabilitas infrastruktur.

---

## Consequences

### Positive
- Memenuhi prasyarat regulasi hukum UU PDP RI dan kesiapan *investor tech due diligence*.
- Keamanan data terjamin jika file cadangan database (*database dump*) bocor ke publik.
- Kode di tingkat *controller* dan *service* tetap bersih dan mudah dipelihara.

### Negative / Trade-offs
- Kehilangan kemampuan melakukan pencarian data berbasis teks parsial menggunakan operator `LIKE` pada kolom yang dienkripsi di tingkat database.

### Risks
- Jika kunci enkripsi (`app.security.crypto-key`) hilang atau rusak di lingkungan produksi, seluruh data historis terenkripsi tidak akan dapat dibaca kembali secara permanen.

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | #28 |
| **Target Release** | v2.0.0 |
| **Migration Required** | Yes (untuk kolom eksisting via skrip migrasi SQL) |

---

## References

- [Jakarta Persistence Attribute Converters](https://jakarta.ee/specifications/persistence/3.1/apidocs/jakarta.persistence/jakarta/persistence/attributeconverter)
- [BC-2026-002: Strategic Briefing Phase 1 MVP](docs/adr/../PULL_REQUEST_TEMPLATE.md) <!-- Ref internal -->
