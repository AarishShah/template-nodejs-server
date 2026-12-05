# 1. Orchestrator & Dev Setup

## Why & Who
New developers and AI agents need a single umbrella repository (`<project>-dev`) that clones all private microservice repositories, boots local infrastructure, and standardizes ports and secrets—without requiring custom global CLI binaries.

## Repository Layout
```text
<project>-dev/
├── .agents/skills/                 # Central AI contributor skills (NOT inside each service)
├── backend/
│   ├── core/                       # @<org>/core shared npm package
│   ├── auth/                       # Auth microservice (Port 10001)
│   └── <domain-service>/           # Domain microservices (Ports 10002, 10003, ...)
├── <project>-ui/                   # Frontend SPA at root (Port 20000)
├── util/
│   ├── project-config/
│   │   ├── linux/{setup-env.sh,start-project.sh,teardown.sh}
│   │   ├── mac/{setup-env.sh,start-project.sh,teardown.sh}
│   │   ├── windows/{setup-env.ps1,start-project.ps1,teardown.ps1}
│   │   └── setup.md
│   └── scripts/init-mongo-rs.sh
├── nginx/nginx.conf
├── docker-compose.yml
├── docker-compose.prod.yml
└── example.env
```

## Port Allocation Convention
- **Frontend**: `20000`
- **Nginx Reverse Proxy**: `11111` (local) / `80, 443` (production)
- **Backend Microservices**: `10001`, `10002`, `10003`, ... (never use `10000` itself)
- Frontend sends requests to Nginx (`http://localhost:11111/<service>/api/v1/...` locally; relative `/<service>/api/v1/...` in production) to eliminate CORS issues.

## Secrets Strategy
- **Local**: Single free **Phase** project (`.phase.json`) injecting variables across services, plus `.env` generated from `example.env` during `setup-env` for Docker parity.
- **Production**: Individual `.env` files per service on the server.
- **Templates**: Every repo includes `example.env` and `phase.env.sample` with clearly labeled `DUMMY_*_REPLACE_ME` placeholders.

---
[⬅️ Previous: Table of Contents](./0-table-of-contents.md) | [Next: 2. Shared Core Package ➡️](./2-shared-core-package.md)
