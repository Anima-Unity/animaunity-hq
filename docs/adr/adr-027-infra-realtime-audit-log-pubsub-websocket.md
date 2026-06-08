# ADR-027: Arsitektur Audit Log Real-time Berbasis Redis PubSub dan WebSocket

> **Format:** `adr-027-infra-realtime-audit-log-pubsub-websocket.md`  
> **Domain:** `infra` | `backend` | `mobile`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-027 |
| **Date** | 2026-06-09 |
| **Status** | Accepted |
| **Deciders** | @gemini, @user |
| **Domain** | infra |
| **Tags** | `event-driven`, `redis-pubsub`, `websocket`, `audit-trail`, `brutalist-ui` |

---

## Context

Sistem Anima Unity memerlukan mekanisme pemantauan keamanan (*audit trail*) internal yang andal untuk merekam aktivitas sensitif seperti kegagalan autentikasi (`FAILED_LOGIN`), manipulasi berkas data pengguna (`UPDATE_AVATAR`), registrasi entitas (`SHELTER_REGISTER`), serta inisiasi alur bisnis inti (`PET_ADOPT_INITIATED`). 

Aktivitas-aktivitas tersebut dipicu secara asinkron dari berbagai titik modul layanan di sisi backend Kotlin. Di sisi lain, operator sistem memerlukan visibilitas instan secara langsung (*real-time*) melalui konsol Admin pada aplikasi mobile Expo tanpa harus melakukan penyegaran data secara manual (*manual refresh*) atau melakukan jajak pendapat HTTP berulang (*HTTP polling*) yang boros daya dan pita lebar (*bandwidth*). 

Sistem memerlukan rancangan arsitektur yang longgar ikatan (*decoupled*), berperforma tinggi, aman, serta tidak mengganggu kinerja transaksi database utama ataupun mengunci utas eksekusi logika bisnis inti (*non-blocking*).

---

## Decision

**We will** mengimplementasikan infrastruktur Event-Driven Architecture menggunakan kombinasi Redis Pub/Sub sebagai broker pesan asinkron di backend Kotlin dan komunikasi dupleks WebSocket untuk menyiarkan log audit secara real-time ke komponen antarmuka berdesain Neo-Pop Brutalism pada aplikasi mobile Expo.

---

## Rationale

Keputusan arsitektur ini diambil berdasarkan pertimbangan efisiensi runtime dan pemisahan tanggung jawab (*separation of concerns*):
1. **Separation of Concerns (AOP + EDA):** Logika bisnis utama memicu event audit secara asinkron melalui pemrograman berorientasi aspek (AOP) lewat anotasi `@Auditable` atau `AuditService.log()`. Transaksi utama database tetap berjalan cepat tanpa menunggu proses penyiaran log selesai.
2. **Redis Pub/Sub Efisiensi Tinggi:** Redis bertindak sebagai perantara pesan berbasis memori (*in-memory message broker*) yang sangat ringan untuk mengalirkan data log secara instan tanpa membebani IO kluster database relasional.
3. **Komunikasi Dupleks Hemat Bandwidth:** Protokol WebSocket memotong biaya overhead *header* HTTP yang masif pada setiap pesan log. Koneksi persisten tunggal meminimalkan konsumsi baterai dan data pada perangkat mobile operator admin.
4. **Keamanan Jalur Monitoring:** Saluran monitoring admin dipisahkan pada gateway khusus (`/ws/admin/audit`) yang terisolasi dari lalu lintas notifikasi pengguna umum, mematuhi prinsip keamanan *Least Privilege*.

---

## Alternatives Considered

### Option A: Redis Pub/Sub dan WebSocket Pipeline *(Selected)*

Ekosistem di mana backend mempublikasikan *event ID* ke Redis channel, lalu handler WebSocket yang berlangganan (*subscribe*) langsung menyebarkan payload JSON log audit ke aplikasi klien mobile.

