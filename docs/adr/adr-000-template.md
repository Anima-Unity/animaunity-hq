# ADR-{NNN}: {Title — Keputusan dalam 5-8 Kata}

> **Format:** `adr-{NNN}-{domain}-{concise-kebab-description}.md`  
> **Domain:** `infra` | `backend` | `mobile` | `platform`

---

## Metadata

| Field | Value |
|-------|-------|
| **ID** | ADR-{NNN} |
| **Date** | YYYY-MM-DD |
| **Status** | Draft \| Proposed \| Accepted \| Deprecated \| Superseded |
| **Deciders** | @username, @username |
| **Domain** | infra \| backend \| mobile \| platform |
| **Tags** | `tag1`, `tag2` |

> **Status lifecycle:** Draft → Proposed → Accepted → (Deprecated \| Superseded)  
> Jika Superseded, tambahkan: *Superseded by [ADR-{NNN}](adr-{NNN}-{slug}.md)*

---

## Context

<!--
Jelaskan situasi yang memaksa keputusan ini dibuat.
- Apa masalah atau kebutuhan yang ada?
- Apa constraint teknis, bisnis, atau tim yang relevan?
- Mengapa ini perlu diputuskan sekarang?

Tulis factual, bukan opinionated. Ini bukan tempat untuk justifikasi.
-->

---

## Decision

<!--
Nyatakan keputusan secara eksplisit dan langsung.
Gunakan kalimat aktif: "We will...", "Kami memutuskan..."

Satu paragraf atau bullet ringkas. Hindari penjelasan panjang — itu masuk ke Rationale.
-->

**We will** {keputusan utama dalam satu kalimat}.

---

## Rationale

<!--
Jelaskan MENGAPA keputusan ini dipilih di antara alternatif yang ada.
- Apa trade-off yang dipertimbangkan?
- Faktor apa yang paling menentukan?
- Referensi eksternal jika ada (RFC, artikel, benchmark).
-->

---

## Alternatives Considered

<!--
Daftar opsi lain yang dievaluasi. Untuk setiap alternatif:
- Apa opsinya?
- Mengapa tidak dipilih?

Minimal 2 alternatif. Jika tidak ada alternatif yang dievaluasi, dokumentasikan alasannya.
-->

### Option A: {Nama Opsi} *(Selected)*

**Pros:**
- ...

**Cons:**
- ...

---

### Option B: {Nama Opsi}

**Pros:**
- ...

**Cons:**
- ...

---

### Option C: {Nama Opsi} *(jika ada)*

**Pros:**
- ...

**Cons:**
- ...

---

## Consequences

<!--
Dampak dari keputusan ini — positif maupun negatif.
Pisahkan antara dampak langsung dan jangka panjang jika relevan.
-->

### Positive
- ...

### Negative / Trade-offs
- ...

### Risks
- ...

---

## Implementation Notes

<!--
Opsional. Isi jika ada detail teknis penting yang perlu dicatat:
- Langkah migrasi
- Dependency baru
- Breaking changes
- Link ke PR/ticket terkait
-->

| Item | Detail |
|------|--------|
| **PR / Ticket** | #{number} |
| **Target Release** | vX.Y.Z |
| **Migration Required** | Yes / No |

---

## References

<!--
Link ke sumber relevan: RFC, dokumentasi resmi, ADR lain, artikel, benchmark.
-->

- [Title](https://url)
- Related: [ADR-{NNN}: {Title}](adr-{NNN}-{slug}.md)
