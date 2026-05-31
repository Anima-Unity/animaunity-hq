# ADR-015: Arsitektur Modul User Enterprise Spring Boot
## Metadata
| Field | Value |
|---|---|
| **ID** | ADR-015 |
| **Date** | 2026-05-31 |
| **Status** | Accepted |
| **Deciders** | @zi |
| **Domain** | backend |
| **Tags** | user, security, caching, concurrency, auth |
## Context
Platform Anima Unity membutuhkan sistem manajemen pengguna (User Module) yang sangat aman, tangguh, dan berkinerja tinggi. Modul ini merupakan inti dari seluruh interaksi di dalam platform. Terdapat beberapa tantangan teknis utama yang harus diselesaikan:
 * **Kinerja *Read-Heavy*:** Profil publik (rescuer, shelter, komunitas) akan diakses dengan frekuensi tinggi oleh pengguna lain. Melakukan *query* langsung ke PostgreSQL untuk setiap akses profil akan menguras sumber daya I/O *database*.
 * **Integritas Data (Concurrency):** Modifikasi profil dari berbagai *client* (misal: multi-device login) dapat menyebabkan kondisi *race condition* atau *lost update*.
 * **Retensi & Privasi Data:** Penghapusan akun tidak boleh merusak relasi integritas referensial di *database* (misalnya riwayat adopsi atau laporan darurat), namun akses masuk untuk akun yang dihapus harus diblokir secara absolut demi keamanan.
 * **Kompabilitas HTTP:** Keterbatasan *client* HTTP atau proksi jaringan yang seringkali membuang (strip) *body payload* pada HTTP method DELETE.
## Decision
**We will** mengimplementasikan Modul User kustom berbasis Kotlin Spring Boot yang mengintegrasikan JWT, *Distributed Caching* (Redis), *Optimistic Locking*, dan *Soft Deletion* terenkripsi.
## Rationale
Keputusan ini diambil untuk menyeimbangkan kontrol penuh atas data otentikasi dengan performa aplikasi skala besar.
 * Redis dipilih untuk *caching* karena kemampuannya menyajikan data profil publik di RAM, memangkas *response time* secara signifikan (dari ratusan milidetik menjadi <20ms).
 * *Optimistic locking* (via entitas versi) mengasuransikan bahwa pengguna tidak secara tidak sengaja menimpa perubahan pengguna lain tanpa menimbulkan *overhead* dari *pessimistic lock* (database-level locking).
 * Pemindahan logika deaktivasi dari DELETE ke POST menjamin stabilitas pembacaan *payload* kredensial, memastikan validasi kata sandi melalui *PasswordEncoder* dapat berjalan sempurna sebelum aksi *soft-delete* dieksekusi.
## Alternatives Considered
### Option A: Custom Spring Boot User Module dengan Redis & Optimistic Locking *(Selected)*
Membangun modul kustom terintegrasi dengan memanfaatkan ekosistem Spring (Spring Security, Spring Data Redis, JPA).
**Pros:**
 * Kontrol penuh atas skema data, *audit logging*, dan logika bisnis.
 * Skalabilitas tinggi pada *read operations* berkat Redis.
 * Integritas data terjamin dengan penguncian optimis.
 * Tidak ada *vendor lock-in* (dependensi ke penyedia layanan pihak ketiga).
**Cons:**
 * Kompleksitas *codebase* meningkat.
 * Menambah beban operasional infrastruktur (wajib memelihara *container* Redis).
 * *Client* (Frontend/Mobile) harus dilatih untuk menangani sinkronisasi versi profil (HTTP 409 Conflict).
### Option B: Delegasi Otentikasi ke Identity as a Service (BaaS / Auth0 / Firebase)
Menggunakan penyedia identitas pihak ketiga untuk menangani registrasi, login, dan penyimpanan *credential*.
**Pros:**
 * Waktu *development* jauh lebih cepat (Time-to-Market).
 * Standar keamanan ditangani oleh penyedia *enterprise* ternama.
 * Mengurangi beban server backend utama.
**Cons:**
 * *Vendor lock-in* yang kuat.
 * Potensi lonjakan biaya (skema *pay-per-MAU*) saat basis pengguna Anima Unity membesar.
 * Fragmentasi data (data profil ada di *backend* lokal, kredensial ada di pihak ketiga) menyulitkan *query* relasional.
### Option C: Basic CRUD Standard (Tanpa Caching & Locking)
Mengimplementasikan modul user tradisional: akses baca langsung ke PostgreSQL dan *update/delete* reguler tanpa versi atau validasi *body payload*.
**Pros:**
 * Arsitektur sangat sederhana dan cepat diimplementasikan.
 * Infrastruktur minimalis (hanya butuh PostgreSQL).
**Cons:**
 * Risiko tinggi terjadinya *lost updates* pada profil pengguna.
 * Performa akan menurun drastis (*bottleneck*) saat *traffic* profil publik meningkat tajam.
 * Risiko *payload stripping* pada metode DELETE yang dapat menyebabkan bypass keamanan.
## Consequences
### Positive
 * **High Performance:** Beban CPU dan *database* PostgreSQL menurun tajam karena *caching*.
 * **Data Integrity:** *Stale data updates* ditolak sepenuhnya (409 Conflict), menjamin keandalan data.
 * **Security Audit:** Setiap aksi kritikal (Login gagal, Update, Deaktivasi) terekam presisi di *Audit Log* beserta informasi IP Address dan User-Agent.
### Negative / Trade-offs
 * Menambah kompleksitas di *client-side* (Mobile App), yang kini wajib menyimpan profile_version ke dalam *global state management* untuk mengantisipasi fitur *update*.
 * Memori RAM pada server infrastruktur meningkat untuk mengakomodasi container Redis dan *in-memory data*.
### Risks
 * Jika Redis *down*, *response time* untuk profil publik akan kembali melambat (meskipun sistem tetap berjalan dengan metode *cache miss fallback* ke PostgreSQL).
 * Format *deserialization* objek Kotlin membutuhkan pemeliharaan ketat (wajib menggunakan *default values* pada *data class* untuk menghindari Jackson *errors*).
## Implementation Notes
| Item | Detail |
|---|---|
| **PR / Ticket** | (Diisi sesuai penomoran tiket di sistem Ozi) |
| **Target Release** | v1.0.0-beta |
| **Migration Required** | Yes (Penambahan kolom profile_version, deleted_at, avatar_url) |
*Detail implementasi utama:*
 1. **Caching:** Membutuhkan spring-boot-starter-data-redis dengan konfigurasi TTL minimum 60 menit. Diterapkan via @Cacheable dan @CacheEvict.
 2. **Deaktivasi:** Akses endpoint dialihkan ke POST /api/v1/users/me/account/deactivate.
 3. **Logika Fallback:** DTO mengatur pelemparan (*fallback*) otomatis properti dari avatarUrl ke profilePhotoPath untuk kompatibilitas data lama.
 4. **Soft Delete Block:** AuthService wajib mengecek *state* deletedAt sebelum *password hashing* untuk menghentikan otentikasi akun mati.
## References
 * Spring Cache Abstraction Documentation
 * Optimistic Locking in JPA
