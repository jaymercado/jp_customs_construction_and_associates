import Link from "next/link";
import { COMPANY } from "../../constants";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-line bg-paper-warm"
    >
      <div className="bg-blueprint-grid absolute inset-0 -z-10" aria-hidden />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[60%] bg-gradient-to-b from-paper to-transparent"
        aria-hidden
      />

      <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 pb-24 pt-20 md:grid-cols-12 md:px-10 md:pb-32 md:pt-28">
        <div className="md:col-span-8">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-navy">
            <span className="h-px w-8 bg-navy" />
            Est. {COMPANY.established} · {COMPANY.city}
          </p>

          <h1 className="mt-8 font-display text-5xl font-medium leading-[0.95] tracking-tight text-ink md:text-7xl lg:text-[88px]">
            Homes,{" "}
            <span className="font-script text-gold text-[1.15em] leading-none">
              custom-built
            </span>
            <br />
            with conviction.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl">
            JP Customs is a design-build firm in Lemery, Batangas. We handle
            general construction, renovations, and interior &amp; exterior
            design end-to-end — so the house you imagine is the house you walk
            into.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#contact"
              className="inline-flex h-12 items-center rounded-full bg-navy px-7 text-sm font-medium text-paper transition-colors hover:bg-navy-soft"
            >
              Start a project
              <svg
                className="ml-2 h-4 w-4"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="#projects"
              className="inline-flex h-12 items-center rounded-full border border-ink/15 px-7 text-sm font-medium text-ink transition-colors hover:border-ink/40"
            >
              See our work
            </Link>
          </div>
        </div>

        <aside className="md:col-span-4">
          <div className="rounded-2xl border border-line bg-paper/80 p-8 shadow-[0_1px_0_rgba(15,46,74,0.04),0_30px_60px_-30px_rgba(15,46,74,0.25)] backdrop-blur">
            <p className="font-script text-3xl text-navy">since 2016</p>
            <h2 className="mt-3 font-display text-2xl leading-tight text-ink">
              A decade of design-build, in one Batangas firm.
            </h2>
            <ul className="mt-6 divide-y divide-line text-sm">
              <li className="flex items-center justify-between py-3">
                <span className="text-ink-muted">General construction</span>
                <span className="font-medium text-ink">Residential · Commercial</span>
              </li>
              <li className="flex items-center justify-between py-3">
                <span className="text-ink-muted">Renovations</span>
                <span className="font-medium text-ink">Whole-home · Single-room</span>
              </li>
              <li className="flex items-center justify-between py-3">
                <span className="text-ink-muted">Design</span>
                <span className="font-medium text-ink">Interior · Exterior</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
