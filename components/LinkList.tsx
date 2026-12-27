import type { ComponentType } from "react";
import type { IconName, LinkGroup } from "@/lib/site";
import { AmazonMusicIcon } from "./icons/AmazonMusicIcon";
import { AppleMusicIcon } from "./icons/AppleMusicIcon";
import { SpotifyIcon } from "./icons/SpotifyIcon";
import { YouTubeMusicIcon } from "./icons/YouTubeMusicIcon";
import { Section } from "./Section";

const ICONS: Record<IconName, ComponentType<{ className?: string }>> = {
  spotify: SpotifyIcon,
  "apple-music": AppleMusicIcon,
  "youtube-music": YouTubeMusicIcon,
  "amazon-music": AmazonMusicIcon,
};

export function LinkList({ heading, links }: LinkGroup) {
  return (
    <Section heading={heading}>
      <ul className="flex flex-col gap-3">
        {links.map(({ label, href, description, icon }) => {
          const Icon = icon ? ICONS[icon] : null;
          return (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex min-h-14 items-center justify-center rounded-full bg-card px-12 py-3 text-center text-card-ink transition-colors hover:bg-card-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                {Icon && <Icon className="absolute left-5 h-6 w-6" />}
                <span>
                  <span className="block font-semibold">{label}</span>
                  {description && <span className="block text-xs text-card-faint">{description}</span>}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
