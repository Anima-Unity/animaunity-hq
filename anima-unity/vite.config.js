import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
    ],
    // Tambahkan konfigurasi ini
    server: {
     /*
        host: '0.0.0.0',
        port: 5173,
        hmr: {
            host: '192.168.1.230', // ganti dengan IP yang jalankan Vite
        }
        ,*/
        watch: {
            ignored: [
                '**/vendor/**', // Abaikan folder vendor PHP
                '**/storage/**', // Abaikan folder storage Laravel
                '**/node_modules/**', // Biasanya sudah default, tapi tidak ada salahnya
            ],
        }
    }
});
