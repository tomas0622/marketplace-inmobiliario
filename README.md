# Marketplace Inmobiliario (Full Stack Monorepo)

Plataforma web inmobiliaria diseñada como monorepo con **pnpm**, integrando backend modular en **NestJS**, frontend en **Next.js 15 + React 19**, base de datos geoespacial **PostgreSQL (PostGIS + pgvector)**, contenedores **Docker** y pipelines de **CI/CD en GitHub Actions**.

## Arquitectura del Monorepo

```text
├── apps/
│   ├── api/                 # Backend REST en NestJS + TypeORM + JWT + Passport
│   └── web/                 # Frontend en Next.js 15 + React 19 + Tailwind CSS + Mapbox GL
├── packages/
│   └── shared-types/        # Tipos y contratos compartidos entre API y Web
├── docker/                  # Dockerfiles (api, web, postgres) y docker-compose.yml
└── .github/workflows/       # Pipelines de CI y despliegue
```

## Stack Técnico

- **Backend (`apps/api`):** NestJS 10, TypeScript, TypeORM, PostgreSQL (PostGIS / pgvector), Passport + JWT (Access & Refresh tokens), `class-validator`, Helmet, Throttler (rate limiting), Cloudinary, Jest.
- **Frontend (`apps/web`):** Next.js 15, React 19, TypeScript, Tailwind CSS 4, Mapbox GL, Lucide Icons.
- **Infraestructura y Calidad:** pnpm Workspaces, Docker & Docker Compose, ESLint, Prettier, Husky (`lint-staged`), GitHub Actions.

## Ejecución Local

1. Copiar variables de entorno de ejemplo:
   ```bash
   cp .env.example .env
   ```
2. Instalar dependencias y levantar servicios:
   ```bash
   pnpm install
   docker compose -f docker/docker-compose.yml up -d
   pnpm dev
   ```

## Pruebas y Migraciones

```bash
pnpm test
pnpm --filter @marketplace-inmobiliario/api migration:run
```
