# Bungoma Loan Craft

Modern React + Vite app for loan applications, with Supabase auth and admin analytics.

## Use your preferred IDE

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed – [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

Follow these steps:

```sh
# Step 1: Clone the repository using your Git URL
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd <YOUR_PROJECT_NAME>

# Step 3: Install dependencies
npm i

# Step 4: Start the development server (auto-reload + fast HMR)
npm run dev
```

## Initialize Git and push to GitHub (first time)

```sh
# From the project root
git init
git add .
git commit -m "Initial commit"

# Create a new repo on GitHub, then set it as the origin
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

## Edit a file directly in GitHub

- Navigate to the desired file(s)
- Click the pencil icon (Edit)
- Make your changes and commit

## Use GitHub Codespaces

- Open your repository on GitHub
- Click the green "Code" button → Codespaces tab
- Click "New codespace"
- Edit files in-browser, then commit and push

## Environment variables (Vite)

Create a `.env.local` (or `.env`) file in the project root with your Supabase keys:

```env
VITE_SUPABASE_URL=<your_supabase_project_url>
VITE_SUPABASE_PUBLISHABLE_KEY=<your_supabase_anon_key>
```

Restart the dev server after changing env values.

## What technologies are used?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Deployment options

### 1) GitHub Pages (static hosting)

This app is a SPA built with Vite and can be deployed to GitHub Pages using the `gh-pages` package.

```sh
npm i -D gh-pages
```

Add these scripts to `package.json`:

```json
{
  "scripts": {
    "build": "vite build",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

If deploying to `https://<user>.github.io/<repo>`, set Vite base path in `vite.config.ts`:

```ts
// vite.config.ts
export default {
  base: '/<repo>/',
};
```

Then deploy:

```sh
npm run deploy
```

Enable Pages in GitHub: Settings → Pages → Source: `gh-pages` branch.

### 2) Vercel (recommended for DX)

- Go to https://vercel.com, import your GitHub repo
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

### 3) Netlify

- Import your GitHub repo in Netlify
- Build command: `npm run build`
- Publish directory: `dist`

## Custom domain

- GitHub Pages: Settings → Pages → Custom domain
- Vercel/Netlify: Add domain in project settings and follow DNS prompts

---

If you need help setting up Git, Pages, or Vercel for this repo, open an issue or ping me and I’ll wire it up fast.
