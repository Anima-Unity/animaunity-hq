'use client';

import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { Menu, Stethoscope } from 'lucide-react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Button } from '@/components/ui/button';

function parseJwt(token: string): any {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(escape(atob(base64))));
  } catch {
    return null;
  }
}

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [userRole, setUserRole] = useState<string>('ROLE_DOCTOR');
  const [userEmail, setUserEmail] = useState<string>('');

  useEffect(() => {
    const token = Cookies.get('access_token');
    if (token) {
      const payload = parseJwt(token);
      if (payload) {
        setUserEmail(payload.email || payload.sub || '');
        const role =
          payload.role ||
          (Array.isArray(payload.roles) ? payload.roles[0] : null) ||
          'ROLE_DOCTOR';
        setUserRole(role);
      }
    }
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* 1. Sidebar Desktop (Hidden di Mobile, Visible di md+) */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-30 shadow-sm">
        <AppSidebar userRole={userRole} userEmail={userEmail} />
      </aside>

      {/* 2. Mobile Drawer / Sidebar Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop Blur */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />
          {/* Panel Sidebar Mobile */}
          <div className="relative w-72 max-w-[80vw] h-full shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            <AppSidebar
              userRole={userRole}
              userEmail={userEmail}
              onCloseMobile={() => setIsMobileOpen(false)}
            />
          </div>
        </div>
      )}

      {/* 3. Main Content Wrapper */}
      <div className="flex flex-1 flex-col md:pl-64 min-w-0">
        {/* Mobile Header Bar (Hanya muncul di Mobile) */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-card/95 px-4 backdrop-blur-sm md:hidden">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setIsMobileOpen(true)}
            >
              <Menu className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <Stethoscope className="h-4 w-4" />
              <span>AnimaUnity</span>
            </div>
          </div>
          <span className="text-[11px] font-medium text-muted-foreground truncate max-w-[140px]">
            {userEmail || 'Portal'}
          </span>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-auto min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
