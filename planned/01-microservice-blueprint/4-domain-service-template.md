# 4. Domain Microservice Template

## Why & Who
All project-specific business services (Ports `10002`, `10003`, ...) follow this identical Node.js ESM structure so any developer or AI agent can navigate and extend any service immediately.

## Directory Layout
```text
src/
├── config/{env.js,app-config.js}
├── controllers/
├── crons/main.js
├── database/{connection.js,models/}
├── errors/{api-error.js,catch-error.js}
├── middlewares/{auth.js,error-handler.js,validate.middleware.js,upload.middleware.js}
├── routes/
│   ├── index.js                # Mounts /v1
│   ├── system.routes.js        # Rate-limited GET /health
│   └── v1/index.js             # Public routes above authenticateService(); protected below
├── services/
├── setup/{setup.js,setup-middlewares.js,setup-routes.js}
├── swagger/                    # OpenAPI 3.0 definitions
├── utils/{api-response.js,advanced-filter.js,rate-limiter.js}
├── validators/
├── workers/main.js             # PM2-managed RabbitMQ/BullMQ worker
└── app.js
```

## Mandatory Implementation Rules
- **Packages**: Always install **latest stable** versions.
- **HTTP Logging**: Use `morgan` (skipping `OPTIONS`).
- **Response & Errors**: `ApiResponse` envelope (`{ success, status, message, data, meta }`), `catchError`, `ApiError`, and global `errorHandler`.
- **Advanced Filters (`VM` pattern)**: Every list endpoint exposes `/filters` schema metadata and parses `filters[...]` dynamically so the UI never hardcodes filter fields.
- **Configurable Crons**: `app-config.js` reads `Config.get("CRON_...", "<default>")` so `.env` can remain empty.
- **File Storage**: `multer` (`memoryStorage`) + native MongoDB `GridFSBucket` (`512 KB` images, `10 MB` PDFs).
- **PM2 (`ecosystem.config.cjs`)**: Runs both `<service>` (`src/app.js`) and `<service>-worker` (`src/workers/main.js`).
- **Graceful Shutdown**: Handle `SIGINT` / `SIGTERM` in `setup/` to close HTTP server, Mongoose, Redis, and RabbitMQ cleanly on `pm2-runtime` restarts.
- **Linting & Pre-Commit**: Include `eslint.config.js` with `"lint": "eslint \"src/**/*.js\""` (plus optional pre-commit hook) gated in CI.
- **No Mongoose Hooks**: Avoid `pre` / `post` hooks on MongoDB/Mongoose models wherever possible; keep all side effects explicit in `services/`.

---
[⬅️ Previous: 3. Auth Microservice Blueprint](./3-auth-service-blueprint.md) | [Next: 5. Swagger, Tests, Hygiene & Agent Skills ➡️](./5-swagger-tests-and-hygiene.md)
