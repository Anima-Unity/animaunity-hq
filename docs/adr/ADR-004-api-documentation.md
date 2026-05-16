# ADR-004 — API Documentation Strategy

## Status
**Accepted** - Implemented

## Context
Need to determine API documentation strategy that is accessible for developers (internal & external).

## Decision
Use multi-format documentation: OpenAPI 3.0, Postman Collection, and Markdown docs.

## Implementation (Current)
- ✅ OpenAPI 3.0 spec (`docs/api/openapi.yaml`)
- ✅ Postman Collection (`docs/api/postman-collection.json`)
- ✅ Markdown docs (`docs/api/auth.md`)
- ✅ API docs channel updates on PR merge
- ⚠️ Swagger UI serving - not implemented yet (future consideration)

## Documentation Files
```
docs/
├── api/
│   ├── auth.md           # Auth API documentation
│   ├── openapi.yaml     # OpenAPI 3.0 spec
│   └── postman-collection.json
├── adr/                 # Architecture Decision Records
├── ci-cd/               # CI/CD documentation
├── architecture/        # Architecture overview
└── security/             # Security documentation
```

## Consequences
- ✅ Developers can choose favorite format
- ✅ Easy to generate client SDKs
- ✅ Version control friendly
- ✅ API docs updated with each feature PR
- ⚠️ Need manual sync between code and docs (documented in workflow)

## Date
May 2026

## Last Updated
May 16, 2026 - Updated after Kotlin migration and multiple feature implementations