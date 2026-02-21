#!/bin/bash
set -e

# Run from repo root
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT_DIR"

echo "🚀 Starting Keycloak Authentication Setup..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Start Docker containers
echo -e "${YELLOW}📦 Starting Docker containers...${NC}"
docker-compose up -d

# Wait for Keycloak to respond
echo -e "${YELLOW}⏳ Waiting for Keycloak to be ready...${NC}"
MAX_ATTEMPTS=45
ATTEMPT=0
while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
    REALM_RESP=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8081/realms/master 2>/dev/null || echo "000")
    if [ "$REALM_RESP" = "200" ]; then
        break
    fi
    echo -n "."
    sleep 2
    ATTEMPT=$((ATTEMPT + 1))
done

if [ $ATTEMPT -eq $MAX_ATTEMPTS ]; then
    echo "❌ Keycloak failed to start. Check Docker logs."
    exit 1
fi
echo -e "${GREEN}✅ Keycloak is up.${NC}"

# Allow HTTP for master realm (required for Terraform and token endpoint on localhost)
echo -e "${YELLOW}🔓 Configuring master realm for HTTP (development)...${NC}"
docker exec keycloak-postgres psql -U postgres -d keycloak_db -c "UPDATE realm SET ssl_required = 'NONE' WHERE name = 'master';" 2>/dev/null || true
docker-compose restart keycloak > /dev/null 2>&1

echo -e "${YELLOW}⏳ Waiting for Keycloak after restart...${NC}"
sleep 5
ATTEMPT=0
while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
    TOKEN_RESP=$(curl -s -X POST "http://localhost:8081/realms/master/protocol/openid-connect/token" \
      -H "Content-Type: application/x-www-form-urlencoded" \
      -d "username=admin" -d "password=admin" -d "grant_type=password" -d "client_id=admin-cli" 2>/dev/null || true)
    if echo "$TOKEN_RESP" | grep -q "access_token"; then
        echo -e "${GREEN}✅ Keycloak is ready (HTTP token OK).${NC}"
        break
    fi
    echo -n "."
    sleep 2
    ATTEMPT=$((ATTEMPT + 1))
done

if [ $ATTEMPT -eq $MAX_ATTEMPTS ]; then
    echo "❌ Keycloak token endpoint failed after restart. Check Docker logs."
    exit 1
fi

# Run Terraform
echo -e "${YELLOW}🔧 Setting up Keycloak configuration...${NC}"
cd terraform
terraform init -upgrade > /dev/null 2>&1
terraform apply -auto-approve

# Get client id and secret from Terraform and update .env.local
echo -e "${YELLOW}🔐 Updating Keycloak client config...${NC}"
CLIENT_ID=$(terraform output -raw client_id)
CLIENT_SECRET=$(terraform output -raw client_secret)

# Update .env.local with client id and secret
cd ..
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' "s/KEYCLOAK_CLIENT_ID=.*/KEYCLOAK_CLIENT_ID=${CLIENT_ID}/" .env.local
    sed -i '' "s/KEYCLOAK_CLIENT_SECRET=.*/KEYCLOAK_CLIENT_SECRET=${CLIENT_SECRET}/" .env.local
else
    # Linux
    sed -i "s/KEYCLOAK_CLIENT_ID=.*/KEYCLOAK_CLIENT_ID=${CLIENT_ID}/" .env.local
    sed -i "s/KEYCLOAK_CLIENT_SECRET=.*/KEYCLOAK_CLIENT_SECRET=${CLIENT_SECRET}/" .env.local
fi

# Run database migrations
echo -e "${YELLOW}🗄️  Setting up database...${NC}"
npm run db:push -- --force

# Create demo user
echo -e "${YELLOW}👤 Creating demo user...${NC}"
TOKEN=$(curl -s -X POST "http://localhost:8081/realms/master/protocol/openid-connect/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=admin" \
  -d "password=admin" \
  -d "grant_type=password" \
  -d "client_id=admin-cli" | jq -r '.access_token')

# Create demo user JSON
cat > /tmp/demo-user.json <<EOF
{
  "username": "demo",
  "email": "demo@example.com",
  "enabled": true,
  "firstName": "Demo",
  "lastName": "User",
  "credentials": [{
    "type": "password",
    "value": "Demo123!",
    "temporary": false
  }]
}
EOF

# Create the user
curl -s -X POST "http://localhost:8081/admin/realms/nextjs-app/users" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d @/tmp/demo-user.json > /dev/null 2>&1 || echo "Demo user might already exist"

rm -f /tmp/demo-user.json

echo -e "${GREEN}✅ Authentication setup complete!${NC}"
echo ""
echo "📝 Test credentials:"
echo "   Username: testuser"
echo "   Password: Test1234!"
echo ""
echo "   Username: demo"
echo "   Password: Demo123!"
echo ""
echo "🚀 Run 'npm run dev' to start the application"