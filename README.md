# amir-ghahari.ca

Personal site for **Amirhesam Ghahari — Data Engineering Team Lead & Data Solutions Engineer**.
Fully static (Astro + Tailwind), hosted on AWS (S3 + CloudFront + ACM + Route 53), deployed by CodePipeline.
There is **no backend and no API** — contact is email / LinkedIn / GitHub.

```text
src/
  data/profile.ts        ← ALL personal data: name, links, roles, skills, metrics (edit this first)
  content/projects/*.md  ← case studies (front-matter drives cards + metrics)
  content/notes/*.md     ← engineering notes (also published as /rss.xml)
  pages/                 ← /, /experience, /projects, /notes, /about, /contact, /resume, 404
  components/ layouts/ styles/
public/                  ← favicon, og.png, profile photo, robots.txt
infra/                   ← CloudFormation (01-dns, 02-certificate, 02-site, 03-cicd) + deploy.sh
buildspec.yml            ← CodeBuild: build → s3 sync → CloudFront invalidation
docs/DEPLOY.md           ← step-by-step AWS launch guide
```

## Local development

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # → dist/
npm run preview      # serve the production build
```

> If `npm run dev` throws a module-runner error while the folder lives in iCloud Drive, work from a copy outside iCloud
> (e.g. `~/code/amir-ghahari-ca`) or use `npm run build && npm run preview`.

## Updating content

| To change… | Edit |
|---|---|
| Title, links, summary, skills, roles, metrics, certifications | `src/data/profile.ts` |
| "Book a call" button | set `booking` in `profile.ts` (blank = hidden) |
| A project case study | `src/content/projects/<slug>.md` |
| Add a note | new file in `src/content/notes/` (`draft: true` hides it) |
| Social card | `npm run og` (edit text in `scripts/make-og.mjs`) |

## Deploy

See [docs/DEPLOY.md](docs/DEPLOY.md). Short version:

```bash
./infra/deploy.sh dns      # hosted zone → set the 4 nameservers at your registrar
./infra/deploy.sh cert     # ACM certificate (us-east-1, CloudFront requirement)
./infra/deploy.sh site     # bucket + CloudFront + records (ca-central-1)
./infra/deploy.sh publish  # first upload by hand
GITHUB_REPO=<repo> ./infra/deploy.sh cicd   # then every push to main deploys itself
```
