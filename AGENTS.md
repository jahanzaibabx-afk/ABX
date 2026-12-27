# Repository instructions

## Product identity
- Brand: Jahanzaib ABX | ABX Digital Solutions.
- Tagline: Building Digital Experiences That Drive Business Growth.
- Do not invent company history, years of experience, team size, clients, testimonials, awards, certifications, statistics, or completed projects.

## Stack
- Next.js App Router, React, strict TypeScript, Tailwind CSS v4.
- Use Server Components by default. Add Client Components only for actual browser interaction.
- Use the `@/*` alias for imports from `src/*`.
- Do not add Bootstrap, a global state library, an ORM, or an animation library without a documented requirement.

## Content governance
- Keep business content out of presentational components.
- Distinguish verified, proposed, planned, and to-be-confirmed information.
- Never publish TBC content.
- Do not add fabricated seed content to production.

## Security
- Never commit secrets, tokens, passwords, or populated environment files.
- Validate all untrusted input on the server.
- Every protected server operation must independently authorize the current user.
- When Supabase is introduced, enable and test RLS on every exposed table.
- Never treat a hidden UI control or client-side route guard as authorization.

## Quality gates
Before a feature is considered complete, run:
- `npm run lint`
- `npm run typecheck`
- `npm run build`

Add focused tests for business logic and security-sensitive behavior. Record any check that could not be run.
