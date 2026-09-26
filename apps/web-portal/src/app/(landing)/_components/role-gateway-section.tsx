'use client';

import React from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { PawPrint, HeartHandshake, Stethoscope, Building2, HandCoins, ArrowUpRight } from 'lucide-react';
import { Reveal, CtaAction, ComingSoonTag } from './landing-ui';

const pad = (n: number) => String(n).padStart(2, '0');

function Eyebrow({ pill, index, total, chapterLabel }: { pill: string; index: number; total: number; chapterLabel: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
      <span className="rounded-md bg-primary/10 px-2.5 py-1 text-primary shadow-2xs">{pill}</span>
      <span aria-hidden className="font-normal text-primary/40">•</span>
      <span className="font-mono font-semibold text-neutral-600">
        {chapterLabel} {pad(index)} / {pad(total)}
      </span>
    </div>
  );
}

function StoryThread() {
  return (
    <div aria-hidden className="relative z-10 flex h-28 justify-center py-2">
      <svg viewBox="0 0 12 104" className="h-full w-3 overflow-visible text-primary">
        <path d="M6 0V96" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.5" />
        <circle cx="6" cy="100" r="4" className="fill-white stroke-primary" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function RoleGatewaySection() {
  const { locale } = useLocale();
  const isId = locale.startsWith('id');
  const chapterWord = isId ? 'Bab' : 'Chapter';

  const roles = [
    {
      icon: PawPrint,
      title: isId ? 'Pemilik Hewan' : 'Pet Owner',
      desc: isId ? 'Daftarkan hewan, kelola paspor digitalnya.' : 'Register your pet, manage its digital passport.',
      href: '/register',
      available: true,
    },
    {
      icon: HeartHandshake,
      title: isId ? 'Adopter' : 'Adopter',
      desc: isId ? 'Temukan hewan yang menunggu rumah baru.' : 'Find an animal waiting for a new home.',
      href: '/pets',
      available: false,
    },
    {
      icon: Stethoscope,
      title: isId ? 'Dokter / Klinik' : 'Vet / Clinic',
      desc: isId ? 'Daftarkan praktik, kelola jadwal dan pasien.' : 'Register your practice, manage schedules and patients.',
      href: '/doctor/onboarding',
      available: true,
    },
    {
      icon: Building2,
      title: isId ? 'Shelter' : 'Shelter',
      desc: isId ? 'Kelola penampungan dan proses adopsi.' : 'Manage your shelter and adoption pipeline.',
      href: '/shelters/register',
      available: false,
    },
    {
      icon: HandCoins,
      title: isId ? 'Donatur' : 'Donor',
      desc: isId ? 'Dukung kampanye penggalangan dana PawHelp.' : 'Support PawHelp fundraising campaigns.',
      href: '/pawhelp',
      available: false,
    },
  ];

  return (
    <div className="relative overflow-hidden border-t border-neutral-300/60 bg-white py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />
      <StoryThread />

      <section id="roles" aria-labelledby="roles-title" className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12">
        <Reveal>
          <div className="mb-12 space-y-5 text-center">
            <div className="flex justify-center">
              <Eyebrow pill={isId ? 'Mulai dari sini' : 'Start here'} index={11} total={11} chapterLabel={chapterWord} />
            </div>
            <h2 id="roles-title" className="mx-auto max-w-2xl font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl">
              {isId ? 'Siapa Anda dalam ekosistem ini?' : 'Who are you in this ecosystem?'}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {roles.map((r, i) => {
            const Icon = r.icon;
            return (
              <Reveal key={r.title} delay={i * 90} className="h-full">
                <CtaAction
                  href={r.href}
                  available={r.available}
                  isId={isId}
                  className="group flex h-full flex-col rounded-3xl border border-neutral-300/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    {!r.available && <ComingSoonTag isId={isId} />}
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-neutral-900">{r.title}</h3>
                  <p className="mt-1 flex-1 font-sans text-xs leading-relaxed text-neutral-600">{r.desc}</p>
                  {r.available && (
                    <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-primary">
                      {isId ? 'Mulai' : 'Get started'}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  )}
                </CtaAction>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
