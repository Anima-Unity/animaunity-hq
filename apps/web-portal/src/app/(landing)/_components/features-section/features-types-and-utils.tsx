import React from 'react';

export const CHAPTER_IDS = ['problem', 'ecosystem', 'identity', 'relationships', 'integration'] as const;
export type ChapterId = (typeof CHAPTER_IDS)[number];
export const TOTAL_CHAPTERS = 11;

export const pad = (n: number) => String(n).padStart(2, '0');

export const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

export const ORBIT = { w: 600, h: 260 } as const;
export const ORBIT_SLOTS = [
  { x: 18, y: 25 },
  { x: 82, y: 25 },
  { x: 82, y: 75 },
  { x: 18, y: 75 },
] as const;

export function orbitPath(slot: { x: number; y: number }) {
  const sx = ORBIT.w / 2;
  const sy = ORBIT.h / 2;
  const ex = (slot.x * ORBIT.w) / 100;
  const ey = (slot.y * ORBIT.h) / 100;
  const mx = (sx + ex) / 2;
  return `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`;
}

export function Eyebrow({ pill, index, chapterLabel }: { pill: string; index: number; chapterLabel: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
      <span className="rounded-md bg-primary/10 px-2.5 py-1 text-primary shadow-2xs">{pill}</span>
      <span aria-hidden className="font-normal text-primary/40">
        •
      </span>
      <span className="font-mono font-semibold text-neutral-600">
        {chapterLabel} {pad(index)} / {pad(TOTAL_CHAPTERS)}
      </span>
    </div>
  );
}

export function ChapterTitle({
  id,
  children,
  size = 'lg',
}: {
  id: string;
  children: React.ReactNode;
  size?: 'lg' | 'md';
}) {
  return (
    <h2
      id={id}
      className={`font-heading font-extrabold leading-[1.05] tracking-tight text-neutral-900 ${
        size === 'lg' ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl lg:text-5xl'
      }`}
    >
      {children}
    </h2>
  );
}

export function StoryThread() {
  return (
    <div aria-hidden className="relative z-10 flex h-28 justify-center py-2">
      <svg viewBox="0 0 12 104" className="h-full w-3 overflow-visible text-primary">
        <path d="M6 0V96" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.5" />
        <circle cx="6" cy="100" r="4" className="fill-white stroke-primary" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function FragmentedGlyph({ active }: { active: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 200 20" className="h-5 w-full max-w-[200px] overflow-visible" fill="none">
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 4"
        className={`transition-colors duration-300 ${active ? 'text-primary/70' : 'text-neutral-300'}`}
      >
        <line x1="20" y1="10" x2="42" y2="10" />
        <line x1="64" y1="10" x2="88" y2="10" />
        <line x1="112" y1="10" x2="138" y2="10" />
        <line x1="160" y1="10" x2="180" y2="10" />
      </g>
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className={`transition-colors duration-300 ${active ? 'text-primary' : 'text-neutral-400'}`}
      >
        <path d="M49 6l8 8M57 6l-8 8" />
        <path d="M145 6l8 8M153 6l-8 8" />
      </g>
      <circle cx="8" cy="10" r="4" className="fill-primary" />
      <circle cx="100" cy="10" r="4" className="fill-white stroke-neutral-400" strokeWidth="1.5" />
      <circle cx="192" cy="10" r="4" className="fill-white stroke-neutral-400" strokeWidth="1.5" />
    </svg>
  );
}
