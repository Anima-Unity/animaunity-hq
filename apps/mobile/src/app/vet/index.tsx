import React, { useState, useRef, useMemo, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  Dimensions,
  Platform,
  Image,
  Linking,
  ViewToken,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.84;
const CARD_SPACING = 14;

// Posisi User (Simulasi Geospasial Pusat Bekasi)
const USER_LOCATION = {
  latitude: -6.2383,
  longitude: 106.9756,
  label: 'Lokasi Anda (Bekasi Barat)',
};

interface VetSpot {
  id: string;
  name: string;
  tagline: string;
  distance: string;
  eta: string;
  hours: string;
  isOpen: boolean;
  isEmergency24h: boolean;
  rating: number;
  totalReviews: number;
  latitude: number;
  longitude: number;
  address: string;
  phone: string;
  doctorInCharge: string;
  facilities: string[];
  image: string;
  color: string;
}

const VET_SPOTS: VetSpot[] = [
  {
    id: 'spot-1',
    name: 'Klinik Satwa Sejahtera',
    tagline: 'Layanan Bedah, Laboratorium & Rawat Inap',
    distance: '1.2 km',
    eta: '4 mnt',
    hours: '08:00 - 22:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 148,
    address: 'Bekasi Cyber Park, Wing A No. 10, Bekasi Selatan',
    phone: '+6281234567890',
    doctorInCharge: 'drh. Sarah Wijaya, M.Si',
    facilities: ['IGD 24 Jam', 'USG 4D', 'Rawat Inap', 'Bedah Minor/Mayor'],
    image: 'https://images.unsplash.com/photo-1584467746872-9599d073b521?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2415,
    longitude: 106.9924,
    color: '#059669',
  },
  {
    id: 'spot-2',
    name: 'Galaxy Pet Medical Center',
    tagline: 'Spesialis Kucing & Dermatologi Hewan',
    distance: '2.4 km',
    eta: '8 mnt',
    hours: '09:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 95,
    address: 'Grand Galaxy City Blok RGB No. 12, Bekasi Barat',
    phone: '+6281298765432',
    doctorInCharge: 'drh. Dimas Anggara',
    facilities: ['Cat Friendly Clinic', 'Grooming Medis', 'Vaksinasi', 'Dental Care'],
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2678,
    longitude: 106.9721,
    color: '#2563EB',
  },
  {
    id: 'spot-3',
    name: 'Summarecon Animal Hospital',
    tagline: 'Pusat Rujukan Modern & ICU Hewan',
    distance: '3.1 km',
    eta: '11 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 5.0,
    totalReviews: 312,
    address: 'Emerald Commercial Blok UA-05, Summarecon Bekasi',
    phone: '+6281311223344',
    doctorInCharge: 'drh. Hendra Kurniawan, Sp.KH',
    facilities: ['ICU & Inkubator', 'Bedah Ortopedi', 'Lab Darah Lengkap', 'Ambulans'],
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2234,
    longitude: 106.9989,
    color: '#7C3AED',
  },
  {
    id: 'spot-4',
    name: 'Harapan Indah Exotic Care',
    tagline: 'Klinik Satwa Eksotis, Reptil & Unggas',
    distance: '4.8 km',
    eta: '15 mnt',
    hours: '10:00 - 19:00 WIB',
    isOpen: false,
    isEmergency24h: false,
    rating: 4.7,
    totalReviews: 78,
    address: 'Boulevard Harapan Indah No. 5, Medan Satria',
    phone: '+6285711224455',
    doctorInCharge: 'drh. Maya Lestari',
    facilities: ['Reptil & Aves', 'Terapi Nebulizer', 'Karantina', 'Mikrochip'],
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1821,
    longitude: 106.9745,
    color: '#D97706',
  },
  {
    id: 'spot-5',
    name: 'Kemang Pratama Animal Clinic',
    tagline: 'Perawatan Geriatri & Fisioterapi Anjing',
    distance: '3.6 km',
    eta: '12 mnt',
    hours: '08:30 - 20:30 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 110,
    address: 'Jl. Kemang Pratama Raya No. 18, Rawalumbu',
    phone: '+6281288990011',
    doctorInCharge: 'drh. Bagus Prasetyo',
    facilities: ['Hydrotherapy', 'Akupunktur Hewan', 'Radiologi Digital', 'Dental Scale'],
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2612,
    longitude: 106.9882,
    color: '#059669',
  },
  {
    id: 'spot-6',
    name: 'Kranji Pet Care & Grooming',
    tagline: 'Pemeriksaan Rutin & Salon Medis Satwa',
    distance: '2.1 km',
    eta: '7 mnt',
    hours: '09:00 - 20:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.6,
    totalReviews: 84,
    address: 'Jl. Jenderal Sudirman No. 45, Kranji',
    phone: '+6281344556677',
    doctorInCharge: 'drh. Anita Rahmawati',
    facilities: ['Vaksinasi Core', 'Sterilisasi Subsidized', 'Grooming Kutu', 'USG Abdomen'],
    image: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2289,
    longitude: 106.9781,
    color: '#2563EB',
  },
  {
    id: 'spot-7',
    name: 'Jatiwaringin Vet Center',
    tagline: 'Spesialis Onkologi & Bedah Jaringan Lunak',
    distance: '6.2 km',
    eta: '18 mnt',
    hours: '08:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 165,
    address: 'Jl. Raya Jatiwaringin No. 88, Pondok Gede',
    phone: '+6281277889900',
    doctorInCharge: 'drh. Rian Hidayat, M.Vet',
    facilities: ['Kemoterapi Hewan', 'Bedah Tumor', 'Endoskopi', 'Rawat Isolasi'],
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2734,
    longitude: 106.9124,
    color: '#7C3AED',
  },
  {
    id: 'spot-8',
    name: 'Pekayon Animal Health Sanctuary',
    tagline: 'Rehabilitasi Nutrisi & Penyakit Dalam',
    distance: '2.9 km',
    eta: '9 mnt',
    hours: '08:00 - 20:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.7,
    totalReviews: 92,
    address: 'Jl. Raya Pekayon No. 23, Bekasi Selatan',
    phone: '+6281388776655',
    doctorInCharge: 'drh. Claudia Santoso',
    facilities: ['Diet Khusus Ginjal', 'Tes Darah Lengkap', 'Microchipping', 'Vaksin Rabies'],
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2541,
    longitude: 106.9812,
    color: '#D97706',
  },
  {
    id: 'spot-9',
    name: 'Mustika Jaya Pet Wellness',
    tagline: 'Klinik Ramah Hewan & Layanan Homecare',
    distance: '7.8 km',
    eta: '22 mnt',
    hours: '09:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 120,
    address: 'Ruko Dukuh Zamrud Blok B No. 7, Mustika Jaya',
    phone: '+6281900112233',
    doctorInCharge: 'drh. Fajar Nugroho',
    facilities: ['Home Visit Vet', 'USG Kebuntingan', 'Scaling Gigi Anestesi', 'Pet Hotel'],
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2912,
    longitude: 107.0211,
    color: '#059669',
  },
  {
    id: 'spot-10',
    name: 'Cikarang Integrated Pet Hospital',
    tagline: 'Pusat Trauma & Bedah Ortopedi Industri',
    distance: '14.5 km',
    eta: '32 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 210,
    address: 'Jl. MH Thamrin Blok A2, Lippo Cikarang',
    phone: '+6281122334455',
    doctorInCharge: 'drh. Joko Priyono, Sp.B',
    facilities: ['CT-Scan Satwa', 'ICU Ventilator', 'Pinning Tulang', 'Ambulans 24 Jam'],
    image: 'https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?auto=format&fit=crop&w=600&q=80',
    latitude: -6.3214,
    longitude: 107.1356,
    color: '#2563EB',
  },

  // ── JAKARTA TIMUR & SELATAN (11 - 22) ──
  {
    id: 'spot-11',
    name: 'Duren Sawit Pet Hospital',
    tagline: 'Layanan Lengkap Mata (Oftalmologi) Hewan',
    distance: '5.8 km',
    eta: '16 mnt',
    hours: '08:00 - 22:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 185,
    address: 'Jl. Raden Inten II No. 40, Duren Sawit, Jakarta Timur',
    phone: '+6281233445566',
    doctorInCharge: 'drh. Sheila Novita, Sp.M',
    facilities: ['Operasi Katarak', 'Tonometri Mata', 'Rawat Inap Steril', 'USG Mata'],
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2312,
    longitude: 106.9245,
    color: '#7C3AED',
  },
  {
    id: 'spot-12',
    name: 'Rawamangun Animal Clinic',
    tagline: 'Klinik Spesialis Vaksinasi & Penyakit Menular',
    distance: '9.4 km',
    eta: '25 mnt',
    hours: '08:30 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 134,
    address: 'Jl. Balai Pustaka Timur No. 19, Rawamangun',
    phone: '+6281355667788',
    doctorInCharge: 'drh. Irfan Maulana',
    facilities: ['Isolasi Parvo & Distemper', 'Vaksin Feline', 'Lab PCR Hewan', 'USG Doppler'],
    image: 'https://images.unsplash.com/photo-1577741314755-048d8525d31e?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1956,
    longitude: 106.8892,
    color: '#D97706',
  },
  {
    id: 'spot-13',
    name: 'Tebet Veterinary Specialist',
    tagline: 'Kardiologi & Kebugaran Jantung Satwa',
    distance: '11.2 km',
    eta: '28 mnt',
    hours: '09:00 - 22:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 245,
    address: 'Jl. Tebet Barat Dalam Raya No. 33, Tebet',
    phone: '+6281211229988',
    doctorInCharge: 'drh. Alvin Pratama, M.Sc',
    facilities: ['Ekokardiografi (USG Jantung)', 'EKG Digital', 'Terapi Oksigen', 'Rawat Intensif'],
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2398,
    longitude: 106.8521,
    color: '#059669',
  },
  {
    id: 'spot-14',
    name: 'Kemang Animal Medical Hospital',
    tagline: 'Rumah Sakit Hewan Bertaraf Internasional',
    distance: '15.1 km',
    eta: '36 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 5.0,
    totalReviews: 450,
    address: 'Jl. Kemang Timur No. 88, Bangka, Jakarta Selatan',
    phone: '+6281199887766',
    doctorInCharge: 'drh. Katherine Sullivan / drh. Bambang S.',
    facilities: ['MRI Satwa', 'Bedah Syaraf (Neuro)', 'Bank Darah Anjing/Kucing', 'Ambulans 24H'],
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2691,
    longitude: 106.8189,
    color: '#2563EB',
  },
  {
    id: 'spot-15',
    name: 'Cilandak Pet Holistic Center',
    tagline: 'Perawatan Akupunktur & Herbal Alami',
    distance: '16.8 km',
    eta: '39 mnt',
    hours: '09:00 - 18:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 88,
    address: 'Jl. Cilandak Tengah No. 12, Cilandak Barat',
    phone: '+6281377881122',
    doctorInCharge: 'drh. Linda Kusuma, CVA',
    facilities: ['Akupunktur Elektrik', 'Herbal Therapy', 'Konsultasi Perilaku', 'Rawat Bebas Stres'],
    image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2945,
    longitude: 106.7994,
    color: '#7C3AED',
  },
  {
    id: 'spot-16',
    name: 'Pasar Minggu Modern Pet Clinic',
    tagline: 'Pemeriksaan USG Kandungan & Gigi',
    distance: '13.5 km',
    eta: '32 mnt',
    hours: '08:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.7,
    totalReviews: 102,
    address: 'Jl. Raya Ragunan No. 56, Pasar Minggu',
    phone: '+6281244332211',
    doctorInCharge: 'drh. Wahyu Triatmo',
    facilities: ['Dental Polishing', 'Inseminasi Buatan', 'Rawat Pasca Operasi', 'Vaksin 4-Cat'],
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2845,
    longitude: 106.8372,
    color: '#D97706',
  },
  {
    id: 'spot-17',
    name: 'Pondok Indah Canine & Feline Sanctuary',
    tagline: 'Layanan Bedah Plastik & Rekonstruksi',
    distance: '18.2 km',
    eta: '42 mnt',
    hours: '08:30 - 21:30 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 290,
    address: 'Metro Pondok Indah Blok TB-22, Kebayoran Lama',
    phone: '+6281188009911',
    doctorInCharge: 'drh. Daniel Siregar, Sp.B',
    facilities: ['Rekonstruksi Luka', 'Bedah Laparoskopi', 'Suite Rawat VIP', 'Grooming Show'],
    image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2712,
    longitude: 106.7824,
    color: '#059669',
  },
  {
    id: 'spot-18',
    name: 'Kalimalang Feline Specialist',
    tagline: 'Klinik Khusus Kucing Bebas Anjing',
    distance: '4.2 km',
    eta: '12 mnt',
    hours: '09:00 - 20:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.9,
    totalReviews: 175,
    address: 'Jl. Raya Kalimalang No. 7C, Duren Sawit',
    phone: '+6281299881144',
    doctorInCharge: 'drh. Nadia Safitri',
    facilities: ['Cat Only Ward', 'Feline Spay Lembut', 'Nebulizer Asma Kucing', 'Diet Khusus FLUTD'],
    image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2489,
    longitude: 106.9382,
    color: '#2563EB',
  },
  {
    id: 'spot-19',
    name: 'Cibubur Exotic & Wild Pet Care',
    tagline: 'Perawatan Musang, Sugar Glider & Kura-kura',
    distance: '10.5 km',
    eta: '24 mnt',
    hours: '10:00 - 19:30 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 114,
    address: 'Alternatif Cibubur KM 4 No. 15, Jatisampurna',
    phone: '+6285677889900',
    doctorInCharge: 'drh. Taufik Hidayat',
    facilities: ['Potong Paruh & Kuku Burung', 'Bedah Cangkang Kura', 'Pemeriksaan Feses Lab', 'Rawat Eksotik'],
    image: 'https://images.unsplash.com/photo-1596797882870-8c33deeac224?auto=format&fit=crop&w=600&q=80',
    latitude: -6.3689,
    longitude: 106.9278,
    color: '#7C3AED',
  },
  {
    id: 'spot-20',
    name: 'Ciracas Animal Emergency Hub',
    tagline: 'Pertolongan Pertama Keracunan & Trauma',
    distance: '8.7 km',
    eta: '20 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.7,
    totalReviews: 89,
    address: 'Jl. Raya Ciracas No. 28, Ciracas, Jakarta Timur',
    phone: '+6281266554433',
    doctorInCharge: 'drh. Doni Setiawan',
    facilities: ['Bilas Lambung Darurat', 'Transfusi Darah', 'Injeksi Antidot', 'Rawat Oksigen'],
    image: 'https://images.unsplash.com/photo-1583336663277-620dc19957e6?auto=format&fit=crop&w=600&q=80',
    latitude: -6.3245,
    longitude: 106.8791,
    color: '#D97706',
  },
  {
    id: 'spot-21',
    name: 'Bintaro Animal Medical Clinic',
    tagline: 'Layanan Endoskopi & Diagnostik Canggih',
    distance: '21.5 km',
    eta: '46 mnt',
    hours: '08:00 - 22:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 230,
    address: 'Bintaro Sektor 7 Blok B3 No. 1, Pesanggrahan',
    phone: '+6281311002233',
    doctorInCharge: 'drh. Marissa Hartono, Sp.D',
    facilities: ['Gastroskopi Hewan', 'Bedah Invasif Minimal', 'Lab Biokimia Darah', 'Steril Mikroskopik'],
    image: 'https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2812,
    longitude: 106.7289,
    color: '#059669',
  },
  {
    id: 'spot-22',
    name: 'Kuningan Central Pet Wellness',
    tagline: 'Vaksinasi Paspor & Sertifikat Perjalanan Internasional',
    distance: '13.1 km',
    eta: '30 mnt',
    hours: '09:00 - 20:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 140,
    address: 'Jl. Prof. DR. Satrio No. 51, Setiabudi, Jakarta Selatan',
    phone: '+6281288771199',
    doctorInCharge: 'drh. George Tanuwidjaja',
    facilities: ['Titer Antibodi Rabies', 'Sertifikasi Pet Travel', 'Microchip ISO Standard', 'Medical Check Up'],
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2234,
    longitude: 106.8256,
    color: '#2563EB',
  },

  // ── JAKARTA PUSAT, UTARA & BARAT (23 - 34) ──
  {
    id: 'spot-23',
    name: 'Menteng Heritage Animal Hospital',
    tagline: 'Perawatan Eksklusif Satwa Ras Murni',
    distance: '14.2 km',
    eta: '33 mnt',
    hours: '08:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 5.0,
    totalReviews: 380,
    address: 'Jl. Teuku Cik Ditiro No. 24, Menteng, Jakarta Pusat',
    phone: '+6281112223344',
    doctorInCharge: 'drh. Fransiska Utami, M.Biomed',
    facilities: ['Ruang Bedah Bertekanan Positif', 'USG Abdomen 4D', 'Hydro Spa Medis', 'Kamar VIP'],
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1989,
    longitude: 106.8412,
    color: '#7C3AED',
  },
  {
    id: 'spot-24',
    name: 'Kelapa Gading Pet Medical Center',
    tagline: 'Spesialis Dermatologi Alergi & Jamur Kulit',
    distance: '11.8 km',
    eta: '27 mnt',
    hours: '08:30 - 21:30 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.9,
    totalReviews: 265,
    address: 'Boulevard Raya Blok QA-03 No. 12, Kelapa Gading',
    phone: '+6281299334411',
    doctorInCharge: 'drh. William Surya, Sp.DV',
    facilities: ['Skin Scraping Lab', 'Terapi Sinar Jamur', 'Ozone Bath Therapy', 'Alergi Scratch Test'],
    image: 'https://images.unsplash.com/photo-1584467746872-9599d073b521?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1545,
    longitude: 106.9082,
    color: '#D97706',
  },
  {
    id: 'spot-25',
    name: 'Suntermall Veterinary Clinic',
    tagline: 'Klinik Ramah Anjing Ras Kecil & Senior Care',
    distance: '13.4 km',
    eta: '31 mnt',
    hours: '09:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 152,
    address: 'Jl. Danau Sunter Utara Blok M No. 8, Tanjung Priok',
    phone: '+6281388001122',
    doctorInCharge: 'drh. Evelyn Santika',
    facilities: ['Scaling Karang Gigi', 'Vaksin Puppy Core', 'Tes Glukosa Diabetes', 'Rawat Inap Hangat'],
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1398,
    longitude: 106.8682,
    color: '#059669',
  },
  {
    id: 'spot-26',
    name: 'PIK Animal Sanctuary & Hospital',
    tagline: 'Fasilitas Terlengkap Spesialisasi Bedah Saraf',
    distance: '24.1 km',
    eta: '45 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 5.0,
    totalReviews: 520,
    address: 'Pantai Indah Kapuk Boulevard No. 88, Penjaringan',
    phone: '+6281177665544',
    doctorInCharge: 'drh. Kenji Takahashi / drh. Maria V.',
    facilities: ['MRI 1.5 Tesla', 'ICU Isolasi Negatif', 'Ambulans Darurat VIP', 'Blood Bank 24H'],
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1112,
    longitude: 106.7456,
    color: '#2563EB',
  },
  {
    id: 'spot-27',
    name: 'Puri Indah Pet Care',
    tagline: 'Spesialis Bedah Rekonstruksi & Sterilisasi Pro',
    distance: '21.8 km',
    eta: '42 mnt',
    hours: '08:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 215,
    address: 'Jl. Puri Indah Raya Blok A3 No. 5, Kembangan',
    phone: '+6281233221188',
    doctorInCharge: 'drh. Antonius Prabowo, Sp.B',
    facilities: ['Steril Sayatan Mini', 'Kauter Elektrik Bedah', 'Radiologi Digital HD', 'Penitipan Medis'],
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1878,
    longitude: 106.7345,
    color: '#7C3AED',
  },
  {
    id: 'spot-28',
    name: 'Tanjung Duren Feline & Canine Clinic',
    tagline: 'Perawatan Rawat Inap Ber-AC & Terpantau CCTV',
    distance: '18.6 km',
    eta: '38 mnt',
    hours: '08:30 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.7,
    totalReviews: 130,
    address: 'Jl. Tanjung Duren Barat No. 14, Grogol Petamburan',
    phone: '+6281366551100',
    doctorInCharge: 'drh. Cindy Clarissa',
    facilities: ['CCTV Live untuk Owner', 'Isolasi Flu Kucing', 'Vaksin Komplit', 'Nebulizer'],
    image: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1756,
    longitude: 106.7812,
    color: '#D97706',
  },
  {
    id: 'spot-29',
    name: 'Kebon Jeruk Animal Dental Care',
    tagline: 'Pusat Kesehatan Gigi, Karang & Ekstraksi Hewan',
    distance: '19.4 km',
    eta: '40 mnt',
    hours: '09:00 - 20:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 98,
    address: 'Jl. Panjang No. 33, Kebon Jeruk, Jakarta Barat',
    phone: '+6281277112233',
    doctorInCharge: 'drh. Robert Simanjuntak',
    facilities: ['Pencabutan Gigi Anestesi Gas', 'Dental X-Ray', 'Perawatan Gusi Radang', 'Diet Plak'],
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1912,
    longitude: 106.7689,
    color: '#059669',
  },
  {
    id: 'spot-30',
    name: 'Pluit Exotic & Marine Fauna Clinic',
    tagline: 'Perawatan Ikan Hias, Amfibi & Kura Air Tawar',
    distance: '20.1 km',
    eta: '41 mnt',
    hours: '10:00 - 18:30 WIB',
    isOpen: false,
    isEmergency24h: false,
    rating: 4.6,
    totalReviews: 62,
    address: 'Jl. Pluit Putra Raya No. 19, Penjaringan',
    phone: '+6285899001122',
    doctorInCharge: 'drh. Agus Setyawan, M.Si',
    facilities: ['Kualitas Air Lab', 'Bedah Ikan Bius Khusus', 'Karantina Akuatik', 'Parasitologi Feses'],
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1245,
    longitude: 106.7924,
    color: '#2563EB',
  },
  {
    id: 'spot-31',
    name: 'Cempaka Putih Vet Wellness',
    tagline: 'Layanan Vaksinasi Massal & Program Steril',
    distance: '11.5 km',
    eta: '26 mnt',
    hours: '08:00 - 20:30 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 145,
    address: 'Jl. Cempaka Putih Tengah No. 22, Jakarta Pusat',
    phone: '+6281244558899',
    doctorInCharge: 'drh. Tri Wahyuni',
    facilities: ['Steril Jantan/Betina Cepat', 'Vaksin Rabies Resmi', 'Pembersihan Telinga Jamur', 'Rawat Harian'],
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1798,
    longitude: 106.8672,
    color: '#7C3AED',
  },
  {
    id: 'spot-32',
    name: 'Kemayoran Animal Emergency Clinic',
    tagline: 'Pemberian Terapi Oksigen & Resusitasi Jantung',
    distance: '13.8 km',
    eta: '30 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.8,
    totalReviews: 180,
    address: 'Jl. Benyamin Sueb Blok D5, Kemayoran',
    phone: '+6281188994455',
    doctorInCharge: 'drh. Ilham Alamsyah',
    facilities: ['Defibrilator Hewan', 'Inkubator Neonatal', 'Infus Pump Presisi', 'Ruang Oksigen ICU'],
    image: 'https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1512,
    longitude: 106.8456,
    color: '#D97706',
  },
  {
    id: 'spot-33',
    name: 'Grogol Pet Health Service',
    tagline: 'Perawatan Kulit Scabies & Penyakit Ginjal',
    distance: '17.2 km',
    eta: '36 mnt',
    hours: '08:30 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.7,
    totalReviews: 110,
    address: 'Jl. Dr. Susilo Raya No. 40, Grogol',
    phone: '+6281255443322',
    doctorInCharge: 'drh. Ratna Juwita',
    facilities: ['Injeksi Ivermectin Scabies', 'Tes Fungsi Ginjal (Creatinine)', 'Infus Subkutan', 'Obat Cacing'],
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1645,
    longitude: 106.7912,
    color: '#059669',
  },
  {
    id: 'spot-34',
    name: 'Ancol Marine & Aviary Specialist',
    tagline: 'Konsultasi Satwa Langka & Unggas Parrot',
    distance: '16.5 km',
    eta: '34 mnt',
    hours: '09:30 - 18:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.9,
    totalReviews: 90,
    address: 'Kawasan Lodan Raya No. 10, Pademangan',
    phone: '+6281377665500',
    doctorInCharge: 'drh. Bramantyo Kusuma',
    facilities: ['DNA Sexing Burung', 'Pemberian Vitamin Paruh Bengkok', 'Operasi Tembolok', 'Rontgen Unggas'],
    image: 'https://images.unsplash.com/photo-1577741314755-048d8525d31e?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1289,
    longitude: 106.8324,
    color: '#2563EB',
  },

  // ── DEPOK & BOGOR (35 - 42) ──
  {
    id: 'spot-35',
    name: 'Margonda Animal Medical Center',
    tagline: 'Layanan Rujukan Lab Darah Lengkap & USG',
    distance: '18.4 km',
    eta: '38 mnt',
    hours: '08:00 - 22:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 240,
    address: 'Jl. Margonda Raya No. 240, Beji, Depok',
    phone: '+6281299882211',
    doctorInCharge: 'drh. Dian Permatasari, M.Si',
    facilities: ['Automated Blood Analyzer', 'USG Warna 3D', 'Ruang Rawat Inap Kucing', 'Sterilisasi Gas'],
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=600&q=80',
    latitude: -6.3789,
    longitude: 106.8321,
    color: '#7C3AED',
  },
  {
    id: 'spot-36',
    name: 'Cinere Pet Healthcare',
    tagline: 'Spesialis Fisioterapi Otot & Sendi Pincang',
    distance: '20.2 km',
    eta: '41 mnt',
    hours: '08:30 - 20:30 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 135,
    address: 'Jl. Cinere Raya Blok M No. 18, Cinere, Depok',
    phone: '+6281311445566',
    doctorInCharge: 'drh. Randy Gunawan',
    facilities: ['Laser Therapy Sendi', 'Terapi Jalan Air', 'Injeksi Glukosamin', 'Radiologi Ortopedi'],
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80',
    latitude: -6.3289,
    longitude: 106.7845,
    color: '#D97706',
  },
  {
    id: 'spot-37',
    name: 'Sawangan Animal Clinic',
    tagline: 'Klinik Sterilisasi & Vaksinasi Komunitas',
    distance: '23.5 km',
    eta: '46 mnt',
    hours: '09:00 - 20:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.7,
    totalReviews: 94,
    address: 'Jl. Raya Sawangan No. 89, Pancoran Mas, Depok',
    phone: '+6285711335577',
    doctorInCharge: 'drh. Fitri Handayani',
    facilities: ['Program TNR Kucing Liar', 'Vaksinasi Terjangkau', 'Obat Tetes Kutu', 'Pembersihan Luka'],
    image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=600&q=80',
    latitude: -6.3989,
    longitude: 106.7912,
    color: '#059669',
  },
  {
    id: 'spot-38',
    name: 'Pajajaran Animal Hospital Bogor',
    tagline: 'Rumah Sakit Pendidikan & Rujukan Jawa Barat',
    distance: '38.2 km',
    eta: '58 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 5.0,
    totalReviews: 480,
    address: 'Jl. Pajajaran No. 102, Bogor Tengah, Kota Bogor',
    phone: '+6281122339900',
    doctorInCharge: 'Prof. drh. Gunawan Wibisono, Ph.D',
    facilities: ['Bedah Toraks & Abdomen', 'Laboratorium Patologi', 'Isolasi Virus Parvo', 'Bank Darah Lengkap'],
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80',
    latitude: -6.5912,
    longitude: 106.8089,
    color: '#2563EB',
  },
  {
    id: 'spot-39',
    name: 'Sentul City Pet Wellness & Spa',
    tagline: 'Perawatan Holistik di Kawasan Hijau Sejuk',
    distance: '32.1 km',
    eta: '48 mnt',
    hours: '09:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.9,
    totalReviews: 160,
    address: 'Ruko Sentul Boulevard Blok B No. 9, Sentul City',
    phone: '+6281233998877',
    doctorInCharge: 'drh. Nathalia Wijaya',
    facilities: ['Aromaterapi Anti-Stres', 'Medical Check Lengkap', 'Rawat Inap Taman Luas', 'Vaksin Puppy/Kitten'],
    image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=600&q=80',
    latitude: -6.5512,
    longitude: 106.8712,
    color: '#7C3AED',
  },
  {
    id: 'spot-40',
    name: 'Cibinong Veterinary Clinic',
    tagline: 'Pertolongan Distokia Kelahiran & Caesar',
    distance: '25.6 km',
    eta: '42 mnt',
    hours: '08:00 - 22:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.8,
    totalReviews: 125,
    address: 'Jl. Raya Jakarta-Bogor KM 44, Cibinong',
    phone: '+6281388119900',
    doctorInCharge: 'drh. Asep Saepudin',
    facilities: ['Operasi Caesar Anjing/Kucing', 'Inkubator Bayi Satwa', 'USG Kebuntingan', 'Suntik Hormon'],
    image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80',
    latitude: -6.4812,
    longitude: 106.8524,
    color: '#D97706',
  },
  {
    id: 'spot-41',
    name: 'Yasmin Animal Care Bogor',
    tagline: 'Klinik Spesialis Vaksinasi & Grooming Kutu',
    distance: '36.8 km',
    eta: '54 mnt',
    hours: '08:30 - 20:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.7,
    totalReviews: 88,
    address: 'Ruko Taman Yasmin Sektor 6 No. 12, Bogor Barat',
    phone: '+6285699112233',
    doctorInCharge: 'drh. Nurul Hidayati',
    facilities: ['Dipping Jamur', 'Steril Kucing Domestik', 'Pembersihan Karang Gigi', 'Rawat Isolasi'],
    image: 'https://images.unsplash.com/photo-1596797882870-8c33deeac224?auto=format&fit=crop&w=600&q=80',
    latitude: -6.5612,
    longitude: 106.7712,
    color: '#059669',
  },
  {
    id: 'spot-42',
    name: 'Gunung Putri Emergency Vet Hub',
    tagline: 'Pertolongan Gigitan Ular & Trauma KLL',
    distance: '20.5 km',
    eta: '37 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.8,
    totalReviews: 110,
    address: 'Jl. Raya Gunung Putri No. 55, Bogor',
    phone: '+6281244001199',
    doctorInCharge: 'drh. Budi Setiadi',
    facilities: ['Serum Anti Bisa Ular', 'Jahit Luka Robek Trauma', 'Infus Koloid Darurat', 'Radiologi X-Ray'],
    image: 'https://images.unsplash.com/photo-1583336663277-620dc19957e6?auto=format&fit=crop&w=600&q=80',
    latitude: -6.4412,
    longitude: 106.9112,
    color: '#2563EB',
  },

  // ── TANGERANG & TANGERANG SELATAN (43 - 50) ──
  {
    id: 'spot-43',
    name: 'BSD City Animal Medical Hospital',
    tagline: 'Pusat Onkologi & Bedah Jantung Satwa',
    distance: '28.4 km',
    eta: '49 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 5.0,
    totalReviews: 410,
    address: 'Greenwich Park Boulevard No. 1, BSD City, Tangerang',
    phone: '+6281199003322',
    doctorInCharge: 'drh. Jonathan Tanuwidjaja, Sp.B',
    facilities: ['Kemoterapi & Bedah Kanker', 'ICU Ventilator', 'CT-Scan 64 Slice', 'Ambulans Hewan 24 Jam'],
    image: 'https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=600&q=80',
    latitude: -6.3012,
    longitude: 106.6521,
    color: '#7C3AED',
  },
  {
    id: 'spot-44',
    name: 'Gading Serpong Pet Wellness Clinic',
    tagline: 'Spesialis Dermatologi & Terapi Alergi Bulu',
    distance: '27.1 km',
    eta: '47 mnt',
    hours: '08:30 - 21:30 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.9,
    totalReviews: 280,
    address: 'Ruko Boulevard Gading Serpong Blok AA No. 12',
    phone: '+6281288441100',
    doctorInCharge: 'drh. Jessica Hartanto, Sp.DV',
    facilities: ['Laser Jamur Kulit', 'Diet Khusus Hypoallergenic', 'Ozone Spa Medis', 'Vaksin Komplit'],
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2412,
    longitude: 106.6289,
    color: '#D97706',
  },
  {
    id: 'spot-45',
    name: 'Alam Sutera Canine & Feline Sanctuary',
    tagline: 'Perawatan Geriatri Hewan Lanjut Usia',
    distance: '25.8 km',
    eta: '44 mnt',
    hours: '08:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 195,
    address: 'Jl. Jalur Sutera Barat Blok 15D No. 8, Alam Sutera',
    phone: '+6281311994433',
    doctorInCharge: 'drh. Michael Wicaksono',
    facilities: ['Akupunktur Radang Sendi', 'Tes Darah Geriatri', 'Suplemen Otak Senior', 'Rawat Hangat VIP'],
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2289,
    longitude: 106.6541,
    color: '#059669',
  },
  {
    id: 'spot-46',
    name: 'Bintaro Sektor 9 Animal Health',
    tagline: 'Spesialis Mata Katarak & Glaukoma Hewan',
    distance: '23.2 km',
    eta: '42 mnt',
    hours: '08:30 - 22:00 WIB',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.8,
    totalReviews: 178,
    address: 'Bintaro Sektor 9 Blok H No. 20, Pondok Aren, Tangsel',
    phone: '+6281277661100',
    doctorInCharge: 'drh. Stella Paramita, Sp.M',
    facilities: ['Operasi Lensa Mata', 'Fluorescein Corneal Test', 'USG Mata', 'Rawat Pasca Bedah'],
    image: 'https://images.unsplash.com/photo-1584467746872-9599d073b521?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2891,
    longitude: 106.7112,
    color: '#2563EB',
  },
  {
    id: 'spot-47',
    name: 'Karawaci Integrated Veterinary Clinic',
    tagline: 'Perawatan Rawat Inap Berstandar ISO',
    distance: '30.5 km',
    eta: '52 mnt',
    hours: '09:00 - 21:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 140,
    address: 'Boulevard Palem Raya No. 45, Lippo Karawaci',
    phone: '+6281355001188',
    doctorInCharge: 'drh. Andreas Budiman',
    facilities: ['Isolasi Tekanan Udara Khusus', 'Radiologi Digital', 'Vaksin Rabies & Feline', 'Dental Scale'],
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    latitude: -6.2189,
    longitude: 106.6012,
    color: '#7C3AED',
  },
  {
    id: 'spot-48',
    name: 'Pamulang Pet Medical Hub',
    tagline: 'Klinik Ramah Kantong & Program Steril Rutin',
    distance: '24.6 km',
    eta: '43 mnt',
    hours: '08:00 - 20:30 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.7,
    totalReviews: 115,
    address: 'Jl. Surya Kencana No. 30, Pamulang Barat, Tangsel',
    phone: '+6285744119922',
    doctorInCharge: 'drh. Rizky Kurniawan',
    facilities: ['Steril Kucing Jantan/Betina', 'Pengobatan Jamur Ringworm', 'Vaksinasi Rabies', 'Nebulizer'],
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=600&q=80',
    latitude: -6.3456,
    longitude: 106.7389,
    color: '#D97706',
  },
  {
    id: 'spot-49',
    name: 'Ciputat Feline & Exotic Sanctuary',
    tagline: 'Klinik Spesialis Kelinci, Hamster & Kucing Ras',
    distance: '21.4 km',
    eta: '39 mnt',
    hours: '09:00 - 20:00 WIB',
    isOpen: true,
    isEmergency24h: false,
    rating: 4.8,
    totalReviews: 108,
    address: 'Jl. Ir. H. Juanda No. 77, Ciputat Timur',
    phone: '+6281233004455',
    doctorInCharge: 'drh. Nadia Oktaviani',
    facilities: ['Dental Bur Kelinci', 'Pemeriksaan Parasit Feses', 'Vaksinasi Khusus', 'Rawat Tenang Bebas Anjing'],
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80',
    latitude: -6.3112,
    longitude: 106.7589,
    color: '#059669',
  },
  {
    id: 'spot-50',
    name: 'Bandara Soetta Quarantine & Vet Center',
    tagline: 'Pemeriksaan Kesehatan Karantina & Ekspor/Impor Hewan',
    distance: '29.8 km',
    eta: '50 mnt',
    hours: 'Buka 24 Jam Nonstop',
    isOpen: true,
    isEmergency24h: true,
    rating: 4.9,
    totalReviews: 220,
    address: 'Kawasan Kargo Bandara Soekarno-Hatta Blok C, Tangerang',
    phone: '+6281144009988',
    doctorInCharge: 'drh. Haryono Saputra, M.Vet',
    facilities: ['Sertifikasi Surat Bebas Rabies (SKKH)', 'Uji Serologis Impor', 'Karantina Hewan Satwa', 'Microchip Reader'],
    image: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=600&q=80',
    latitude: -6.1256,
    longitude: 106.6556,
    color: '#2563EB',
  },
];


function generateLeafletHTML(spots: VetSpot[], userLoc: typeof USER_LOCATION, activeId: string) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body, html, #map { width: 100%; height: 100%; background: #f1f5f9; overflow: hidden; }
    .leaflet-control-attribution { display: none !important; }
    
    /* Marker Foto Klinik */
    .photo-marker-icon {
      background: transparent;
      border: none;
    }
    .photo-pin-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .photo-pin-wrap.active {
      transform: scale(1.35) translateY(-8px);
      z-index: 9999 !important;
    }
    .photo-avatar-box {
      width: 44px;
      height: 44px;
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 4px 14px rgba(0,0,0,0.35);
      border: 3px solid #ffffff;
      background: #ffffff;
      position: relative;
    }
    .photo-avatar-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .photo-pin-arrow {
      width: 0;
      height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      margin-top: -2px;
    }

    /* Radar Lokasi User */
    .user-beacon {
      position: relative;
      width: 24px;
      height: 24px;
    }
    .user-dot {
      width: 14px;
      height: 14px;
      background: #2563eb;
      border: 2.5px solid #ffffff;
      border-radius: 50%;
      position: absolute;
      top: 5px;
      left: 5px;
      box-shadow: 0 2px 8px rgba(37,99,235,0.6);
      z-index: 2;
    }
    .user-pulse {
      width: 24px;
      height: 24px;
      background: rgba(37, 99, 235, 0.35);
      border-radius: 50%;
      animation: pulse 2s infinite ease-out;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
    }
    @keyframes pulse {
      0% { transform: scale(0.6); opacity: 1; }
      100% { transform: scale(2.2); opacity: 0; }
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    const spots = ${JSON.stringify(spots)};
    const userLoc = ${JSON.stringify(userLoc)};
    let activeId = '${activeId}';
    const markers = {};

    const map = L.map('map', {
      zoomControl: false,
      attributionControl: false
    }).setView([spots[0].latitude, spots[0].longitude], 14.5);

    // Menggunakan OSM Standard Tile (Tanpa Watermark / 100% Bebas Key)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    // Marker Lokasi Saya
    const userIcon = L.divIcon({
      className: 'photo-marker-icon',
      html: '<div class="user-beacon"><div class="user-pulse"></div><div class="user-dot"></div></div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    L.marker([userLoc.latitude, userLoc.longitude], { icon: userIcon, zIndexOffset: 1000 }).addTo(map);

    // Marker Foto Masing-masing Klinik
    spots.forEach(spot => {
      const isSelected = spot.id === activeId;
      const html = \`
        <div class="photo-pin-wrap \${isSelected ? 'active' : ''}" id="wrap-\${spot.id}">
          <div class="photo-avatar-box" style="border-color: \${spot.color};">
            <img src="\${spot.image}" alt="\${spot.name}" />
          </div>
          <div class="photo-pin-arrow" style="border-top: 7px solid \${spot.color};"></div>
        </div>
      \`;

      const customIcon = L.divIcon({
        className: 'photo-marker-icon',
        html: html,
        iconSize: [44, 52],
        iconAnchor: [22, 50]
      });

      const marker = L.marker([spot.latitude, spot.longitude], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'MARKER_CLICK', spotId: spot.id }));
      });

      markers[spot.id] = marker;
    });

    window.flyToSpot = function(lat, lng, id) {
      activeId = id;
      Object.keys(markers).forEach(k => {
        const el = document.getElementById('wrap-' + k);
        if (el) {
          if (k === id) {
            el.classList.add('active');
          } else {
            el.classList.remove('active');
          }
        }
      });
      map.flyTo([lat, lng], 15.5, {
        animate: true,
        duration: 0.7
      });
    };

    window.centerToUser = function() {
      map.flyTo([userLoc.latitude, userLoc.longitude], 15, { animate: true, duration: 0.7 });
    };
  </script>
</body>
</html>
  `;
}

export default function VetMapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpotId, setSelectedSpotId] = useState<string>(VET_SPOTS[0].id);

  const webViewRef = useRef<WebView>(null);
  const flatListRef = useRef<FlatList>(null);
  const isUserScrollingRef = useRef(false);

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');

  const filteredSpots = useMemo(() => {
    return VET_SPOTS.filter(
      (s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.facilities.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  const mapHtml = useMemo(
    () => generateLeafletHTML(VET_SPOTS, USER_LOCATION, selectedSpotId),
    []
  );

  // Fungsi Zoom & Fokus ke Pin Klinik
  const triggerMapFocus = useCallback((spot: VetSpot) => {
    webViewRef.current?.injectJavaScript(
      `window.flyToSpot(${spot.latitude}, ${spot.longitude}, '${spot.id}'); true;`
    );
  }, []);

  // Handler saat kartu diklik
  const handleSelectSpot = (spot: VetSpot, index: number) => {
    Haptics.selectionAsync();
    setSelectedSpotId(spot.id);
    triggerMapFocus(spot);

    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0.5,
    });
  };

  // Auto-Zoom saat Swipe Carousel (Syarat 1)
  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0 && viewableItems[0].item) {
      const currentSpot = viewableItems[0].item as VetSpot;
      if (currentSpot.id !== selectedSpotId) {
        setSelectedSpotId(currentSpot.id);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        triggerMapFocus(currentSpot);
      }
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 60,
  }).current;

  // Interaksi dari Marker Web ke Mobile
  const handleWebViewMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'MARKER_CLICK') {
        const index = filteredSpots.findIndex((s) => s.id === data.spotId);
        if (index !== -1) {
          handleSelectSpot(filteredSpots[index], index);
        }
      }
    } catch {
      // ignore
    }
  };

  const handleCall = (spot: VetSpot) => {
    Linking.openURL(`tel:${spot.phone}`);
  };

  const handleBook = (spot: VetSpot) => {
    showAlert({
      type: 'info',
      title: 'RESERVASI DOKTER HEWAN',
      message: `Buat jadwal konsultasi & pemeriksaan dengan ${spot.doctorInCharge} di ${spot.name}?`,
      buttons: [
        { text: 'Batal', variant: 'cancel', onPress: hideAlert },
        {
          text: 'Konfirmasi',
          variant: 'primary',
          onPress: () => {
            hideAlert();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            showAlert({
              type: 'success',
              title: 'JADWAL DITERIMA',
              message: `Antrean pemeriksaan di ${spot.name} berhasil dibuat. Kami telah mengirim konfirmasi via WhatsApp.`,
              buttons: [{ text: 'Selesai', variant: 'primary', onPress: hideAlert }],
            });
          },
        },
      ],
    });
  };

  return (
    <View style={styles.container}>
      {/* ── 1. LEAFLET OSM CLEAN MAP CANVAS ── */}
      <WebView
        ref={webViewRef}
        style={styles.map}
        originWhitelist={['*']}
        source={{ html: mapHtml }}
        onMessage={handleWebViewMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />

      {/* ── 2. FLOATING TOP HEADER & SEARCH ── */}
      <SafeAreaView edges={['top']} style={styles.topOverlay} pointerEvents="box-none">
        <View style={styles.searchHeaderWrapper}>
          <View style={styles.titleRow}>
            <Pressable
              onPress={() => {
                Haptics.selectionAsync();
                router.back();
              }}
              style={[styles.backButton, { backgroundColor: cardBg, borderColor: borderDefault }]}
              hitSlop={10}
            >
              <Ionicons name="arrow-back" size={18} color={textColor} />
            </Pressable>
            <View>
              <Text style={[styles.pageTitle, { color: textColor }]}>Cari Klinik & Vet</Text>
              <View style={styles.myLocationBadge}>
                <View style={styles.greenLiveDot} />
                <Text style={[styles.myLocationText, { color: textSecondary }]}>
                  {USER_LOCATION.label}
                </Text>
              </View>
            </View>
          </View>

          <View style={[styles.searchBar, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <TextInput
              style={[styles.searchInput, { color: textColor }]}
              placeholder="Cari klinik, fasilitas (USG, IGD), dokter..."
              placeholderTextColor={textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 ? (
              <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
                <Ionicons name="close-circle" size={18} color={textSecondary} />
              </Pressable>
            ) : (
              <Ionicons name="search" size={18} color={textSecondary} />
            )}
          </View>
        </View>

        {/* FAB Re-center Lokasi Saya */}
        <Pressable
          style={[styles.myLocationFab, { backgroundColor: cardBg, borderColor: borderDefault }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            webViewRef.current?.injectJavaScript(`window.centerToUser(); true;`);
          }}
          hitSlop={8}
        >
          <Ionicons name="navigate" size={18} color="#2563EB" />
        </Pressable>
      </SafeAreaView>

      {/* ── 3. BOTTOM CAROUSEL DETAIL CARDS KOMPREHENSIF ── */}
      <View style={[styles.bottomCarouselWrap, { paddingBottom: insets.bottom + 14 }]}>
        <FlatList
          ref={flatListRef}
          data={filteredSpots}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + CARD_SPACING}
          decelerationRate="fast"
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          contentContainerStyle={styles.carouselContent}
          getItemLayout={(_, index) => ({
            length: CARD_WIDTH + CARD_SPACING,
            offset: (CARD_WIDTH + CARD_SPACING) * index,
            index,
          })}
          renderItem={({ item, index }) => {
            const isSelected = item.id === selectedSpotId;

            return (
              <Pressable
                onPress={() => handleSelectSpot(item, index)}
                style={[
                  styles.spotCard,
                  { backgroundColor: cardBg, borderColor: isSelected ? item.color : borderDefault },
                  isSelected && styles.spotCardActive,
                ]}
              >
                {/* Header Gambar & Badge Status */}
                <View style={styles.cardImageContainer}>
                  <Image source={{ uri: item.image }} style={styles.cardImage} />
                  
                  {/* Badge Buka / Tutup */}
                  <View style={[styles.statusBadge, { backgroundColor: item.isOpen ? '#059669' : '#DC2626' }]}>
                    <Text style={styles.statusBadgeText}>
                      {item.isOpen ? 'Buka Sekarang' : 'Tutup'}
                    </Text>
                  </View>

                  {/* Badge 24H Emergency */}
                  {item.isEmergency24h && (
                    <View style={styles.emergencyBadge}>
                      <MaterialCommunityIcons name="ambulance" size={12} color="#FFFFFF" />
                      <Text style={styles.emergencyText}>IGD 24 Jam</Text>
                    </View>
                  )}

                  {/* Distance & ETA Pill */}
                  <View style={styles.etaPill}>
                    <Ionicons name="car" size={11} color="#FFFFFF" />
                    <Text style={styles.etaPillText}>{item.distance} • {item.eta}</Text>
                  </View>
                </View>

                {/* Detail Klinik */}
                <View style={styles.cardInfo}>
                  <View style={styles.cardTitleRow}>
                    <Text style={[styles.spotName, { color: textColor }]} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <View style={styles.ratingBox}>
                      <Ionicons name="star" size={13} color="#EAB308" />
                      <Text style={[styles.ratingText, { color: textColor }]}>
                        {item.rating.toFixed(1)}
                      </Text>
                      <Text style={[styles.reviewsCount, { color: textSecondary }]}>
                        ({item.totalReviews})
                      </Text>
                    </View>
                  </View>

                  <Text style={[styles.doctorText, { color: item.color }]} numberOfLines={1}>
                    👨‍⚕️ {item.doctorInCharge}
                  </Text>

                  <Text style={[styles.addressText, { color: textSecondary }]} numberOfLines={1}>
                    📍 {item.address}
                  </Text>

                  {/* Facility Tags */}
                  <View style={styles.tagsRow}>
                    {item.facilities.slice(0, 3).map((facility, fIdx) => (
                      <View key={fIdx} style={[styles.tagPill, { backgroundColor: `${item.color}15` }]}>
                        <Text style={[styles.tagText, { color: item.color }]}>{facility}</Text>
                      </View>
                    ))}
                  </View>

                  {/* Action Buttons */}
                  <View style={styles.actionRow}>
                    <Pressable
                      onPress={() => handleCall(item)}
                      style={[styles.callBtn, { borderColor: borderDefault }]}
                    >
                      <Ionicons name="call-outline" size={15} color={textColor} />
                      <Text style={[styles.callBtnText, { color: textColor }]}>Hubungi</Text>
                    </Pressable>

                    <Pressable
                      onPress={() => handleBook(item)}
                      style={[styles.bookBtn, { backgroundColor: item.color }]}
                    >
                      <Text style={styles.bookBtnText}>Buat Janji</Text>
                      <Ionicons name="chevron-forward" size={13} color="#FFFFFF" />
                    </Pressable>
                  </View>
                </View>
              </Pressable>
            );
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    zIndex: 20,
  },
  searchHeaderWrapper: {
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 17,
    letterSpacing: -0.3,
  },
  myLocationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  greenLiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  myLocationText: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 46,
    borderRadius: 14,
    borderWidth: 1.2,
    paddingHorizontal: 14,
    gap: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  searchInput: {
    flex: 1,
    fontFamily: THEME.font.medium,
    fontSize: 13,
  },
  myLocationFab: {
    position: 'absolute',
    right: 16,
    bottom: -54,
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  bottomCarouselWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },
  carouselContent: {
    paddingHorizontal: 16,
    gap: CARD_SPACING,
  },
  spotCard: {
    width: CARD_WIDTH,
    borderRadius: 20,
    borderWidth: 1.4,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.14,
        shadowRadius: 14,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  spotCardActive: {
    borderWidth: 2.2,
  },
  cardImageContainer: {
    width: '100%',
    height: 108,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E2E8F0',
  },
  statusBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  statusBadgeText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
    letterSpacing: 0.2,
  },
  emergencyBadge: {
    position: 'absolute',
    top: 10,
    left: 96,
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  emergencyText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
  },
  etaPill: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.82)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  etaPillText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  cardInfo: {
    padding: 12,
    gap: 5,
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spotName: {
    fontFamily: THEME.font.bold,
    fontSize: 14.5,
    letterSpacing: -0.2,
    flex: 1,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
  reviewsCount: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  doctorText: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
  addressText: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginVertical: 3,
  },
  tagPill: {
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 5,
  },
  tagText: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 9,
    borderWidth: 1.2,
  },
  callBtnText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  bookBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: 9,
  },
  bookBtnText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
});
