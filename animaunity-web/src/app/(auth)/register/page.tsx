'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import {
  Lock,
  Mail,
  User,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  X,
} from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

/* ════════════════════════════════════════════════════════════════
 * KONFIGURASI UI & ANIMASI (Konsisten dengan Login)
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

const CSS = `
.reg-wrap{--mx:50%;--my:25%;--px:0;--py:0}
.reg-spot{opacity:.55;transition:opacity .5s ease}
.reg-wrap[data-active='true'] .reg-spot{opacity:1}
.reg-par{translate:calc(var(--px) * var(--kx,0px)) calc(var(--py) * var(--ky,0px));transition:translate .5s ease-out}

@keyframes reg-in{from{opacity:0;transform:translateY(var(--fy,12px))}to{opacity:1;transform:none}}
.reg-rv{animation:reg-in .7s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:var(--d,0ms)}
@keyframes reg-pop{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}
.reg-pop{animation:reg-pop .35s cubic-bezier(.2,.7,.2,1) backwards}
@keyframes reg-shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-7px)}40%,60%{transform:translateX(7px)}}
.reg-shake{animation:reg-shake .5s cubic-bezier(.36,.07,.19,.97)}
@keyframes reg-progress{0%{transform:translateX(-100%)}100%{transform:translateX(320%)}}
.reg-progress{animation:reg-progress 1.15s ease-in-out infinite}

@keyframes reg-float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(1deg)}}
.reg-float{animation:reg-float 5s ease-in-out infinite}
@keyframes reg-heart{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--r)) scale(1)}}
.reg-heart{position:absolute;left:var(--x);top:var(--y);animation:reg-heart 1s cubic-bezier(.2,.8,.3,1) forwards;will-change:transform,opacity}
@keyframes reg-beat{0%,100%{transform:scale(1)}40%{transform:scale(1.4)}}
.reg-beat{animation:reg-beat .7s ease-in-out infinite}

@media (prefers-reduced-motion: reduce){
  .reg-rv,.reg-pop,.reg-shake,.reg-progress,.reg-float,.reg-beat{animation:none!important}
  .reg-par,.reg-spot{transition:none!important}
  .reg-par{translate:none!important}
  .reg-heart{display:none}
  .reg-progress{width:100%!important}
}
`;

const INPUT_CLS =
  'h-12 rounded-xl border-emerald-100 bg-white pl-10 text-sm text-[#0d3827] shadow-2xs transition-all placeholder:text-neutral-400 hover:border-emerald-200 focus-visible:border-[#14A068] focus-visible:ring-[3px] focus-visible:ring-[#14A068]/15';
const LABEL_CLS = 'text-xs font-bold tracking-wide text-[#083827]/80';

export default function RegisterPage() {
  const router = useRouter();

  // State Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  
  // State Interaksi & UI
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [petting, setPetting] = useState(false);
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  /* Pointer tracking untuk glow border & parallax */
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

  const shake = useCallback(() => {
    const el = borderRef.current;
    if (!el) return;
    el.classList.remove('reg-shake');
    void el.offsetWidth;
    el.classList.add('reg-shake');
  }, []);

  useEffect(() => {
    if (errorMessage) shake();
  }, [errorMessage, shake]);

  /* Interaksi Luna */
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

  /* Submit Handler */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (password !== passwordConfirmation) {
      setErrorMessage('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    setLoading(true);

    try {
      await apiClient.post('/auth/register', {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });

      setSuccess(true);
      setTimeout(() => {
        router.push('/login?registered=true');
      }, 2000);
    } catch (err: unknown) {
      const error = err as {
        response?: { data?: { message?: unknown } };
        message?: unknown;
      };
      const msg =
        (typeof error.response?.data?.message === 'string' && error.response.data.message) ||
        (typeof error.message === 'string' && error.message) ||
        'Gagal melakukan registrasi akun.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={wrapRef} data-active="false" className="reg-wrap relative isolate mx-auto w-full max-w-md">
      <style>{CSS}</style>

      {/* Orb latar */}
      <div aria-hidden className="pointer-events-none absolute -inset-8 -z-10">
        <div
          className="reg-par absolute -left-6 -top-6 h-48 w-48 rounded-full bg-emerald-200/50 blur-3xl"
          style={vars({ '--kx': '-16px', '--ky': '-12px' })}
        />
        <div
          className="reg-par absolute -bottom-4 -right-4 h-44 w-44 rounded-full bg-sky-200/60 blur-3xl"
          style={vars({ '--kx': '16px', '--ky': '12px' })}
        />
      </div>

      <div
        ref={borderRef}
        aria-busy={loading}
        className="relative rounded-[30px] bg-emerald-100/80 p-px shadow-xl shadow-emerald-950/5"
      >
        <div
          aria-hidden
          className="reg-spot pointer-events-none absolute inset-0 rounded-[30px]"
          style={{
            background:
              'radial-gradient(320px circle at var(--mx) var(--my), rgba(20,160,104,.7), rgba(20,160,104,0) 70%)',
          }}
        />

        <Card className="relative gap-0 overflow-hidden rounded-[29px] border-0 bg-white/90 py-0 shadow-none backdrop-blur-xl">
          {loading && (
            <div aria-hidden className="absolute inset-x-0 top-0 z-20 h-0.5 overflow-hidden bg-emerald-100">
              <div className="reg-progress h-full w-1/3 rounded-full bg-gradient-to-r from-[#14A068] via-emerald-300 to-[#14A068]" />
            </div>
          )}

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
            className="reg-spot pointer-events-none absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(rgba(20,160,104,.5) 1.2px, transparent 1.2px)',
              backgroundSize: '16px 16px',
              WebkitMaskImage: SPOT_MASK,
              maskImage: SPOT_MASK,
            }}
          />

          <CardHeader className="relative gap-3 bg-gradient-to-br from-[#e7f7ef]/80 via-white/0 to-transparent px-6 pb-2 pt-7 sm:px-8 sm:pt-8">
            <div
              aria-hidden
              onClick={petLuna}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPetting(true)}
              onPointerLeave={() => setPetting(false)}
              className="reg-rv absolute right-5 top-5 cursor-pointer sm:right-7 sm:top-7"
              style={vars({ '--d': '350ms' })}
            >
              <div className="reg-float grid h-14 w-14 place-items-center rounded-2xl border border-emerald-100 bg-white/90 shadow-xs transition-transform duration-300 hover:rotate-6 hover:scale-110">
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

            <div
              className="reg-rv inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-[11px] font-bold text-emerald-900 shadow-2xs backdrop-blur"
              style={vars({ '--d': '0ms' })}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
              <span className="uppercase tracking-wider">Pendaftaran Akun</span>
            </div>

            <div className="reg-rv" style={vars({ '--d': '100ms' })}>
              <CardTitle className="font-handwriting text-4xl font-black leading-[1] tracking-tight text-[#0d3827] sm:text-5xl">
                Bergabung
                <span
                  aria-hidden
                  className={`ml-1.5 inline-block rotate-12 align-top text-2xl font-normal text-rose-400 sm:text-3xl ${
                    petting ? 'reg-beat' : ''
                  }`}
                >
                  ♡
                </span>
              </CardTitle>
            </div>

            <div className="reg-rv" style={vars({ '--d': '200ms' })}>
              <CardDescription className="max-w-[22rem] text-xs font-medium leading-relaxed text-neutral-600 sm:text-sm">
                Buat akun Anda untuk mengakses ekosistem portal layanan AnimaUnity.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="relative px-6 pb-7 pt-5 sm:px-8 sm:pb-8">
            {success ? (
              <div className="reg-pop flex flex-col items-center justify-center space-y-4 py-8 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-emerald-100/50">
                  <CheckCircle2 className="h-12 w-12 text-[#14A068]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#083827]">Pendaftaran Berhasil!</h3>
                  <p className="mt-2 text-sm text-neutral-600">
                    Mengalihkan Anda ke halaman login...
                  </p>
                </div>
              </div>
            ) : (
              <>
                {errorMessage && (
                  <div
                    role="alert"
                    className="reg-pop mb-5 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p className="flex-1 font-medium leading-snug">{errorMessage}</p>
                    <button
                      type="button"
                      onClick={() => setErrorMessage(null)}
                      className="-m-1 grid h-6 w-6 shrink-0 place-items-center rounded-lg text-rose-500 transition-colors hover:bg-rose-100 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Nama Lengkap */}
                  <div className="reg-rv space-y-2" style={vars({ '--d': '300ms' })}>
                    <label className={LABEL_CLS} htmlFor="name">
                      Nama Lengkap
                    </label>
                    <div className="group relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 transition-colors duration-300 group-focus-within:text-[#14A068]" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="drh. Rina Wati"
                        className={INPUT_CLS}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={loading}
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="reg-rv space-y-2" style={vars({ '--d': '350ms' })}>
                    <label className={LABEL_CLS} htmlFor="email">
                      Alamat Email
                    </label>
                    <div className="group relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 transition-colors duration-300 group-focus-within:text-[#14A068]" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="dokter@animaunity.id"
                        className={INPUT_CLS}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={loading}
                        required
                      />
                    </div>
                  </div>

                  {/* Kata Sandi */}
                  <div className="reg-rv space-y-2" style={vars({ '--d': '400ms' })}>
                    <label className={LABEL_CLS} htmlFor="password">
                      Kata Sandi
                    </label>
                    <div className="group relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 transition-colors duration-300 group-focus-within:text-[#14A068]" />
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Minimal 8 karakter"
                        className={`${INPUT_CLS} pr-11`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        disabled={loading}
                        className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-neutral-400 transition-colors hover:bg-emerald-50 hover:text-[#083827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/40"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Konfirmasi Kata Sandi */}
                  <div className="reg-rv space-y-2" style={vars({ '--d': '450ms' })}>
                    <label className={LABEL_CLS} htmlFor="password_confirmation">
                      Konfirmasi Kata Sandi
                    </label>
                    <div className="group relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 transition-colors duration-300 group-focus-within:text-[#14A068]" />
                      <Input
                        id="password_confirmation"
                        type={showConfirm ? 'text' : 'password'}
                        placeholder="Ulangi kata sandi"
                        className={`${INPUT_CLS} pr-11`}
                        value={passwordConfirmation}
                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                        disabled={loading}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((v) => !v)}
                        disabled={loading}
                        className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-neutral-400 transition-colors hover:bg-emerald-50 hover:text-[#083827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/40"
                      >
                        {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="reg-rv pt-2" style={vars({ '--d': '500ms' })}>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="group relative h-12 w-full overflow-hidden rounded-2xl bg-[#083827] text-xs font-bold text-white shadow-lg shadow-emerald-950/20 transition-all hover:bg-[#05291c] hover:shadow-xl hover:shadow-emerald-950/25 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:opacity-90 sm:text-sm"
                    >
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%]"
                      />
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Memproses...
                        </>
                      ) : (
                        'Daftar Akun'
                      )}
                    </Button>
                  </div>
                </form>

                <div
                  className="reg-rv mt-6 rounded-2xl border border-emerald-100 bg-emerald-50/50 px-4 py-3 text-center text-xs text-neutral-600"
                  style={vars({ '--d': '550ms' })}
                >
                  Sudah memiliki akun?{' '}
                  <Link
                    href="/login"
                    className="group/link inline-flex items-center gap-1 rounded font-bold text-[#14A068] underline-offset-4 transition-colors hover:text-[#083827] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14A068]/40"
                  >
                    <ArrowLeft className="h-3 w-3 transition-transform duration-300 group-hover/link:-translate-x-0.5" />
                    Masuk ke Portal
                  </Link>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 z-30">
        {hearts.map((h) => (
          <span
            key={h.id}
            className={`reg-heart font-sans leading-none ${h.tone ? 'text-rose-500' : 'text-rose-400'}`}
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
