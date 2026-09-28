import React from 'react';
import { Heart, Users, Building2, Calendar } from 'lucide-react';

interface Chapter02Props {
  chapterWord: string;
  isId: boolean;
}

export function Chapter02Impact({ chapterWord, isId }: Chapter02Props) {
  const stats = [
    { label: isId ? 'Hewan Bahagia' : 'Happy Pets', value: '120K+', icon: Heart },
    { label: isId ? 'Anggota Aktif' : 'Active Members', value: '45K+', icon: Users },
    { label: isId ? 'Organisasi' : 'Organizations', value: '1.2K+', icon: Building2 },
    { label: isId ? 'Acara & Kampanye' : 'Events & Campaigns', value: '850+', icon: Calendar },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            WHY IT MATTERS • {chapterWord.toUpperCase()} 02 / 03
          </span>
          <h2 className="mt-4 font-handwriting text-4xl sm:text-5xl font-bold text-emerald-950">
            Real Connections. Lasting Impact.
          </h2>
          <p className="mt-2 text-neutral-600 max-w-lg">
            {isId
              ? 'Karena setiap hewan layak mendapatkan rumah, perawatan yang tepat, dan komunitas yang peduli.'
              : 'Because every animal deserves a home, proper care and a community that cares.'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="bg-white p-5 rounded-2xl shadow-xs border border-emerald-50">
                <Icon className="h-6 w-6 text-emerald-600 mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold text-neutral-900">{s.value}</div>
                <div className="text-xs text-neutral-500 font-medium">{s.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