**Pros:**
- *Decoupling* total antara produsen log aktivitas (modul inti) dan konsumen log (UI Dashboard Admin).
- Overhead memori sangat rendah karena Redis beroperasi sepenuhnya di RAM.
- Waktu tunda (*latency*) pengiriman pesan mendekati nol milidetik (*near real-time*).

**Cons:**
- Bersifat volatilitas murni (*fire-and-forget*); jika handler WebSocket mati saat pesan dikirim ke Redis, pesan tersebut hilang dari memori (diatasi dengan melakukan penulisan permanen ke database `audit_logs` sebelum pesan di-publish ke Redis).

---

### Option B: HTTP Long Polling / Periodic REST Polling

Aplikasi mobile melakukan pemanggilan API HTTP `GET /api/v1/admin/audit-logs` secara berkala (misal tiap 2-5 detik) untuk memeriksa log terbaru.

**Pros:**
- Sangat mudah diimplementasikan tanpa perlu mengonfigurasi komponen infrastruktur baru di backend maupun jaringan gateway.

**Cons:**
- *Resource Waste Storm:* Ratusan request HTTP kosong akan membanjiri server ketika tidak ada aktivitas log baru.
- Boros baterai, RAM, dan kuota data pada perangkat Android/iOS karena siklus *handshake* TCP yang berulang-ulang.

---

### Option C: Apache Kafka Berorientasi Message Queue

Menggunakan broker pesan kelas enterprise Apache Kafka untuk mengelola antrean log audit yang masuk sebelum diteruskan ke WebSocket gateway.

**Pros:**
- Memiliki fitur persistensi log bawaan yang sangat tangguh dan jaminan *at-least-once delivery*.

**Cons:**
- Terlalu berlebihan (*overkill*) untuk skala arsitektur saat ini, membutuhkan biaya operasional kluster serta manajemen memori server yang sangat besar.

---

## Consequences

### Positive
- **Real-time Console Sempurna:** Tampilan *live security feed* pada Dashboard Admin mobile dapat memperbarui baris data secara instan saat terjadi malaktivitas (misalnya Brute Force).
- **Performa Bebas Lag:** Beban rendering pada aplikasi mobile terlokalisasi sepenuhnya di dalam lingkup fungsional halaman admin menggunakan pembatas state yang ketat, menghindari badai *re-render* pada seluruh tata letak (*root layout*) aplikasi.
- **Auto-Recoverable Pipeline:** Penerapan mekanisme *heartbeat* dan penanganan referensi state menggunakan `useRef` di sisi React Native menjamin koneksi otomatis terjalin kembali jika sinyal seluler terputus.

### Negative / Trade-offs
- **Kompleksitas Infrastruktur Meningkat:** Ada dependensi wajib terhadap ketersediaan server Redis dan pemeliharaan siklus hidup koneksi WebSocket yang terus terbuka di sisi server.
- **Peningkatan Konsumsi Memori Klien:** State lokal pada aplikasi mobile menampung deretan log asinkron, diatasi dengan membatasi pemotongan array render maksimal 5 item terbaru (`logs.slice(0, 5)`).

### Risks
- **UUID Duplicate Render Crash:** Potensi bahaya komponen React Native mengalami kerusakan (*crash*) akibat adanya UUID kembar saat terjadi pemulihan koneksi asinkron. Risiko ini telah dimitigasi penuh dengan skema saringan id unik (`prevLogs.some`) dan *composite key mapping* (`key={`${item.id}-${index}`}`).

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Ticket** | #feat/event-driven-architecture |
| **Target Release** | v1.2.0 |
| **Migration Required** | Yes (Memerlukan instalasi instans Redis di lingkungan Docker development/production) |

---

## References

- [Redis Pub/Sub Documentation](https://redis.io/docs/manual/pubsub/)
- [MDN Web Docs: WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
- Related: [ADR-023: Mobile Neo Pop Brutalist Component Guideline](adr-023-mobile-neo-pop-brutalist.md)
