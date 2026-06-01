import { useState } from 'react';

export type TopicFilter = 'ALL' | 'RESCUE_LOGS' | 'VET_ADVICE' | 'URGENT_SOS';

export interface Thread {
  id: string;
  tag: string;
  tagBg: string;
  author: string;
  timeAgo: string;
  title: string;
  snippet?: string;
  replies: number;
  views?: string;
  upvotes?: number;
  isPinned?: boolean;
}

export function useCommunity() {
  const [activeFilter, setActiveFilter] = useState<TopicFilter>('ALL');

  // Mocking data internal node - Siap dihubungkan ke Store / API Service
  const pinnedThread: Thread = {
    id: 'p1',
    tag: 'ANNOUNCEMENT',
    tagBg: '#ff4757', // PALETTE.coral / red
    author: 'ANIMA_HQ',
    timeAgo: '2H AGO',
    title: 'SOP: Urban Stray Animal Evacuation (Rev 2.4)',
    snippet: 'Always maintain a calm approach to minimize animal stress during rescue. Use a standard secure carrier and immediately contact the nearest shelter if contagious symptoms are observed.',
    replies: 128,
    views: '4.2K',
    isPinned: true
  };

  const liveFeeds: Thread[] = [
    {
      id: 'f1',
      tag: 'VET_ADVICE',
      tagBg: '#f1c40f', // PALETTE.yellow
      author: 'USR_889',
      timeAgo: '15M AGO',
      title: 'Daily nutritional recommendations for post-sterilization kittens?',
      replies: 12,
      upvotes: 45
    },
    {
      id: 'f2',
      tag: 'RESCUE_LOGS',
      tagBg: '#2ecc71', // PALETTE.teal / green
      author: 'VET_SARAH',
      timeAgo: '1H AGO',
      title: 'Emergency first aid for open wounds using basic medical supplies',
      replies: 84,
      upvotes: 210
    }
  ];

  const handleFilterPress = (filter: TopicFilter) => {
    setActiveFilter(filter);
    console.log(`Filter changed to: ${filter}`);
  };

  const handleGuidelinesPress = () => {
    console.log('Navigating to Community Guidelines Module...');
  };

  const handleCreatePostPress = () => {
    console.log('Initializing New Signal Transmission Form...');
  };

  // Filter logic untuk live feed jika filter != 'ALL'
  const filteredFeeds = activeFilter === 'ALL' 
    ? liveFeeds 
    : liveFeeds.filter(feed => feed.tag === activeFilter);

  return {
    activeFilter,
    pinnedThread,
    filteredFeeds,
    handleFilterPress,
    handleGuidelinesPress,
    handleCreatePostPress
  };
}
