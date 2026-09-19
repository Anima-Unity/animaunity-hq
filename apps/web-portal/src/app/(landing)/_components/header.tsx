import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg p-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-black text-lg shadow-sm">
            A
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Anima<span className="text-primary">Unity</span>
          </span>
        </Link>

        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-8 text-sm font-semibold text-muted-foreground">
          <a href="#adoption-flow" className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-0.5">
            Adoption Flow
          </a>
          <a href="#ecosystem" className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-0.5">
            For Shelters & Vets
          </a>
          <a href="#trust-security" className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-0.5">
            Verification & PDP
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" className="text-foreground hover:text-primary hover:bg-accent font-semibold text-sm">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm shadow-sm">
            <Link href="/register">Register Shelter / Clinic</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
