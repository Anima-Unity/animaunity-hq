# ADR 034: Backend Pet Bounded Context Extraction

## Status
Accepted

## Konteks
Sebelumnya entitas `Pet` dan logika bisnisnya digabungkan di dalam modul `features/supplychain` bersama dengan workflow adopsi (`AdoptionRequest`, `AdoptionAgreement`). Hal ini memicu:
1. **Pencampuran Bounded Context:** Katalog profil hewan peliharaan (Core Domain) tercampur dengan workflow transaksi legal adopsi (Workflow Domain).
2. **Duplikasi Endpoint:** Route terpisah `/api/v1/shelter/pets` dan `/api/v1/pets` membingungkan integrasi client mobile.
3. **Tight Coupling:** Perubahan skema atau filter katalog pet berdampak langsung pada modul adopsi.

## Keputusan
1. **Isolasi Modul:** Mengekstrak seluruh komponen pet ke dalam paket `com.animaunity.animaunity.features.pet` (`controller`, `dto`, `model`, `repository`, `service`, `specification`).
2. **Unified Route:** Mengonsolidasikan pendaftaran hewan menjadi satu endpoint RESTful `POST /api/v1/pets` dengan verifikasi role terpadu (Shelter vs Listing U2U).
3. **Dynamic Filtering & Pagination:** Menggunakan `JpaSpecificationExecutor` dan `Pageable` untuk filter dinamis (status, species, breed, gender, size, search query).
4. **Decoupled Workflow:** Modul `supplychain` (yang akan direfactor menjadi `adoption`) mengimpor entitas dan repository `Pet` sebagai dependensi eksternal modul, bukan internal package.

## Konsekuensi
- **Positif:** Struktur mengikuti pola Modular Monolith / DDD; katalog pet terisolasi dari workflow adopsi; mempermudah integrasi client mobile dan penulisan unit test mandiri.
- **Trade-off:** Memerlukan refaktor import path di modul yang bergantung pada `Pet` (`admin`, `supplychain`, test suites).
