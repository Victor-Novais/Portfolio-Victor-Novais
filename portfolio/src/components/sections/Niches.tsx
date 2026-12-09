import { NICHES } from "@/lib/offer";

export function Niches() {
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 items-center">
      {NICHES.map((n) => (
        <li key={n} className="type-display flex items-center whitespace-nowrap text-[clamp(1.75rem,1.2rem+2vw,3rem)]">
          <span className="px-6 sm:px-8">{n}</span>
          <span aria-hidden className="size-2.5 rounded-full bg-go" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Para quem eu faço sites" className="mt-16 border-y border-line py-6 lg:mt-24">
      <div className="marquee overflow-hidden">
        <div className="marquee-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
