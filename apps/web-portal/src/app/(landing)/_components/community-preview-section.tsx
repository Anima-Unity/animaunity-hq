'use client';

import React from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { MessageCircle, ArrowBigUp, Bookmark, Users, ArrowUpRight } from 'lucide-react';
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

function PostCard({ title, author, upvotes, replies }: { title: string; author: string; upvotes: number; replies: number }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-neutral-300/80 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div>
        <h3 className="font-heading text-sm font-bold leading-snug text-neutral-900">{title}</h3>
        <p className="mt-1 font-mono text-[11px] text-neutral-600">{author}</p>
      </div>
      <div className="mt-4 flex items-center gap-4 border-t border-neutral-200 pt-3 font-mono text-xs text-neutral-600">
        <span className="flex items-center gap-1"><ArrowBigUp className="h-3.5 w-3.5 text-primary" /> {upvotes}</span>
        <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> {replies}</span>
        <Bookmark className="ml-auto h-3.5 w-3.5 text-neutral-400" />
      </div>
    </div>
  );
}

export function CommunityPreviewSection() {
  const { locale } = useLocale();
  const isId = locale.startsWith('id');
  const chapterWord = isId ? 'Bab' : 'Chapter';

  const posts = isId
    ? [
        { title: 'Tips transisi makanan setelah adopsi', author: 'oleh Rani · Adopter', upvotes: 128, replies: 24 },
        { title: 'Jadwal vaksin kucing dalam ruangan?', author: 'oleh Dimas · Pemilik hewan', upvotes: 76, replies: 15 },
        { title: 'Shelter kami butuh relawan akhir pekan', author: 'oleh Shelter Kasih Sayang', upvotes: 204, replies: 41 },
      ]
    : [
        { title: 'Tips for food transition after adoption', author: 'by Rani · Adopter', upvotes: 128, replies: 24 },
        { title: 'Vaccine schedule for indoor cats?', author: 'by Dimas · Pet owner', upvotes: 76, replies: 15 },
        { title: 'Our shelter needs weekend volunteers', author: 'by Kasih Sayang Shelter', upvotes: 204, replies: 41 },
      ];

  return (
    <div className="relative overflow-hidden border-t border-neutral-300/60 bg-white py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />
      <StoryThread />

      <section id="community" aria-labelledby="community-title" className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12">
        <Reveal className="mb-10 flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end">
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <Eyebrow pill={isId ? 'Komunitas' : 'Community'} index={10} total={11} chapterLabel={chapterWord} />
              <ComingSoonTag isId={isId} />
            </div>
            <h2 id="community-title" className="font-heading text-3xl font-bold leading-[1.1] text-neutral-900 sm:text-5xl">
              {isId ? 'Bertukar cerita dengan sesama pecinta hewan.' : 'Swap stories with fellow animal lovers.'}
            </h2>
          </div>
          <CtaAction
            href="/community"
            available={false}
            isId={isId}
            className="group inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-neutral-300 bg-white px-6 py-3 font-heading text-sm font-bold text-neutral-900 sm:self-auto"
          >
            <Users className="h-4 w-4" />
            {isId ? 'Lihat forum' : 'View forum'}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </CtaAction>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="h-full">
              <PostCard {...p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
