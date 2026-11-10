import DoveMark from "@/components/dove-mark";
import Reveal from "@/components/reveal";
import type { ReactNode } from "react";
import {
  FaCakeCandles,
  FaChampagneGlasses,
  FaChurch,
  FaDoorOpen,
  FaPersonDress,
  FaUsers,
} from "react-icons/fa6";

type AnniversaryEvent = {
  time: string;
  title: string;
  icon: ReactNode;
};

type AnniversaryDay = {
  day: string;
  dateNumber: string;
  dateMonth: string;
  events: AnniversaryEvent[];
};

const schedule: AnniversaryDay[] = [
  {
    day: "Viernes",
    dateNumber: "27",
    dateMonth: "noviembre",
    events: [{ time: "6:00 PM", title: "Apertura de celebración", icon: <FaDoorOpen /> }],
  },
  {
    day: "Sábado",
    dateNumber: "28",
    dateMonth: "noviembre",
    events: [
      { time: "9:00 AM", title: "Actividad de Mujeres", icon: <FaPersonDress /> },
      { time: "2:30 PM", title: "Actividad de Club Bíblico", icon: <FaUsers /> },
      { time: "6:00 PM", title: "Culto de Gala", icon: <FaChampagneGlasses /> },
    ],
  },
  {
    day: "Domingo",
    dateNumber: "29",
    dateMonth: "noviembre",
    events: [
      { time: "9:00 AM", title: "Culto Especial", icon: <FaChurch /> },
      { time: "5:00 PM", title: "Culto de Cierre y Partida de Pastel", icon: <FaCakeCandles /> },
    ],
  },
];

export default function AnniversarySection() {
  return (
    <section
      id="aniversario"
      className="relative overflow-hidden border-b border-[var(--color-rule)] py-20 text-white dark:border-slate-800 sm:py-28"
      style={{
        background:
          "linear-gradient(145deg, var(--color-accent-dim) 0%, var(--color-accent) 55%, var(--color-accent-dim) 100%)",
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -left-10 top-1/2 select-none font-serif text-[20rem] font-bold leading-none text-white/[0.06] sm:text-[30rem]"
        style={{ transform: "translateY(-50%)" }}
      >
        40
      </span>
      <DoveMark
        aria-hidden
        className="pointer-events-none absolute right-6 top-6 h-20 w-20 text-[var(--color-gold)] opacity-20 sm:right-10 sm:top-10 sm:h-28 sm:w-28"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--color-gold)] backdrop-blur-sm">
            40.º Aniversario · IBERZ
          </span>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            Celebrando 40 años
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/90 sm:text-xl">
            Donde la gracia del Padre echó raíces, la salvación de Cristo dio fruto y la
            presencia del Espíritu nos impulsa a la gloria.
          </p>

          <div className="mx-auto mt-8 max-w-xl border-t border-white/20 pt-6">
            <p className="font-serif text-lg italic leading-relaxed text-white/85 sm:text-xl">
              &ldquo;Porque Jehová tu Dios te ha bendecido en toda obra de tus manos; él
              conoce tu andar por este gran desierto; estos cuarenta años Jehová tu Dios ha
              estado contigo, y ninguna cosa te ha faltado.&rdquo;
            </p>
            <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-gold)]">
              Deuteronomio 2:7
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={120} className="mt-14 sm:mt-20">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-10">
            {schedule.map((day) => (
              <div key={day.day} className="border-l-2 border-[var(--color-gold)] pl-5 text-left">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-5xl font-bold leading-none text-[var(--color-gold)] sm:text-6xl">
                    {day.dateNumber}
                  </span>
                  <span>
                    <span className="block font-serif text-xl font-bold text-white">
                      {day.day}
                    </span>
                    <span className="block text-xs uppercase tracking-widest text-white/60">
                      {day.dateMonth}
                    </span>
                  </span>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {day.events.map((event) => (
                    <li key={event.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs text-[var(--color-gold)]">
                        {event.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-white">{event.time}</span>
                        <span className="block text-sm leading-snug text-white/80">
                          {event.title}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delayMs={200} className="mt-10">
          <a
            href="#redes"
            className="inline-flex items-center justify-center rounded-lg bg-[var(--color-gold)] px-7 py-3.5 text-sm font-bold text-[var(--color-accent-dim)] transition-transform hover:scale-[1.03] hover:bg-white"
          >
            Síguenos para más detalles
          </a>
        </Reveal>
      </div>
    </section>
  );
}
