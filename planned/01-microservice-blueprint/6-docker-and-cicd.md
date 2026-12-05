# 6. Docker & CI/CD Pipeline

## Why & Who
Standardizes container builds (with private `@<org>/core` resolution) and automated deployments to cloud VMs (e.g., Oracle Cloud) using PM2 inside Docker.

## Dockerfile Pattern
```dockerfile
# syntax=docker/dockerfile:1
FROM node:24-alpine
RUN apk add --no-cache python3 make g++
RUN npm install pm2 -g
WORKDIR /app
COPY package*.json ./
RUN --mount=type=secret,id=github_pat \
    TOKEN=$(cat /run/secrets/github_pat 2>/dev/null || true) \
    && echo "@<org>:registry=https://npm.pkg.github.com" > ~/.npmrc \
    && echo "//npm.pkg.github.com/:_authToken=${TOKEN}" >> ~/.npmrc \
    && npm ci --omit=dev \
    && rm -f ~/.npmrc
COPY src ./src
COPY ecosystem.config.cjs ./
CMD ["pm2-runtime", "ecosystem.config.cjs"]
```

## GitHub Actions (`.github/workflows/deploy.yml`)
1. **On `pull_request` & `push`**: Run `npm ci` (with `GITHUB_PAT` secret) + `npm test` (Vitest) + `npm run lint`. Fail fast if tests fail.
2. **On `push` to `staging` / `master`**:
   - Build & push image to `ghcr.io/<org>/<service-name>` passing `secrets: github_pat=${{ secrets.GITHUB_PAT }}`.
   - SSH into server (`/root/staging` or `/root/production`) and run:
     ```bash
     docker compose -f docker-compose.prod.yml pull <service_name>
     docker compose -f docker-compose.prod.yml up -d <service_name>
     ```

## Production Infrastructure (`docker-compose.prod.yml`)
- `mongo` (replica set `rs0`), `redis`, `rabbitmq`, all backend service containers (`.env` files), and `nginx` (`80`/`443` serving UI static build and proxying `/<service>/api/`).

---
[⬅️ Previous: 5. Swagger, Tests, Hygiene & Agent Skills](./5-swagger-tests-and-hygiene.md) | [Back to Start: 0. Table of Contents ➡️](./0-table-of-contents.md)
