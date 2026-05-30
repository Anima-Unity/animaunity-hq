# SOP: Manajemen Technical Debt (Enterprise Monorepo)

Dokumen ini mendefinisikan standar operasi prosedur (SOP) untuk identifikasi,
pencatatan, prioritisasi, dan resolusi _technical debt_ di seluruh ekosistem
Anima Unity (Backend & Mobile).

---

## 1. Definisi & Klasifikasi

_Technical debt_ adalah keputusan implementasi yang disengaja atau tidak disengaja
yang menciptakan beban kerja tambahan di masa depan. Debt **bukan** bug —
bug adalah perilaku yang tidak diinginkan, debt adalah trade-off yang diterima.

### Kategori Debt

| Kategori       | Deskripsi                                    | Contoh                                        |
|----------------|----------------------------------------------|-----------------------------------------------|
| `architecture` | Keputusan arsitektur yang perlu direvisi     | Disable New Architecture (ADR-017)            |
| `performance`  | Optimasi yang ditunda                        | N+1 query, unoptimized assets                 |
| `cleanup`      | Dead code, unused dependencies               | Package tidak terpakai di `package.json`      |
| `security`     | Workaround keamanan yang temporary           | Hardcoded config, weak validation             |
| `ux`           | Pengalaman pengguna yang belum optimal       | Deep link salah target, orphaned files        |

### Severity & Priority

| Level | Kapan Dipakai                                                       |
|-------|---------------------------------------------------------------------|
| `P1`  | Blocking — harus diselesaikan sebelum release berikutnya            |
| `P2`  | High — harus masuk sprint berikutnya                                |
| `P3`  | Medium — dijadwalkan dalam milestone aktif                          |
| `P4`  | Low — backlog, diselesaikan saat ada kapasitas                      |

---

## 2. Tahap Identifikasi

Debt dapat ditemukan dari tiga sumber:

- **Saat coding** — engineer menemukan workaround atau shortcut
- **Saat code review** — reviewer mendeteksi potensi masalah jangka panjang
- **Saat incident** — bug atau crash mengungkap debt yang tersembunyi

### Aturan Identifikasi

- Jika menemukan debt saat coding, **jangan perbaiki langsung** jika di luar scope
  branch yang sedang dikerjakan — catat sebagai issue, lanjutkan pekerjaan utama.
- Debt yang ditemukan **wajib dicatat di hari yang sama** — jangan andalkan ingatan.

---

## 3. Tahap Pencatatan

### 3.1 GitHub Issue (Wajib)

Buat issue dengan format berikut:

```
Title  : [DEBT] {Deskripsi singkat dalam 5-8 kata}
Labels : technical-debt, {domain}, {priority}
         domain: mobile | backend | infra | platform
Milestone: {target release atau sprint}
```

**Template body issue:**

```markdown
## Context
{Jelaskan mengapa debt ini ada — keputusan apa yang menciptakannya}

## What needs to be done
- {Langkah konkret 1}
- {Langkah konkret 2}

## Acceptance Criteria
- [ ] {Kriteria terukur 1}
- [ ] {Kriteria terukur 2}

## References
- ADR: docs/adr/{nama-adr}.md (jika ada)
- PR yang menciptakan debt: #{nomor}
```

### 3.2 Inline Code Comment (Wajib jika ada workaround di code)

Tambahkan comment langsung di baris kode yang mengandung workaround:

```js
// DEBT(P3): Direct router.replace() safe only on Old Architecture.
// Re-evaluate when upgrading to Expo Router 7+ with New Architecture.
// See: https://github.com/Anima-Unity/animaunity-hq/issues/{number}
router.replace('/(tabs)');
```

Format comment: `// DEBT({priority}): {penjelasan}. See: {link issue}`

### 3.3 ADR (Wajib jika debt lahir dari keputusan arsitektur)

Jika debt muncul karena keputusan arsitektur, wajib tercatat di ADR terkait
pada bagian **Consequences → Risks** dan **Implementation Notes**.

