'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Building2, Heart, Stethoscope } from 'lucide-react';

export function CtaSection() {
  return (
    <section className="py-16 sm:py-20 bg-muted/40 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl font-black tracking-tight text-foreground">
            Ready to Streamline Your Animal Care Operations?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Select your organization type below to launch your workspace with digital contracts and SATUSEHAT integration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="border-2 border-border p-6 bg-card flex flex-col justify-between hover:border-primary transition-colors">
            <div className="space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">For Adopters</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Browse verified animal profiles, submit digital adoption applications, and sign legally binding adoption agreements online.
              </p>
            </div>
            <Button className="mt-6 w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs">
              <Link href="/register?role=adopter" className="flex items-center justify-center w-full">
                Find Animals <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </Card>

          <Card className="border-2 border-border p-6 bg-card flex flex-col justify-between hover:border-primary transition-colors">
            <div className="space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">For Shelters</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Manage animal intake, publish adoption listings, generate QR identification tags, and collect verified donor funds via Midtrans.
              </p>
            </div>
            <Button variant="outline" className="mt-6 w-full border-border text-foreground hover:bg-accent font-bold text-xs">
              <Link href="/register?role=shelter" className="flex items-center justify-center w-full">
                Register Shelter <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </Card>

          <Card className="border-2 border-border p-6 bg-card flex flex-col justify-between hover:border-primary transition-colors">
            <div className="space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                <Stethoscope className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">For Vets & Clinics</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Verify SIP practitioner credentials, digitize outpatient medical records (RME), and integrate with SATUSEHAT Kemenkes RI.
              </p>
            </div>
            <Button variant="outline" className="mt-6 w-full border-border text-foreground hover:bg-accent font-bold text-xs">
              <Link href="/register?role=clinic" className="flex items-center justify-center w-full">
                Register Clinic <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
