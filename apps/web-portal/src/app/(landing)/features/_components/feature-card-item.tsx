import Link from 'next/link';

interface FeatureCardItemProps {
  badge: string;
  badgeColor: 'pink' | 'emerald' | 'blue' | 'purple';
  title: string;
  description: string;
  items: string[];
  slug: string;
}

export function FeatureCardItem({
  badge,
  title,
  description,
  items,
  slug,
}: FeatureCardItemProps) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div>
        <span className="inline-block px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-xs font-extrabold tracking-wide mb-4">
          {badge}
        </span>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 mb-4">{description}</p>
        
        <ul className="space-y-2 mb-6">
          {items.map((item, idx) => (
            <li key={idx} className="text-xs font-medium text-slate-600 flex items-center gap-2">
              <span className="text-pink-500">✓</span> {item}
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={`/features/${slug}`}
        className="inline-flex items-center text-xs font-bold text-slate-700 hover:text-teal-600 transition-colors"
      >
        Explore {badge.charAt(0) + badge.slice(1).toLowerCase()} →
      </Link>
    </div>
  );
}
