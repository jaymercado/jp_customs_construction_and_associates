import Image from "next/image";
import Link from "next/link";
import { COMPANY, NAV_LINKS } from "../../constants";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur supports-[backdrop-filter]:bg-paper/70">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          href="#top"
          className="flex items-center gap-3"
          aria-label={`${COMPANY.brandName} home`}
        >
          <Image
            src="/logo.jpg"
            alt={`${COMPANY.legalName} logo`}
            width={40}
            height={40}
            className="rounded-sm"
            priority
          />
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-sm font-semibold tracking-tight text-ink">
              JP Customs
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Construction · Est. {COMPANY.established}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#contact"
          className="inline-flex h-9 items-center rounded-full bg-navy px-4 text-sm font-medium text-paper transition-colors hover:bg-navy-soft"
        >
          Get a quote
        </Link>
      </div>
    </header>
  );
}
