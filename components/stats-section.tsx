import { weeklyServices } from "@/components/schedules-section";
import { ministries } from "@/lib/ministries";

const FOUNDING_YEAR = 1986;

export default function StatsSection() {
  const years = new Date().getFullYear() - FOUNDING_YEAR;
  const stats = [
    { value: years, label: `años en la Colonia Zacamil, desde ${FOUNDING_YEAR}` },
    { value: ministries.length, label: "ministerios" },
    { value: weeklyServices.length, label: "encuentros cada semana" },
  ];

  return (
    <section aria-label="IBERZ en cifras" className="bg-accent text-paper dark:bg-accent-pale dark:text-ink">
      <ul className="shell grid gap-6 py-10 md:grid-cols-3 md:gap-10 md:py-14">
        {stats.map((stat) => (
          <li
            key={stat.label}
            className="flex items-center gap-5 max-md:flex-wrap md:flex-col md:items-start md:gap-2 xl:flex-row xl:items-center xl:gap-5 border-t border-current/25 pt-6 first:border-0 first:pt-0 md:border-l md:border-t-0 md:pl-10 md:pt-0 md:first:pl-0"
          >
            <span className="min-w-[2ch] font-display text-7xl font-bold leading-none tracking-[-0.04em] lg:text-8xl 2xl:text-9xl">
              {stat.value}
            </span>
            <span className="max-w-[16ch] max-md:flex-1 max-md:basis-28 text-lg font-medium leading-snug 2xl:text-2xl">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
