# ADR-004 — API Documentation Strategy

## Status
Accepted

## Context
Perlu menentukan strategi dokumentasi API yang accessible untuk developer (internal & external).

## Decision
Menggunakan multi-format documentation: OpenAPI 3.0, Postman Collection, dan Markdown docs.

## Consequences
- ✅ Developer bisa pilih format favorite
- ✅ Easy to generate client SDKs
- ✅ Version control friendly
- ⚠️ Perlu sync manual antara code dan docs
- ⚠️ OpenAPI belum ada Swagger UI serving

## Date
2026-05-06