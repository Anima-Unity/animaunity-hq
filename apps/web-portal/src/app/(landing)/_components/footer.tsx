'use client';

import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-background py-16 text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black text-sm">
                A
              </div>
              <span className="text-lg font-bold tracking-tight">
                Anima<span className="text-primary font-medium">Unity</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
              An operating system for animal welfare. Connecting persistent identity, lifelong guardianship, digital records, and community action into one continuous ecosystem.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Ecosystem</h4>
            <ul className="space-y-2 text-xs font-medium text-muted-foreground">
              <li><a href="#identity" className="hover:text-foreground transition-colors">Identity System</a></li>
              <li><a href="#relationships" className="hover:text-foreground transition-colors">Relationship System</a></li>
              <li><a href="#integration" className="hover:text-foreground transition-colors">Integration & QR Tags</a></li>
              <li><a href="#community" className="hover:text-foreground transition-colors">Community Layer</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Stakeholders</h4>
            <ul className="space-y-2 text-xs font-medium text-muted-foreground">
              <li><Link href="/register?role=adopter" className="hover:text-foreground transition-colors">Guardians & Adopters</Link></li>
              <li><Link href="/register?role=shelter" className="hover:text-foreground transition-colors">Shelters & Rescuers</Link></li>
              <li><Link href="/register?role=clinic" className="hover:text-foreground transition-colors">Licensed Vets</Link></li>
              <li><Link href="/login" className="hover:text-foreground transition-colors">Platform Sign In</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Trust & Standards</h4>
            <ul className="space-y-2 text-xs font-mono text-[11px] text-muted-foreground">
              <li>PDP Encrypted Records</li>
              <li>SIP Practitioner Verified</li>
              <li>SATUSEHAT FHIR Aligned</li>
              <li>Midtrans Secure Funding</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
          <p>© {new Date().getFullYear()} Anima Unity. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
