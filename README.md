# Talha Masood — Portfolio

Personal portfolio for **Talha Masood**, Full-Stack Software Engineer (Proxima Fusion · ex-Mercedes-Benz AG · ex-Dubizzle Labs · M.Sc. Computer Science at University of Stuttgart).

**Live site:** [talhamasood.dev](https://talhamasood.dev) · **Resume:** [PDF](public/Talha_Masood_Resume.pdf) · **LinkedIn:** [linkedin.com/in/talhamasood22](https://linkedin.com/in/talhamasood22)

[![Portfolio screenshot](docs/screenshot.png)](https://talhamasood.dev)

## Engineering Highlights

- **Interactive Task-Run Lineage Graph:** Rebuilt the React Flow + Dagre task-run graph shipped at Proxima Fusion on mock data, demonstrating the lineage-preserving aggregation that cut worst-case production complexity by 96% (`1,388 → 52` nodes). Lazily loaded behind `IntersectionObserver` + `next/dynamic`.
- **Multi-Agent CAD LLM Walkthrough & Benchmark:** Interactive step-by-step inspection of real Qwen2.5-Coder-7B / Llama-3.1-8B / Gemma-2-9B study runs, STL renders, and ground-truth ablation charts (including feedback-agent verdict accuracy).
- **Editorial Typography & Accessibility:** Self-hosted subset WOFF2 `TeX Gyre Pagella X` paired with `Archivo` UI copy and `JetBrains Mono` metrics, WCAG AA dark/light themes, keyboard navigation, print styles, and Schema.org `Person` / `ProfilePage` JSON-LD.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Interactive Graph:** React Flow (`@xyflow/react`) & Dagre (`@dagrejs/dagre`)
- **Icons:** Lucide React & Simple Icons
- **Hosting & Analytics:** Vercel & Vercel Analytics

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
npm run typecheck  # TypeScript strict check
npm run lint       # ESLint
npm run build      # Production build
npm run test:e2e   # Static & rendered HTML E2E checks
```

### Deployment

The site deploys on [Vercel](https://vercel.com) from this repository: every push to `main` ships to production, and other branches get preview deployments. The custom domain `talhamasood.dev` is attached under **Settings → Domains** in the Vercel project, with its DNS pointing at Vercel.

To check a production build locally before pushing:

```bash
npm run build && npm run start
```

### Environment Variables

Set these in `.env.local` for local development or in Vercel (**Settings → Environment Variables**) for production (`NEXT_PUBLIC_*` values are baked in at build time):

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email displayed on the site |
| `NEXT_PUBLIC_CONTACT_PHONE` | Phone number displayed on the site |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata and `sitemap.xml` |
