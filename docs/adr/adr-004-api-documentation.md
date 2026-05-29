# adr-004 — API Documentation Strategy

## Status
**Accepted** - Implemented

## Context
Need to determine API documentation strategy that is accessible for developers (internal & external). Migrated from Laravel to Kotlin.

## Decision
Use multi-format documentation: OpenAPI 3.0, Postman Collection, and Markdown docs.

## Implementation (Current)
- ✅ OpenAPI 3.0 spec (`docs/api/openapi.yaml`)
- ✅ Postman Collection (`docs/api/postman-collection.json`)
- ✅ Markdown docs (`docs/api/auth.md`)
- ✅ API docs channel updates on PR merge
- ⚠️ Swagger UI serving - not implemented yet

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
└── security/            # Security documentation
```

## API Endpoints (Kotlin/Spring Boot)
All documented with request/response examples and error formats.

## Consequences
- ✅ Developers can choose favorite format
- ✅ Easy to generate client SDKs
- ✅ Version control friendly
- ✅ API docs updated with each feature PR

## Date
May 2026

## Last Updated
May 17, 2026 - Updated after Kotlin migration