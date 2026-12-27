import Image from "next/image";
import { profile, sites } from "@/lib/site";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-8 px-4 py-12">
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
      </header>

      <nav aria-label="Sam Hall's sites">
        <ul className="flex flex-col gap-3">
          {sites.map(({ name, line, note, href, live, featured }) => (
            <li key={name}>
              <a
                href={href}
                className={`block rounded-2xl px-5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 ${
                  featured
                    ? "bg-card py-7 text-card-ink hover:bg-card-muted"
                    : live
                      ? "border border-card/70 py-4 text-card hover:border-card"
                      : "border border-mist/30 py-4 text-mist hover:border-mist"
                }`}
              >
                <span className={`block font-semibold ${featured ? "text-2xl" : "text-lg"}`}>
                  {name}
                </span>
                <span className="block text-sm">{line}</span>
                <span className={`mt-1 block text-xs ${featured ? "text-card-faint" : ""}`}>
                  {note}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
