<?php
/**
 * @see https://github.com/artesaos/seotools
 */

return [
    'inertia' => env('SEO_TOOLS_INERTIA', false),
    'meta' => [
        /*
         * The default configurations to be used by the meta generator.
         */
        'defaults'       => [
            'title'        => 'Anima Unity', // Judul default jika tidak di-set
            'titleBefore'  => false, // Menampilkan judul halaman sebelum judul default (false: "Halaman | Anima Unity", true: "Anima Unity | Halaman")
            'description'  => 'Anima Unity adalah platform komunitas untuk melaporkan temuan hewan darurat, mengelola kesehatan peliharaan, dan menghubungkan shelter serta dokter hewan.', // Deskripsi default (155-160 karakter)
            'separator'    => ' - ',
            'keywords'     => ['anima unity', 'pet care', 'lapor hewan', 'adopsi hewan', 'kesehatan hewan', 'bekasi', 'platform hewan'],
            'canonical'    => 'current', // Menggunakan URL saat ini sebagai canonical
            'robots'       => 'all', // Izinkan semua robot (Google, Bing) untuk meng-crawl
            // 'good_robots'      => 'index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1',
            // 'bad_robots'       => 'noindex,nofollow',
        ],
        /*
         * Webmaster tags are submitted to search engines to verify ownership
         * of a website.
         *
         * Key: name, Value: content
         */
        'webmaster_tags' => [
            'google'    => null, // Isi dengan kode verifikasi Google Search Console Anda nanti
            'bing'      => null,
            'alexa'     => null,
            'facebook'  => null,
            'twitter'   => null,
            'pinterest' => null,
        ],

        'add_notranslate_class' => false,
    ],
    'opengraph' => [
        /*
         * The default configurations to be used by the opengraph generator.
         */
        'defaults' => [
            'title'       => 'Anima Unity - Platform Peduli Hewan Terintegrasi', // Judul untuk (Facebook, WA, dll.)
            'description' => 'Anima Unity adalah platform komunitas untuk melaporkan temuan hewan darurat, mengelola kesehatan peliharaan, dan menghubungkan shelter serta dokter hewan.', // Deskripsi untuk (Facebook, WA, dll.)
            'url'         => 'current', // URL default adalah halaman saat ini
            'type'        => 'WebPage', // Tipe konten
            'site_name'   => 'Anima Unity',
            'images'      => [
                // URL ke logo utama Anima Unity Anda.
                // Pastikan ini adalah URL lengkap (absolut), misal: url(config('app.url') . '/images/logo-anima-unity-social.png')
                // Untuk saat ini, kita bisa kosongkan atau siapkan path-nya.
                // url(asset('images/logo-og.png'))
            ],
        ],
    ],
    'twitter' => [
        /*
         * The default Twitter Card configurations to be used by the Twitter Card generator.
         */
        'defaults' => [
            'card'        => 'summary_large_image', // Tipe kartu Twitter (gambar besar lebih menarik)
            'site'        => '@AnimaUnityID', // Ganti dengan username Twitter Anda (placeholder)
            // 'creator'       => '@your-personal-handle',
            // 'title'       => 'Over 150 characters.', // (Akan diambil dari opengraph)
            // 'description' => 'Over 200 characters.', // (Akan diambil dari opengraph)
            // 'image'       => 'https://example.com/image.jpg', // (Akan diambil dari opengraph)
        ],
    ],
    'json-ld' => [
        /*
         * The default configurations to be used by the json-ld generator.
         */
        'defaults' => [
            'title'       => 'Anima Unity - Platform Peduli Hewan Terintegrasi', // Judul untuk Google Rich Snippets
            'description' => 'Anima Unity adalah platform komunitas untuk melaporkan temuan hewan darurat, mengelola kesehatan peliharaan, dan menghubungkan shelter serta dokter hewan.', // Deskripsi
            'url'         => 'current', // URL saat ini
            'type'        => 'WebPage',
            'images'      => [
                 // url(asset('images/logo-jsonld.png'))
            ],
        ],
    ],
];
