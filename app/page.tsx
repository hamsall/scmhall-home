import Image from "next/image";
import { LinkList } from "@/components/LinkList";
import { Shows } from "@/components/Shows";
import { SubstackSignup } from "@/components/SubstackSignup";
import { linkGroups, profile, shows } from "@/lib/site";

// Rebuild at most hourly, so past shows disappear without a redeploy.
export const revalidate = 3600;

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-10 px-4 py-12">
      <header className="flex flex-col items-center text-center">
        <Image
          src={profile.image}
          alt=""
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full object-cover ring-2 ring-card/30"
        />
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">{profile.name}</h1>
        <p className="mt-2 max-w-xs text-sm text-mist">{profile.tagline}</p>
      </header>

      <Shows shows={shows} />
      {linkGroups.map((group) => (
        <LinkList key={group.heading} {...group} />
      ))}
      <SubstackSignup />
    </main>
  );
}