---

## 4. Tahap Prioritisasi

Prioritisasi dilakukan saat sprint planning oleh tech lead bersama engineer.

### Kriteria Prioritas

| Level | Kondisi                                                               |
|-------|-----------------------------------------------------------------------|
| `P1`  | Berdampak langsung ke user di production                              |
| `P2`  | Berisiko menjadi P1 jika tidak ditangani dalam 1–2 sprint             |
| `P3`  | Tidak urgent, tapi ada di milestone aktif                             |
| `P4`  | Backlog murni, tidak ada deadline                                     |

### Effort Estimate (wajib ditambahkan saat sprint planning)

Tambahkan label effort ke issue:

| Label       | Estimasi              |
|-------------|-----------------------|
| `effort:XS` | < 2 jam               |
| `effort:S`  | 2–4 jam               |
| `effort:M`  | 1–2 hari              |
| `effort:L`  | 3–5 hari              |
| `effort:XL` | > 1 minggu (pertimbangkan pecah jadi sub-issues) |

---

## 5. Tahap Resolusi

### Branching

Gunakan format branch dari SOP Refactoring:

```
refactor/resolve-{nama-debt}
```

Contoh:

```
refactor/re-enable-new-architecture
refactor/cleanup-orphaned-avatars
```

### Checklist Resolusi

Sebelum membuat PR resolusi debt, pastikan:

- [ ] Issue GitHub diupdate dengan progress
- [ ] Inline comment `// DEBT(...)` dihapus dari code
- [ ] ADR diupdate jika debt terkait dengan keputusan arsitektur
      (ubah status ADR dari `Accepted` → `Superseded` jika relevan)
- [ ] Tidak ada regresi di modul yang terdampak
- [ ] PR di-link ke issue: `Closes #{nomor}`

### Commit Message

```
refactor({scope}): resolve technical debt — {deskripsi singkat}

Closes #{nomor issue}
```

Contoh:

```
refactor(mobile): resolve technical debt — re-enable new architecture

Closes #52
```

---

## 6. Label Convention (GitHub)

Buat label berikut di repository jika belum ada:

| Label              | Warna     | Deskripsi                                       |
|--------------------|-----------|-------------------------------------------------|
| `technical-debt`   | `#E4E669` | Intentional shortcuts needing future resolution |
| `debt:architecture`| `#C5DEF5` | Architectural decisions to revisit              |
| `debt:performance` | `#F9D0C4` | Performance optimizations deferred              |
| `debt:cleanup`     | `#E4E669` | Dead code, unused dependencies                  |
| `debt:security`    | `#D93F0B` | Temporary security workarounds                  |
| `debt:ux`          | `#BFD4F2` | Deferred UX improvements                        |
| `effort:XS`        | `#FFFFFF` | < 2 jam                                         |
| `effort:S`         | `#EEEEEE` | 2–4 jam                                         |
| `effort:M`         | `#DDDDDD` | 1–2 hari                                        |
| `effort:L`         | `#CCCCCC` | 3–5 hari                                        |
| `effort:XL`        | `#BBBBBB` | > 1 minggu                                      |
| `P1`               | `#B60205` | Blocking                                        |
| `P2`               | `#E11D48` | High                                            |
| `P3`               | `#F97316` | Medium                                          |
| `P4`               | `#84CC16` | Low                                             |

---

## 7. Review Berkala

| Frekuensi            | Aktivitas                                                       |
|----------------------|-----------------------------------------------------------------|
| Setiap sprint planning | Review semua debt P1 & P2, estimasi effort                   |
| Setiap milestone     | Audit semua open debt issues, update priority jika perlu        |
| Setiap major release | Evaluasi apakah ada debt P3/P4 yang naik priority               |

---

## Referensi

- SOP Refactoring & Resolusi Bug
- ADR-017: Disable New Architecture
- GitHub Issues — Technical Debt

---

```
docs: add technical debt management SOP
```
