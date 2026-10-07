export function SidebarNav() {
  return (
    <aside className="hidden lg:col-span-3 lg:block space-y-6">
      <div className="sticky top-6">
        <input 
          type="search" 
          placeholder="Search community..." 
          className="w-full rounded-full border border-slate-300 px-4 py-2 text-sm"
        />
        <nav className="mt-8 space-y-2">
          {['All Posts', 'Adoption Stories', 'Health & Care', 'Pet Tips', 'Events', 'Volunteering'].map((nav) => (
            <a key={nav} href="#" className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              {nav}
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs text-emerald-600">12</span>
            </a>
          ))}
        </nav>
        <div className="mt-8 rounded-2xl bg-emerald-50 p-6 text-center">
          <h4 className="font-semibold text-emerald-900">New Here? Say Hello!</h4>
          <button className="mt-4 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white">
            Create Post
          </button>
        </div>
      </div>
    </aside>
  );
}
