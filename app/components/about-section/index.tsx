import Image from "next/image";
import { COMPANY, STATS } from "../../constants";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-line bg-paper py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-paper-warm">
            <Image
              src="/logo.jpg"
              alt={`${COMPANY.legalName} logo`}
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-contain p-12"
              priority={false}
            />
            <p className="absolute bottom-6 left-6 font-script text-2xl text-navy">
              est. {COMPANY.established}
            </p>
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-navy">
            About the firm
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink md:text-5xl">
            We&apos;re a Batangas-based design-build studio building things we&apos;d be proud to live in.
          </h2>
          <div className="mt-8 space-y-6 text-base leading-relaxed text-ink-muted">
            <p>
              JP Customs has been quietly stacking up homes, renovations, and
              fit-outs across Lemery and the wider Batangas region since {COMPANY.established}.
              We started as a small contracting outfit; ten years on, design
              and construction live under the same roof here — and that&apos;s
              the whole point.
            </p>
            <p>
              When the people drawing the plans are the same ones running the
              site, intent doesn&apos;t get lost on the way to execution. You
              get a single point of accountability, a tighter timeline, and a
              finish that matches the renderings.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-paper p-6">
                <dd className="font-display text-3xl font-medium text-ink">{stat.value}</dd>
                <dt className="mt-2 text-xs uppercase tracking-[0.2em] text-ink-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
