import { HeroSection } from './_components/hero-section';
import { QuickLinks } from './_components/quick-links';
import { FeedLayout } from './_components/feed-layout';
import { SidebarNav } from './_components/sidebar-nav';
import { PostFeed } from './_components/post-feed';
import { SidebarWidgets } from './_components/sidebar-widgets';
import { BottomCTA } from './_components/bottom-cta';

export default function CommunityPage() {
  return (
    <main className="overflow-hidden bg-white">
      <HeroSection />
      <QuickLinks />
      <FeedLayout>
        <SidebarNav />
        <PostFeed />
        <SidebarWidgets />
      </FeedLayout>
      <BottomCTA />
    </main>
  );
}
