import React, { useState } from 'react';
import { FileText, AlertCircle, RefreshCw, LucideIcon } from 'lucide-react';
import { Reveal } from '../landing-ui';
import { Eyebrow, ChapterTitle, FragmentedGlyph } from './features-types-and-utils';

interface Chapter01Props {
  problem: {
    pill: string;
    title: string;
    description: string;
    cards: Array<{ title: string; desc: string }>;
  };
  chapterWord: string;
  isId: boolean;
}

const problemIcons: LucideIcon[] = [FileText, AlertCircle, RefreshCw];

export function Chapter01Problem({ problem, chapterWord, isId }: Chapter01Props) {
  const [hoveredProblem, setHoveredProblem] = useState<number | null>(null);

  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="container relative z-10 mx-auto scroll-mt-28 px-4 sm:px-6 lg:px-12"
    >
      <Reveal>
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:mb-16 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <Eyebrow pill={problem.pill} index={1} chapterLabel={chapterWord} />
            <ChapterTitle id="problem-title">{problem.title}</ChapterTitle>
          </div>
          <div className="lg:col-span-4">
            <p className="border-l-2 border-primary pl-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
              {problem.description}
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
        {problem.cards.map((card, idx) => {
          const Icon = problemIcons[idx] || FileText;
          const isHovered = hoveredProblem === idx;
          return (
            <Reveal key={idx} delay={idx * 120} className="h-full">
              <article
                onMouseEnter={() => setHoveredProblem(idx)}
                onMouseLeave={() => setHoveredProblem(null)}
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-7 transition-all duration-300 motion-reduce:transition-none sm:p-8 ${
                  isHovered
                    ? '-translate-y-1 border-primary shadow-xl shadow-primary/10 motion-reduce:translate-y-0'
                    : 'border-neutral-300/80 shadow-xs'
                }`}
              >
                <div className="mb-7 flex items-center justify-between border-b border-neutral-200 pb-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                    {isId ? 'Tantangan' : 'Challenge'} 0{idx + 1}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full bg-primary ${isHovered ? 'animate-pulse' : ''} motion-reduce:animate-none`}
                  />
                </div>

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mb-3 font-heading text-xl font-bold text-neutral-900">{card.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-neutral-600">{card.desc}</p>

                <div className="mb-7 mt-6">
                  <FragmentedGlyph active={isHovered} />
                </div>

                <div className="-mx-7 -mb-7 mt-auto flex items-center justify-between border-t border-neutral-200 bg-primary/5 px-7 py-4 font-mono text-[10px] text-neutral-600 sm:-mx-8 sm:-mb-8 sm:px-8">
                  <span>{isId ? 'Kondisi saat ini' : 'Today'}</span>
                  <span className="font-bold text-primary">{isId ? 'Terpisah-pisah' : 'Fragmented'}</span>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
