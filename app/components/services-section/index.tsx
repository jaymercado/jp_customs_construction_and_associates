import { SERVICES } from "../../constants";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "general-construction": (
    <path
      d="M4 20V10l8-6 8 6v10M9 20v-6h6v6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  renovations: (
    <>
      <path
        d="M3 12l9-9 9 9M5 10v10h6v-6h2v6h6V10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 4l5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),
  "interior-design": (
    <>
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M3 10h18M9 4v16"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </>
  ),
  "exterior-design": (
    <>
      <path
        d="M3 21h18M5 21V9l7-5 7 5v12M9 14h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="1" fill="currentColor" />
    </>
  ),
};

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-line bg-paper py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <header className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-navy">
              What we do
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink md:text-5xl">
              Four disciplines, one accountable team.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-ink-muted md:col-span-5">
            We bring construction, renovation, and design under one roof so
            every decision — from foundation to finish — is made by the people
            who&apos;ll be on-site executing it.
          </p>
        </header>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col gap-6 bg-paper p-8 transition-colors hover:bg-paper-warm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy/5 text-navy transition-colors group-hover:bg-navy group-hover:text-paper">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
                  {SERVICE_ICONS[service.id]}
                </svg>
              </div>
              <div>
                <h3 className="font-display text-2xl font-medium leading-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {service.description}
                </p>
              </div>
              <ul className="mt-auto space-y-2 border-t border-line pt-5 text-sm text-ink">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
