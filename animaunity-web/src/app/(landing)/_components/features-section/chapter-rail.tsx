import React from 'react';
import { ChapterId, FOCUS_RING, pad } from './features-types-and-utils';

export function ChapterRail({
  chapters,
  active,
  visible,
  label,
}: {
  chapters: { id: ChapterId; label: string }[];
  active: ChapterId;
  visible: boolean;
  label: string;
}) {
  const activeIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === active),
  );
  const progress = chapters.length > 1 ? activeIdx / (chapters.length - 1) : 0;

  return (
    <nav
      aria-label={label}
      className={`fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 transition-[opacity,visibility] duration-300 motion-reduce:transition-none xl:block ${
        visible ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div className="relative">
        <span aria-hidden className="absolute bottom-[10px] right-[5.5px] top-[10px] w-px bg-neutral-200" />
        <span
          aria-hidden
          className="absolute right-[5.5px] top-[10px] w-px bg-primary transition-[height] duration-500 motion-reduce:transition-none"
          style={{ height: `calc((100% - 20px) * ${progress})` }}
        />
        <ol className="relative flex flex-col gap-3">
          {chapters.map((c, i) => {
            const isActive = c.id === active;
            const reached = i < activeIdx;
            return (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative flex items-center justify-end py-1 ${FOCUS_RING}`}
                >
                  <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md border border-neutral-200 bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-900 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                    <span className="text-primary">{pad(i + 1)}</span> {c.label}
                  </span>
                  <span className="flex h-3 w-3 items-center justify-center">
                    <span
                      className={`rounded-full transition-all duration-300 motion-reduce:transition-none ${
                        isActive
                          ? 'h-3 w-3 bg-primary'
                          : reached
                          ? 'h-2 w-2 bg-primary/60'
                          : 'h-2 w-2 bg-neutral-300 group-hover:bg-primary/60'
                      }`}
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
