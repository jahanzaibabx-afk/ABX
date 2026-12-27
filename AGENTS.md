# Repository instructions

## Product identity
- Brand: Jahanzaib ABX | ABX Digital Solutions.
- Tagline: Building Digital Experiences That Drive Business Growth.
- Do not invent company history, years of experience, team size, clients, testimonials, awards, certifications, statistics, or completed projects.

## Stack
- Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS v4.
- Supabase PostgreSQL, Auth and Storage; Zod runtime validation.
- Use Server Components by default. Add Client Components only for actual browser interaction.
- Use the `@/*` alias for imports from `src/*`.
- Do not add Bootstrap, a global state library, an ORM, or an animation library without a documented requirement.

## Content governance
- Business content belongs in database records, not presentational components.
- Distinguish verified, proposed, planned, and to-be-confirmed information.
- Never publish TBC content.
- Do not add fabricated seed content to production.
- Project records must declare client, personal, or concept classification.

## Security
- Never commit secrets, tokens, passwords, or populated environment files.
- Validate all untrusted input on the server.
- Every protected server operation must independently authorize the current user.
- When Supabase is used, enable and test RLS on every exposed table.
- Never treat a hidden UI control or client-side route guard as authorization.
- Do not create public administrator registration.
- Provision the first owner using a trusted administrative process.
- Keep storage private until file validation and access policies are reviewed.

## Quality gates
Before a feature is considered complete, run:
- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run test:e2e` for browser-facing changes

Record any check that could not be run. Never claim an unexecuted check passed.
