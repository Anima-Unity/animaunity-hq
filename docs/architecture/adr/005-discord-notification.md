# ADR 005 — Discord CI Notification Strategy

**Date:** 2026-05-06
**Status:** Accepted

## Context

Perlu menentukan strategi notifikasi CI/CD ke Discord untuk menghindari notifikasi redundant dan confusing.

## Decision

Menggunakan **event-based Discord webhook** dengan trigger yang spesifik:

| Event | Trigger | Notifikasi |
|-------|----------|-------------|
| PR Dibuka | `pull_request` (opened) | 📝 PR Dibuka |
| PR Dimerge | `pull_request` (closed + merged) | ✅ PR Dimerge |
| PR Ditutup | `pull_request` (closed) | ❌ PR Ditutup |
| Deploy | `push` (main/staging) | 🚀 Deploy |

## Alasan

1. **Event-specific** — Tidak ada notifikasi redundant
2. **Main/Staging only** — Reduce noise dari feature branch push
3. **Color coding** — Visual distinction per event type
4. **GitHub profile photo** — Memudahkan identifikasi author

## Alternative Considered

| Alternative | Alasan Ditolak |
|-------------|----------------|
| Semua push ke branch apapun | Too noisy, redundant dengan PR events |
| Hanya PR events | Tidak ada deploy notification |
| Multiple webhooks | Overcomplicated |

## Consequences

- ✅ Tidak ada notifikasi redundant
- ✅ Clear distinction antar event types
- ✅ Visual feedback yang baik di Discord
- ⚠️ Perlu setup Discord webhook di repo secrets
- ⚠️ Tidak ada notifikasi untuk push ke feature branches

## References

- [GitHub Actions Events](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows)
- [Discord Webhook](https://discord.com/developers/docs/resources/webhook)