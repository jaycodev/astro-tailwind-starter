# AGENTS.md

Conventions for AI coding agents working on this project.

- **Astro 7**, TypeScript strict, Tailwind v4 configured in `src/globals.css` (no `tailwind.config`).
- **pnpm only.** Dependencies use exact versions, without `^` or `~`.
- Path alias: `@/*` → `src/*`.
- Oxfmt formats and ESLint lints: don't add Prettier.
- Before finishing: `pnpm format:check`, `pnpm lint` and `pnpm build`.
