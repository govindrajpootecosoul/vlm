# VLM Academy — React Frontend

Mobile-first React.js frontend for VLM Student & Parent App.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- React Router v7

## Local Development

```bash
cd vlm_frontend_react
npm install
cp .env.example .env   # optional
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Git & GitHub Pages Deploy

### 1. Initialize Git (first time, from project root)

```bash
cd c:\govind\vlm
git init
git add .
git commit -m "Add VLM React frontend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 2. Enable GitHub Pages

1. GitHub repo → **Settings** → **Pages**
2. **Source:** GitHub Actions
3. Push to `main` — workflow `.github/workflows/deploy-frontend.yml` auto-deploys

Live URL: `https://YOUR_USERNAME.github.io/YOUR_REPO/`

### 3. Environment variable

| Variable | Local | GitHub Pages |
|----------|-------|--------------|
| `VITE_BASE_URL` | `/` | `/<repo-name>/` (set automatically in CI) |

## What is gitignored

- `node_modules/`
- `dist/` (build output — CI builds fresh)
- `.env` files (secrets)
- Flutter build artifacts (`vlm_frontend/build/`, etc.)
- IDE/OS junk files

See root `.gitignore` and `vlm_frontend_react/.gitignore`.

## Routes

| Route | Screen |
|-------|--------|
| `/` | Splash |
| `/roles` | Role Selection |
| `/login` | Login |
| `/otp` | OTP |
| `/create-profile` | Student Profile |
| `/onboarding` | Onboarding |
| `/learning-plan` | Plans |
| `/dashboard` | Student Dashboard |
| `/ask-doubt` | Ask Doubt |
| `/ai-tutor` | AI Tutor |
| `/session-history` | Session History |
| `/parent/add-child` | Parent — Add Child |
| `/parent/dashboard` | Parent Dashboard |
| `/parent/live-activity` | Live Activity |
| `/parent/performance` | Performance |
| `/parent/doubt-history` | Doubt History |
