# 5. Swagger, Tests, Hygiene & Agent Skills

## Why & Who
Ensures frontend teams have accurate API contracts, human and AI contributors follow identical rules, and every feature ships with automated tests and living documentation.

## 1. Swagger / OpenAPI (`src/swagger/`)
- Every microservice maintains modular OpenAPI 3.0 specs in `src/swagger/` served via `swagger-ui-express` at `/api-docs`.
- Any route, payload, or response change **must** update `src/swagger/` in the same commit.

## 2. Automated Testing (`tests/`)
- Uses **Vitest** + `supertest` (`tests/unit/`, `tests/integration/`, `tests/setup.js`).
- **Add/Remove Rule**: Adding a feature requires adding its tests; removing a feature requires removing its obsolete tests.

## 3. Side-by-Side Feature Docs (`docs/`)
- No external documentation is maintained. `docs/` inside each service **is** the documentation.
- Every feature gets a **numbered subfolder** (`docs/01-<feature>/`, `docs/02-<feature>/`) generated via `generate-architecture-docs` (`0-table-of-contents.md` + paginated `.md` files).

## 4. Per-Repository Hygiene Files
Every repository (`<project>-dev`, `core`, `auth`, and each domain service) must contain:
- `README.md` (purpose, port, local run, test command, Swagger URL)
- `CONTRIBUTING.md` (instructions for **both human developers and AI agents**)
- `LICENSE`, `.gitignore`, `.dockerignore`, `eslint.config.js`
- `example.env` + `phase.env.sample` (with clearly marked dummy values)

## 5. Central Agent Skills (`<project>-dev/.agents/skills/`)
AI skills live **only** in the orchestrator's `.agents/skills/` folder (never duplicated in each microservice):
- `generate-architecture-docs/`
- `implement-cross-service-feature/`
- `coding-patterns-and-conventions/`
- `swagger-and-tests-sync/`
- `verify-backend-dod/`

---
[⬅️ Previous: 4. Domain Microservice Template](./4-domain-service-template.md) | [Next: 6. Docker & CI/CD Pipeline ➡️](./6-docker-and-cicd.md)
