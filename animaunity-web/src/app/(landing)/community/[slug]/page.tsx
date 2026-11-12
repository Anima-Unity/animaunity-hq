import { notFound } from 'next/navigation';

interface CommunityPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CommunityPostPage({ params }: CommunityPostPageProps) {
  await params;
  notFound();
}
