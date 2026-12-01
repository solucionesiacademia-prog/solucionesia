# AGENTS.md

- The public portfolio (home carousel + /portfolio) only shows projects without the `internal` flag in src/data/projects.ts; products marked `internal` are served exclusively at the unlisted /productos route (noindex meta + robots.txt disallow, never linked from the UI). Why: own products are reserved for dedicated campaign landings and must not appear as agency case studies.
- Campaign landings for own products live at /l/:slug, driven by src/data/landings.ts, with no site header/nav so ad traffic stays focused. Why: each product runs its own ad campaign and must not mix with the agency site.
- The contact form stays backend-free: a 3-step form that opens WhatsApp with a structured message, with a mailto fallback. Why: the user wants zero Lovable Cloud usage/cost.
