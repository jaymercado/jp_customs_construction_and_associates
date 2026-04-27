import Link from "next/link";
import { COMPANY } from "../../constants";

const PLACEHOLDER_TILES = [
  { tag: "Residential", caption: "Two-storey custom home" },
  { tag: "Renovation", caption: "Whole-home remodel" },
  { tag: "Interior", caption: "Open-plan living" },
  { tag: "Exterior", caption: "Modern façade" },
  { tag: "Commercial", caption: "Retail fit-out" },
  { tag: "Landscape", caption: "Outdoor living" },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-line bg-paper-warm py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-navy">
              Selected work
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink md:text-5xl">
              A decade of finished projects across Batangas.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-muted">
              Our full portfolio lives on Facebook for now — featured projects
              are being curated for this site. Follow along while we publish
              them.
            </p>
          </div>
          <Link
            href={COMPANY.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center self-start rounded-full border border-ink/15 px-6 text-sm font-medium text-ink transition-colors hover:border-ink/40"
          >
            Browse on Facebook
            <svg
              className="ml-2 h-4 w-4"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden
            >
              <path
                d="M5 3h8v8M13 3L4 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </header>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PLACEHOLDER_TILES.map((tile) => (
            <article
              key={tile.caption}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-paper"
            >
              <div className="bg-blueprint-grid absolute inset-0 opacity-60" aria-hidden />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-transparent"
                aria-hidden
              />
              <div className="relative flex h-full flex-col justify-between p-6">
                <span className="inline-flex h-7 items-center self-start rounded-full bg-paper px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-navy ring-1 ring-line">
                  {tile.tag}
                </span>
                <div>
                  <p className="font-script text-2xl text-navy">coming soon</p>
                  <p className="mt-1 font-display text-xl text-ink">{tile.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
