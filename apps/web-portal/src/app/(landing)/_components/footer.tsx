import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12 text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-black text-base">
                A
              </div>
              <span className="text-lg font-bold tracking-tight">AnimaUnity</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Unified digital infrastructure for shelters, veterinary practices, and adopters across Southeast Asia.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Platform</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><a href="#adoption-flow" className="hover:text-primary transition-colors">Digital Agreements</a></li>
              <li><a href="#ecosystem" className="hover:text-primary transition-colors">Shelter Intake</a></li>
              <li><a href="#trust-security" className="hover:text-primary transition-colors">SATUSEHAT FHIR RME</a></li>
              <li><a href="#trust-security" className="hover:text-primary transition-colors">PawHelp Midtrans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Stakeholders</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><Link href="/register?role=adopter" className="hover:text-primary transition-colors">Adopters & Donors</Link></li>
              <li><Link href="/register?role=shelter" className="hover:text-primary transition-colors">Shelter Managers</Link></li>
              <li><Link href="/register?role=clinic" className="hover:text-primary transition-colors">Licensed Vets</Link></li>
              <li><Link href="/login" className="hover:text-primary transition-colors">Portal Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Compliance & Trust</h4>
            <ul className="space-y-2 text-xs font-medium text-muted-foreground">
              <li>PDP Encrypted Data Storage</li>
              <li>SIP Practitioner Verified</li>
              <li>OAuth2 & Audit Logging</li>
              <li>ISO/IEC 27001 Aligned</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Anima Unity. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
