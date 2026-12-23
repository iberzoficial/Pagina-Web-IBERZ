import DoveMark from "@/components/dove-mark";
import MediaHubSection from "@/components/media-hub-section";
import SchedulesSection, { sundayService, weeklyServices } from "@/components/schedules-section";
import SiteFooter from "@/components/site-footer";
import StatsSection from "@/components/stats-section";
import VerseSection from "@/components/verse-section";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FaBookBible,
  FaChurch,
  FaFacebookF,
  FaInstagram,
  FaLocationArrow,
  FaMapLocationDot,
  FaYoutube,
} from "react-icons/fa6";

export const metadata: Metadata = {
  title: `${siteConfig.name} (${siteConfig.shortName})`,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const tiles = [
  {
    icon: <FaFacebookF />,
    iconColor: "text-blue-600 dark:text-blue-400",
    label: "Facebook",
    description: "Avisos, fotos y transmisiones de la vida de la iglesia.",
    cta: "Seguir",
    href: "https://www.facebook.com/iberzoficial/",
    className: "bg-paper",
  },
  {
    icon: <FaInstagram />,
    iconColor: "text-pink-600 dark:text-pink-400",
    label: "Instagram",
    description: "Devocionales y momentos de cada reunión.",
    cta: "Seguir",
    href: "https://www.instagram.com/iberzoficial/",
    className: "bg-paper",
  },
  {
    icon: <FaBookBible />,
    iconColor: "text-accent",
    label: "Club Bíblico",
    description: "Actividades y enseñanza para prejóvenes y jóvenes.",
    cta: "Seguir",
    href: "https://www.instagram.com/cbiberz",
    secondary: { label: "Conocer el ministerio", href: "/ministerios/club-biblico" },
    className: "bg-accent-pale sm:col-span-2",
  },
];

export default function Home() {
  return (
    <>
    <main id="contenido">
      <section id="inicio">
        <div className="shell-start grid pr-(--gutter) lg:min-h-[min(calc(100svh-4rem),62rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10 lg:pr-0 2xl:gap-16">
          <div className="flex flex-col justify-center gap-8 py-10 sm:py-14 2xl:gap-10">
            <div>
              <p className="animate-fade-up flex items-center gap-2 text-lg font-semibold text-accent">
                <DoveMark className="h-6 w-6" />
                Mejicanos, El Salvador
              </p>
              <h1 className="animate-fade-up mt-4 font-display text-[clamp(min(2.75rem,14vw),0.75rem+4.4vw,6rem)] font-bold leading-[0.98] tracking-[-0.04em] [animation-delay:80ms]">
                Una comunidad unida en la Gracia y la Verdad
              </h1>
              <p className="animate-fade-up mt-6 max-w-[55ch] text-lg leading-relaxed text-ink-2 [animation-delay:160ms] 2xl:text-xl">
                Somos la{" "}
                <strong className="font-semibold text-ink">Iglesia Bautista El Redentor Zacamil</strong>.
                Nuestro anhelo es adorar a Dios, instruir a los creyentes y proclamar el Evangelio en
                Mejicanos y el mundo entero.
              </p>
              <div className="animate-fade-up mt-8 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
                <a
                  href="#horarios"
                  className="inline-flex items-center justify-center rounded-lg bg-bloom px-8 py-4 font-semibold text-paper shadow-xl shadow-bloom/30 transition-colors hover:bg-bloom-dim"
                >
                  Ver horarios
                </a>
                <a
                  href="#redes"
                  className="inline-flex items-center justify-center rounded-lg border border-rule px-8 py-4 font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  Conectar en redes
                </a>
              </div>
            </div>

            <ul
              aria-label="Encuentros semanales"
              className="animate-fade-up grid grid-cols-[repeat(auto-fit,minmax(min(5.25rem,100%),1fr))] gap-x-3 border-t border-rule [animation-delay:320ms]"
            >
              {weeklyServices.map((service) => (
                <li key={service.title} className="py-4">
                  <span className="block font-display text-xl font-semibold 2xl:text-2xl">
                    {service.day}
                  </span>
                  <span className="block font-semibold text-accent">{service.time}</span>
                  <span className="block text-sm text-ink-2">{service.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up relative -mr-(--gutter) pb-8 [animation-delay:200ms] lg:mr-0 lg:pb-0">
            {/* La imagen es más alta que el marco para recortar la calle y el auto. */}
            <div className="gable-clip relative aspect-[4/3] overflow-hidden rounded-l-3xl bg-paper-2 sm:aspect-[16/9] lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-4 lg:aspect-auto lg:rounded-bl-none">
              <div className="absolute inset-x-0 top-0 h-[118%]">
                <Image
                  src="/assets/Iglesia.png"
                  alt="Templo de la Iglesia Bautista El Redentor Zacamil: dos frontones de ladrillo separados, con buganvilias en flor y cielo azul"
                  fill
                  preload
                  sizes="(min-width: 1024px) 90vw, 170vw"
                  className="object-cover object-[36%_0]"
                />
              </div>
            </div>
            <div className="absolute bottom-0 left-3 flex items-center gap-4 rounded-2xl border border-rule bg-paper px-5 py-4 shadow-2xl shadow-accent/30 lg:bottom-8 lg:left-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-pale text-xl text-accent">
                <FaChurch aria-hidden />
              </span>
              <p>
                <span className="flex items-center gap-2 text-sm text-ink-2">
                  <span aria-hidden className="h-2 w-2 rounded-full bg-bloom" />
                  Culto dominical
                </span>
                <span className="block font-display text-xl font-semibold 2xl:text-2xl">
                  {sundayService.day}, {sundayService.time}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <StatsSection />

      <section id="redes" className="bg-paper-2 py-16 sm:py-24">
        <div className="shell">
          <div className="mb-10 grid gap-4 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl lg:col-span-7 2xl:text-7xl">
              Redes sociales
            </h2>
            <p className="max-w-prose text-lg text-ink-2 lg:col-span-5">
              Síguenos para transmisiones en vivo, prédicas completas, devocionales y actividades del
              ministerio juvenil.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-12 2xl:gap-5">
            <article className="on-deep flex flex-col rounded-3xl p-7 shadow-2xl shadow-accent/30 sm:p-10 lg:col-span-6 2xl:col-span-7 2xl:p-14">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <FaYoutube aria-hidden className="text-7xl text-red-500 2xl:text-9xl" />
                <p className="inline-flex items-center gap-2 rounded-full border border-bloom px-4 py-1.5 text-sm font-semibold text-bloom">
                  <span aria-hidden className="h-2 w-2 rounded-full bg-bloom motion-safe:animate-pulse" />
                  En vivo los domingos, {sundayService.time}
                </p>
              </div>
              <p className="mt-auto pt-12 text-lg font-semibold text-accent">YouTube</p>
              <h3 className="mt-2 max-w-[18ch] font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl 2xl:text-6xl">
                Prédicas completas y cultos en vivo
              </h3>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink-2">
                Transmisiones dominicales, clases bíblicas y actividades especiales.
              </p>
              <a
                href="https://www.youtube.com/@iberzoficial"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 self-start rounded-lg bg-bloom px-8 py-4 font-semibold text-paper transition-colors hover:bg-bloom-dim"
              >
                <FaYoutube aria-hidden />
                Suscribirse
              </a>
            </article>

            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6 2xl:col-span-5 2xl:gap-5">
              {tiles.map((item) => (
                <li
                  key={item.label}
                  className={`flex flex-col rounded-3xl border border-rule p-7 transition-colors hover:border-accent 2xl:p-8 ${item.className}`}
                >
                  <span aria-hidden className={`text-5xl ${item.iconColor}`}>
                    {item.icon}
                  </span>
                  <h3 className="mt-8 font-display text-3xl font-semibold tracking-[-0.02em]">
                    {item.label}
                  </h3>
                  <p className="mt-2 max-w-prose text-ink-2">{item.description}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.cta} en ${item.label}`}
                      className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent-dim"
                    >
                      {item.cta}
                    </a>
                    {item.secondary && (
                      <Link
                        href={item.secondary.href}
                        className="text-sm font-semibold underline underline-offset-4 transition-colors hover:text-accent"
                      >
                        {item.secondary.label}
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <MediaHubSection />

      <SchedulesSection />

      <VerseSection />

      <section id="ubicacion">
        <div className="shell-start grid pr-(--gutter) lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:pr-0">
          <div className="py-16 sm:py-24">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl 2xl:text-7xl">
              Nuestra ubicación
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink-2">
              Te esperamos con los brazos abiertos en la Colonia Zacamil. Nuestras instalaciones están
              abiertas y listas para recibirte en cada una de nuestras reuniones y actividades.
            </p>
            <div className="mt-8 rounded-3xl bg-paper-2 p-6 sm:p-8">
              <div className="flex gap-4">
                <FaMapLocationDot aria-hidden className="mt-1 shrink-0 text-3xl text-accent" />
                <div>
                  <h3 className="font-display text-2xl font-semibold">Dirección IBERZ</h3>
                  <p className="mt-1 text-ink-2">
                    Calle Principal, Colonia Zacamil, Mejicanos, San Salvador, El Salvador.
                  </p>
                </div>
              </div>
              <a
                href="https://maps.app.goo.gl/KX4yKpJmiiVtTZuq5"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3.5 font-semibold text-paper transition-colors hover:bg-accent-dim sm:w-auto"
              >
                <FaLocationArrow aria-hidden className="text-sm" />
                Cómo llegar
              </a>
            </div>
            <ul className="mt-8 border-t border-rule">
              {weeklyServices.map((service) => (
                <li
                  key={service.title}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-rule py-4"
                >
                  <span className="font-display text-xl font-semibold">{service.title}</span>
                  <span className="text-ink-2">
                    {service.day}, {service.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative -mr-(--gutter) h-96 bg-paper-2 sm:h-[32rem] lg:mr-0 lg:h-auto lg:min-h-[44rem]">
            <iframe
              src="https://maps.google.com/maps?q=Iglesia%20Bautista%20El%20Redentor%20Zacamil,%20Mejicanos,%20El%20Salvador&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              title="Mapa IBERZ"
            />
          </div>
        </div>
      </section>

    </main>
    <SiteFooter />
    </>
  );
}
