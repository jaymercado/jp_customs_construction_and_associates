import Image from "next/image";
import Link from "next/link";
import { COMPANY, NAV_LINKS, SERVICES } from "../../constants";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt={`${COMPANY.legalName} logo`}
              width={48}
              height={48}
              className="rounded-sm bg-paper p-1"
            />
            <div className="leading-tight">
              <p className="font-display text-base font-semibold">JP Customs</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-paper/60">
                Construction · Est. {COMPANY.established}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/70">
            {COMPANY.fullName}. A design-build firm in {COMPANY.city},{" "}
            {COMPANY.country}.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-paper/60">
            Sitemap
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-paper/85 transition-colors hover:text-paper"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-paper/60">
            Services
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  href="#services"
                  className="text-paper/85 transition-colors hover:text-paper"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={COMPANY.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-paper/85 transition-colors hover:text-paper"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="currentColor"
              aria-hidden
            >
              <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.5c0-.9.3-1.5 1.6-1.5H17V4.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10.5H7.5v3H10.3V21h3.2z" />
            </svg>
            facebook.com/JPCustombuilt
          </Link>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-paper/60 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© {year} {COMPANY.legalName}. All rights reserved.</p>
          <p className="font-script text-base text-paper/70">
            Crafted in {COMPANY.city}.
          </p>
        </div>
      </div>
    </footer>
  );
}
