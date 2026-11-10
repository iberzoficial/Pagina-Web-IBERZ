import Reveal from "@/components/reveal";

const FOUNDING_YEAR = 1986;
const WEEKLY_GATHERINGS = 5;
const MINISTRY_COUNT_LABEL = "5+";

export default function StatsSection() {
  const years = new Date().getFullYear() - FOUNDING_YEAR;

  return (
    <section
      className="relative overflow-hidden border-t border-[var(--color-rule)] py-20 dark:border-slate-800 sm:py-32"
      style={{ background: "var(--color-accent)" }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-16 select-none font-serif text-[16rem] font-bold leading-none text-white/[0.06] sm:text-[24rem]"
      >
        {FOUNDING_YEAR}
      </span>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[auto_1fr]">
          <p className="font-serif text-7xl font-bold leading-none text-white sm:text-8xl lg:text-9xl">
            {years}
            <span className="ml-3 align-top text-2xl font-semibold text-[var(--color-gold)] sm:text-3xl">
              años
            </span>
          </p>
          <p className="max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            Desde <strong className="font-bold text-white">{FOUNDING_YEAR}</strong>, Dios nos ha
            permitido servir a la Colonia Zacamil sin interrupción: hoy somos{" "}
            <strong className="font-bold text-white">{MINISTRY_COUNT_LABEL} ministerios</strong>{" "}
            activos que sostienen{" "}
            <strong className="font-bold text-white">{WEEKLY_GATHERINGS} encuentros</strong> cada
            semana.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
