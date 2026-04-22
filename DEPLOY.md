# 🚀 Deploy HRA Website

## Option 1 — One Command (Recommended)

```bash
./deploy.sh
```

This script: installs Vercel CLI → builds → deploys. Follow the login prompt the first time.

---

## Option 2 — Manual CLI

```bash
npm install
npm run build
npx vercel --prod
```

Follow prompts:
- **Set up and deploy?** → Y
- **Which scope?** → your account
- **Link to existing project?** → N
- **Project name?** → hra-website
- **In which directory?** → ./  (press Enter)

---

## Option 3 — GitHub + Vercel Dashboard (Zero CLI)

1. Push to GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/hra-website.git
git branch -M main
git push -u origin main
```

2. Go to **vercel.com** → **Add New Project** → Import `hra-website`
3. Leave all settings default → **Deploy**

---

## Updating the site (any option)

```bash
# Edit any file, then:
git add . && git commit -m "update" && git push
# OR: npx vercel --prod
```
