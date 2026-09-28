'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import { CHAPTER_IDS, ChapterId, StoryThread } from './features-types-and-utils';
import { ChapterRail } from './chapter-rail';
import { Chapter01Ecosystem } from './chapter-01-ecosystem';
import { Chapter02Impact } from './chapter-02-impact';
import { Chapter03Community } from './chapter-03-community';

export function FeaturesSection() {
  const { dictionary, locale } = useLocale();
  const { features } = dictionary;
  const isId = locale?.startsWith('id') ?? true;
  const chapterWord = isId ? 'Bab' : 'Chapter';

  const rootRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState<ChapterId>('ecosystem');
  const [railVisible, setRailVisible] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;

    const visibility = new IntersectionObserver(([entry]) => setRailVisible(entry.isIntersecting), {
      rootMargin: '-30% 0px -30% 0px',
      threshold: 0,
    });
    visibility.observe(root);

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveChapter(entry.target.id as ChapterId);
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 },
    );

    CHAPTER_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    return () => {
      visibility.disconnect();
      spy.disconnect();
    };
  }, []);

  const chapters: { id: ChapterId; label: string }[] = [
    { id: 'ecosystem', label: isId ? 'Ekosistem' : 'Ecosystem' },
    { id: 'impact', label: isId ? 'Dampak' : 'Impact' },
    { id: 'community', label: isId ? 'Komunitas' : 'Community' },
  ];

  return (
    <div
      ref={rootRef}
      className="relative overflow-hidden bg-white py-16 sm:py-20"
    >
      <ChapterRail
        chapters={chapters}
        active={activeChapter}
        visible={railVisible}
        label={isId ? 'Navigasi bab' : 'Chapter navigation'}
      />

      <div id="ecosystem">
        <Chapter01Ecosystem features={features} chapterWord={chapterWord} isId={isId} />
      </div>

      <StoryThread />

      <div id="impact">
        <Chapter02Impact chapterWord={chapterWord} isId={isId} />
      </div>

      <StoryThread />

      <div id="community">
        <Chapter03Community chapterWord={chapterWord} isId={isId} />
      </div>
    </div>
  );
}
