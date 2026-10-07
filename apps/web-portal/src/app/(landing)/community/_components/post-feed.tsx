import React from 'react';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  MoreHorizontal, 
  ChevronDown,
  PawPrint,
  Stethoscope,
  CalendarDays
} from 'lucide-react';

// Data dummy untuk mensimulasikan feed
const MOCK_POSTS = [
  {
    id: 1,
    author: {
      name: 'Luna',
      role: 'Pet Parent',
      roleColor: 'bg-emerald-50 text-emerald-700',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    },
    time: '2h ago',
    category: 'Adoption Stories',
    title: 'Finally, Our Little Boy Found His Forever Home! 🐾💚',
    content: 'After 3 months of waiting, Max has finally found his forever family! Thank you to everyone who supported our journey...',
    images: [
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=400&auto=format&fit=crop',
    ],
    extraImages: 2,
    stats: { likes: 248, comments: 32, shares: 12 },
    tag: { label: 'Adoption Story', icon: PawPrint, color: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
    isLiked: true,
  },
  {
    id: 2,
    author: {
      name: 'Riko',
      role: 'Veterinarian',
      roleColor: 'bg-blue-50 text-blue-700',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    },
    time: '4h ago',
    category: 'Health & Care',
    title: 'Common Signs Your Pet Needs a Vet Visit',
    content: 'Here are some early signs that your pet might need medical attention. Don\'t ignore these symptoms!',
    images: [],
    stats: { likes: 186, comments: 45, shares: 8 },
    tag: { label: 'Health & Care', icon: Stethoscope, color: 'text-blue-700 bg-blue-50 border-blue-100' },
    isLiked: false,
  },
  {
    id: 3,
    author: {
      name: 'Sari',
      role: 'Community Member',
      roleColor: 'bg-neutral-100 text-neutral-600',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    },
    time: '6h ago',
    category: 'Community',
    title: 'Community Cat Feeding Drive This Weekend! 🐱🌸',
    content: 'We\'re organizing a cat feeding drive at the local shelter this Saturday. All are welcome to join! Bring food, love, and good vibes. 💚',
    images: [
      'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=400&auto=format&fit=crop',
    ],
    stats: { likes: 120, comments: 18, shares: 6 },
    tag: { label: 'Event', icon: CalendarDays, color: 'text-purple-700 bg-purple-50 border-purple-100' },
    isLiked: false,
  },
];

export function PostFeed() {
  return (
    <main className="lg:col-span-6 space-y-6">
      
      {/* Filters & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[2rem] bg-white p-2 border border-neutral-100 shadow-sm">
        <div className="flex overflow-x-auto no-scrollbar gap-1 px-2">
          {['All Posts', 'Latest', 'Popular', 'Following'].map((tab, idx) => (
            <button 
              key={tab}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                idx === 0 
                  ? 'bg-[#093828] text-white shadow-md shadow-emerald-950/20' 
                  : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="pr-2 pl-2 sm:pl-0">
          <button className="flex w-full sm:w-auto items-center justify-between gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-50">
            Most Recent
            <ChevronDown className="h-4 w-4 text-neutral-400" />
          </button>
        </div>
      </div>

      {/* Feed List */}
      <div className="space-y-6">
        {MOCK_POSTS.map((post) => {
          const TagIcon = post.tag.icon;
          return (
            <article 
              key={post.id} 
              className="rounded-[2rem] border border-neutral-100 bg-white p-5 sm:p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Author Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <img 
                    src={post.author.avatar} 
                    alt={post.author.name} 
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-neutral-50"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-neutral-900">{post.author.name}</h3>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${post.author.roleColor}`}>
                        {post.author.role}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-neutral-500 mt-0.5">
                      {post.time} <span className="mx-1">•</span> {post.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-neutral-400">
                  <button className="p-2 hover:bg-neutral-50 rounded-full transition-colors">
                    <Bookmark className="h-4 w-4" />
                  </button>
                  <button className="p-2 hover:bg-neutral-50 rounded-full transition-colors">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="mt-4">
                <h2 className="text-[17px] font-bold text-neutral-900 leading-snug">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  {post.content}
                </p>
              </div>

              {/* Image Grid (If any) */}
              {post.images.length > 0 && (
                <div className={`mt-4 grid gap-2 ${post.images.length >= 3 ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
                  {post.images.map((img, idx) => (
                    <div key={idx} className="relative aspect-square sm:aspect-video rounded-xl overflow-hidden bg-neutral-100">
                      <img src={img} alt={`Post attachment ${idx + 1}`} className="w-full h-full object-cover" />
                      {/* Overlay for remaining images */}
                      {idx === 2 && post.extraImages && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]">
                          <span className="text-xl font-bold text-white">+{post.extraImages}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Actions Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                <div className="flex items-center gap-4 sm:gap-6">
                  <button className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${post.isLiked ? 'text-pink-500' : 'text-neutral-500 hover:text-pink-500'}`}>
                    <Heart className={`h-5 w-5 ${post.isLiked ? 'fill-pink-500' : ''}`} />
                    <span>{post.stats.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-sm font-semibold text-neutral-500 hover:text-emerald-600 transition-colors">
                    <MessageCircle className="h-5 w-5" />
                    <span>{post.stats.comments}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-sm font-semibold text-neutral-500 hover:text-emerald-600 transition-colors">
                    <Share2 className="h-5 w-5" />
                    <span>{post.stats.shares}</span>
                  </button>
                </div>
                
                {/* Category Tag Pill */}
                <div className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${post.tag.color}`}>
                  <TagIcon className="h-3 w-3" />
                  {post.tag.label}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      
    </main>
  );
}
