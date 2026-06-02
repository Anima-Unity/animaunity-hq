# ADR-024: Backend Restructuring to Feature Driven Architecture
> **Format:** adr-024-backend-feature-driven-packaging.md
> **Domain:** backend
> 
## Metadata
| Field | Value |
|---|---|
| **ID** | ADR-024 |
| **Date** | 2026-06-02 |
| **Status** | Accepted |
| **Deciders** | @zi, @cto |
| **Domain** | backend |
| **Tags** | refactor, architecture, kotlin, spring-boot |
## Context
Aplikasi backend Kotlin sebelumnya mengadopsi pola struktur *Packaging by Layer* tradisional, di mana berkas dikelompokkan secara ketat berdasarkan lapisan teknisnya (controller, dto, service, specification). Seiring berkembangnya pengerjaan modul baru seperti admin, pendekatan ini memicu beberapa kendala esensial:
 * **High Coupling & Low Cohesion:** Berkas yang memiliki ketergantungan bisnis erat tersebar di berbagai folder yang berjauhan, menyulitkan proses peninjauan kode (*code review*) dan pemeliharaan.
 * **Bloated Layers:** Folder lapisan teknis menjadi terlalu padat (*bloated*) dan mengaburkan batas domain bisnis (*domain boundaries*).
 * **Architectural Drift:** Komponen lintas sektoral (*cross-cutting concerns*) seperti AuditService tercampur di dalam folder *service* global, menyulitkan isolasi dependensi.
Sistem harus disandarkan pada pola yang seragam dan modular sebelum melangkah ke restrukturisasi aplikasi front-end mobile.
## Decision
**We will** merestrukturisasi total paket kode backend Kotlin dengan mengadopsi pola *Packaging by Feature* di bawah direktori features/, serta mengisolasi komponen utilitas lintas sektoral ke dalam direktori core/.
## Rationale
Migrasi ke *Packaging by Feature* dipilih untuk menegakkan batasan konteks (*bounded context*) yang jelas antar-domain bisnis (admin, auth, user). Pola ini mematangkan prinsip *Single Responsibility* di level paket: komponen yang sering berubah bersama karena alasan bisnis yang sama kini diletakkan di dalam satu folder domain yang rapat (*high cohesion*).
Untuk komponen bersama seperti *Audit Trail*, pemisahan ke paket core/audit dengan mengikutsertakan model dan repository-nya ke dalam satu sub-folder terisolasi dilakukan guna menghindari *circular dependencies* (dependensi melingkar) antar-fitur bisnis, sekaligus mematuhi cetak biru log audit dua jalur (ADR-021).
## Alternatives Considered
### Option A: Packaging by Feature dengan Isolasi Core *(Selected)*
Mengelompokkan *Controller, DTO,* dan *Service* ke dalam sub-paket fitur bisnis masing-masing (features/admin, features/auth, features/user), serta memisahkan utilitas lintas modul ke dalam core/.
**Pros:**
 * Isolasi kode maksimal dan kejelasan domain bisnis sangat tinggi.
 * Mempercepat *Developer Experience (DX)* karena file terkait berada di satu tempat.
 * Mencegah dependensi sirkular secara mutlak melalui pemisahan lapisan core/.
**Cons:**
 * Memerlukan ketelitian ekstra dalam manajemen *import* paket selama masa transisi refaktorisasi.
### Option B: Packaging by Layer (Status Quo)
Mempertahankan struktur folder bawaan Spring Boot yang memisah berkas murni berdasarkan layer teknisnya.
**Pros:**
 * Struktur awal sudah sangat familiar bagi developer Spring Boot konvensional.
 * Tidak membutuhkan waktu henti (*downtime*) pengerjaan fitur untuk aktivitas refaktorisasi.
**Cons:**
 * Skalabilitas buruk; folder layer luar akan terus membengkak seiring bertambahnya fitur aplikasi.
 * Menyulitkan pelacakan keterkaitan kode antarmodul.
### Option C: Packaging by Feature Total (Termasuk Model & Repository)
Memindahkan seluruh komponen termasuk entitas basis data (model) dan interface akses data (repository) ke dalam folder fitur masing-masing.
**Pros:**
 * Otonomi modul bisnis menjadi sangat absolut dan mandiri.
**Cons:**
 * Memicu dependensi melingkar (*circular dependency*) pada Spring Boot karena kelas User bertindak sebagai *Shared Aggregate Root* yang diacu oleh hampir seluruh fitur sistem.
 * Merusak relasi pemetaan objek Hibernate/JPA (@ManyToOne / @OneToOne) yang membutuhkan visibilitas kelas yang erat.
## Consequences
### Positive
 * Batasan domain bisnis di sisi backend kini menjadi sangat tegas, bersih, dan seragam.
 * Sistem siap diskalakan secara horizontal; pembuatan fitur baru (misal: features/shelter) tinggal mengikuti pola folder cetak biru yang sudah ada tanpa menyentuh modul inti yang kritikal.
 * Kode berhasil dikompilasi 100% bersih tanpa menyisakan *compiler warnings* terkait redundansi tipe data.
### Negative / Trade-offs
 * Struktur *import* pada kelas-kelas kontroler dan servis mengalami perubahan total (*breaking import paths*).
### Risks
 * Adanya potensi *conflict* jika ada anggota tim lain yang melakukan *commit* paralel pada branch fitur lama yang masih merujuk ke struktur folder lama sebelum branch refaktor ini di-*merge*.
## Implementation Notes
| Item | Detail |
|---|---|
| **PR / Ticket** | #refactor/backend-feature-packaging |
| **Target Release** | v1.1.0-backend-clean |
| **Migration Required** | Yes (Code Package Imports Realignment) |

```
## References
 * Related: ADR-001: Infrastructure Monorepo Structure
 * Related: ADR-021: Backend Dual Audit Trail
