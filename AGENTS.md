# AGENTS.md: scmhall.blog front page

A placeholder front door that sends people to each of Sam Hall's sites, mainly music. One route.

## The plan

| Subdomain | Purpose | Goal | Now |
| --- | --- | --- | --- |
| `music.` | Streaming, shows, merch, socials | More streams and followers | Live (`yugen-presave` repo) |
| `design.` | Portfolio, resume, LinkedIn, design services | Work in agentic product design | Live (`scmhall-design` repo) |
| `writing.` | Short stories and sci-fi blogs | Residencies and a publisher | Coming soon |
| `tea.` | Tea blog archive | Learn and join the tea community | Coming soon |

One repo per subdomain. The mailing list is Substack (S.C.M Hall), shared by all four.

## Decisions

- Content lives in `lib/site.ts`. Components only display it.
- Server components only, unless something truly needs the browser.
- Next.js, strict TypeScript, Tailwind. No new dependencies without a reason.
- Umami counts page views. All three sites share one website ID, so filter by tag: `design`, `music` or `home`.
- Small commits with descriptive messages.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`
- `npm run screenshot`, `npm run a11y` (start the app first)

## Before writing Next.js code

This version may differ from your training data. Check `node_modules/next/dist/docs/`.
