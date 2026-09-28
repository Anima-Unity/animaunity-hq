import React from 'react';
import { ShieldCheck, HeartHandshake, QrCode, Share2 } from 'lucide-react';

interface Chapter01Props {
  features?: any;
  chapterWord: string;
  isId: boolean;
}

export function Chapter01Ecosystem({ chapterWord, isId }: Chapter01Props) {
  const pillars = [
    {
      title: 'Identity',
      desc: isId ? 'Setiap hewan mendapatkan identitas unik dan rekam digital.' : 'Every pet gets a unique identity and a digital record.',
      icon: QrCode,
    },
    {
      title: 'Relationships',
      desc: isId ? 'Membangun ikatan abadi antara hewan, manusia, dan komunitas.' : 'Build lasting bonds between animals, people and communities.',
      icon: HeartHandshake,
    },
    {
      title: 'Health',
      desc: isId ? 'Lacak rekam medis, janji temu, dan riwayat kesehatan.' : 'Track medical records, appointments and wellness history.',
      icon: ShieldCheck,
    },
    {
      title: 'Integration',
      desc: isId ? 'Konektivitas fisik-digital berbasis QR untuk masa depan yang lebih aman.' : 'QR-based physical-digital connectivity for a safer future.',
      icon: Share2,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
          WHY ANIMA UNITY • {chapterWord.toUpperCase()} 01 / 03
        </span>
        <h2 className="mt-4 font-handwriting text-4xl sm:text-5xl font-bold text-emerald-950">
          One Ecosystem, Many Ways to Make an Impact.
        </h2>
        <p className="mt-2 text-neutral-600 max-w-xl">
          {isId
            ? 'Dari identitas hewan hingga adopsi, perawatan kesehatan, komunitas, dan lainnya — semua terhubung di satu tempat.'
            : 'From pet identity to adoption, healthcare, community and more — all connected in one place.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <div key={i} className="rounded-2xl border border-emerald-100 bg-emerald-50/30 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="h-10 w-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{p.title}</h3>
                <p className="text-sm text-neutral-600">{p.desc}</p>
              </div>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-emerald-700 hover:underline cursor-pointer">
                Learn More →
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
