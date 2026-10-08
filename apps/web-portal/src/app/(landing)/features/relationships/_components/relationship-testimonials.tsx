'use client';
import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=400&auto=format&fit=crop',
    badge: 'Adoption',
    badgeColor: 'bg-pink-100 text-pink-600',
    quote: '"Milo changed our lives. He\'s not just a pet, he\'s family."',
    author: 'Sarah L.',
    role: 'Adopter',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
  },
  {
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&auto=format&fit=crop',
    badge: 'Foster Care',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    quote: '"Fostering gave me purpose. Now I\'m a proud pet parent!"',
    author: 'Rina S.',
    role: 'Foster Parent',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop'
  },
  {
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=400&auto=format&fit=crop',
    badge: 'Reunification',
    badgeColor: 'bg-purple-100 text-purple-700',
    quote: '"Thanks to Anima Unity, we found our cat after 3 months!"',
    author: 'Budi H.',
    role: 'Pet Owner',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop'
  }
];

export function RelationshipTestimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-white py-20 lg:py-32">
      <div className="container mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          
          {/* Header */}
          <div className="max-w-sm shrink-0">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">
              <span className="text-[11px] font-black tracking-widest text-emerald-700">
                SUCCESS STORIES
              </span>
            </div>
            <h2 className="mb-4 text-4xl font-black leading-[1.1] text-[#0f2e21] lg:text-5xl">
              Real Stories,<br/>
              <span className="font-handwriting text-emerald-600">Real Bonds <span className="inline-block text-pink-400">♡</span></span>
            </h2>
            <p className="mb-8 text-sm font-medium leading-relaxed text-neutral-600">
              Behind every adoption is a story of trust, compassion, and a second chance.
            </p>
            <button className="group flex items-center gap-2 rounded-full bg-[#093828] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#06291d] active:scale-95">
              View All Stories
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Carousel */}
          <div className="relative min-w-0 flex-1">
            <button 
              onClick={() => scroll('left')}
              className="absolute -left-5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-md transition-all hover:scale-110 hover:text-emerald-600 lg:-left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div 
              ref={scrollRef}
              className="no-scrollbar flex w-full snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
            >
              {TESTIMONIALS.map((item, idx) => (
                <div key={idx} className="w-[300px] shrink-0 snap-start sm:w-[320px]">
                  <div className="group overflow-hidden rounded-[2rem] border border-neutral-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                    <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-2xl bg-neutral-100">
                      <img src={item.image} alt="Story" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-[10px] font-bold backdrop-blur-md ${item.badgeColor} bg-white/90`}>
                        {item.badge}
                      </div>
                    </div>
                    <div className="px-2 pb-2">
                      <p className="mb-5 min-h-[60px] text-sm font-bold leading-relaxed text-[#093828]">
                        {item.quote}
                      </p>
                      <div className="flex items-center gap-3 border-t border-neutral-100 pt-4">
                        <img src={item.avatar} alt={item.author} className="h-8 w-8 rounded-full object-cover ring-2 ring-neutral-50" />
                        <div>
                          <h4 className="text-xs font-bold text-neutral-900">{item.author}</h4>
                          <p className="text-[10px] font-semibold text-neutral-400">{item.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={() => scroll('right')}
              className="absolute -right-5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-md transition-all hover:scale-110 hover:text-emerald-600 lg:-right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            
            {/* Pagination Dots */}
            <div className="mt-6 flex justify-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-600"></div>
              <div className="h-2 w-2 rounded-full bg-neutral-200"></div>
              <div className="h-2 w-2 rounded-full bg-neutral-200"></div>
              <div className="h-2 w-2 rounded-full bg-neutral-200"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
