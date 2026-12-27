# ABX Digital Solutions

**Jahanzaib ABX**  
Building Digital Experiences That Drive Business Growth.

## Stack
- Next.js App Router, React 19, strict TypeScript
- Tailwind CSS v4
- Supabase PostgreSQL, Auth and Storage
- Zod validation, Lucide icons, Tiptap structured rich text
- Vitest, Testing Library and Playwright

## Local setup
1. Install Node.js 22 LTS.
2. Copy `.env.example` to `.env.local`.
3. Configure Supabase URL and publishable key for authenticated CMS routes.
4. Install dependencies with `npm install` (the lockfile is generated after install).
5. Apply reviewed SQL migrations using the Supabase CLI.
6. Run `npm run dev`.

## Quality checks
Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run test:e2e`.

## Content governance
Only verified content may be published. Proposed services remain unpublished until approved. Never add invented client work, testimonials, team members, qualifications, statistics or awards. Project records must identify whether they are client, personal or concept work. Legal pages remain drafts until reviewed and approved.

## CMS security
Every admin page checks the Supabase identity and active administrator record on the server. Database RLS is enabled on all application tables. The first owner must be provisioned deliberately; do not expose an owner-registration endpoint. Review and apply migrations in a staging Supabase project before production.

## Operational configuration
Do not commit populated environment files. Set the production site URL only after the domain is selected. Enquiry email requires server-only Resend credentials. Storage bucket creation and upload policies require an explicit media policy decision.
