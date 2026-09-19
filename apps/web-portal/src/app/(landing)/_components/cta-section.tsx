'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Building2, Stethoscope } from 'lucide-react';

export function CtaSection() {
  return (
    <section className="py-24 bg-card border-t border-border/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
            Begin Connection
          </span>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            Build a Better Connected Life <br />
            for Every Animal.
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Identity creates continuity. Relationships create care. Community creates change. Join the ecosystem shaping animal welfare across Southeast Asia.
          </p>

          {/* Ecosystem Entry Roles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left pt-8 max-w-3xl mx-auto">
            <Link
              href="/register?role=adopter"
              className="p-6 rounded-2xl bg-background border border-border/80 hover:border-primary transition-colors group space-y-3"
            >
              <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                <Heart className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                For Adopters & Guardians
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Register your companion, receive a QR identity tag, and maintain continuous digital health records.
              </p>
            </Link>

            <Link
              href="/register?role=shelter"
              className="p-6 rounded-2xl bg-background border border-border/80 hover:border-primary transition-colors group space-y-3"
            >
              <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                <Building2 className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                For Shelters & Rescuers
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Streamline animal intake, issue digital adoption contracts, and accept transparent donations.
              </p>
            </Link>

            <Link
              href="/register?role=clinic"
              className="p-6 rounded-2xl bg-background border border-border/80 hover:border-primary transition-colors group space-y-3"
            >
              <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                <Stethoscope className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                For Vets & Clinics
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Verify SIP credentials, digitize RME outpatient records, and sync with SATUSEHAT standards.
              </p>
            </Link>
          </div>

          <div className="pt-6">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md transition-transform active:scale-95"
            >
              <span>Join Anima Unity Ecosystem</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
