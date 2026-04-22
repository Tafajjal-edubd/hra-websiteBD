#!/bin/bash
# ─────────────────────────────────────────────
#  HRA Website — One-Command Deploy to Vercel
# ─────────────────────────────────────────────

set -e
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'

echo -e "${GREEN}▲ Health Research Academy — Vercel Deploy${NC}\n"

# 1. Check Node
if ! command -v node &>/dev/null; then
  echo -e "${RED}✗ Node.js not found. Install from https://nodejs.org${NC}"; exit 1
fi
echo -e "${GREEN}✓ Node $(node -v)${NC}"

# 2. Install deps if needed
if [ ! -d "node_modules" ]; then
  echo -e "${YELLOW}→ Installing dependencies...${NC}"
  npm install
fi

# 3. Install Vercel CLI if needed
if ! command -v vercel &>/dev/null; then
  echo -e "${YELLOW}→ Installing Vercel CLI...${NC}"
  npm install -g vercel
fi
echo -e "${GREEN}✓ Vercel CLI $(vercel --version 2>&1 | head -1)${NC}"

# 4. Build
echo -e "\n${YELLOW}→ Building production bundle...${NC}"
npm run build
echo -e "${GREEN}✓ Build successful${NC}"

# 5. Deploy
echo -e "\n${YELLOW}→ Deploying to Vercel...${NC}"
echo -e "${YELLOW}  (You will be prompted to log in if not already authenticated)${NC}\n"
vercel --prod

echo -e "\n${GREEN}✓ Deployment complete! Your site is live.${NC}"
