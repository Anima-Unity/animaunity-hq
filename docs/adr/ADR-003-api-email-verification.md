# ADR-003 — API Email Verification Flow

## Status
Accepted

## Context
Perlu mengimplementasikan email verification untuk API authentication yang comply dengan security best practices.

## Decision
Menggunakan signed URL untuk verifikasi email dengan fallback ke POST endpoint.

## Consequences
- ✅ Secure dengan signed URL
- ✅ Flexible — signed URL + POST fallback
- ✅ Public status check tanpa auth
- ⚠️ Email sending belum diimplementasi (TODO)
- ⚠️ Rate limiting perlu ditambahkan untuk production

## Date
2026-05-06