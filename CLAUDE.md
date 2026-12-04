# CLAUDE.md — amir-ghahari.ca

Static personal site. Astro 7 + Tailwind 4, dark terminal-inspired theme. No backend.

- **All personal facts live in `src/data/profile.ts`.** Don't hard-code names, links or metrics in pages.
- Project/notes content is Markdown in `src/content/*` (schemas in `src/content.config.ts`).
- Metrics on the site must trace to the CV or the project repos — never invent numbers.
- Phone number is deliberately NOT published. Email is assembled in JS (see `Base.astro`).
- Role titles in `experience` must match the CV; the hero headline is positioning only.
- Infra: `infra/01-dns.yaml`, `02-certificate.yaml` (us-east-1 only), `02-site.yaml` + `03-cicd.yaml` (ca-central-1), CloudFormation. Validate with `cfn-lint`.
- Build: `npm run build` → `dist/`. `npm run dev` can fail inside iCloud Drive; use preview or a copy outside iCloud.
