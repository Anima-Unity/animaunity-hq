const LINKS = ['Join Groups', 'Share Stories', 'Get Advice', 'Support Each Other', 'Join Events'];

export function QuickLinks() {
  return (
    <section className="mx-auto -mt-12 max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {LINKS.map((item) => (
          <div key={item} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4 h-10 w-10 rounded-full bg-emerald-100" />
            <h3 className="font-semibold text-slate-900">{item}</h3>
            <p className="mt-2 text-sm text-slate-500">Sample description placeholder.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
