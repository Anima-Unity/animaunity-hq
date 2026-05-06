# ADR-005 — Discord CI Notification Strategy

## Status
Accepted

## Context
Perlu menentukan strategi notifikasi CI/CD ke Discord untuk menghindari notifikasi redundant dan confusing.

## Decision
Menggunakan event-based Discord webhook dengan trigger spesifik: PR opened/merged/closed dan push ke main/staging.

## Consequences
- ✅ Tidak ada notifikasi redundant
- ✅ Clear distinction antar event types
- ✅ Visual feedback yang baik di Discord dengan color coding
- ⚠️ Perlu setup Discord webhook di repo secrets
- ⚠️ Tidak ada notifikasi untuk push ke feature branches

## Date
2026-05-06