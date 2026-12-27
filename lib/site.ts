/**
 * Everything on the front page lives here. When a subdomain goes live, change
 * its `href` and `note`, and set `live` to true.
 */

export type Site = {
  name: string;
  line: string;
  note: string;
  href: string;
  live: boolean;
  /** The one site the page is steering people towards. */
  featured?: boolean;
};

export const profile = {
  name: "Sam Hall",
  image: "/yugen-cover.jpg",
};

export const sites: Site[] = [
  {
    name: "Music",
    line: "Folk Music in London, UK",
    note: "Listen and find upcoming shows",
    href: "https://music.scmhall.blog",
    live: true,
    featured: true,
  },
  {
    name: "Design",
    line: "Product Design on Earth",
    note: "Portfolio, currently at hamsall.blog",
    href: "https://hamsall.blog",
    live: true,
  },
  {
    name: "Writing",
    line: "Sci-Fi in places far away",
    note: "Coming soon. Read on Substack for now",
    href: "https://scmhall.substack.com/s/writing",
    live: false,
  },
  {
    name: "Tea",
    line: "Tea Head in this strange state we call reality",
    note: "Coming soon. Read on Substack for now",
    href: "https://scmhall.substack.com/s/tea",
    live: false,
  },
];
