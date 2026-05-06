# ADR 004 — API Documentation Strategy

**Date:** 2026-05-06
**Status:** Accepted

## Context

Perlu menentukan strategi dokumentasi API yang accessible untuk developer (internal & external).

## Decision

Menggunakan **multi-format documentation**:

1. **OpenAPI 3.0** (`docs/api/openapi.yaml`) — Primary spec
2. **Postman Collection** (`docs/api/postman-collection.json`) — Easy import
3. **Markdown Docs** (`docs/api/auth.md`) — Human-readable detail

## Alasan

1. **OpenAPI** — Industry standard, bisa generate Swagger UI
2. **Postman** — Familiar untuk most developers
3. **Markdown** — Easy to maintain, version control friendly
4. **Multi-format** — Accommodate different preferences

## Alternative Considered

| Alternative | Alasan Ditolak |
|-------------|----------------|
| Swagger UI (laravel-swagger) | Perlu extra dependency, maintain burden |
| API Blueprint | Kurang popular dibanding OpenAPI |
| Only Postman | Kurang accessible, perlu Postman account |

## Consequences

- ✅ Developer bisa pilih format favorite
- ✅ Easy to generate client SDKs
- ✅ Version control friendly (YAML/JSON)
- ⚠️ Perlu sync manual antara code dan docs
- ⚠️ OpenAPI belum ada Swagger UI serving

## References

- [OpenAPI 3.0 Specification](https://swagger.io/specification/)
- [Postman Collection Format](https://learning.postman.com/docs/integrations/validating-raw-requests/)