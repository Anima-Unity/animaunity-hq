import React from 'react';
import { Space_Grotesk, Space_Mono } from 'next/font/google';
import { LocaleProvider } from '@/components/i18n/locale-provider';
import { Header } from './_components/header';
import { Footer } from './_components/footer';

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const mono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Anima Unity — Platform Kesejahteraan Hewan',
  description:
    'Anima Unity menghubungkan penyelamat, shelter, adopter, dokter hewan, dan donatur agar setiap hewan dikenali, dirawat, dan dijaga sepanjang hidupnya.',
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider initialLocale="en-US">
      <div className={`landing-theme ${display.variable} ${mono.variable} w-full relative min-h-screen flex flex-col bg-neutral-50 font-sans text-neutral-900 selection:bg-primary/20 selection:text-primary`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </LocaleProvider>
  );
}
