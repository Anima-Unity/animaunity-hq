// src/app/(landing)/features/_components/feature-card-featured.tsx
export function FeatureCardFeatured() {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
      <span className="inline-block px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-bold mb-4">
        IDENTITY
      </span>
      <h2 className="text-3xl font-extrabold text-slate-900 mb-2">
        Every Animal Deserves an Identity
      </h2>
      <p className="text-slate-600 mb-6 max-w-lg">
        Give every pet a unique digital identity that stays with them for life.
      </p>
    </div>
  );
}
