import Reveal from "@/components/reveal";
import type { ReactNode } from "react";
import {
  FaChurch,
  FaFacebookF,
  FaHandsPraying,
  FaHeadphones,
  FaInstagram,
  FaMugHot,
  FaPersonDress,
  FaUsers,
  FaYoutube,
} from "react-icons/fa6";

type ScheduleEvent = {
  day: string;
  time: string;
  title: string;
  frequency: string;
  description: string;
  icon: ReactNode;
  iconBg: string;
  action?: {
    href: string;
    label: string;
    external?: boolean;
    icon: ReactNode;
  };
  secondaryAction?: {
    href: string;
    label: string;
    external?: boolean;
    icon: ReactNode;
  };
};

const scheduleEvents: ScheduleEvent[] = [
  {
    day: "Domingo",
    time: "9:00 AM",
    title: "Culto dominical",
    frequency: "Todos los domingos",
    description: "Adoración congregacional y predicación. Transmisión en vivo por YouTube.",
    icon: <FaChurch />,
    iconBg: "bg-[var(--color-accent)]",
    action: {
      href: "https://www.youtube.com/@IglesiaBautistaElRedentorZacam",
      label: "Ver transmisión",
      external: true,
      icon: <FaYoutube />,
    },
    secondaryAction: {
      href: "https://www.facebook.com/iberzoficial/",
      label: "Página oficial",
      external: true,
      icon: <FaFacebookF />,
    },
  },
  {
    day: "Martes",
    time: "6:00 PM",
    title: "Culto de oración",
    frequency: "Cada martes",
    description: "Tiempo de consagración, intercesión y búsqueda de la presencia de Dios en comunidad.",
    icon: <FaHandsPraying />,
    iconBg: "bg-[var(--color-gold-dim)]",
    action: {
      href: "/?tab=oracion#medios",
      label: "Escuchar cultos",
      icon: <FaHeadphones />,
    },
  },
  {
    day: "Sábado",
    time: "2:30 PM",
    title: "Club bíblico",
    frequency: "Cada sábado",
    description: "Ministerio para prejóvenes y jóvenes con actividades, devocionales y enseñanza bíblica.",
    icon: <FaUsers />,
    iconBg: "bg-gradient-to-br from-pink-600 to-rose-500",
    action: {
      href: "https://www.instagram.com/cbiberz",
      label: "Ver Club bíblico",
      external: true,
      icon: <FaInstagram />,
    },
    secondaryAction: {
      href: "/?tab=clases#medios",
      label: "Escuchar clases",
      icon: <FaHeadphones />,
    },
  },
  {
    day: "Sábado",
    time: "3:00 PM",
    title: "Reunión de mujeres",
    frequency: "Cada 2.º sábado del mes",
    description: "Encuentro de edificación, oración y comunidad entre hermanas de la iglesia.",
    icon: <FaPersonDress />,
    iconBg: "bg-rose-500",
  },
  {
    day: "Sábado",
    time: "8:30 AM",
    title: "Mañanas de Café",
    frequency: "Cada último sábado del mes",
    description: "Desayuno de convivencia, alabanza y reflexión entre hermanas para iniciar el día en comunidad.",
    icon: <FaMugHot />,
    iconBg: "bg-amber-600",
  },
];

function EventCard({ event }: { event: ScheduleEvent }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(0,0,0,0.1)] dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl text-white shadow-sm transition-transform duration-200 group-hover:scale-110 ${event.iconBg}`}
        >
          {event.icon}
        </span>
        <div className="text-right">
          <span className="block font-serif text-lg font-bold text-[var(--color-ink)] dark:text-white">
            {event.day}
          </span>
          <span className="text-sm font-semibold text-[var(--color-accent)] dark:text-[var(--color-gold)]">
            {event.time}
          </span>
        </div>
      </div>

      <div className="mt-4 min-w-0 flex-1">
        <h3 className="text-base font-bold text-[var(--color-ink)] dark:text-white sm:text-lg">
          {event.title}
        </h3>
        <p className="text-xs text-[var(--color-ink-2)] dark:text-slate-500">
          {event.frequency}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-2)] dark:text-slate-300">
          {event.description}
        </p>
      </div>

      {(event.action ?? event.secondaryAction) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {event.action && (
            <a
              href={event.action.href}
              target={event.action.external ? "_blank" : undefined}
              rel={event.action.external ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[var(--color-accent-dim)]"
            >
              {event.action.icon}
              {event.action.label}
            </a>
          )}
          {event.secondaryAction && (
            <a
              href={event.secondaryAction.href}
              target={event.secondaryAction.external ? "_blank" : undefined}
              rel={event.secondaryAction.external ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-rule)] px-3 py-2 text-xs font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] dark:border-slate-700 dark:text-slate-200"
            >
              {event.secondaryAction.icon}
              {event.secondaryAction.label}
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function SchedulesSection() {
  const [featured, ...rest] = scheduleEvents;

  return (
    <section
      id="horarios"
      className="scroll-mt-24 border-t border-[var(--color-rule)] py-16 dark:border-slate-800 sm:py-28"
      style={{ background: "var(--color-paper)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl font-bold text-[var(--color-ink)] dark:text-white sm:text-4xl">
            Horarios y actividades
          </h2>
          <p className="mt-3 max-w-prose text-[var(--color-ink-2)] dark:text-slate-300">
            Cultos semanales y encuentros especiales. Te esperamos en cada reunión.
          </p>
        </Reveal>

        <Reveal className="mb-5 sm:mb-6">
          <article className="relative flex flex-col gap-6 overflow-hidden rounded-2xl p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div
              className="absolute inset-0"
              aria-hidden
              style={{
                background:
                  "linear-gradient(120deg, var(--color-accent-dim) 0%, var(--color-accent) 100%)",
              }}
            />
            <FaChurch
              aria-hidden
              className="absolute -right-8 -bottom-10 text-[14rem] text-white/[0.08]"
            />
            <div className="relative">
              <span className="text-sm font-semibold text-[var(--color-gold)]">
                {featured.day} · {featured.time}
              </span>
              <h3 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">{featured.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                {featured.description}
              </p>
            </div>
            <div className="relative flex shrink-0 flex-wrap gap-3">
              {featured.action && (
                <a
                  href={featured.action.href}
                  target={featured.action.external ? "_blank" : undefined}
                  rel={featured.action.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[var(--color-accent-dim)] transition-transform hover:scale-105"
                >
                  {featured.action.icon}
                  {featured.action.label}
                </a>
              )}
              {featured.secondaryAction && (
                <a
                  href={featured.secondaryAction.href}
                  target={featured.secondaryAction.external ? "_blank" : undefined}
                  rel={featured.secondaryAction.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  {featured.secondaryAction.icon}
                  {featured.secondaryAction.label}
                </a>
              )}
            </div>
          </article>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {rest.map((event, index) => (
            <Reveal key={`${event.day}-${event.title}-${index}`} delayMs={(index % 2) * 80}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
