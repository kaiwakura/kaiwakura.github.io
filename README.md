# kaiwakura.me

Personal portfolio site for Kai Wakura, built with Next.js and TypeScript and exported as a static site for GitHub Pages.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Edit content

All text lives in `data/site.ts`: profile, projects, experience, and skills. Add a project to the `projects` list and it appears on the home page.

- Headshot: add `public/headshot.jpg` and set `headshot: "/headshot.jpg"` in `data/site.ts`.

## Deploy

Every push to `main` builds the site and deploys it to GitHub Pages via `.github/workflows/deploy.yml`.
In the repo, go to **Settings → Pages → Source** and select **GitHub Actions**.

### Custom domain (kaiwakura.me)

1. Add a file `public/CNAME` containing `kaiwakura.me`.
2. At the domain registrar, add DNS records:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `kaiwakura.github.io`
3. In **Settings → Pages**, enter `kaiwakura.me` as the custom domain and enable **Enforce HTTPS**.
