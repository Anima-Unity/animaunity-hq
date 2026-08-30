export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      {/* Visual Brand Left Panel */}
      <div className="hidden lg:flex flex-col justify-between bg-zinc-900 p-12 text-zinc-50 border-r border-zinc-800">
        <div>
          <span className="text-xl font-bold tracking-tight">AnimaUnity</span>
          <p className="text-xs text-zinc-400 mt-1">Management Portal Ecosystem</p>
        </div>
        <div className="space-y-4 max-w-md">
          <blockquote className="text-lg font-medium leading-relaxed">
            &ldquo;Sistem terintegrasi untuk manajemen klinik, antrean rekam medis dokter hewan, dan verifikasi shelter terpusat.&rdquo;
          </blockquote>
          <p className="text-sm text-zinc-400">Enterprise Backoffice & Vet Operations</p>
        </div>
        <div className="text-xs text-zinc-500">
          &copy; 2026 AnimaUnity Platform. All rights reserved.
        </div>
      </div>

      {/* Form Container */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-6">{children}</div>
      </div>
    </main>
  );
}
