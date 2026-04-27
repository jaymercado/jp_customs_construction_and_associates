import { PROCESS_STEPS } from "../../constants";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-line bg-navy py-24 text-paper md:py-32"
    >
      <div className="bg-blueprint-grid absolute inset-0 opacity-[0.06]" aria-hidden />
      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-10">
        <header className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-cream/80">
            How we work
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight md:text-5xl">
            A process that respects your time, your budget, and your home.
          </h2>
        </header>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-paper/10 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.step}
              className="flex flex-col gap-4 bg-navy p-8 transition-colors hover:bg-navy-soft"
            >
              <span className="font-script text-3xl text-gold">{step.step}</span>
              <h3 className="font-display text-xl font-medium leading-tight">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-cream/80">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
