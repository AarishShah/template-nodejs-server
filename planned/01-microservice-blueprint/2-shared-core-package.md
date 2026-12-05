# 2. Shared Core Package (`@<org>/core`)

## Why & Who
Maintained by the backend team and consumed by `auth` and all domain microservices. Centralizes cross-cutting primitives so authentication, RBAC, queueing, caching, and integration encryption never drift across repositories.

## Package Configuration
- **Name**: `@<org>/core` (matches the GitHub Organization name, e.g., `@keigaphq/core`).
- **Registry**: Private GitHub Packages (`https://npm.pkg.github.com`).
- **Runtime**: Node.js ESM (`"type": "module"`) with CJS compatibility exports if needed, using **latest stable** npm dependencies.

## Required Modules
1. **`authentication/`**:
   - `createAuth({ publicKey, internalSecret })`: Verifies RS256 Bearer JWTs and populates `req.user`.
   - `internal.strategy.js`: Verifies `X-Internal-Secret` for internal service-to-service HTTP calls.
2. **`authorization/`**:
   - `ROLES` enum, `super_admin` inheritance over `admin`, `requireRole(...)`, `UnauthorizedError` (401), `ForbiddenError` (403).
3. **`rabbitmq/`**:
   - `RabbitMQ` / `mqbroker` wrapper (`amqplib`) and shared queue name constants.
4. **`cache/`**:
   - `RedisCache` (`ioredis`) and `MemoryCache`.
5. **`integration/`**:
   - AES-256-CBC `encrypt`, `decrypt`, `decryptConfig` helpers using `ENCRYPTION_KEY`.
   - `BaseProvider`, `Provider`, `definitions/`, `providers/` for external APIs and AI providers.

## Publishing
- `.github/workflows/publish.yml` runs `npm test` (Vitest) and publishes to `https://npm.pkg.github.com` on `v*` tags.

---
[⬅️ Previous: 1. Orchestrator & Dev Setup](./1-orchestrator-and-dev-setup.md) | [Next: 3. Auth Microservice Blueprint ➡️](./3-auth-service-blueprint.md)
