# Generative Instagram with AI

A full-stack Next.js app using OpenAI DALL·E 2, Prisma ORM (Neon PostgreSQL), and React. Generate, publish, and view AI images in a social feed.

## Tech Stack
- Next.js 16.1.1 (App Router)
- React 19.2.3
- Prisma 7.2.0 (Neon adapter)
- PostgreSQL (Neon)
- OpenAI DALL·E 2 API
- Vitest 4.0.16
- pnpm

## Project Structure
```
/
├── app/
│   ├── page.js                 # Generate page
│   ├── feed/
│   │   └── page.js             # Feed page
│   └── api/
│       ├── generate/
│       │   └── route.js        # POST /api/generate
│       ├── publish/
│       │   └── route.js        # POST /api/publish
│       └── feed/
│           └── route.js        # GET & PUT /api/feed
├── prisma/
│   ├── schema.prisma           # PublishedImage model
│   └── migrations/             # Migration files
├── tests/
├── docs/
├── setup/
├── .env (gitignored)
├── .env.example
├── prisma.config.ts
├── vitest.config.js
└── README.md
```

## Setup, API, and more: see docs/ and .env.example
