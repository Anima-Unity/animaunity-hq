'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/components/i18n/locale-provider';
import { ArrowUpRight, Sparkles, User, Building, Stethoscope, Compass } from 'lucide-react';
import { Reveal, THEME } from './landing-ui';

const DISPLAY = 'font-[family-name:var(--font-space-grotesk)]';

const ROLES = [
  {
    key: 'adopters',
    icon: User,
    num: '01',
    theme: THEME.relationships,
    svgPath: 'M 320 70 C 410 70, 430 220, 500 220',
  },
  {
    key: 'shelters',
    icon: Building,
    num: '02',
    theme: THEME.identity,
    svgPath: 'M 320 220 L 500 220',
  },
  {
    key: 'vets',
    icon: Stethoscope,
    num: '03',
    theme: THEME.integration,
    svgPath: 'M 320 370 C 410 370, 430 220, 500 220',
  },
] as const;

const COMMON_CTA_PATH = 'M 500 220 L 640 220';

export function CtaSection() {
  const { dictionary } = useLocale();
  const { cta } = dictionary;
  const [activeRoleKey, setActiveRoleKey] = useState<(typeof ROLES)[number]['key']>('adopters');

  const activeRole = ROLES.find((r) => r.key === activeRoleKey) || ROLES[0];

  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-card border border-border bg-card p-6 sm:p-10 lg:p-14 shadow-flat">
            {/* Top Ecosystem Accent Line */}
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-primary" />

            <div className="space-y-10 lg:space-y-12">
              {/* Upper Narrative Section */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="space-y-4 lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-primary-ink">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{cta.pill}</span>
                  </div>

                  <h2 className="text-3xl font-bold leading-[1.08] text-foreground sm:text-4xl lg:text-5xl">
                    {cta.title}
                  </h2>

                  <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {cta.description}
                  </p>
                </div>

                {/* Live Ecosystem Anchor Badge */}
                <div className="flex lg:col-span-4 lg:justify-end">
                  <div className="inline-flex items-center gap-3 rounded-card border border-border bg-background px-4 py-2.5 shadow-flat">
                    <div className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                    </div>
                    <div className="font-mono text-xs font-bold text-foreground">
                      <span>ECOSYSTEM GATEWAY</span>
                      <span className="ml-2 text-muted-foreground">/ OPEN</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop Spatial Ecosystem Canvas */}
              <div className="relative hidden min-h-[440px] rounded-card border border-border/80 bg-background/60 p-8 overflow-hidden lg:block">
                {/* SVG Connecting Paths Layer */}
                <svg
                  className="absolute inset-0 h-full w-full pointer-events-none"
                  viewBox="0 0 880 440"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Background Faint Dashed Paths */}
                  {ROLES.map((r) => (
                    <path
                      key={`bg-${r.key}`}
                      d={r.svgPath}
                      className="stroke-border/70"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  ))}
                  <path
                    d={COMMON_CTA_PATH}
                    className="stroke-border/70"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  {/* Active Path Highlight */}
                  <path
                    d={activeRole.svgPath}
                    className="stroke-primary transition-all duration-500"
                    strokeWidth="2.5"
                  />
                  <path
                    d={COMMON_CTA_PATH}
                    className="stroke-primary transition-all duration-500"
                    strokeWidth="2.5"
                  />

                  {/* Animated Signal Points */}
                  <circle r="3.5" className="fill-primary">
                    <animateMotion
                      path={activeRole.svgPath}
                      dur="2.2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle r="3.5" className="fill-primary">
                    <animateMotion
                      path={COMMON_CTA_PATH}
                      dur="1.5s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </svg>

                {/* Spatial Grid Layer: Role Nodes, Convergence Gateway, and Final Action */}
                <div className="relative z-10 grid h-full w-full grid-cols-12 items-center gap-6 min-h-[370px]">
                  {/* Role Nodes Column */}
                  <div
                    className="col-span-5 space-y-3.5"
                    role="tablist"
                    aria-label="Ecosystem Participation Roles"
                  >
                    {ROLES.map((role) => {
                      const Icon = role.icon;
                      const roleData = cta.roles[role.key];
                      const isActive = activeRoleKey === role.key;

                      return (
                        <button
                          key={role.key}
                          type="button"
                          role="tab"
                          id={`cta-role-tab-${role.key}`}
                          aria-selected={isActive}
                          aria-controls={`cta-role-panel-${role.key}`}
                          onClick={() => setActiveRoleKey(role.key)}
                          onMouseEnter={() => setActiveRoleKey(role.key)}
                          onFocus={() => setActiveRoleKey(role.key)}
                          className={`group/node relative w-full text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isActive ? 'scale-[1.02] z-10' : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          <div
                            className={`relative overflow-hidden rounded-card border p-4 transition-all duration-300 ${
                              isActive
                                ? `border-border bg-background shadow-lift ${role.theme.hoverBorder}`
                                : 'border-border/60 bg-background/60'
                            }`}
                          >
                            <span
                              aria-hidden
                              className={`absolute inset-x-0 top-0 h-1 transition-all duration-300 ${
                                isActive ? role.theme.dot : 'bg-transparent'
                              }`}
                            />
                            <div className="flex items-start gap-3.5">
                              <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-control transition-colors duration-300 ${
                                  isActive
                                    ? `${role.theme.soft}${role.theme.text}`
                                    : 'bg-muted text-muted-foreground'
                                }`}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] font-bold text-muted-foreground">
                                    {role.num}
                                  </span>
                                  <h3 className="text-base font-bold text-foreground">
                                    {roleData.title}
                                  </h3>
                                </div>
                                <p
                                  id={`cta-role-panel-${role.key}`}
                                  className="text-xs leading-relaxed text-muted-foreground"
                                >
                                  {roleData.desc}
                                </p>
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Central Convergence Point */}
                  <div className="col-span-3 flex flex-col items-center justify-center text-center">
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-border bg-card shadow-flat">
                      <div className="absolute -inset-2.5 rounded-full border border-dashed border-primary/30" />
                      <Compass className="h-6 w-6 text-primary" />
                    </div>
                    <div className="mt-3 space-y-0.5">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">
                        Convergence Node
                      </span>
                      <span className="text-xs font-bold text-foreground">
                        {cta.roles[activeRoleKey].title}
                      </span>
                    </div>
                  </div>

                  {/* CTA Action Endpoint Destination */}
                  <div className="col-span-4 pl-2">
                    <div className="rounded-card border border-primary/30 bg-background p-6 shadow-lift space-y-4">
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary block">
                          Participation Destination
                        </span>
                        <p className="text-xs font-medium text-muted-foreground">
                          Step into Anima Unity as part of the connected network.
                        </p>
                      </div>

                      <Link
                        href="/register"
                        className={`group/btn inline-flex w-full items-center justify-center gap-3 rounded-control border border-primary-dark bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-flat transition-all duration-300 hover:bg-primary-dark active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${DISPLAY}`}
                      >
                        <span>{cta.button}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile / Tablet Journey Flow */}
              <div className="block lg:hidden space-y-6">
                <div
                  role="tablist"
                  aria-label="Ecosystem Roles"
                  className="relative space-y-4 pl-5 border-l-2 border-primary/30"
                >
                  {ROLES.map((role) => {
                    const Icon = role.icon;
                    const roleData = cta.roles[role.key];
                    const isActive = activeRoleKey === role.key;

                    return (
                      <div key={role.key} className="relative">
                        {/* Node marker on the line */}
                        <div
                          className={`absolute -left-[27px] top-4 h-3.5 w-3.5 rounded-full border-2 bg-background transition-colors ${
                            isActive ? 'border-primary bg-primary' : 'border-border'
                          }`}
                        />

                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveRoleKey(role.key)}
                          className={`w-full text-left rounded-card border p-4 transition-all ${
                            isActive
                              ? `border-border bg-background shadow-lift ${role.theme.hoverBorder}`
                              : 'border-border/60 bg-background/50'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${
                                isActive
                                  ? `${role.theme.soft}${role.theme.text}`
                                  : 'bg-muted text-muted-foreground'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10px] font-bold text-muted-foreground">
                                  {role.num}
                                </span>
                                <h3 className="text-base font-bold text-foreground">
                                  {roleData.title}
                                </h3>
                              </div>
                              <p className="text-xs leading-relaxed text-muted-foreground">
                                {roleData.desc}
                              </p>
                            </div>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Mobile CTA Endpoint */}
                <div className="pt-2">
                  <Link
                    href="/register"
                    className={`group inline-flex w-full items-center justify-center gap-3 rounded-control border border-primary-dark bg-primary px-7 py-4 text-base font-bold text-primary-foreground shadow-flat transition-colors hover:bg-primary-dark active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${DISPLAY}`}
                  >
                    <span>{cta.button}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
