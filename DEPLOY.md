# Deployment Guide for Seismolink

## Option 1: Vercel (Recommended - Easiest)

### Steps:
1. Push your code to GitHub
2. Go to https://vercel.com and sign up with GitHub
3. Click "New Project" and import your seismolink repository
4. Click "Deploy" - it auto-detects Vite and builds

Your app will be live at `seismolink.vercel.app` in 2 minutes!

### Install Vercel CLI (optional):
```bash
npm i -g vercel
vercel login
vercel
```

---

## Option 2: Netlify

### Steps:
1. Push your code to GitHub
2. Go to https://netlify.com and sign up
3. Click "Add new site" > "Import an existing project"
4. Select your GitHub repo
5. Build settings auto-detected - just click "Deploy"

Your app will be live at `seismolink.netlify.app`

### Install Netlify CLI (optional):
```bash
npm i -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

---

## Option 3: GitHub Pages

### Steps:
1. Push your code to GitHub (make sure it's on `main` or `master` branch)
2. Go to your repo Settings > Pages
3. Enable GitHub Actions as the source
4. The workflow I created will auto-deploy on every push
5. Your app will be at `yourusername.github.io/seismolink`

### Manual Deploy:
```bash
npm run build
npm run preview  # Test locally first
```

---

## Testing Locally Before Deploy

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Recommended: Vercel
Easiest setup, best performance, and excellent free tier.
