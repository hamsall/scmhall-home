# AGENTS.md: scmhall.blog home page

A linktree-style front door for Sam Hall's music, writing and shows. One route.

## Decisions

- One repo per subdomain. This one is `scmhall.blog`; `music.scmhall.blog` is `yugen-presave` and will redirect here once this is live.
- All content lives in `lib/site.ts`. Components only display it.
- Mailing list is Substack's embed (`scmhall.substack.com`). Don't collect emails on this site.
- Sections with nothing in them are hidden (no "coming soon").
- Server components only, unless something truly needs the browser.
- Next.js, strict TypeScript, Tailwind. No new dependencies without a reason.
- Small commits with descriptive messages.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`

## Before writing Next.js code

This version may differ from your training data. Check `node_modules/next/dist/docs/`.
