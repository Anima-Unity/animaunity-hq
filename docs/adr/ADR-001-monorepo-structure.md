# ADR-001 — Monorepo Structure

## Status
Accepted

## Context
Project AnimaUnity HQ terdiri dari multiple applications dengan stack berbeda: Laravel (PHP), React Native (JavaScript), dan AI Service (Python). Perlu menentukan struktur repository yang sesuai.

## Decision
Menggunakan manual monorepo tanpa tooling khusus seperti Turborepo atau Nx.

## Consequences
- ✅ Satu repository untuk semua aplikasi
- ✅ Mudah koordinasi perubahan lintas app
- ✅ packages/api-types di-share tanpa publish ke npm registry
- ⚠️ CI/CD perlu path filtering per app
- ⚠️ Tidak ada built-in caching dari tooling monorepo

## Date
2026-05