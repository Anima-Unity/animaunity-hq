# AnimaUnity HQ

Platform adopsi dan kesejahteraan hewan berbasis komunitas.

## Struktur

    animaunityHQ/
    apps/
        api/        - Laravel (Web + API)
        mobile/     - React Native (iOS + Android)
        ai/         - AI Service
    packages/
        api-types/  - Shared API contracts (TypeScript)
        design-tokens/
    infra/          - Infrastructure as Code
    docs/           - Dokumentasi dan ADR
    tests/          - E2E tests

## Quick Start

    cp .env.example .env
    make setup
    make dev-api
    make dev-mobile

## Perintah

    make help       - Lihat semua perintah
    make test       - Jalankan semua tests
    make lint       - Lint semua project
    make db-fresh   - Reset dan seed database
    make clean      - Bersihkan cache
