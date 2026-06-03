# 📋 SOP Inisiasi Proyek & Alur Kerja Solo-Dev (AnimaUnity)
Dokumen ini merupakan cetak biru operasional (*onboarding guide*) bagi pengembangan proyek di ekosistem AnimaUnity. Tujuannya adalah meminimalkan beban kognitif (*cognitive load*) pengembang tunggal (*solo developer*) dengan memindahkan seluruh kontrol pengerjaan langsung ke terminal (*CLI*) menggunakan jaring pengaman otomatis.
## 🏛️ Fase 0: Inisiasi Proyek & Desain Arsitektur (Project Initiation)
Sebelum menulis baris kode pertama di IntelliJ (Kotlin) atau VS Code (Expo), setiap modul, fitur, atau sub-proyek baru wajib melewati fase pembatasan ruang lingkup (*scoping*):
 1. **Elisitasi Persyaratan & Estimasi Kapasitas:**
   * Identifikasi kebutuhan fungsional (perilaku sistem) dan non-fungsional (skalabilitas, p95 latency, ketersediaan).
   * Lakukan estimasi kapasitas data awal dan batasan biaya infrastruktur.
 2. **Domain Modeling & Kosakata Terpadu (*Ubiquitous Language*):**
   * Petakan domain bisnis (seperti entitas *User*, *Profile*, *MfaToken*, atau *AuditLog*) dan tetapkan relasi antarentitas untuk menyamakan model kognitif di semua komponen.
   * Gunakan diagram urutan (*sequence diagrams*) untuk menganalisis temporal coupling serta visualisasi alur transaksi kompleks.
 3. **Dokumentasi Keputusan Arsitektur (ADR):**
   * Wajib menuliskan berkas *Architectural Decision Record* (ADR) untuk setiap keputusan teknis yang signifikan di dalam direktori docs/adr/.
   * Format ADR harus ringkas (biasanya satu halaman) dan dikelola menggunakan status siklus hidup yang ketat: *Proposed* \rightarrow *Accepted* / *Rejected* \rightarrow *Superseded*.
 4. **Sandbox Lokal & Manajemen Rahasia (*Secrets Management*):**
   * Semua layanan luar (PostgreSQL, Redis, Mailhog) wajib diisolasi di dalam container Docker lokal melalui docker-compose.yml.
   * Gunakan Doppler sebagai pengelola rahasia terenkripsi. Dilarang keras menuliskan kredensial dalam bentuk teks polos (*plain text*) di dalam berkas lokal yang tidak terenkripsi.
## 🔄 Siklus Kerja Harian (RSSD Framework)
### Phase 1: CAPTURE 📥
 * Jika menemukan bug atau memiliki ide baru di tengah jalan, dilarang keras langsung memodifikasi kode.
 * Tulis langsung ke file IDEA.md di root, lalu lupakan.
 * **Triage Mingguan (Setiap Jumat Sore):** Saring setiap baris di IDEA.md dengan 3 pertanyaan penentu tindakan:
   * *Apakah item ini masuk dalam Phase-1 (MVP) atau Phase-2?*
   * *Apakah estimasi waktu pengerjaannya realistis (kurang dari 1 hari)?*
   * *Apakah ini layak dijadikan GitHub Issue?* Jika ya, buat menggunakan gh issue create dan hapus barisnya dari IDEA.md.
### Phase 2: PLAN 🗺️
 * **CLI Task Selection:** Buka terminal Anda dan lihat daftar tugas backlog yang siap dikerjakan menggunakan GitHub CLI:
   ```bash
   gh issue list --label "Phase-1 (MVP)"
   
   ```
 * Pilih **satu** issue dari GitHub Projects yang berstatus To Do.
 * Tulis *Feature Brief* singkat pada deskripsi issue tersebut dengan batasan In-Scope, Non-Goals (fitur yang sengaja ditunda), dan Definition of Done (DoD).
#### 📝 Contoh Kasus Riil: Feature Brief Login dengan Google
> **Goal:** Memungkinkan pengguna masuk ke aplikasi Expo React Native menggunakan akun Google mereka secara aman.
> **Scope (In-Scope):**
>  * Setup Google OAuth Client ID di Google Cloud Console.
>  * Buat endpoint /api/v1/auth/google di Spring Boot (Kotlin) untuk memvalidasi ID Token.
>  * Buat tombol "Login with Google" di halaman masuk Expo React Native.
> **Non-Goals (Sengaja Ditunda untuk Mencegah Scope Creep):**
>  * Tidak membuat fitur login Apple ID terlebih dahulu (ini akan dibuat di Issue terpisah).
>  * Tidak membuat halaman profil pengguna lengkap dulu, cukup pastikan token berhasil disimpan di *secure storage* mobile.
> **Definition of Done (DoD):**
>  * [ ] Aplikasi Expo berhasil mendapatkan ID Token dari Google.
>  * [ ] Spring Boot sukses memverifikasi token dan mengembalikan JWT aplikasi.
>  * [ ] Unit test untuk validasi token di Spring Boot lolos 100%.
>  * [ ] Tombol berfungsi normal saat ditest di emulator Android.
> 
### Phase 3: BUILD 🏗️
 * **CLI Automatic Branching:** Inisiasi pengerjaan tugas langsung dari terminal. Perintah ini akan mengotomatisasikan pembuatan cabang lokal baru berumur pendek (target kurang dari 24 jam) dan langsung berpindah ke cabang tersebut:
   ```bash
   gh issue checkout <nomor_issue>
   
   ```
 * **Git Hooks via Husky & Lint-Staged (Local Quality Gates):**
   * Setiap kali Anda menjalankan perintah git commit, **Husky** akan secara otomatis memicu skrip pre-commit di .husky/pre-commit.
   * Untuk **Kotlin (Backend)**, linter ktlint akan memvalidasi kerapian sintaks Spring Boot Anda.
   * Untuk **React Native (Expo)**, lint-staged akan mengeksekusi eslint --fix dan prettier --write hanya pada file JavaScript/TypeScript yang Anda ubah (*staged files*).
   * *Hasil:* Jika terdapat error linter atau kegagalan kompilasi, terminal akan menolak komit Anda secara otomatis.
 * **Conventional Commits dengan Auto-Closure Syntax:** Tulis pesan komit menggunakan konvensi standar dan sertasikan kata kunci penutupan otomatis (*automatic issue closure*):
   ```bash
   git commit -m "feat(auth): integrate google oauth token validation, closes #12"
   
   ```
   *Kata kunci valid:* close, closes, closed, fix, fixes, fixed, resolve, resolves, resolved.
 * **Context-Switch Jaring Pengaman:** Jika harus melakukan *context switching* (istirahat/tidur), tulis 2 baris catatan "breadcrumb" di file lokal sementara TODO.txt tentang apa yang sedang Anda edit terakhir dan langkah pertama saat Anda membuka laptop kembali.
