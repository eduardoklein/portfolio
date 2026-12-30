# Security portfolio

Static site (React, TypeScript, Vite, Tailwind), deployed to GitHub Pages on every push to `main`.

```bash
npm ci
npm run dev
npm run lint && npm run build
```

Investigations live in `src/data/investigations.ts`. They must match [soc-lab-wazuh](https://github.com/eduardoklein/soc-lab-wazuh): rule IDs, levels, times and logs are copied, not rewritten.

The site is public. Do not add employer metrics, internal links or third-party scripts (the CSP in `vite.config.ts` blocks them). The one outside request reads the public honeypot report from GitHub; `src/honeypot.ts` keeps only numbers and fixed category names from it (`node scripts/check-honeypot.mjs`).
