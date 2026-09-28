import React from 'react';
import { PawPrint, Home, Stethoscope, HeartHandshake, Gift, Building } from 'lucide-react';

interface Chapter03Props {
  chapterWord: string;
  isId: boolean;
}

export function Chapter03Community({ chapterWord, isId }: Chapter03Props) {
  const roles = [
    { label: isId ? 'Pemilik & Adopter' : 'Pet Owner & Adopter', icon: PawPrint },
    { label: isId ? 'Shelter & Penyelamat' : 'Shelters & Rescues', icon: Home },
    { label: isId ? 'Layanan Medis / Vet' : 'Veterinary Care', icon: Stethoscope },
    { label: isId ? 'Relawan' : 'Volunteers', icon: HeartHandshake },
    { label: isId ? 'Donatur' : 'Donors', icon: Gift },
    { label: isId ? 'Mitra Strategis' : 'Partners', icon: Building },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
          COMMUNITY • {chapterWord.toUpperCase()} 03 / 03
        </span>
        <h2 className="mt-4 font-sans text-3xl sm:text-4xl font-bold text-neutral-900">
          More Than a Platform. It&apos;s a Community.
        </h2>
        <p className="mt-2 text-neutral-600 max-w-2xl mx-auto">
          {isId
            ? 'Terhubung dengan sesama pecinta hewan, shelter, dokter hewan, dan organisasi yang bekerja untuk dunia yang lebih ramah.'
            : 'Connect with fellow animal lovers, shelters, veterinarians and organizations working for a kinder world.'}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {roles.map((r, i) => {
          const Icon = r.icon;
          return (
            <div key={i} className="bg-white p-5 rounded-2xl border border-neutral-200/80 text-center flex flex-col items-center justify-center hover:border-emerald-500 transition-colors">
              <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                <Icon className="h-6 w-6" />
              </div>
              <span className="text-xs font-semibold text-neutral-800">{r.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