### Phase 4: SHIP 🚀
 * **CLI Pull Request Creation:** Dorong perubahan Anda ke repositori asal dan buat Pull Request (PR) langsung dari terminal tanpa menyentuh peramban (*browser*):
   ```bash
   git push origin <nama_branch>
   gh pr create --fill
   
   ```
   *Catatan: Flag --fill akan otomatis menarik judul issue dan deskripsi komit Anda untuk mengisi draf PR.*
 * **CLI Status & CI Tracking:** Pantau jalannya pengujian otomatis (GitHub Actions linting & testing) secara real-time dari terminal:
   ```bash
   gh pr status
   
   ```
 * **PR Self-Review:** Lakukan verifikasi visual akhir terhadap kode Anda langsung di tab *Files Changed* GitHub berdasarkan checklist template PR.
 * **CLI Merge & Auto-Closure:** Setelah pipeline CI hijau dan verifikasi mandiri selesai, gabungkan PR Anda:
   ```bash
   gh pr merge --merge --delete-branch
   
   ```
   *Hasil:* Cabang fitur di GitHub akan terhapus, Issue terkait otomatis ditutup, dan kartu tugas pada GitHub Projects secara otomatis bergeser ke kolom **Done**.
## 🛠️ Aturan Pengamanan Database (Flyway Migrations)
Setiap kali ada perubahan skema database, Anda wajib mematuhi pola keamanan **Expand-Migrate-Contract** untuk menjamin kompatibilitas N-1 :
### 📝 Contoh Kasus Riil: Mengubah nama kolom display_name menjadi full_name pada tabel users 
 1. **Expand Phase (Deploy N):**
   * Buat berkas Flyway migration baru, misalnya V9__add_full_name_column.sql :
     ```sql
     ALTER TABLE users ADD COLUMN full_name VARCHAR(255);
     
     ```
   * Perbarui kode entitas Spring Boot (Kotlin) agar menulis data baru ke **kedua** kolom (display_name dan full_name), namun untuk proses pembacaan tetap diarahkan ke kolom lama (display_name) sebagai cadangan jika terjadi rollback :
     ```kotlin
     fun updateUser(user: User, newName: String) {
         user.displayName = newName // Kolom lama (Source of Truth untuk membaca)
         user.fullName = newName    // Kolom baru (Hanya untuk ditulisi)
         userRepository.save(user)
     }
     
     ```
 2. **Migrate Phase:**
   * Jalankan skrip migrasi data di latar belakang (Flyway migration V10__migrate_display_name_to_full_name.sql) untuk menyalin seluruh data historis :
     ```sql
     UPDATE users SET full_name = display_name WHERE full_name IS NULL;
     
     ```
 3. **Contract Phase (Deploy N+1):**
   * Setelah aplikasi versi baru dipastikan berjalan stabil penuh di produksi dan semua query pembacaan dialihkan ke full_name, hapus kolom lama melalui migration V11__drop_display_name_column.sql :
     ```sql
     ALTER TABLE users DROP COLUMN display_name;
     
     ```
## 💻 Integrasi Task Runner (Makefile)
Seluruh instruksi operasional di atas dijalankan secara cepat dan terstandarisasi menggunakan task runner Makefile untuk menjaga fokus koding Anda:
```bash
make dev-infra          # 1. Nyalakan Postgres, Redis, Mailhog lokal
gh issue checkout 12    # 2. Ambil tugas #12 dan buat branch otomatis
#... [Proses koding Kotlin & Expo]...
git commit -m "feat(api): add google auth endpoint, closes #12" # 3. Commit (Dicek Husky)
git push origin feat/issue-12
gh pr create --fill     # 4. Buat PR langsung dari terminal
gh pr status            # 5. Monitor status build CI di cloud
gh pr merge --delete-branch # 6. Gabungkan PR, tutup issue, update papan Kanban
make dev-down           # 7. Matikan sandbox lokal saat selesai bekerja

```
