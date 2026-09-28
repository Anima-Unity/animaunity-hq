'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/components/i18n/locale-provider';
import {
  QrCode,
  HeartHandshake,
  ShieldCheck,
  Users,
  FileCode,
  MapPin,
} from 'lucide-react';
import { type NodeId } from '../landing-ui';

import { CHAPTER_IDS, ChapterId, StoryThread } from './features-types-and-utils';
import { ChapterRail } from './chapter-rail';
import { Chapter01Problem } from './chapter-01-problem';
import { Chapter02Ecosystem } from './chapter-02-ecosystem';
import { Chapter03Identity } from './chapter-03-identity';
import { Chapter04Relationships } from './chapter-04-relationships';
import { Chapter05Integration } from './chapter-05-integration';

export function FeaturesSection() {
  const { dictionary, locale } = useLocale();
  const { problem, features } = dictionary;
  const isId = locale.startsWith('id');
  const chapterWord = isId ? 'Bab' : 'Chapter';

  const [activeNode, setActiveNode] = useState<NodeId>('identity');

  const rootRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState<ChapterId>('problem');
  const [railVisible, setRailVisible] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;

    const visibility = new IntersectionObserver(([entry]) => setRailVisible(entry.isIntersecting), {
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    });
    visibility.observe(root);

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveChapter(entry.target.id as ChapterId);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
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

  const pillarsIcons = [QrCode, HeartHandshake, ShieldCheck, Users];

  const translatedPillars = features.pillarsData.map((p, idx) => ({
    ...p,
    icon: pillarsIcons[idx] || QrCode,
  }));

  const activePillarData = translatedPillars.find((p) => p.id === activeNode) || translatedPillars[0];
  const activeIndex = Math.max(
    0,
    translatedPillars.findIndex((p) => p.id === activeNode),
  );
  const pillarCount = translatedPillars.length;

  const overviewCards = [
    { id: undefined, icon: FileCode, data: features.integrationOverview },
    { id: 'community', icon: MapPin, data: features.communityOverview },
  ];

  const chapters: { id: ChapterId; label: string }[] = [
    { id: 'problem', label: problem.pill },
    { id: 'ecosystem', label: features.architecturePill },
    { id: 'identity', label: features.identityDeepDive.pill },
    { id: 'relationships', label: features.relationshipsDeepDive.pill },
    { id: 'integration', label: features.integrationOverview.pill },
  ];

  const thread = [
    {
      label: isId ? '01 · Penyelamatan & pendataan' : '01 · Rescue & intake',
      title: isId ? 'Shelter mitra (contoh)' : 'Partner shelter (sample)',
      badge: isId ? 'Selesai' : 'Completed',
      tone: 'done' as const,
    },
    {
      label: isId ? '02 · Perjanjian adopsi digital' : '02 · Digital adoption agreement',
      title: isId ? 'Ditandatangani adopter dan pengelola shelter' : 'Signed by adopter and shelter manager',
      badge: isId ? 'Ditandatangani' : 'Signed',
      tone: 'current' as const,
    },
    {
      label: isId ? '03 · Perawatan berkelanjutan' : '03 · Ongoing care',
      title: isId ? 'Pantauan kesehatan dan kesejahteraan' : 'Health and welfare tracking',
      badge: isId ? 'Berjalan' : 'Ongoing',
      tone: 'live' as const,
    },
  ];

  return (
    <div
      ref={rootRef}
      className="relative overflow-hidden border-t border-neutral-300/60 bg-white py-20 sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />

      <ChapterRail
        chapters={chapters}
        active={activeChapter}
        visible={railVisible}
        label={isId ? 'Navigasi bab' : 'Chapter navigation'}
      />

      <Chapter01Problem problem={problem} chapterWord={chapterWord} isId={isId} />

      <StoryThread />

      <Chapter02Ecosystem
        features={features}
        translatedPillars={translatedPillars}
        activeNode={activeNode}
        setActiveNode={setActiveNode}
        activePillarData={activePillarData}
        activeIndex={activeIndex}
        pillarCount={pillarCount}
        chapterWord={chapterWord}
        isId={isId}
      />

      <StoryThread />

      <Chapter03Identity identityDeepDive={features.identityDeepDive} chapterWord={chapterWord} isId={isId} />

      <StoryThread />

      <Chapter04Relationships
        relationshipsDeepDive={features.relationshipsDeepDive}
        thread={thread}
        chapterWord={chapterWord}
        isId={isId}
      />

      <StoryThread />

      <Chapter05Integration overviewCards={overviewCards} chapterWord={chapterWord} isId={isId} />
    </div>
  );
}
