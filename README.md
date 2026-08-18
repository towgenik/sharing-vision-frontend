# Sharing Vision — Frontend

React + Vite + TypeScript blog admin dashboard + public preview for the PT. Sharing Vision hiring test.
Serves as static files from an nginx container that also proxies `/api` to the Go backend.

## Stack

- React 18 + React Router 6
- Vite 5 + TypeScript
- nginx (multi-stage Docker image)

## Pages

| Route | Purpose |
|---|---|
| `/` | Dashboard — tabs Published / Drafts / Trashed + post table with actions |
| `/new` | Add New Post |
| `/edit/:id` | Edit Post |
| `/preview` | Public preview (published posts, paginated) |

## Local development

```bash
npm install
npm run dev        # http://localhost:5173 (proxies /api → localhost:8080)
```

Point `VITE_API_URL` elsewhere if the API is not on the same origin (default `/api`).

## Production build

```bash
npm run build      # outputs to dist/
```

The `Dockerfile` builds `dist/` and serves it via nginx with an `/api` proxy to the backend container.

## Deploy (CI)

Push to `main` → GitHub Actions builds the image, pushes to `ghcr.io/towgenik/sharing-vision-frontend`, then SSHes into the LXC over Tailscale and runs `docker compose up -d web`.
