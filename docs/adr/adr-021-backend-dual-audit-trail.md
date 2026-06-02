# ADR-021: Dual-Layer Audit Trail untuk Enterprise Compliance

> **Format:** `adr-021-backend-dual-audit-trail-enterprise-standard.md`
> **Domain:** `backend`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-021 |
| **Date** | 2026-06-01 |
| **Status** | Accepted |
| **Deciders** | @A-fauzi |
| **Domain** | backend |
| **Tags** | `audit`, `compliance`, `envers`, `security`, `data-integrity` |

---

## Context

Anima Unity adalah platform social welfare yang mengelola data sensitif pengguna di Jakarta. Sebagai platform yang beroperasi di lingkungan regulated, sistem perlu memenuhi standar audit trail yang dapat dipertanggungjawabkan secara hukum dan teknis.

Saat ini sistem memiliki dua mekanisme audit yang sudah terpasang secara terpisah:

1. **`audit_logs`** — tabel custom untuk mencatat business events (LOGIN, LOGOUT, REGISTER, dll), sudah berjalan dan mature, memiliki `userId`, `action`, `entityType`, `ipAddress`.
2. **`users_aud` + `revinfo`** — tabel yang di-generate Hibernate Envers untuk mencatat perubahan data entity `User`, sudah berjalan namun `revinfo` tidak memiliki informasi `changed_by` (siapa yang mengubah).

Keputusan perlu dibuat: apakah kedua sistem ini dipertahankan, disatukan, atau salah satunya dihapus — sebelum fitur audit admin dilanjutkan.

Standar yang relevan sebagai acuan:
- **SOC 2 Type II** — mensyaratkan audit trail immutable untuk setiap akses dan perubahan data sensitif
- **ISO/IEC 27001:2022** — mensyaratkan logging perubahan data (A.8.15) dan identifikasi pelaku perubahan
- **UU PDP Indonesia (2022)** — mensyaratkan pencatatan aktivitas pemrosesan data pribadi

---

## Decision

**We will** mengadopsi arsitektur dual-layer audit trail: `audit_logs` untuk business event trail dan `users_aud` (Hibernate Envers) untuk data change trail, dengan memperbaiki `revinfo` agar menyimpan informasi `changed_by_user_id` dan `changed_by_role` melalui `CustomRevision` + `CustomRevisionListener`.

---

## Rationale

Kedua layer memiliki peran yang berbeda dan saling melengkapi — tidak redundan:

**`audit_logs` (Business Event Trail)** menjawab pertanyaan:
> *"Aksi bisnis apa yang terjadi, oleh siapa, dari mana, kapan?"*
> Contoh: "Admin Dinda (ID: 3c790d86) mengubah role user rabbits pada 2026-06-01 02:00 dari IP 10.0.0.1"

**`users_aud` (Data Change Trail)** menjawab pertanyaan:
> *"Field apa yang berubah, nilai sebelumnya apa, nilai barunya apa?"*
> Contoh: `role: "USER" → "MODERATOR"`, `name: "rabbits" → "Rabbits Official"`

Penghapusan salah satu akan menciptakan blind spot:
- Tanpa `audit_logs`: tidak ada konteks bisnis, IP address, atau user agent — sulit untuk security forensics
- Tanpa `users_aud`: tidak ada snapshot data historis — tidak bisa rollback atau membuktikan nilai field di titik waktu tertentu

Faktor penentu utama adalah **kebutuhan compliance jangka panjang** — platform social welfare dengan data warga Jakarta memerlukan auditability yang dapat dibuktikan ke regulator, bukan hanya untuk keperluan debugging internal.

---

## Alternatives Considered

### Option A: Dual-Layer Audit Trail — `audit_logs` + Envers *(Selected)*

Pertahankan dan sempurnakan kedua sistem: fix `CustomRevision` untuk Envers, tambah `ACTION_USER_UPDATED` di `AuditService`.

**Pros:**
- Memenuhi standar SOC 2, ISO 27001, dan UU PDP sekaligus
- `audit_logs` untuk security monitoring & compliance reporting
- `users_aud` untuk data forensics, rollback capability, dan point-in-time recovery
- Separation of concerns — setiap layer punya tujuan spesifik
- Envers otomatis track semua perubahan tanpa perlu manual call di setiap service

**Cons:**
- Dua sistem untuk di-maintain
- Butuh `CustomRevision` + migration `V9` untuk fix Envers
- Slight overhead storage — setiap update User menghasilkan record di dua tabel

---

### Option B: Single Layer — `audit_logs` saja, hapus Envers

Hapus `@Audited` dari `User.kt`, drop `users_aud` dan `revinfo`, tambah `ACTION_USER_UPDATED` ke `AuditService` dengan menyimpan diff data sebagai JSON di kolom `details`.

**Pros:**
- Satu sistem, lebih mudah di-maintain
- Lebih simpel untuk tim kecil
- Tidak perlu otak-atik Hibernate Envers

