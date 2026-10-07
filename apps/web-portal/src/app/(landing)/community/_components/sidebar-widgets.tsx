export function SidebarWidgets() {
  return (
    <aside className="hidden lg:col-span-3 lg:block space-y-8">
      <div className="sticky top-6 space-y-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-slate-900">Featured Community</h3>
          <div className="mt-4 h-32 w-full rounded-lg bg-slate-100" />
          <h4 className="mt-4 font-medium text-slate-900">Anima Unity Volunteers</h4>
          <p className="mt-1 text-xs text-slate-500">A community of passionate people who give their time.</p>
          <button className="mt-4 w-full rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
            Join Group
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Upcoming Events</h3>
            <a href="#" className="text-xs font-medium text-emerald-600">View All</a>
          </div>
          <ul className="mt-4 space-y-4">
            {[1, 2].map((event) => (
              <li key={event} className="flex gap-4">
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <span className="text-xs font-semibold">OCT</span>
                  <span className="text-lg font-bold leading-none">12</span>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-900">Online Webinar</h4>
                  <p className="text-xs text-slate-500">10:00 - 12:00 WIB</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
