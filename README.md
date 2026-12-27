# ABX Digital Solutions

**Brand:** Jahanzaib ABX | ABX Digital Solutions  
**Tagline:** Building Digital Experiences That Drive Business Growth.

A Next.js application for the ABX Digital Solutions public website and its planned private content-management system.

## Project status

Initial application scaffold. This repository does not yet contain verified client projects, testimonials, business contact details, legal approvals, or production CMS configuration.

## Technology direction

- Next.js App Router
- React
- Strict TypeScript
- Tailwind CSS v4
- Supabase (planned; integration requires approved project configuration)

## Engineering rules

- Publish only information verified by the owner.
- Do not invent clients, testimonials, team members, certifications, awards, statistics, or completed work.
- Enforce authorization on the server and in database policies.
- Keep business content separate from presentation components.
- Never commit secrets or environment variable values.
- Do not configure paid infrastructure without explicit approval.
- Complete acceptance criteria and tests before marking a feature complete.

## Local development

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

See `AGENTS.md` for repository conventions and the implementation roadmap.
