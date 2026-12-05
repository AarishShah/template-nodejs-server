# 3. Auth Microservice Blueprint

## Why & Who
Every project includes a dedicated `auth` microservice (Port `10001`, `/auth/api/`) owning user identity, credentials, RS256 JWT issuance, RBAC, and transactional emails.

## Standard Role & Onboarding Model
- **Single `super_admin`**: Bootstrapped via one-time seed/script; no public `super_admin` signup endpoint.
- **`admin` Invitation Flow**: Only `super_admin` invites `admin` users by email → sends magic-link token → invitee sets password with `mustChangePassword: true` enforced on first login.
- **Public Roles**: Defined per project (e.g., `user`, `mentee`, `mentor`); signup endpoints explicitly reject privileged roles (`admin`, `super_admin`).
- **Status/Tag Sync**: Exposes `PATCH /v1/internal/users/:userId/domain-status` (`X-Internal-Secret`) so domain services can sync lifecycle statuses or reversible tags (e.g., `isAlumni`) onto `User` and JWT claims.

## Media & Email Worker
- **Profile Avatars**: `multer` (`memoryStorage`, max `512 KB`, `image/jpeg | png | webp`) → native MongoDB `GridFSBucket` (no AWS S3).
- **`auth-worker` (`src/workers/main.js`)**: Consumes email jobs from RabbitMQ and sends via Nodemailer (`SMTP_*` env vars, built ready even if SMTP credentials are added later).

## Required Features
- RS256 access tokens (`keys/private.key`, `keys/public.key`) + rotated `RefreshToken` collection.
- `VM`-style **Advanced Filters** (`GET /v1/admin/users/filters` + dynamic `filters[...]` parsing).

---
[⬅️ Previous: 2. Shared Core Package](./2-shared-core-package.md) | [Next: 4. Domain Microservice Template ➡️](./4-domain-service-template.md)
