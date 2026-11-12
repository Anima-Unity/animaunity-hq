# Anima Unity — CI/CD Pipeline Documentation

> **Last Updated:** 11 November 2026
> **Status:** Living document — menggambarkan konfigurasi workflow yang tersedia di repository.

---

## 1. Overview

AnimaUnity menggunakan GitHub Actions untuk menjalankan continuous integration,
validasi Pull Request, pembuatan GitHub Release, dan notifikasi Discord.

Seluruh workflow berada di `.github/workflows/`.

Repository saat ini memiliki empat workflow:

| Workflow | Fungsi |
|---|---|
| `kotlin-ci.yml` | Backend build, test, dan OpenAPI lint |
| `commitlint.yml` | Validasi format judul Pull Request |
| `release.yml` | Semantic versioning dan GitHub Release |
| `discord.yml` | Notifikasi push dan aktivitas Pull Request |

**Batasan cakupan:** workflow yang tersedia tidak menunjukkan proses deployment
otomatis ke environment production atau staging. Semantic Release membuat
GitHub Release; proses tersebut bukan deployment aplikasi.

---

## 2. Workflows

### 2.1 Kotlin CI (`kotlin-ci.yml`)

**Trigger**
- Push ke `develop`, `staging`, dan `main`.
- Pull Request ke `develop`, `staging`, dan `main`.

**Concurrency**

Build yang berjalan untuk ref yang sama dapat dibatalkan ketika ada push baru.

**Environment**
- Ubuntu latest.
- JDK 21 Temurin.
- PostgreSQL 16.
- Redis Alpine.
- Node.js 20 untuk OpenAPI lint.

**Job: `build-and-test`**

Tahapan utama:

1. Checkout repository.
2. Setup JDK 21 dan Gradle wrapper.
3. Compile backend Kotlin melalui `./gradlew compileKotlin`.
4. Jalankan test melalui `./gradlew test`.
5. Upload test report sebagai artifact.
6. Jalankan Spring Boot menggunakan development profile.
7. Export OpenAPI specification dari `/v3/api-docs`.
8. Jalankan Redocly lint terhadap OpenAPI specification.
9. Upload OpenAPI specification sebagai artifact.
10. Tambahkan komentar hasil CI pada Pull Request.

**Permissions yang dideklarasikan**
- `contents: read`
- `pull-requests: write`
- `issues: write`

**Catatan verifikasi**
- Workflow ini menjalankan Gradle dari direktori `animaunity-backend`.
- PostgreSQL pada CI menggunakan versi 16. Ini berbeda dari konfigurasi
  infrastruktur lokal yang menggunakan PostgreSQL 15.
- Tahap export OpenAPI menggunakan sejumlah nilai konfigurasi dummy untuk
  kebutuhan CI, termasuk konfigurasi S3 dan Google OAuth.
- Kegagalan test dan tahap lint OpenAPI dapat menggagalkan workflow.
- Pembuatan Redocly ignore file menggunakan `|| true`; perintah lint berikutnya
  tetap dijalankan sebagai pemeriksaan terpisah.

### 2.2 Commit Lint (`commitlint.yml`)

**Trigger**
- Pull Request ke `develop`, `staging`, dan `main`.

**Job: `validate-commit`**

Tahapan:

1. Checkout repository dengan full Git history.
2. Setup Node.js 20.
3. Install Commitlint dan conventional commit configuration.
4. Membuat konfigurasi Commitlint.
5. Memvalidasi judul Pull Request menggunakan Conventional Commits.

Contoh format judul yang diharapkan:

```text
feat(scope): deskripsi
fix(scope): deskripsi
docs(scope): deskripsi
refactor(scope): deskripsi
test(scope): deskripsi
ci(scope): deskripsi
chore(scope): deskripsi
```

**Batasan:** workflow ini memvalidasi judul Pull Request, bukan seluruh
commit message dalam Pull Request.

### 2.3 Semantic Release (`release.yml`)

**Trigger**
- Push ke `main`.

**Job: `release`**

Tahapan:

1. Checkout repository dengan full Git history.
2. Setup Node.js 20.
3. Install Semantic Release beserta plugin yang digunakan.
4. Membuat konfigurasi Semantic Release untuk branch `main`.
5. Menjalankan `npx semantic-release`.

Workflow menggunakan `secrets.GITHUB_TOKEN` untuk operasi GitHub.

**Permissions yang dideklarasikan**
- `contents: write`
- `issues: write`
- `pull-requests: write`

**Versioning rules**

| Commit type | Version bump |
|---|---|
| `feat` | MINOR |
| `fix` | PATCH |
| `BREAKING CHANGE` | MAJOR |

Semantic Release juga dikonfigurasi untuk:
- Menganalisis commit.
- Menghasilkan release notes.
- Memperbarui `CHANGELOG.md`.
- Membuat GitHub Release.
- Membuat commit changelog melalui plugin Git.

**Batasan:** workflow ini tidak menjalankan deployment aplikasi.

### 2.4 Discord Notification (`discord.yml`)

