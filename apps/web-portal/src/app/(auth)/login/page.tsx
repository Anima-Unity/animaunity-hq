'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Cookies from 'js-cookie';
import { Lock, Mail, Loader2, AlertCircle, Stethoscope } from 'lucide-react';
import axios from 'axios';

import { loginSchema, type LoginFormData } from '@/features/auth/types/auth.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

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
  } catch (err) {
    console.error('Failed to parse JWT:', err);
    return null;
  }
}

function extractAllRoles(resData: any, tokenPayload: JwtPayload | null): string[] {
  const rolesSet = new Set<string>();

  const userObj = resData?.user || resData?.data?.user;
  if (userObj?.role) rolesSet.add(String(userObj.role).toUpperCase());
  if (Array.isArray(userObj?.roles)) {
    userObj.roles.forEach((r: any) => rolesSet.add(String(r).toUpperCase()));
  }

  if (tokenPayload) {
    if (tokenPayload.role) {
      rolesSet.add(String(tokenPayload.role).toUpperCase());
    }

    if (Array.isArray(tokenPayload.roles)) {
      tokenPayload.roles.forEach((r: any) => rolesSet.add(String(r).toUpperCase()));
    } else if (typeof tokenPayload.roles === 'string') {
      rolesSet.add(tokenPayload.roles.toUpperCase());
    }

    if (Array.isArray(tokenPayload.authorities)) {
      tokenPayload.authorities.forEach((auth: any) => {
        if (typeof auth === 'string') {
          rolesSet.add(auth.toUpperCase());
        } else if (auth?.authority) {
          rolesSet.add(String(auth.authority).toUpperCase());
        }
      });
    }
  }

  return Array.from(rolesSet);
}

function LoginForm() {
  const searchParams = useSearchParams();
  const isRegistered = searchParams.get('registered') === 'true';
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const isBusy = isSubmitting || isRedirecting;

  const onSubmit = async (data: LoginFormData) => {
    setErrorMessage(null);
    try {
      const targetUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/auth/login`;

      const response = await axios.post(targetUrl, {
        email: data.email,
        password: data.password,
      });

      const resData = response.data;

      const token =
        resData?.accessToken ||
        resData?.data?.accessToken ||
        resData?.token ||
        resData?.data?.token ||
        resData?.access_token ||
        resData?.data?.access_token;

      if (!token) {
        throw new Error('Token otentikasi tidak ditemukan dalam respons.');
      }

      // Kunci UI dan aktifkan status redirect
      setIsRedirecting(true);

      Cookies.set('access_token', token, {
        expires: 1,
        path: '/',
        sameSite: 'lax',
      });

      const payload = parseJwt(token);
      const roles = extractAllRoles(resData, payload);

      const isSuperAdmin = roles.some((r) =>
        ['ROLE_SUPER_ADMIN', 'SUPER_ADMIN', 'ROLE_SUPERADMIN', 'SUPERADMIN', 'ROLE_ADMIN', 'ADMIN'].includes(r)
      );
      const isDoctorOrClinic = roles.some((r) =>
        ['ROLE_DOCTOR', 'DOCTOR', 'ROLE_CLINIC_ADMIN', 'CLINIC_ADMIN'].includes(r)
      );

      if (isSuperAdmin) {
        window.location.replace('/admin/doctors-verify');
      } else if (isDoctorOrClinic) {
        window.location.replace('/doctor/appointments');
      } else {
        // Akun terdaftar sebagai role user: arahkan langsung ke formulir pengajuan profil SIP
        window.location.replace('/doctor/onboarding');
      }
    } catch (err: unknown) {
      setIsRedirecting(false);
      if (axios.isAxiosError(err)) {
        const message =
          err.response?.data?.message ||
          err.response?.data?.error ||
          'Email atau kata sandi salah.';
        setErrorMessage(message);
      } else if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage('Terjadi kesalahan saat proses login.');
      }
    }
  };

  return (
    <Card className="border-border/60 shadow-lg">
      <CardHeader className="space-y-2">
        <div className="flex items-center gap-2 text-primary">
          <Stethoscope className="w-6 h-6" />
          <span className="font-semibold tracking-tight text-sm uppercase">Portal Operasional</span>
        </div>
        <CardTitle className="text-2xl font-bold">Selamat Datang</CardTitle>
        <CardDescription>
          Masuk dengan akun Dokter Hewan, Admin Klinik, atau Super Admin.
        </CardDescription>
      </CardHeader>

              <CardContent>
          {isRegistered && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400 text-xs">
              <Stethoscope className="h-4 w-4 shrink-0" />
              <span>Akun Anda berhasil didaftarkan. Silakan masuk.</span>
            </div>
          )}
        {errorMessage && (
          <div className="mb-4 flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p>{errorMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit, (err) => console.error('Form validation errors:', err))} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground" htmlFor="email">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="dokter@animaunity.com"
                className="pl-9"
                disabled={isBusy}
                {...register('email')}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground" htmlFor="password">
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="pl-9"
                disabled={isBusy}
                {...register('password')}
              />
            </div>
            {errors.password && (
              <p className="text-xs text-destructive">{errors.password.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full mt-2" disabled={isBusy}>
            {isBusy ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isRedirecting ? 'Mengarahkan ke Dashboard...' : 'Memproses...'}
              </>
            ) : (
              'Masuk ke Portal'
            )}
          </Button>
        </form>

        <div className="mt-6 text-center text-xs text-muted-foreground">
          Belum memiliki akun praktisi?{" "}
          <Link
            href="/register"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Daftar Sekarang
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
