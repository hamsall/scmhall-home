import { substackUrl } from "@/lib/site";
import { Section } from "./Section";

/**
 * Substack's own signup form. It can't be restyled, but subscribers go
 * straight onto the existing list and this site never handles their email.
 */
export function SubstackSignup() {
  return (
    <Section heading="Mailing list">
      <p className="mb-3 text-center text-sm text-mist">
        Music and writing, sent to your inbox through Substack.
      </p>
      <div className="overflow-hidden rounded-2xl bg-white">
        <iframe
          title="Subscribe to tea and jam journals"
          src={`${substackUrl}/embed`}
          className="block h-80 w-full border-0"
          loading="lazy"
        />
      </div>
    </Section>
  );
}
