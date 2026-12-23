# Independent Technology Partner

An English-first technical services website for web, SaaS, backend, cloud, AI, and automation work. Built with Vue 3, TypeScript, Vite, and Vue Router.

## Included pages

- Home
- Services
- Technical capabilities
- Solutions
- Project showcase
- Contact

The project showcase contains clearly labelled capability concepts. It does not claim client engagements, customer relationships, performance metrics, or business results.

## Local development

Requirements: Node.js 20.19+ and npm.

```bash
npm ci
npm run dev
```

Production validation and build:

```bash
npm run build
npm run preview
```

## Cloudflare Pages deployment

1. Push the repository to GitHub and confirm that the `main` branch contains the project root files (`package.json`, `package-lock.json`, and `src/`).
2. In Cloudflare, open **Workers & Pages** and choose **Create application** → **Pages** → **Connect to Git**.
3. Select this repository and use the `main` production branch.
4. Use these build settings:
   - Framework preset: `Vue.js` (or `None`)
   - Build command: `npm ci && npm run build`
   - Build output directory: `dist`
   - Root directory: repository root
5. Click **Save and Deploy**. Cloudflare will assign a free `*.pages.dev` address.
6. After deployment, open the site and verify direct links to `/services`, `/capabilities`, `/solutions`, `/work`, and `/contact`.

No custom domain, paid plan, database, or paid resource is required.

## Deployment files

- `public/_redirects` enables direct access to Vue Router pages.
- `public/_headers` adds baseline security and cache headers.
- `.github/workflows/quality.yml` runs the production build on pushes and pull requests.

## Configuration notes

- The current display name is the neutral placeholder **Independent Technology Partner**.
- The contact page links to GitHub user `yuanfacheng`. No email address has been invented.
- Update `index.html`, `src/data.ts`, and the contact/footer components when final brand details and a public email address are available.
- The social sharing image is currently `/social-card.svg`. Once the final `*.pages.dev` address is known, use an absolute URL for `og:image` to improve compatibility with social crawlers.
