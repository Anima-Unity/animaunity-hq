# ADR 001 — Monorepo Structure

**Date:** 2026-05
**Status:** Accepted

## Context
Project terdiri dari Laravel (Web+API), React Native, dan AI Service dengan stack mixed-language.

## Decision
Manual monorepo tanpa tooling khusus (Turborepo/Nx).

## Alasan
- Stack mixed-language (PHP, JS, Python) — Turborepo tidak optimal
- Satu repo mempermudah koordinasi perubahan lintas app
- Tim kecil — overhead tooling lebih besar dari manfaatnya
- Bisa upgrade ke Nx kapanpun jika tim berkembang

## Consequences
- CI/CD dikonfigurasi dengan path filtering per app
- packages/api-types di-share tanpa publish ke npm registry
