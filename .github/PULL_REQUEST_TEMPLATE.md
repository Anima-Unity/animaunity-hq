## 📝 Deskripsi Perubahan
Closes #``

## ⬜ Solo-Dev Self-Review Checklist
Sebelum menekan tombol merge, buka tab "Files Changed" di GitHub dan lakukan verifikasi mandiri berikut `,`:

- [ ] **Definition of Done:** Seluruh kriteria sukses pada Issue telah terpenuhi `,`.
- [ ] **Code Hygiene:** Tidak ada sisa kode debugging (`console.log`, `System.out.println`, atau blok komentar mati) ``.
- [ ] **Flyway Migrations:** Perubahan database telah mematuhi aturan keamanan *Expand-Migrate-Contract* `$N-1$` kompatibilitas `[2]`.
- [ ] **Environment Variables:** Variabel `.env` baru sudah didaftarkan di Doppler atau server target ``.
- [ ] **Pipeline Checks:** Semua uji otomatis (CI) di GitHub Actions lolos tanpa error ``.
