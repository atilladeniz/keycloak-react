# Keycloak-React Project Conventions

## Overview
This project uses Next.js with Auth.js (NextAuth.js v5) for authentication via Keycloak and PostgreSQL as the database.

## Tech Stack
- **Frontend**: Next.js 15+ (App Router)
- **Authentication**: Auth.js (NextAuth.js v5) with Keycloak Provider
- **Database**: PostgreSQL with Drizzle ORM
- **Infrastructure as Code**: Terraform
- **Container**: Docker & Docker Compose
- **Styling**: Tailwind CSS
- **Reverse Proxy**: Nginx (Production)

## Development Environment

### Services
- **Keycloak**: http://localhost:8081/admin/master/console/
  - User: admin
  - Password: admin
- **PostgreSQL**: localhost:5433
  - Password: password
- **Next.js App**: http://localhost:3000

## Code Conventions

### TypeScript
- Strictly typed interfaces for all API responses
- No `any` types allowed
- Functional components with TypeScript

### Folder Structure
```
src/
├── app/                    # Next.js App Router
├── components/            # React Components
│   ├── auth/             # Auth-specific components
│   └── ui/               # Reusable UI components
├── lib/                  # Utilities and configurations
│   ├── auth/            # Auth.js configuration
│   └── db/              # Database connection
├── hooks/               # Custom React Hooks
└── types/               # TypeScript type definitions
```

### Environment Variables
All sensitive data in `.env.local`. See `.env.example` for a template.

| Variable | Description |
| -------- | ----------- |
| `DATABASE_URL` | PostgreSQL connection string for the Next.js app (not Keycloak). |
| `NEXT_PUBLIC_BASE_URL` | Public URL of the app (no trailing slash). |
| `KEYCLOAK_BASE_URL` | Keycloak server URL (no trailing slash). |
| `KEYCLOAK_URL` | Same as `KEYCLOAK_BASE_URL`; used by Auth.js issuer. |
| `KEYCLOAK_REALM` | Keycloak realm name (e.g. `nextjs-app`). |
| `KEYCLOAK_CLIENT_ID` | Keycloak OAuth client ID. |
| `KEYCLOAK_CLIENT_SECRET` | Keycloak OAuth client secret. |
| `AUTH_URL` | Auth.js base URL (e.g. same as `NEXT_PUBLIC_BASE_URL`). |
| `AUTH_SECRET` | Secret for Auth.js (min 32 characters). |
| `NEXTAUTH_URL` | NextAuth URL (e.g. same as `NEXT_PUBLIC_BASE_URL`). |

**Auth config:** `src/config/auth.config.ts` exposes `autoRedirectToKeycloak`. When `true`, unauthenticated users on the home page are redirected to the login flow; when `false`, they see the login page and must click to sign in with Keycloak.

**Secure logout:** Server-side logout is handled by `POST /api/auth/secure-logout` (Keycloak end-session + NextAuth signOut). Terraform configures Keycloak with frontchannel callback `/api/auth/logout-callback`.

### Testing & Linting
```bash
npm run lint        # Check ESLint
npm run typecheck   # Check TypeScript
npm run dev         # Development server
```

### Git Workflow
- Feature branches from `main` branch
- Descriptive commit messages
- Pull requests with clear descriptions

## Security
- No secrets in code
- Environment variables for all sensitive data
- HTTPS in production
- Configure CSP headers

## Important Instruction Reminders
Do what has been asked; nothing more, nothing less.
NEVER create files unless they're absolutely necessary for achieving your goal.
ALWAYS prefer editing an existing file to creating a new one.
NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.