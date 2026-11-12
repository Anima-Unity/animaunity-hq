'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import Cookies from 'js-cookie';
import { Loader2, Menu, ShieldAlert, Stethoscope } from 'lucide-react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Button } from '@/components/ui/button';
import { isAdminRole } from '@/lib/roles';

interface JwtPayload {
  email?: string;
  sub?: string;
  role?: string;
  roles?: string[];
}

function parseJwt(token: string): JwtPayload | null {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;

    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const parsed: unknown = JSON.parse(decodeURIComponent(escape(atob(base64))));

    if (typeof parsed !== 'object' || parsed === null) return null;

    const payload = parsed as Record<string, unknown>;
    return {
      email: typeof payload.email === 'string' ? payload.email : undefined,
      sub: typeof payload.sub === 'string' ? payload.sub : undefined,
      role: typeof payload.role === 'string' ? payload.role : undefined,
      roles: Array.isArray(payload.roles)
        ? payload.roles.filter((role): role is string => typeof role === 'string')
        : undefined,
    };
  } catch {
    return null;
  }
}

const subscribeToSession = () => () => {};
const getClientSessionToken = () => Cookies.get('access_token') ?? null;
const getServerSessionToken = () => null;

function SidebarSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat navigasi"
      className="flex h-full flex-col gap-5 border-r border-emerald-900/60 bg-gradient-to-b from-[#0a3a28] via-[#083827] to-[#05291c] px-3.5 py-4"
    >
      <div className="flex items-center gap-3 px-1.5 py-1">
        <div className="h-11 w-11 animate-pulse rounded-2xl bg-white/10 motion-reduce:animate-none" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-24 animate-pulse rounded bg-white/10 motion-reduce:animate-none" />
          <div className="h-2.5 w-16 animate-pulse rounded bg-white/5 motion-reduce:animate-none" />
        </div>
      </div>
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-10 animate-pulse rounded-2xl bg-white/5 motion-reduce:animate-none" />
        ))}
      </div>
    </div>
  );
}

function SessionLoading() {
  return (
    <div role="status" className="flex h-[50vh] flex-col items-center justify-center gap-3">
      <Loader2 className="h-8 w-8 animate-spin text-[#14A068] motion-reduce:animate-none" />
      <p className="text-sm text-neutral-600">Menyiapkan portal...</p>
    </div>
  );
}

/* Role belum diketahui sampai JWT terbaca di client: sidebar & konten
 * ditahan (skeleton) agar admin tidak sempat melihat menu dokter. */
/* State, parsing JWT, dan props ke AppSidebar tidak diubah.
 * Hanya lapisan UI yang diselaraskan dengan sidebar baru. */
export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const sessionToken = useSyncExternalStore(
    subscribeToSession,
    getClientSessionToken,
    getServerSessionToken,
  );
  const sessionPayload = sessionToken ? parseJwt(sessionToken) : null;
  const userRole =
    sessionPayload?.role || sessionPayload?.roles?.[0] || 'ROLE_DOCTOR';
  const userEmail = sessionPayload?.email || sessionPayload?.sub || '';
  const isSessionReady = sessionToken !== null;
  const isAdmin = isAdminRole(userRole);

  /* Tombol Esc menutup drawer mobile */
  useEffect(() => {
    if (!isMobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileOpen]);

  return (
    <div className="flex min-h-screen bg-[#f6faf8] text-foreground">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-xl bg-[#083827] px-4 py-2 text-xs font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      >
        Lewati ke konten
      </a>

      {/* 1. Sidebar Desktop (tersembunyi di mobile, tampil di lg+) */}
      <aside
        aria-label="Navigasi utama"
        className="z-30 hidden shadow-xl shadow-emerald-950/10 lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col"
      >
        {isSessionReady && userRole ? (
          <AppSidebar userRole={userRole} userEmail={userEmail} />
        ) : (
          <SidebarSkeleton />
        )}
      </aside>

      {/* 2. Drawer mobile */}
      {isMobileOpen && userRole && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            aria-hidden
            className="fixed inset-0 bg-[#05291c]/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="relative z-10 h-full w-72 max-w-[80vw] shadow-2xl shadow-black/30 animate-in slide-in-from-left duration-200 motion-reduce:animate-none">
            <AppSidebar
              userRole={userRole}
              userEmail={userEmail}
              onCloseMobile={() => setIsMobileOpen(false)}
            />
          </div>
        </div>
      )}

      {/* 3. Area konten */}
      <div className="relative isolate flex min-w-0 flex-1 flex-col lg:pl-64">
        {/* Dekorasi latar: dot grid halus yang memudar ke bawah + orb */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(#14A068_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-[0.08]"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, #000, transparent)',
            maskImage: 'linear-gradient(to bottom, #000, transparent)',
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 -z-10 h-56 w-56 rounded-full bg-emerald-200/40 blur-3xl"
        />

        {/* Header mobile (hanya tampil di mobile) */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-emerald-100 bg-white/85 px-4 backdrop-blur-xl lg:hidden">
          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="icon"
              aria-label="Buka navigasi"
              aria-expanded={isMobileOpen}
              className="h-9 w-9 rounded-xl border-emerald-100 bg-white text-[#083827] transition-all hover:border-emerald-200 hover:bg-emerald-50 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#14A068]/40"
              onClick={() => setIsMobileOpen(true)}
            >
              <Menu className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#083827] text-emerald-100 shadow-sm shadow-emerald-950/20">
                {!isSessionReady ? (
                  <span aria-hidden className="h-4 w-4" />
                ) : isAdmin ? (
                  <ShieldAlert className="h-4 w-4" />
                ) : (
                  <Stethoscope className="h-4 w-4" />
                )}
              </span>
              <span className="text-sm font-bold tracking-tight text-[#0d3827]">AnimaUnity</span>
            </div>
          </div>
          <span className="max-w-[140px] truncate rounded-full border border-emerald-100 bg-emerald-50/60 px-2.5 py-1 text-[11px] font-semibold text-[#083827]/80">
            {userEmail || 'Portal'}
          </span>
        </header>

        {/* Konten halaman */}
        <main
          id="main-content"
          className="min-w-0 flex-1 overflow-x-auto p-4 sm:p-6 lg:p-8"
        >
          {isSessionReady ? children : <SessionLoading />}
        </main>
      </div>
    </div>
  );
}