**Trigger**
- Push ke `main`, `staging`, dan `develop`.
- Pull Request dengan aktivitas `opened` dan `closed`.
- Konfigurasi workflow juga mencantumkan aktivitas `merged`.

**Job: `notify`**

Workflow menentukan jenis notifikasi berdasarkan event:

| Aktivitas | Notifikasi |
|---|---|
| Pull Request dibuka | PR opened |
| Pull Request ditutup tanpa merge | PR closed |
| Pull Request ditutup karena merge | PR merged |
| Push | Push notification |

Webhook dipilih berdasarkan jenis aktivitas dan branch:
- Deployment webhook untuk merge dan push ke `main` atau `staging`.
- Development webhook untuk aktivitas lainnya.

**Secrets yang digunakan**
- `DISCORD_WEBHOOK_DEPLOYMENT`
- `DISCORD_WEBHOOK_DEV`

**Catatan:** pemilihan nama webhook deployment tidak membuktikan bahwa aplikasi
telah di-deploy. Workflow ini mengirim notifikasi Discord.

---

## 3. Branch Strategy

Branch strategy berikut merupakan konvensi pengembangan yang didokumentasikan,
bukan keseluruhan aturan yang ditegakkan oleh workflow.

```text
main (production)
  ↑
staging (pre-production)
  ↑
develop (development)
  ↑
feature branches
```

### 3.1 Branch Naming Convention

| Prefix | Kegunaan |
|---|---|
| `delix/feat-*` | Fitur baru |
| `delix/fix-*` | Perbaikan bug |
| `delix/docs-*` | Perubahan dokumentasi |
| `hotfix/*` | Production hotfix |

Trigger workflow yang tersedia secara eksplisit mencakup branch `develop`,
`staging`, dan `main` sesuai konfigurasi masing-masing workflow.

---

## 4. Environment Configuration

Backend menggunakan konfigurasi Spring Boot berbasis properties.

File konfigurasi yang tersedia dan telah diidentifikasi:

| File | Kegunaan |
|---|---|
| `application.properties` | Konfigurasi dasar |
| `application-development.properties` | Konfigurasi development |
| `application-test.properties` | Konfigurasi test |

Jangan mengasumsikan bahwa file konfigurasi staging atau production tersedia
hanya berdasarkan nama environment pada branch strategy.

Nilai sensitif dan konfigurasi deployment harus disediakan melalui environment
variable atau secret management yang sesuai. Kebutuhan aktual mengikuti
konfigurasi backend dan environment tempat aplikasi dijalankan.

---

## 5. Security and Permissions

Hal-hal yang dapat diverifikasi dari workflow:

- Kotlin CI mendeklarasikan permissions untuk membaca repository dan menulis
  komentar Pull Request.
- Semantic Release mendeklarasikan permissions untuk membuat release dan
  memperbarui changelog.
- Semantic Release menggunakan `secrets.GITHUB_TOKEN`.
- Discord Notification menggunakan webhook yang disimpan sebagai GitHub Secrets.
- Workflow Commit Lint dan Discord tidak mendeklarasikan blok permissions
  khusus pada konfigurasi saat ini.

Pernyataan bahwa seluruh workflow telah menggunakan minimal permissions atau
bahwa tidak ada secret yang mungkin terekspos tidak dapat disimpulkan hanya
dari dokumentasi ini. Pengelolaan permissions, interpolasi input event, dan
penanganan secret tetap perlu diaudit pada file workflow aktual.

Jangan menyimpan token, password, private key, atau webhook URL secara langsung
di repository.

---

## 6. Workflow Status Summary

| Workflow | Trigger utama | Cakupan |
|---|---|---|
| `kotlin-ci.yml` | Push dan PR ke `develop`, `staging`, `main` | Backend compile, test, OpenAPI lint |
| `commitlint.yml` | PR ke `develop`, `staging`, `main` | Validasi judul PR |
| `release.yml` | Push ke `main` | Semantic versioning dan GitHub Release |
| `discord.yml` | Push ke tiga branch utama dan aktivitas PR | Notifikasi Discord |

**Workflow yang tidak tersedia:**

- `turbo-ci.yml` — tidak ditemukan pada `.github/workflows/`.
- Pipeline CI khusus Expo atau JavaScript workspace — tidak ditemukan dalam
  inventaris workflow saat audit ini dilakukan.
- Workflow deployment aplikasi — tidak teridentifikasi dalam empat file
  workflow yang tersedia.

Status keberadaan file tidak otomatis membuktikan bahwa workflow berhasil
dijalankan. Status eksekusi terakhir harus diperiksa melalui GitHub Actions.

---

## 7. Maintenance Notes

Ketika konfigurasi pipeline berubah:

1. Perbarui dokumentasi berdasarkan file workflow aktual.
2. Periksa kembali trigger, permissions, jobs, secrets, dan artifacts.
3. Bedakan proses CI, release, notification, dan deployment.
4. Jangan menyatakan workflow aktif atau berhasil hanya berdasarkan keberadaan
   file YAML.
5. Perbarui tanggal dokumentasi setelah perubahan diverifikasi.

---

*Dokumen ini merupakan bagian dari `docs/ci-cd/` pada repository `animaunity-hq`.*
