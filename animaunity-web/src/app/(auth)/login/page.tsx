'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Cookies from 'js-cookie';
import {
  Lock,
  Mail,
  Loader2,
  AlertCircle,
  Stethoscope,
  Eye,
  EyeOff,
  ArrowRight,
  X,
} from 'lucide-react';
import axios from 'axios';

import { loginSchema, type LoginFormData } from '@/features/auth/types/auth.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

/* ════════════════════════════════════════════════════════════════
 * LOGIKA AUTH — tidak diubah sama sekali (parseJwt, extractAllRoles,
 * onSubmit, redirect per-role). Hanya lapisan UI/UX di bawahnya.
 * ════════════════════════════════════════════════════════════════ */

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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function extractAllRoles(resData: unknown, tokenPayload: JwtPayload | null): string[] {
  const rolesSet = new Set<string>();
  const root = isRecord(resData) ? resData : {};
  const data = isRecord(root.data) ? root.data : {};
  const userObj = isRecord(root.user) ? root.user : data.user;

  if (isRecord(userObj)) {
    if (userObj.role) rolesSet.add(String(userObj.role).toUpperCase());
    if (Array.isArray(userObj.roles)) {
      userObj.roles.forEach((role: unknown) => rolesSet.add(String(role).toUpperCase()));
    }
  }

  if (tokenPayload) {
    if (tokenPayload.role) rolesSet.add(tokenPayload.role.toUpperCase());

    if (Array.isArray(tokenPayload.roles)) {
      tokenPayload.roles.forEach((role) => rolesSet.add(String(role).toUpperCase()));
    } else if (typeof tokenPayload.roles === 'string') {
      rolesSet.add(tokenPayload.roles.toUpperCase());
    }

    tokenPayload.authorities?.forEach((authority) => {
      if (typeof authority === 'string') {
        rolesSet.add(authority.toUpperCase());
      } else if (authority.authority) {
        rolesSet.add(authority.authority.toUpperCase());
      }
    });
  }

  return Array.from(rolesSet);
}

/* ════════════════════════════════════════════════════════════════
 * LAPISAN UI
 * ════════════════════════════════════════════════════════════════ */

const LUNA_IMAGE =
  'https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/1251e1b7-e981-47d7-a692-d3cb959b471c.png';

type HeartParticle = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  tone: boolean;
};

const vars = (o: Record<string, string | number>) => o as React.CSSProperties;

const SPOT_MASK =
  'radial-gradient(240px circle at var(--mx) var(--my), #000 0%, transparent 100%)';

/* CSS custom (prefix "lgn-") → self-contained, tanpa ubah tailwind.config / globals.css */
const CSS = `
.lgn-wrap{--mx:50%;--my:25%;--px:0;--py:0}

/* Cahaya yang mengikuti kursor (border + dot grid) */
.lgn-spot{opacity:.55;transition:opacity .5s ease}
.lgn-wrap[data-active='true'] .lgn-spot{opacity:1}

/* Parallax orb latar */
.lgn-par{translate:calc(var(--px) * var(--kx,0px)) calc(var(--py) * var(--ky,0px));transition:translate .5s ease-out}

/* Entrance berurutan (backwards = kembali normal setelah selesai) */
@keyframes lgn-in{from{opacity:0;transform:translateY(var(--fy,12px))}to{opacity:1;transform:none}}
.lgn-rv{animation:lgn-in .7s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:var(--d,0ms)}
@keyframes lgn-pop{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}
.lgn-pop{animation:lgn-pop .35s cubic-bezier(.2,.7,.2,1) backwards}

/* Kartu bergetar saat gagal login / validasi */
@keyframes lgn-shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-7px)}40%,60%{transform:translateX(7px)}}
.lgn-shake{animation:lgn-shake .5s cubic-bezier(.36,.07,.19,.97)}

/* Progress bar indeterminate saat memproses */
@keyframes lgn-progress{0%{transform:translateX(-100%)}100%{transform:translateX(320%)}}
.lgn-progress{animation:lgn-progress 1.15s ease-in-out infinite}

/* Luna & hati */
@keyframes lgn-float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(1deg)}}
.lgn-float{animation:lgn-float 5s ease-in-out infinite}
@keyframes lgn-heart{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--r)) scale(1)}}
.lgn-heart{position:absolute;left:var(--x);top:var(--y);animation:lgn-heart 1s cubic-bezier(.2,.8,.3,1) forwards;will-change:transform,opacity}
@keyframes lgn-beat{0%,100%{transform:scale(1)}40%{transform:scale(1.4)}}
.lgn-beat{animation:lgn-beat .7s ease-in-out infinite}

/* Skeleton */
@keyframes lgn-pulse{0%,100%{opacity:1}50%{opacity:.5}}
.lgn-skel{animation:lgn-pulse 1.6s ease-in-out infinite}

@media (prefers-reduced-motion: reduce){
  .lgn-rv,.lgn-pop,.lgn-shake,.lgn-progress,.lgn-float,.lgn-beat,.lgn-skel{animation:none!important}
  .lgn-par,.lgn-spot{transition:none!important}
  .lgn-par{translate:none!important}
  .lgn-heart{display:none}
  .lgn-progress{width:100%!important}
}
`;

