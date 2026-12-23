import SiteFooter from "@/components/site-footer";
import { ministries, type Ministry } from "@/lib/ministries";
import Link from "next/link";
import {
  FaArrowLeft,
  FaBookBible,
  FaHandsHoldingChild,
  FaPersonDress,
} from "react-icons/fa6";

const ministryIcons = {
  "club-biblico": FaBookBible,
  "adulto-mayor": FaHandsHoldingChild,
  "mujeres-virtuosas": FaPersonDress,
} as const;


type MinistryPageContentProps = {
  ministry: Ministry;
};

export default function MinistryPageContent({
  ministry,
}: MinistryPageContentProps) {
  const Icon = ministryIcons[ministry.slug as keyof typeof ministryIcons];

  return (
    <>
    <main id="contenido">
      <section className="bg-accent-pale">
        <div className="shell grid gap-10 py-12 sm:py-20 lg:grid-cols-12 lg:items-end 2xl:py-28">
          <div className="lg:col-span-7">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-ink"
            >
              <FaArrowLeft aria-hidden className="text-xs" />
              Volver al inicio
            </Link>
            <p className="mt-12 text-lg font-semibold text-accent">{ministry.badge}</p>
            <h1 className="mt-3 font-display text-[clamp(min(3rem,15.5vw),1rem+6vw,8rem)] font-bold leading-[0.98] tracking-[-0.04em]">
              {ministry.title}
            </h1>
            <p className="mt-6 max-w-[55ch] text-xl leading-relaxed text-ink-2">{ministry.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {ministry.action && (
                <a
                  href={ministry.action.href}
                  target={ministry.action.external ? "_blank" : undefined}
                  rel={ministry.action.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center justify-center rounded-lg bg-bloom px-8 py-4 font-semibold text-paper transition-colors hover:bg-bloom-dim"
                >
                  {ministry.action.label}
                </a>
              )}
              <Link
                href="/#horarios"
                className="inline-flex items-center justify-center rounded-lg border border-ink-2 px-8 py-4 font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                Ver todos los horarios
              </Link>
            </div>
          </div>

          <div className="on-deep rounded-3xl p-7 shadow-2xl shadow-accent/30 sm:p-10 lg:col-span-5">
            <Icon aria-hidden className="text-7xl text-accent 2xl:text-8xl" />
            <h2 className="mt-10 font-display text-3xl font-semibold">Horarios</h2>
            <ul className="mt-4 border-t border-rule">
              {ministry.schedules.map((schedule) => (
                <li key={`${schedule.label}-${schedule.time}`} className="border-b border-rule py-5">
                  <p className="text-ink-2">{schedule.label}</p>
                  <p className="font-display text-2xl font-semibold 2xl:text-3xl">{schedule.time}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">
            Acerca del ministerio
          </h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-2">{ministry.description}</p>
        </div>
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">Enfoque</h2>
          <ul className="mt-6 grid gap-4 xl:grid-cols-3">
            {ministry.highlights.map((highlight, index) => (
              <li
                key={highlight}
                className={`flex items-end [overflow-wrap:anywhere] rounded-3xl p-7 font-display text-2xl font-semibold leading-snug xl:min-h-64 ${
                  ["bg-paper-2", "bg-accent text-paper dark:bg-accent-pale dark:text-ink", "border border-rule"][index % 3]
                }`}
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-2 py-16 sm:py-20">
        <div className="shell">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em]">Otros ministerios</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {ministries
              .filter((other) => other.slug !== ministry.slug)
              .map((other) => {
                const OtherIcon = ministryIcons[other.slug as keyof typeof ministryIcons];
                return (
                  <li key={other.slug}>
                    <Link
                      href={`/ministerios/${other.slug}`}
                      className="flex h-full items-start gap-5 rounded-3xl border border-rule bg-paper p-7 transition-colors hover:border-accent"
                    >
                      <OtherIcon aria-hidden className="mt-1 shrink-0 text-4xl text-accent" />
                      <span>
                        <span className="block font-display text-2xl font-semibold">{other.title}</span>
                        <span className="mt-1 block max-w-prose text-ink-2">{other.summary}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      </section>

    </main>
    <SiteFooter />
    </>
  );
}
