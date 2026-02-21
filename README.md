# glance-api

Backend API service for the Glance PR review platform.

## Stack
- Node.js + Express
- TypeScript
- PostgreSQL + Prisma
- Redis for caching

## Getting Started
```bash
npm install
npm run dev
```

## API Endpoints
- `GET /api/v1/reviews` — List PR reviews for authenticated user
- `GET /api/v1/orgs` — List user's organizations
- `POST /api/v1/webhooks/github` — Handle GitHub webhook events
- `GET /api/v1/health` — Health check
