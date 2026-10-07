export function PostFeed() {
  return (
    <main className="lg:col-span-6 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex space-x-6">
          <button className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white">All Posts</button>
          <button className="text-sm font-medium text-slate-500 hover:text-slate-900">Latest</button>
          <button className="text-sm font-medium text-slate-500 hover:text-slate-900">Popular</button>
        </div>
        <select className="rounded-md border-0 py-1.5 pl-3 pr-8 text-sm ring-1 ring-inset ring-slate-300">
          <option>Most Recent</option>
        </select>
      </div>

      {/* Sample Post Card (Nantinya dipisah ke post-card.tsx) */}
      {[1, 2, 3].map((post) => (
        <article key={post} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-x-4">
            <div className="h-10 w-10 rounded-full bg-slate-200" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">User Name</h3>
              <p className="text-xs text-slate-500">2h ago • Adoption Stories</p>
            </div>
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Sample Post Title {post}</h2>
          <p className="mt-2 text-sm text-slate-600">
            This is a placeholder for the community post content. It represents user-generated content within the feed.
          </p>
          <div className="mt-4 flex gap-4 text-sm text-slate-500">
            <span>🤍 248</span>
            <span>💬 32</span>
            <span>↗ 12</span>
          </div>
        </article>
      ))}
    </main>
  );
}
