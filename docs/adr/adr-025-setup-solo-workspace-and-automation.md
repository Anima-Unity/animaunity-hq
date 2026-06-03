# ADR-025: Standarisasi Workspace Solo-Dev dan Otomasi CLI

## Status
Accepted

## Konteks
Sebagai pengembang mandiri (*solo developer*) yang mengelola backend Kotlin (Spring Boot) dan frontend mobile (Expo React Native), tingginya beban kognitif (*cognitive load*) dan hambatan operasional (*context switching*) dari browser ke editor kode menghambat produktivitas ``. Kami membutuhkan standarisasi lokal sandbox, otomatisasi manajemen tugas, dan jaring pengaman kode tanpa menambah kompleksitas tim besar ``.

## Keputusan
Kami memutuskan untuk menerapkan standarisasi workspace dengan ketentuan sebagai berikut:
1.  **Lokal Sandbox via Docker Compose:** Mengisolasi layanan pihak ketiga (Postgres, Redis, Mailhog) ke dalam container lokal ``.
2.  **Task Runner via Makefile:** Menyederhanakan perintah multi-repositori yang rumit menjadi perintah tunggal di root folder `,`.
3.  **GitHub CLI (gh) & Projects:** Mengelola seluruh issue, branch, dan Pull Request langsung dari terminal guna menghindari bias fokus browser `,`.
4.  **Branch Protection Rules:** Mengunci cabang `main` dan `development` di GitHub, serta mewajibkan pemeriksaan otomatis (CI) lolos sebelum merge `,`.

## Konsekuensi
*   **Positif:** Mengurangi context switching hingga 90%, mengotomatisasi pengujian, dan mendeteksi kesalahan sintaks/linter secara dini sebelum kode masuk repositori `,`.
*   **Negatif:** Ada sedikit overhead pemeliharaan skrip `Makefile` dan kebutuhan untuk selalu menjaga token `gh` CLI tetap aktif `,`.
