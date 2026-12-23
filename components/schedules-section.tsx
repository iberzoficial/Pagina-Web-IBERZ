import DoveMark from "@/components/dove-mark";
import type { ReactNode } from "react";
import {
  FaBookBible,
  FaChurch,
  FaFacebookF,
  FaHandsPraying,
  FaHeadphones,
  FaInstagram,
  FaMugHot,
  FaPersonDress,
  FaYoutube,
} from "react-icons/fa6";

type ScheduleEvent = {
  day: string;
  time: string;
  title: string;
  frequency: string;
  description: string;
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
    action: {
      href: "https://www.youtube.com/@iberzoficial",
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
  },
  {
    day: "Sábado",
    time: "8:30 AM",
    title: "Mañanas de Café",
    frequency: "Cada último sábado del mes",
    description: "Desayuno de convivencia, alabanza y reflexión entre hermanas para iniciar el día en comunidad.",
  },
];

/** Fuente única del culto dominical que también muestra el hero. */
export const sundayService = scheduleEvents[0];
export const weeklyServices = scheduleEvents.filter((event) => !event.frequency.includes("del mes"));

const eventIcons: Record<string, ReactNode> = {
  "Culto dominical": <FaChurch />,
  "Culto de oración": <FaHandsPraying />,
  "Club bíblico": <FaBookBible />,
  "Reunión de mujeres": <FaPersonDress />,
  "Mañanas de Café": <FaMugHot />,
};

const cardSurfaces: Record<string, string> = {
  "Culto de oración": "bg-paper-2",
  "Club bíblico": "bg-accent-pale",
  "Reunión de mujeres": "border border-rule",
  "Mañanas de Café": "border border-rule",
};

const actionClass =
  "inline-flex items-center gap-2 rounded-lg border border-rule px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent";

export default function SchedulesSection() {
  return (
    <section id="horarios" className="py-16 sm:py-24">
      <div className="shell">
        <div className="mb-10 grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl lg:col-span-7 2xl:text-7xl">
            Horarios y actividades
          </h2>
          <p className="max-w-prose text-lg text-ink-2 lg:col-span-5">
            Cultos semanales y encuentros especiales. Te esperamos en cada reunión.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 2xl:gap-5">
          {scheduleEvents.map((event) => {
            const main = event === sundayService;
            return (
              <li
                key={`${event.day}-${event.title}`}
                className={`flex flex-col rounded-3xl p-6 2xl:p-8 ${
                  main
                    ? "on-deep relative overflow-hidden shadow-2xl shadow-accent/30 md:col-span-2 lg:row-span-2 lg:!p-10"
                    : cardSurfaces[event.title]
                }`}
              >
                {main && (
                  <DoveMark className="pointer-events-none absolute right-6 top-28 hidden h-64 w-64 text-accent opacity-20 sm:block 2xl:h-80 2xl:w-80" />
                )}
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden
                    className={`flex items-center justify-center rounded-2xl bg-paper text-accent ${
                      main ? "h-20 w-20 !bg-accent-pale text-4xl" : "h-12 w-12 text-xl"
                    }`}
                  >
                    {eventIcons[event.title]}
                  </span>
                  {main && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-bloom px-4 py-1.5 text-sm font-semibold text-bloom">
                      <span aria-hidden className="h-2 w-2 rounded-full bg-bloom motion-safe:animate-pulse" />
                      Se transmite en vivo
                    </span>
                  )}
                </div>

                <p
                  className={`font-display font-semibold leading-none tracking-[-0.03em] ${
                    main ? "mt-10 text-5xl sm:text-7xl lg:mt-auto lg:pt-10 2xl:text-8xl" : "mt-8 text-3xl 2xl:text-4xl"
                  }`}
                >
                  {event.day}
                  <span className="mt-1 block text-accent">{event.time}</span>
                </p>
                <h3 className={`mt-5 font-semibold ${main ? "text-2xl" : "text-lg"}`}>{event.title}</h3>
                <p className="text-sm text-ink-2">{event.frequency}</p>
                <p className={`mt-3 max-w-prose leading-relaxed text-ink-2 ${main ? "text-lg" : ""}`}>
                  {event.description}
                </p>

                {(event.action ?? event.secondaryAction) && (
                  <div className={`flex flex-wrap gap-2 pt-6 ${main ? "" : "mt-auto"}`}>
                    {[event.action, event.secondaryAction].map(
                      (action, index) =>
                        action && (
                          <a
                            key={action.href}
                            href={action.href}
                            target={action.external ? "_blank" : undefined}
                            rel={action.external ? "noopener noreferrer" : undefined}
                            className={
                              main && index === 0
                                ? "inline-flex items-center gap-2 rounded-lg bg-bloom px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-bloom-dim"
                                : actionClass
                            }
                          >
                            {action.icon}
                            {action.label}
                          </a>
                        ),
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
