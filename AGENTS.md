# AGENTS.md: scmhall.blog front page

A placeholder front door that sends people to each of Sam Hall's sites, mainly music. One route.

## The plan

| Subdomain | Purpose | Goal | Now |
| --- | --- | --- | --- |
| `music.` | Streaming, shows, merch, socials | More streams and followers | Live (`yugen-presave` repo) |
| `design.` | Portfolio, resume, LinkedIn, design services | Work in agentic product design | Forwards to hamsall.blog |
| `writing.` | Short stories and sci-fi blogs | Residencies and a publisher | Coming soon |
| `tea.` | Tea blog archive | Learn and join the tea community | Coming soon |

One repo per subdomain. The mailing list is Substack (Sam's Scribbles), shared by all four.

## Decisions

- Content lives in `lib/site.ts`. Components only display it.
- The `design.` forward is in `next.config.ts`. It needs that domain added to this repo's Vercel project.
- Server components only, unless something truly needs the browser.
- Next.js, strict TypeScript, Tailwind. No new dependencies without a reason.
- Small commits with descriptive messages.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`
- `npm run screenshot`, `npm run a11y` (start the app first)

## Before writing Next.js code

This version may differ from your training data. Check `node_modules/next/dist/docs/`.