/* Link/kolom input: gaya yang dipakai bersama agar konsisten dengan hero & CTA */
const INPUT_CLS =
  'h-12 rounded-xl border-emerald-100 bg-white pl-10 text-sm text-[#0d3827] shadow-2xs transition-all placeholder:text-neutral-400 hover:border-emerald-200 focus-visible:border-[#14A068] focus-visible:ring-[3px] focus-visible:ring-[#14A068]/15 aria-[invalid=true]:border-rose-300 aria-[invalid=true]:ring-rose-200/60';

const LABEL_CLS = 'text-xs font-bold tracking-wide text-[#083827]/80';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="lgn-pop flex items-center gap-1.5 text-xs font-semibold text-rose-600"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      {message}
    </p>
  );
}

function LoginForm() {
  const searchParams = useSearchParams();
  const isRegistered = searchParams.get('registered') === 'true';
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  // UI-only state
  const [showPassword, setShowPassword] = useState(false);
  const [capsOn, setCapsOn] = useState(false);
  const [petting, setPetting] = useState(false);
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const isBusy = isSubmitting || isRedirecting;
  const passwordField = register('password');

  /* Cahaya border + parallax mengikuti kursor di seluruh layar (tanpa re-render) */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const { clientX, clientY } = e;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${clientX - r.left}px`);
        el.style.setProperty('--my', `${clientY - r.top}px`);
        el.style.setProperty('--px', ((clientX / window.innerWidth) * 2 - 1).toFixed(3));
        el.style.setProperty('--py', ((clientY / window.innerHeight) * 2 - 1).toFixed(3));
        el.dataset.active = 'true';
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.dataset.active = 'false';
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  /* Kartu bergetar pada error */
  const shake = useCallback(() => {
    const el = borderRef.current;
    if (!el) return;
    el.classList.remove('lgn-shake');
    void el.offsetWidth; // restart animasi
    el.classList.add('lgn-shake');
  }, []);

  useEffect(() => {
    if (errorMessage) shake();
  }, [errorMessage, shake]);

  useEffect(() => {
    if (submitCount > 0 && Object.keys(errors).length > 0) shake();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitCount]);

  /* Colek Luna → hati beterbangan */
  const petLuna = (e: React.MouseEvent) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const r = wrap.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const batch: HeartParticle[] = Array.from({ length: 7 }, () => ({
      id: ++idRef.current,
      x,
      y,
      dx: (Math.random() - 0.5) * 120,
      dy: -(40 + Math.random() * 90),
      rot: (Math.random() - 0.5) * 50,
      size: 12 + Math.random() * 12,
      tone: Math.random() > 0.5,
    }));
    setHearts((prev) => [...prev.slice(-14), ...batch]);
    window.setTimeout(
      () => setHearts((prev) => prev.filter((h) => !batch.some((b) => b.id === h.id))),
      1100,
    );
  };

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
    <div ref={wrapRef} data-active="false" className="lgn-wrap relative isolate mx-auto w-full max-w-md">
      <style>{CSS}</style>

      {/* Orb latar (bergerak berlawanan arah kursor) */}
      <div aria-hidden className="pointer-events-none absolute -inset-8 -z-10">
        <div
          className="lgn-par absolute -left-6 -top-6 h-48 w-48 rounded-full bg-emerald-200/50 blur-3xl"
          style={vars({ '--kx': '-16px', '--ky': '-12px' })}
        />
        <div
          className="lgn-par absolute -bottom-4 -right-4 h-44 w-44 rounded-full bg-sky-200/60 blur-3xl"
          style={vars({ '--kx': '16px', '--ky': '12px' })}
        />
      </div>

      {/* Border bercahaya: 1px gradient yang mengikuti kursor */}
      <div
        ref={borderRef}
        aria-busy={isBusy}
        className="relative rounded-[30px] bg-emerald-100/80 p-px shadow-xl shadow-emerald-950/5"
      >
        <div
          aria-hidden
          className="lgn-spot pointer-events-none absolute inset-0 rounded-[30px]"
          style={{
            background:
              'radial-gradient(320px circle at var(--mx) var(--my), rgba(20,160,104,.7), rgba(20,160,104,0) 70%)',
          }}
        />

        <Card className="relative gap-0 overflow-hidden rounded-[29px] border-0 bg-white/90 py-0 shadow-none backdrop-blur-xl">
          {/* Progress bar saat memproses */}
          {isBusy && (
            <div aria-hidden className="absolute inset-x-0 top-0 z-20 h-0.5 overflow-hidden bg-emerald-100">
              <div className="lgn-progress h-full w-1/3 rounded-full bg-gradient-to-r from-[#14A068] via-emerald-300 to-[#14A068]" />
            </div>
          )}

          {/* Dekorasi: dot grid dasar + dot yang menyala di bawah kursor */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(#14A068_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-15"
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, #000, transparent)',
              maskImage: 'linear-gradient(to bottom, #000, transparent)',
            }}
          />
          <div
            aria-hidden
            className="lgn-spot pointer-events-none absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(rgba(20,160,104,.5) 1.2px, transparent 1.2px)',
              backgroundSize: '16px 16px',
              WebkitMaskImage: SPOT_MASK,
              maskImage: SPOT_MASK,
            }}
          />

          <CardHeader className="relative gap-3 bg-gradient-to-br from-[#e7f7ef]/80 via-white/0 to-transparent px-6 pb-2 pt-7 sm:px-8 sm:pt-8">
            {/* Luna (klik untuk hujan hati) */}
            <div
              aria-hidden
              onClick={petLuna}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPetting(true)}
              onPointerLeave={() => setPetting(false)}
              className="lgn-rv absolute right-5 top-5 cursor-pointer sm:right-7 sm:top-7"
              style={vars({ '--d': '350ms' })}
            >
              <div className="lgn-float grid h-14 w-14 place-items-center rounded-2xl border border-emerald-100 bg-white/90 shadow-xs transition-transform duration-300 hover:rotate-6 hover:scale-110">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={LUNA_IMAGE}
                  alt=""
                  draggable={false}
                  decoding="async"
                  className="h-full w-full object-contain p-1"
                />
              </div>
            </div>

            {/* Badge */}
            <div
              className="lgn-rv inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-[11px] font-bold text-emerald-900 shadow-2xs backdrop-blur"
              style={vars({ '--d': '0ms' })}
            >
              <Stethoscope className="h-3.5 w-3.5 text-emerald-700" />
              <span className="uppercase tracking-wider">Portal Operasional</span>
            </div>

            <div className="lgn-rv" style={vars({ '--d': '100ms' })}>
              <CardTitle className="font-handwriting text-4xl font-black leading-[1] tracking-tight text-[#0d3827] sm:text-5xl">
                Selamat Datang
                <span
                  aria-hidden
                  className={`ml-1.5 inline-block rotate-12 align-top text-2xl font-normal text-rose-400 sm:text-3xl ${
                    petting ? 'lgn-beat' : ''
                  }`}
                >
                  ♡
                </span>
              </CardTitle>
            </div>

            <div className="lgn-rv" style={vars({ '--d': '200ms' })}>
              <CardDescription className="max-w-[22rem] text-xs font-medium leading-relaxed text-neutral-600 sm:text-sm">
                Masuk dengan akun Dokter Hewan, Admin Klinik, atau Super Admin.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="relative px-6 pb-7 pt-5 sm:px-8 sm:pb-8">
            {isRegistered && (
              <div
                role="status"
                className="lgn-pop mb-4 flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-800"
              >
                <Stethoscope className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Akun Anda berhasil didaftarkan. Silakan masuk.</span>
              </div>
            )}
            {errorMessage && (
              <div
                role="alert"
                className="lgn-pop mb-4 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <p className="flex-1 font-medium leading-snug">{errorMessage}</p>
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  aria-label="Tutup pesan kesalahan"
                  className="-m-1 grid h-6 w-6 shrink-0 place-items-center rounded-lg text-rose-500 transition-colors hover:bg-rose-100 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit, (err) => console.error('Form validation errors:', err))}
              className="space-y-4"
              noValidate
            >
              {/* Email */}
              <div className="lgn-rv space-y-2" style={vars({ '--d': '300ms' })}>
                <label className={LABEL_CLS} htmlFor="email">
                  Email
                </label>
                <div className="group relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 transition-colors duration-300 group-focus-within:text-[#14A068]" />
                  <Input
                    id="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="dokter@animaunity.com"
                    className={INPUT_CLS}
                    disabled={isBusy}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    {...register('email')}
                  />
                </div>
                <FieldError id="email-error" message={errors.email?.message} />
              </div>

              {/* Kata sandi */}
              <div className="lgn-rv space-y-2" style={vars({ '--d': '380ms' })}>
                <label className={LABEL_CLS} htmlFor="password">
                  Kata Sandi
                </label>
                <div className="group relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 transition-colors duration-300 group-focus-within:text-[#14A068]" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className={`${INPUT_CLS} pr-11`}
                    disabled={isBusy}
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                    {...passwordField}
                    onBlur={(e) => {
                      passwordField.onBlur(e);
                      setCapsOn(false);
                    }}
                    onKeyDown={(e) => setCapsOn(e.getModifierState('CapsLock'))}
                    onKeyUp={(e) => setCapsOn(e.getModifierState('CapsLock'))}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    disabled={isBusy}
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    aria-pressed={showPassword}
                    className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-neutral-400 transition-colors hover:bg-emerald-50 hover:text-[#083827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/40 disabled:pointer-events-none"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {capsOn && (
                  <p className="lgn-pop flex items-center gap-1.5 text-xs font-semibold text-amber-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    Caps Lock sedang aktif
                  </p>
                )}
                <FieldError id="password-error" message={errors.password?.message} />
              </div>

              <div className="lgn-rv" style={vars({ '--d': '460ms' })}>
                <Button
                  type="submit"
                  disabled={isBusy}
                  className="group relative mt-2 h-12 w-full overflow-hidden rounded-2xl bg-[#083827] text-xs font-bold text-white shadow-lg shadow-emerald-950/20 transition-all hover:bg-[#05291c] hover:shadow-xl hover:shadow-emerald-950/25 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:opacity-90 sm:text-sm"
                >
                  {/* Kilau yang menyapu saat hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%]"
                  />
                  {isBusy ? (
                    <>
                      <Loader2 className="relative mr-2 h-4 w-4 animate-spin" />
                      <span className="relative">
                        {isRedirecting ? 'Mengarahkan ke Dashboard...' : 'Memproses...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="relative">Masuk ke Portal</span>
                      <ArrowRight className="relative ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </div>
            </form>

            <div
              className="lgn-rv mt-6 rounded-2xl border border-emerald-100 bg-emerald-50/50 px-4 py-3 text-center text-xs text-neutral-600"
              style={vars({ '--d': '540ms' })}
            >
              Belum memiliki akun praktisi?{' '}
              <Link
                href="/register"
                className="group/link inline-flex items-center gap-1 rounded font-bold text-[#14A068] underline-offset-4 transition-colors hover:text-[#083827] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/40"
              >
                Daftar Sekarang
                <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Hati yang meledak saat Luna diklik */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-30">
        {hearts.map((h) => (
          <span
            key={h.id}
            className={`lgn-heart font-sans leading-none ${h.tone ? 'text-rose-500' : 'text-rose-400'}`}
            style={{
              fontSize: h.size,
              ...vars({
                '--x': `${h.x}px`,
                '--y': `${h.y}px`,
                '--dx': `${h.dx}px`,
                '--dy': `${h.dy}px`,
                '--r': `${h.rot}deg`,
              }),
            }}
          >
            ♥
          </span>
        ))}
      </div>
    </div>
  );
}

/* Fallback Suspense: kerangka kartu agar tidak ada layout shift */
function LoginSkeleton() {
  return (
    <div className="mx-auto w-full max-w-md" aria-hidden>
      <style>{CSS}</style>
      <div className="lgn-skel rounded-[30px] border border-emerald-100/80 bg-white/80 p-8 shadow-xl shadow-emerald-950/5">
        <div className="h-6 w-40 rounded-full bg-emerald-100" />
        <div className="mt-5 h-10 w-56 rounded-xl bg-emerald-100/80" />
        <div className="mt-3 h-3 w-72 max-w-full rounded-full bg-neutral-200/70" />
        <div className="mt-8 h-12 rounded-xl bg-neutral-100" />
        <div className="mt-4 h-12 rounded-xl bg-neutral-100" />
        <div className="mt-6 h-12 rounded-2xl bg-[#083827]/80" />
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginForm />
    </Suspense>
  );
}
