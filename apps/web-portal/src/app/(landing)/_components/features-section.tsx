'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Stethoscope, 
  ShieldCheck, 
  HeartHandshake, 
  Users, 
  QrCode, 
  Lock, 
  Activity 
} from 'lucide-react';

export function FeaturesSection() {
  return (
    <section className="py-16 sm:py-24 bg-background border-b border-border" id="ecosystem">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge variant="outline" className="px-3 py-1 text-xs font-bold uppercase tracking-wider border-primary text-primary bg-primary/5">
            Role-Based Infrastructure
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
            Built for Every Stakeholder in Animal Welfare
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            One single platform connecting shelters, clinical practices, adopters, and rescue organizations with end-to-end accountability.
          </p>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">For Adopters & Donors</h3>
              <p className="text-xs text-muted-foreground">Transparent adoption requests and audited donation campaigns.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-border bg-card shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
                  <FileText className="h-4 w-4" />
                  <span>Digital Adoption Agreements</span>
                </div>
                <CardTitle className="text-lg">Signed Digital Contracts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>
                  Submit formal adoption applications and sign legally binding digital agreements with shelter managers without manual paperwork.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-foreground font-semibold">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  API Endpoint: /api/v1/adoptions/agreements
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-border bg-card shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
                  <HeartHandshake className="h-4 w-4" />
                  <span>PawHelp Crowdfunding</span>
                </div>
                <CardTitle className="text-lg">Audited Campaign Donations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>
                  Fund emergency animal medical campaigns directly via Midtrans payment gateways with transparent fund tracking logs.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-foreground font-semibold">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  Integrated Midtrans Snap Payment
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">For Shelters & Rescue Teams</h3>
              <p className="text-xs text-muted-foreground">Verified shelter administration and structured medical histories.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-border bg-card shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
                  <QrCode className="h-4 w-4" />
                  <span>Identity Tagging</span>
                </div>
                <CardTitle className="text-lg">Animal Intake & Medical Records</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>
                  Maintain complete health profiles, vaccination history, and microchip/QR identifier tags for every rescued animal.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-foreground font-semibold">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  Medical Summary Export & Tag Scanner
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-border bg-card shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
                  <Lock className="h-4 w-4" />
                  <span>Security & Compliance</span>
                </div>
                <CardTitle className="text-lg">Admin Verification & PDP Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>
                  Protect shelter operations with Multi-Factor Authentication (MFA), OAuth2 social logins, and PDP-compliant column encryption.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-foreground font-semibold">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  Audit Logs & Role-Based Access Control
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div id="trust-security">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">For Clinics & Licensed Vets</h3>
              <p className="text-xs text-muted-foreground">SIP verification and SATUSEHAT Kemenkes RI FHIR integration.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-border bg-card shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
                  <Activity className="h-4 w-4" />
                  <span>SATUSEHAT FHIR Standard</span>
                </div>
                <CardTitle className="text-lg">Electronic Health Records (RME)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>
                  Manage appointments, clinical diagnoses, prescriptions, and medical summaries aligned with national health interoperability standards.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-foreground font-semibold">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  SIP Verified Practitioner Accounts
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-border bg-card shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Real-Time Scheduling</span>
                </div>
                <CardTitle className="text-lg">Veterinary Queue & Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>
                  Organize daily outpatient schedules, handle walk-in queues via mobile app, and collect verified pet owner reviews.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-foreground font-semibold">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  Real-time Notifications Engine
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

      </div>
    </section>
  );
}
