import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],

    // =========================================================
    // UPDATE: SAFELIST (PERBAIKAN JIT MODE)
    // =========================================================
    // Ini memaksa Tailwind men-generate class warna pastel & coral
    // agar grid spectrum 50-950 muncul sempurna.
    safelist: [
        {
            pattern: /^bg-(coral|pastel-)/, // Mencakup: bg-coral-*, bg-pastel-blue-*, dll
            variants: ['hover', 'group-hover', 'focus', 'active'], // Menambahkan state hover
        },
        {
            pattern: /^text-(coral|pastel-)/,
            variants: ['hover', 'group-hover', 'focus'],
        },
        {
            pattern: /^border-(coral|pastel-)/,
            variants: ['hover', 'group-hover', 'focus'],
        },
        {
            pattern: /^ring-(coral|pastel-)/,
            variants: ['focus'],
        }
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: { 
                coral: {
                    50: '#FFF0EE',
                    100: '#FFE0DC',
                    200: '#FFC9C2',
                    300: '#FFAA9E',
                    400: '#FF8777',
                    500: '#FF6F61', // Warna dasar
                    600: '#E65A4B',
                    700: '#CC4838',
                    800: '#B33B2B',
                    900: '#992F20',
                    950: '#802316'
                },
                'pastel-blue': {
                    50: '#F5FAFF',
                    100: '#EBF5FF',
                    200: '#D6EBFF',
                    300: '#B6DFFF',
                    400: '#8FE2FF',
                    500: '#70D6FF', 
                    600: '#4DC9FF',
                    700: '#2BAEFF',
                    800: '#1A91FF',
                    900: '#0D74D9',
                    950: '#0A59A6',
                },
                'pastel-pink': {
                    50: '#FFF5F8',
                    100: '#FFEBFO',
                    200: '#FFD6E3',
                    300: '#FFB8D1',
                    400: '#FF94B9',
                    500: '#FF70A6', 
                    600: '#F2568F',
                    700: '#D93E7A',
                    800: '#B32E64',
                    900: '#912552',
                    950: '#7A1D43',
                },
                'pastel-orange': {
                    50: '#FFF7F5',
                    100: '#FFEEEB',
                    200: '#FFDED6',
                    300: '#FFC9B8',
                    400: '#FFB094',
                    500: '#FF9770', 
                    600: '#F27F56',
                    700: '#D9663E',
                    800: '#B34D2E',
                    900: '#913E25',
                    950: '#7A2F1D',
                },
                'pastel-yellow': {
                    50: '#FFFDF5',
                    100: '#FFFBEB',
                    200: '#FFF6D6',
                    300: '#FFECB8',
                    400: '#FFE08F',
                    500: '#FFD670', 
                    600: '#F2C34B',
                    700: '#D9A62E',
                    800: '#B3851E',
                    900: '#916A16',
                    950: '#7A5711',
                },
                'pastel-lime': {
                    50: '#F6FDE8',  
                    100: '#E8F9CD',
                    200: '#D1F2A2',
                    300: '#B5E675',
                    400: '#98D651',
                    500: '#7BC234', // Fresh Apple
                    600: '#5DA321', 
                    700: '#467A1D',
                    800: '#375E19',
                    900: '#2D4B17',
                    950: '#182B0A',
                },
            },
            borderRadius: {
                'box': '1.5rem',   // Untuk Card (rounded-3xl setara 1.5rem/24px)
                'field': '0.75rem', // Untuk Input/Button (rounded-xl setara 12px)
            },
            animation: {
            blob: "blob 7s infinite",
        },
            keyframes: {
                blob: {
                    "0%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                    "33%": {
                        transform: "translate(30px, -50px) scale(1.1)",
                    },
                    "66%": {
                        transform: "translate(-20px, 20px) scale(0.9)",
                    },
                    "100%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                },
            },
        },
    },

    plugins: [forms],
};
