import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

interface JwtPayload {
  sub?: string;
  email?: string;
  role?: string;
  roles?: string[] | string;
  authorities?: (string | { authority: string })[];
  exp?: number;
}

function parseJwt(token: string): JwtPayload | null {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

function extractRoles(payload: JwtPayload | null): string[] {
  if (!payload) return [];
  const rolesSet = new Set<string>();

  if (payload.role) {
    rolesSet.add(payload.role.toUpperCase());
  }

  if (Array.isArray(payload.roles)) {
    payload.roles.forEach((r) => rolesSet.add(String(r).toUpperCase()));
  } else if (typeof payload.roles === 'string') {
    rolesSet.add(payload.roles.toUpperCase());
  }

  if (Array.isArray(payload.authorities)) {
    payload.authorities.forEach((auth) => {
      if (typeof auth === 'string') {
        rolesSet.add(auth.toUpperCase());
      } else if (auth?.authority) {
        rolesSet.add(auth.authority.toUpperCase());
      }
    });
  }

  return Array.from(rolesSet);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('access_token')?.value;

  const isPortalRoute = pathname.startsWith('/doctor') || pathname.startsWith('/admin');
  const isAuthRoute = pathname === '/login';

  // 1. Guarding Unauthenticated Users
  if (isPortalRoute) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    const payload = parseJwt(token);
    if (!payload || (payload.exp && payload.exp * 1000 < Date.now())) {
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete('access_token');
      return response;
    }

    const roles = extractRoles(payload);
    const isSuperAdmin = roles.some((r) =>
      ['ROLE_SUPER_ADMIN', 'SUPER_ADMIN', 'ROLE_SUPERADMIN', 'SUPERADMIN', 'ROLE_ADMIN', 'ADMIN'].includes(r)
    );
    const isDoctorOrClinic = roles.some((r) =>
      ['ROLE_DOCTOR', 'DOCTOR', 'ROLE_CLINIC_ADMIN', 'CLINIC_ADMIN'].includes(r)
    );

    // Otorisasi Rute Admin
    if (pathname.startsWith('/admin') && !isSuperAdmin) {
      if (isDoctorOrClinic) {
        return NextResponse.redirect(new URL('/doctor/appointments', request.url));
      }
      return NextResponse.redirect(new URL('/doctor/onboarding', request.url));
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Otorisasi Rute Dokter / Klinik
    if (pathname.startsWith('/doctor')) {
      // Khusus onboarding: boleh diakses siapa saja yang terautentikasi
      if (pathname.startsWith('/doctor/onboarding')) {
        return NextResponse.next();
      }

      if (!isDoctorOrClinic) {
        if (isSuperAdmin) {
          return NextResponse.redirect(new URL('/admin/doctors-verify', request.url));
        }
        // Akun belum dielevasi diarahkan ke onboarding
        return NextResponse.redirect(new URL('/doctor/onboarding', request.url));
      }
    }
  }

  // 2. Redirect Authenticated User from /login
  if (isAuthRoute && token) {
    const payload = parseJwt(token);
    if (payload && (!payload.exp || payload.exp * 1000 >= Date.now())) {
      const roles = extractRoles(payload);
      const isSuperAdmin = roles.some((r) =>
        ['ROLE_SUPER_ADMIN', 'SUPER_ADMIN', 'ROLE_SUPERADMIN', 'SUPERADMIN', 'ROLE_ADMIN', 'ADMIN'].includes(r)
      );
      const isDoctorOrClinic = roles.some((r) =>
        ['ROLE_DOCTOR', 'DOCTOR', 'ROLE_CLINIC_ADMIN', 'CLINIC_ADMIN'].includes(r)
      );

      if (isSuperAdmin) {
        return NextResponse.redirect(new URL('/admin/doctors-verify', request.url));
      }
      if (isDoctorOrClinic) {
        return NextResponse.redirect(new URL('/doctor/appointments', request.url));
      }
      return NextResponse.redirect(new URL('/doctor/onboarding', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/doctor/:path*', '/admin/:path*', '/login'],
};
