export function HeroSection() {
  return (
    <section className="bg-emerald-50 px-4 py-20 text-center lg:py-32">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          A Community That Cares.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Connect with fellow animal lovers, share experiences, get advice, and be part of a community that's making a kinder world for animals.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <button className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500">
            Join Our Community
          </button>
          <button className="text-sm font-semibold leading-6 text-slate-900">
            Watch Video <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
