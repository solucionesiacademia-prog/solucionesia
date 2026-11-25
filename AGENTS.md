# AGENTS.md

- The public portfolio (home carousel + /portfolio) only shows projects without the `internal` flag in src/data/projects.ts; products marked `internal` are served exclusively at the unlisted /productos route (noindex meta + robots.txt disallow, never linked from the UI). Why: own products are reserved for dedicated campaign landings and must not appear as agency case studies.
