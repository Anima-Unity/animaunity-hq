# ADR-002 — API Authentication Strategy

## Status
Accepted

## Context
Perlu menentukan strategi authentication untuk REST API yang aman dan符合 enterprise standards.

## Decision
Menggunakan Laravel Sanctum dengan Bearer token untuk authentication.

## Consequences
- ✅ Stateless dan scalable
- ✅ Compatible dengan React Native
- ✅ Easy to revoke tokens
- ⚠️ Token tidak expires (bisa di-revoke manual)
- ⚠️ Perlu implementasi refresh token jika needed

## Date
2026-05-06