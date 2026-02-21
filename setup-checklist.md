# Setup Checkliste nach Neustart

Run all commands from the **repo root** (e.g. `cd keycloak-react`).

## 1. One-click setup (recommended)

```bash
npm run setup
```

This starts Docker (root `docker-compose.yml`), waits for Keycloak, runs Terraform, **writes `KEYCLOAK_CLIENT_ID` and `KEYCLOAK_CLIENT_SECRET` into `.env.local`**, runs `db:push`, and creates demo users. Then start the app with `npm run dev`.

## 2. Manual steps (if not using npm run setup)

### Docker Compose starten
```bash
docker-compose up -d
```

### Warten bis Keycloak bereit ist (ca. 30-60 Sekunden)
```bash
curl http://localhost:8081/health/ready
```

### Terraform
```bash
cd terraform
terraform init
terraform apply -auto-approve
cd ..
```

### .env.local prüfen
Nach dem Terraform apply schreibt `./scripts/setup-auth.sh` Client ID und Secret automatisch in `.env.local`. Bei manuellem Terraform: `terraform output -raw client_secret` und `KEYCLOAK_CLIENT_ID` / `KEYCLOAK_CLIENT_SECRET` in `.env.local` eintragen.

### Datenbank
```bash
npm run db:push
```

### Next.js starten
```bash
npm run dev
```

## Test Credentials
- Username: `testuser`
- Password: `Test1234!`

## Wichtige URLs
- Keycloak Admin: http://localhost:8081/admin/master/console/
  - Username: admin
  - Password: admin
- Next.js App: http://localhost:3000