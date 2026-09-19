'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, ShieldCheck, FileCheck, ArrowRight, Building2, Heart } from 'lucide-react';

export function HeroSection() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      id: 1,
      title: '1. Animal Match & Request',
      detail: 'Adopter selects a verified animal profile and submits a formal adoption request with identity verification.',
      status: 'Adopter Verified',
      badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    },
    {
      id: 2,
      title: '2. Shelter Review & Approval',
      detail: 'Shelter managers review applicant background, audit trail, and schedule an optional virtual background check.',
      status: 'Shelter Approved',
      badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    },
    {
      id: 3,
      title: '3. Digital Agreement Signed',
      detail: 'Both parties sign a legal digital adoption contract with timestamped audit logging stored securely.',
      status: 'Legally Binding Contract',
      badgeClass: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-background py-12 lg:py-20 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2">
              <Badge variant="outline" className="px-3 py-1 text-xs font-bold uppercase tracking-wider border-primary text-primary bg-primary/5">
                Integrated Animal Welfare Infrastructure
              </Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.1]">
              From Adoption Request to Digital Agreement, <span className="text-primary underline decoration-primary/30 underline-offset-8">Every Step Signed</span> and Recorded.
            </h1>

            <p className="text-lg text-muted-foreground font-normal max-w-2xl leading-relaxed">
              Anima Unity connects verified shelters, rescuers, adopters, and medical clinics across Southeast Asia into a single transparent network with tamper-proof records.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base h-12 px-6 shadow-md">
                <Link href="/register?role=adopter" className="flex items-center">
                  <Heart className="mr-2 h-5 w-5" />
                  Find Animals Waiting
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-border text-foreground hover:bg-accent font-bold text-base h-12 px-6">
                <Link href="/register?role=shelter" className="flex items-center">
                  <Building2 className="mr-2 h-5 w-5" />
                  Register Shelter or Clinic
                </Link>
              </Button>
            </div>

            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-border/60 text-xs font-semibold text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                <span>Verified SIP Vets</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FileCheck className="h-4 w-4 text-primary shrink-0" />
                <span>PDP Enforced</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>SATUSEHAT Ready</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5" id="adoption-flow">
            <div className="rounded-2xl border-2 border-border bg-card p-6 shadow-xl relative">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
                <div>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest block">Live Workflow Preview</span>
                  <h3 className="text-lg font-bold text-card-foreground">Verified Adoption Record #AD-2026-89</h3>
                </div>
                <Badge className="bg-primary/10 text-primary border-0 font-bold">
                  Interactive Demo
                </Badge>
              </div>

              <div className="space-y-3 mb-6">
                {steps.map((step) => {
                  const isActive = activeStep === step.id;
                  return (
                    <button
                      key={step.id}
                      onClick={() => setActiveStep(step.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                        isActive
                          ? 'border-primary bg-primary/5 shadow-sm ring-1 ring-primary'
                          : 'border-border bg-background hover:bg-accent/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-sm font-bold ${isActive ? 'text-primary' : 'text-foreground'}`}>
                          {step.title}
                        </span>
                        {isActive && <Badge className={step.badgeClass}>{step.status}</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {step.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="p-3 rounded-lg bg-muted/50 border border-border/80 flex items-center justify-between text-xs">
                <span className="text-muted-foreground font-mono">[SLOT DATA: Real-time Audit Log Hash #0x8F9...A2]</span>
                <Link href="/register" className="text-primary font-bold hover:underline flex items-center gap-1">
                  Start Trial <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