**Cons:**
- Tidak ada snapshot data historis yang structured — diff JSON di kolom `details` tidak queryable
- Tidak bisa rollback data ke versi sebelumnya
- Tidak memenuhi standar data change logging (ISO 27001 A.8.15)
- Menghilangkan `users_aud` yang sudah ada berarti kehilangan audit history yang sudah terekam

---

### Option C: Single Layer — Envers saja, perkuat `users_aud`

Hapus `AuditService` dan `audit_logs`, pindahkan semua logging (LOGIN, LOGOUT, dll) ke Envers dengan entity terpisah per event type.

**Pros:**
- Satu framework untuk semua audit
- Envers lebih structured dan queryable dibanding free-text `details`

**Cons:**
- Envers dirancang untuk entity change tracking, bukan event logging — menggunakannya untuk LOGIN/LOGOUT adalah misuse of tool
- Kehilangan `ipAddress`, `userAgent`, dan konteks request HTTP yang sudah ada di `audit_logs`
- Migrasi besar — harus rewrite semua `AuditService` calls yang sudah tersebar di codebase

---

## Consequences

### Positive
- Audit trail lengkap yang dapat dipertanggungjawabkan ke regulator
- Security team dapat monitor business events via `audit_logs`
- Engineering team dapat debug dan rollback via `users_aud`
- `revinfo` yang sudah diperbaiki akan menyimpan `changed_by_user_id` dan `changed_by_role` untuk setiap perubahan data User

### Negative / Trade-offs
- Storage overhead: setiap update User menghasilkan record di `revinfo` + `users_aud` + `audit_logs`
- Developer harus aware dua sistem: manual call `auditService.log()` untuk business events, Envers otomatis untuk data changes
- `CustomRevisionListener` tidak bisa di-inject sebagai Spring Bean — terbatas pada data yang tersedia di `SecurityContextHolder`

### Risks
- Jika `SecurityContextHolder` kosong saat Envers trigger (misal: background job, scheduled task), `changed_by_user_id` akan tercatat sebagai `"SYSTEM"` — perlu dokumentasi dan monitoring
- `users_aud` bersifat append-only by design — pastikan tidak ada proses yang me-delete record audit (tambahkan DB-level policy jika perlu)

---

## Implementation Notes

| Item | Detail |
|------|--------|
| **PR / Commit** | `6075592` (feat/admin-module) |
| **Target Release** | v0.x (pre-launch) |
| **Migration Required** | Yes — `V9__add_revinfo_columns.sql` |
| **Files Baru** | `model/audit/CustomRevision.kt`, `model/audit/CustomRevisionListener.kt` |
| **Files Diubah** | `AnimaunityApplication.kt` (hapus `auditorAwareRef`), `AuditConfig.kt` (hapus atau retain), `model/User.kt` (retain `@Audited`), `service/AuditService.kt` (tambah `logUserUpdated`) |
| **Files Dihapus** | `config/AuditConfig.kt` jika `@CreatedBy`/`@LastModifiedBy` tidak dipakai |

### Struktur akhir yang diharapkan

```
audit_logs
├── id, user_id, action = "USER_UPDATED"
├── entity_type = "User", entity_id = "{targetUserId}"
├── details = "role changed to MODERATOR"
└── ip_address, created_at

revinfo
├── rev, revtstmp
├── changed_by_user_id  ← UUID admin dari JWT sub claim
└── changed_by_role     ← ADMIN / MODERATOR (stripped dari ROLE_ prefix)

users_aud
├── rev → FK ke revinfo
├── id, name, email, role  ← snapshot nilai saat itu
└── revtype (0=INSERT, 1=UPDATE, 2=DELETE)
```

### Query audit lengkap (join keduanya)

```sql
-- Siapa mengubah apa, field apa yang berubah
SELECT
    al.created_at,
    al.user_id       AS changed_by,
    al.details       AS business_context,
    r.changed_by_role,
    ua.name,
    ua.email,
    ua.role          AS role_after_change
FROM audit_logs al
JOIN users_aud ua ON ua.id::text = al.entity_id
JOIN revinfo r ON r.changed_by_user_id = al.user_id::text
WHERE al.action = 'USER_UPDATED'
ORDER BY al.created_at DESC;
```

---

## References

- [Hibernate Envers Documentation](https://docs.jboss.org/hibernate/orm/6.4/userguide/html_single/Hibernate_User_Guide.html#envers)
- [SOC 2 Audit Logging Requirements](https://www.aicpa.org/resources/article/soc-2-audit-logging)
- [ISO/IEC 27001:2022 — A.8.15 Logging](https://www.iso.org/standard/82875.html)
- [UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi](https://peraturan.go.id/id/uu-nomor-27-tahun-2022)
- [Spring Data Envers — Custom Revision Entity](https://docs.spring.io/spring-data/envers/docs/current/reference/html/)
