import Link from "next/link";
import { COMPANY } from "../../constants";

export function ContactSection() {
  return (
    <section id="contact" className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-navy">
            Start the conversation
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink md:text-6xl">
            Tell us about{" "}
            <span className="font-script text-navy text-[1.1em]">
              your project.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">
            We reply fastest on Facebook Messenger. Send a message with your
            site location, scope (build, renovation, or design), and rough
            budget — we&apos;ll come back with next steps within a business day.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={COMPANY.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-full bg-navy px-7 text-sm font-medium text-paper transition-colors hover:bg-navy-soft"
            >
              Message us on Messenger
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
              href={COMPANY.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-full border border-ink/15 bg-paper px-7 text-sm font-medium text-ink transition-colors hover:border-ink/40"
            >
              Visit our Facebook page
            </Link>
          </div>
        </div>

        <aside className="md:col-span-5">
          <div className="rounded-2xl bg-paper p-8 shadow-[0_30px_60px_-30px_rgba(15,46,74,0.25)]">
            <p className="font-script text-3xl text-navy">find us</p>
            <h3 className="mt-2 font-display text-2xl leading-tight text-ink">
              Headquartered in {COMPANY.city}.
            </h3>
            <dl className="mt-6 divide-y divide-line text-sm">
              <div className="grid grid-cols-3 gap-4 py-4">
                <dt className="text-ink-muted">Service area</dt>
                <dd className="col-span-2 font-medium text-ink">
                  Batangas province · Greater South Luzon on request
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-4">
                <dt className="text-ink-muted">Channel</dt>
                <dd className="col-span-2 font-medium text-ink">
                  <Link
                    href={COMPANY.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    facebook.com/JPCustombuilt
                  </Link>
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-4">
                <dt className="text-ink-muted">Hours</dt>
                <dd className="col-span-2 font-medium text-ink">
                  Mon–Sat, by appointment
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-4">
                <dt className="text-ink-muted">Founded</dt>
                <dd className="col-span-2 font-medium text-ink">{COMPANY.established}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
