/**
 * Everything on the page lives here. To add a link or a show, edit this file;
 * the components shouldn't need to change.
 */

export type IconName = "spotify" | "apple-music" | "youtube-music" | "amazon-music";

export type LinkItem = {
  label: string;
  href: string;
  description?: string;
  icon?: IconName;
};

export type LinkGroup = {
  heading: string;
  links: LinkItem[];
};

export type Show = {
  /** YYYY-MM-DD. Past shows drop off the page on their own. */
  date: string;
  venue: string;
  city: string;
  /** Leave out for free or door-only shows. */
  ticketUrl?: string;
};

export const profile = {
  name: "Sam Hall",
  tagline: "On writing books, making music and thinking thoughts on tea and the spirit",
  image: "/yugen-cover.jpg",
};

export const substackUrl = "https://scmhall.substack.com";

export const linkGroups: LinkGroup[] = [
  {
    heading: "Yūgen, the EP",
    links: [
      {
        label: "Spotify",
        icon: "spotify",
        href: "https://open.spotify.com/album/0oDjObLTKHWZuBRAnQ2enA",
      },
      {
        label: "Apple Music",
        icon: "apple-music",
        href: "https://music.apple.com/gb/album/y%C5%ABgen-ep/6810440796",
      },
      {
        label: "YouTube Music",
        icon: "youtube-music",
        href: "https://music.youtube.com/playlist?list=OLAK5uy_mvoLtxpbhiuLWH1mFsUhPdQcXRYkQ5gLU",
      },
      {
        label: "Amazon Music",
        icon: "amazon-music",
        href: "https://music.amazon.com/albums/B0HJ9QMDD5",
      },
    ],
  },
  {
    heading: "Writing",
    links: [
      {
        label: "tea and jam journals",
        description: "Essays on Substack",
        href: substackUrl,
      },
    ],
  },
];

/** The Shows section stays hidden until there's an upcoming date here. */
export const shows: Show[] = [
  {
    date: "2027-01-31",
    venue: "The Star in Shoreditch",
    city: "London",
    ticketUrl:
      "https://www.seetickets.com/event/rough-edges-presents-the-star-in-shoreditch/the-star-in-shoreditch/3765954?src=SamHall",
  },
];
