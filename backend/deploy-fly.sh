#!/usr/bin/env bash
set -euo pipefail

# Turnkey Fly.io Provisioning: Rust Axum API + Fly Postgres + Fly Redis
APP_NAME="${FLY_APP_NAME:-rezi-portfolio-api}"
PG_NAME="${FLY_PG_NAME:-rezi-portfolio-db}"
REDIS_NAME="${FLY_REDIS_NAME:-rezi-portfolio-redis}"
REGION="${FLY_REGION:-fra}"

if ! command -v fly >/dev/null 2>&1; then
  echo "Installing Fly CLI..."
  curl -L https://fly.io/install.sh | sh
  export PATH="$HOME/.fly/bin:$PATH"
fi

echo "==> 1. Ensuring Fly authentication..."
fly auth whoami || fly auth login

echo "==> 2. Creating Fly app ($APP_NAME)..."
fly apps create "$APP_NAME" || true

echo "==> 3. Provisioning Fly PostgreSQL ($PG_NAME) in $REGION..."
fly postgres create \
  --name "$PG_NAME" \
  --region "$REGION" \
  --initial-cluster-size 1 \
  --vm-size shared-cpu-1x \
  --volume-size 1 || true

echo "==> 4. Attaching PostgreSQL to $APP_NAME (sets DATABASE_URL automatically)..."
fly postgres attach "$PG_NAME" --app "$APP_NAME" || true

echo "==> 5. Provisioning Fly Upstash Redis ($REDIS_NAME)..."
echo "    (Copy the Private/Public Redis URL printed below if prompted)"
fly redis create --name "$REDIS_NAME" --region "$REGION" --no-replicas || true

JWT_SECRET_GEN=$(openssl rand -hex 32)
echo ""
echo "==> 6. Setting secrets on $APP_NAME..."
read -r -p "Admin Email [karanadzerevazi@gmail.com]: " ADMIN_EMAIL_INPUT
ADMIN_EMAIL_VAL="${ADMIN_EMAIL_INPUT:-karanadzerevazi@gmail.com}"
read -r -s -p "Admin Password (min 8 chars): " ADMIN_PW_VAL
echo ""
read -r -p "Fly Redis URL (paste from step 5, or leave blank to add later): " REDIS_URL_VAL

SECRETS=(
  "JWT_SECRET=$JWT_SECRET_GEN"
  "ADMIN_EMAIL=$ADMIN_EMAIL_VAL"
  "ADMIN_PASSWORD=$ADMIN_PW_VAL"
  "ALLOWED_ORIGINS=https://rezis-portfolio.vercel.app,https://rezis-portfolio-rezis-work.vercel.app,http://localhost:3000"
)
if [ -n "$REDIS_URL_VAL" ]; then
  SECRETS+=("REDIS_URL=$REDIS_URL_VAL")
fi

fly secrets set "${SECRETS[@]}" --app "$APP_NAME"

echo "==> 7. Deploying Rust Axum API to Fly.io..."
fly deploy --app "$APP_NAME"

echo ""
echo "========================================================="
echo "Deployed! Your Rust Axum API is live at:"
echo "  https://${APP_NAME}.fly.dev"
echo ""
echo "Now connect your Next.js frontend on Vercel:"
echo "  npx vercel env add NEXT_PUBLIC_API_URL production"
echo "  -> Enter: https://${APP_NAME}.fly.dev"
echo "  npx vercel --prod"
echo "========================================================="
