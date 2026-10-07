export function BottomCTA() {
  return (
    <section className="bg-emerald-900 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <blockquote className="text-2xl font-medium text-white sm:text-3xl">
              "This community gave me the support and knowledge I needed to give my rescue a better life."
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-white/20" />
              <div>
                <p className="font-medium text-white">Dewi Lestari</p>
                <p className="text-sm text-emerald-200">Pet Parent</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-slate-900">Be Part of Our Community</h2>
            <p className="mt-4 text-lg text-slate-600">
              Because every animal deserves a community that cares.
            </p>
            <button className="mt-8 rounded-full bg-emerald-600 px-8 py-3.5 text-sm font-semibold text-white hover:bg-emerald-500">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
