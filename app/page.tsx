import AnniversarySection from "@/components/anniversary-section";
import DoveMark from "@/components/dove-mark";
import MediaHubSection from "@/components/media-hub-section";
import Reveal from "@/components/reveal";
import SchedulesSection from "@/components/schedules-section";
import StatsSection from "@/components/stats-section";
import VerseSection from "@/components/verse-section";
import { ministryLinks } from "@/lib/ministries";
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
  openGraph: {
    title: `${siteConfig.name} (${siteConfig.shortName})`,
    description: siteConfig.description,
    url: "/",
  },
};

export default function Home() {
  return (
    <main className="bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <AnniversarySection />

      <header
        id="inicio"
        className="relative scroll-mt-20 flex items-end overflow-hidden border-b border-[var(--color-rule)] dark:border-slate-800"
        style={{ minHeight: "min(44rem, 85vh)" }}
      >
        <span className="sr-only">
          Fotografía del templo de la Iglesia Bautista El Redentor Zacamil en la Colonia Zacamil, Mejicanos, El Salvador.
        </span>
        {/* Foto real del templo a color, con parallax nativo (background-attachment) */}
        <div
          className="hero-parallax absolute inset-0"
          aria-hidden
          style={{
            backgroundImage: "url('/assets/Iglesia.png')",
            backgroundSize: "cover",
            backgroundPosition: "center 42%",
          }}
        />
        {/* Funde el verde del aniversario hacia la foto, en vez de un corte seco */}
        <div
          className="absolute inset-x-0 top-0 h-24 sm:h-32"
          aria-hidden
          style={{
            background: "linear-gradient(0deg, transparent 0%, var(--color-accent-dim) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              "linear-gradient(0deg, var(--color-paper) 2%, color-mix(in oklch, var(--color-ink) 65%, transparent) 55%, color-mix(in oklch, var(--color-ink) 30%, transparent) 88%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0 dark:hidden"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse at top right, color-mix(in oklch, var(--color-gold) 30%, transparent), transparent 55%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-14 pt-20 sm:pb-20 sm:pt-24">
          <div
            className="max-w-2xl space-y-6"
            style={{ textShadow: "0 2px 16px rgba(0,0,0,0.45)" }}
          >
            <p className="animate-fade-up inline-flex items-center gap-2 text-sm font-semibold text-white/90">
              <DoveMark className="h-5 w-5 text-[var(--color-gold)]" />
              Mejicanos, El Salvador
            </p>
            <h2 className="animate-fade-up font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.03] tracking-tight text-white [animation-delay:90ms]">
              Una comunidad unida en la Gracia y la Verdad
            </h2>
            <p className="animate-fade-up max-w-lg text-base sm:text-lg leading-relaxed text-white/90 [animation-delay:180ms]">
              Somos la{" "}
              <strong className="font-semibold text-white">
                Iglesia Bautista El Redentor Zacamil
              </strong>
              . Nuestro anhelo es adorar a Dios, instruir a los creyentes y proclamar el Evangelio en Mejicanos y el mundo entero.
            </p>

            <div className="animate-fade-up flex flex-wrap items-center gap-4 [animation-delay:270ms]">
              <div className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-black/25 px-5 py-3.5 backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-gold)] text-[var(--color-ink)]">
                  <FaChurch />
                </span>
                <p className="text-sm text-white">
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-white/70">
                    Próximo culto
                  </span>
                  <span className="font-bold">Domingo · 9:00 AM</span>
                </p>
              </div>
            </div>

            <div className="animate-fade-up flex flex-col sm:flex-row gap-3 pt-1 [animation-delay:360ms]">
              <a
                href="#redes"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[var(--color-gold)] text-[var(--color-ink)] font-semibold text-sm transition-transform duration-200 hover:scale-[1.03] hover:bg-[var(--color-gold-dim)]"
              >
                Conectar en Redes
              </a>
              <a
                href="#horarios"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-white/40 bg-white/10 text-white backdrop-blur-sm font-semibold text-sm transition-colors hover:bg-white/20"
              >
                Ver todos los horarios
              </a>
            </div>
          </div>
        </div>
      </header>

      <StatsSection />

      <section
        id="redes"
        className="scroll-mt-20 py-16 sm:py-28 border-t border-[var(--color-rule)] dark:border-slate-800"
        style={{ background: 'var(--color-paper-2)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ink)] dark:text-white">
              Redes sociales
            </h2>
            <p className="mt-3 max-w-prose text-[var(--color-ink-2)] dark:text-slate-300">
              Síguenos para transmisiones en vivo, prédicas completas, devocionales y actividades del ministerio juvenil.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.3fr_1fr] lg:gap-6">
            <Reveal>
              <a
                href="https://youtube.com/@iglesiabautistaelredentorzacam?si=6YVpjUo7lGU77nQb"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full min-h-[18rem] flex-col justify-end overflow-hidden rounded-2xl p-7 text-white transition-transform duration-300 hover:scale-[1.01] sm:p-9"
                style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #B91C1C 150%)" }}
              >
                <FaYoutube
                  aria-hidden
                  className="absolute -right-6 -top-6 text-[11rem] text-white/[0.08] transition-transform duration-500 group-hover:scale-110"
                />
                <span className="relative text-xs font-bold uppercase tracking-widest text-white/70">
                  Canal principal
                </span>
                <h3 className="relative mt-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                  Prédicas completas y cultos en vivo
                </h3>
                <p className="relative mt-3 max-w-sm text-sm leading-relaxed text-white/80">
                  Todas nuestras transmisiones dominicales, clases bíblicas y actividades especiales, en video.
                </p>
                <span className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-red-700 transition-colors group-hover:bg-white/90">
                  <FaYoutube /> Suscribirse
                </span>
              </a>
            </Reveal>

            <div className="flex flex-col divide-y divide-[var(--color-rule)] rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper)] dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950">
              {[
                {
                  icon: <FaFacebookF />,
                  iconColor: "text-blue-600",
                  label: "Facebook",
                  cta: "Seguir",
                  href: "https://www.facebook.com/iberzoficial/",
                },
                {
                  icon: <FaInstagram />,
                  iconColor: "text-pink-600",
                  label: "Instagram",
                  cta: "Seguir",
                  href: "https://www.instagram.com/iberzoficial/",
                },
                {
                  icon: <FaBookBible />,
                  iconColor: "text-[var(--color-gold-dim)] dark:text-[var(--color-gold)]",
                  label: "Club Bíblico",
                  cta: "Seguir",
                  href: "https://www.instagram.com/cbiberz",
                  secondary: { label: "Ministerio", href: "/ministerios/club-biblico" },
                },
              ].map((item, i) => (
                <Reveal key={item.label} delayMs={i * 80 + 80}>
                  <div className="flex items-center justify-between gap-4 p-5">
                    <div className="flex items-center gap-3">
                      <span className={`text-xl ${item.iconColor}`}>{item.icon}</span>
                      <span className="font-serif text-base font-bold text-[var(--color-ink)] dark:text-white">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      {item.secondary && (
                        <Link
                          href={item.secondary.href}
                          className="text-xs font-semibold text-[var(--color-ink-2)] underline decoration-[var(--color-rule)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)] dark:text-slate-400"
                        >
                          {item.secondary.label}
                        </Link>
                      )}
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-[var(--color-accent)] underline decoration-[var(--color-rule)] decoration-2 underline-offset-4 transition-colors hover:decoration-[var(--color-accent)] dark:text-[var(--color-gold)]"
                      >
                        {item.cta}
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MediaHubSection />

      <SchedulesSection />

      <VerseSection />

      <section
        id="ubicacion"
        className="scroll-mt-24 relative overflow-hidden py-16 sm:py-28 border-t border-[var(--color-rule)] dark:border-slate-800"
        style={{ background: "var(--color-paper-2)" }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute -left-6 bottom-0 select-none font-serif text-[9rem] font-bold leading-none text-[var(--color-ink)]/[0.035] dark:text-white/[0.04] sm:text-[13rem]"
        >
          Zacamil
        </span>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ink)] dark:text-white">
                  Nuestra ubicación
                </h2>
                <p className="mt-4 text-slate-600 dark:text-slate-300">
                  Te esperamos con los brazos abiertos en la Colonia
                  Zacamil. Nuestras instalaciones están abiertas y listas para
                  recibirte en cada una de nuestras reuniones y actividades.
                </p>
              </div>

              <div className="relative flex items-start gap-4 overflow-hidden rounded-2xl p-5 text-white">
                <div
                  className="absolute inset-0"
                  aria-hidden
                  style={{
                    background:
                      "linear-gradient(120deg, var(--color-accent-dim) 0%, var(--color-accent) 100%)",
                  }}
                />
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <FaMapLocationDot className="text-lg" />
                </div>
                <div className="relative">
                  <h3 className="font-bold text-base">Dirección IBERZ</h3>
                  <p className="text-sm mt-1 text-white/85">
                    Calle Principal, Colonia Zacamil, Mejicanos, San
                    Salvador, El Salvador.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="relative bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden h-72 sm:h-96 border border-[var(--color-rule)] dark:border-slate-700 group">
              <iframe
                src="https://maps.google.com/maps?q=Iglesia%20Bautista%20El%20Redentor%20Zacamil,%20Mejicanos,%20El%20Salvador&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 grayscale-[10%] contrast-[102%] group-hover:grayscale-0 transition-all duration-500"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa IBERZ"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:truncate">
                    Iglesia Bautista El Redentor
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Colonia Zacamil, Mejicanos
                  </p>
                </div>
                <a
                  href="https://maps.app.goo.gl/KX4yKpJmiiVtTZuq5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1 bg-[var(--church-700)] hover:bg-[var(--church-600)] text-white font-bold text-xs px-4 py-2.5 rounded-xl w-full sm:w-auto"
                >
                  Navegar <FaLocationArrow className="text-[10px]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer
        className="bg-slate-900 text-slate-300 dark:bg-black"
        style={{ borderTop: '3px solid var(--color-accent)' }}
      >
        {/* ── Letter close: declaración de misión ─── */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-slate-800">
          <DoveMark className="absolute right-4 top-12 hidden h-28 w-28 text-[var(--color-gold)] opacity-[0.08] sm:right-8 lg:block" />
          <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug max-w-4xl">
            Establecidos en la Colonia Zacamil para proclamar el evangelio de Cristo, edificar a los creyentes y servir a Mejicanos con amor y verdad.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#horarios"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[var(--color-accent)] text-white font-semibold text-sm transition-colors hover:bg-[var(--color-accent-dim)]"
            >
              Ver horarios
            </a>
            <a
              href="https://maps.app.goo.gl/KX4yKpJmiiVtTZuq5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-slate-700 text-slate-200 font-semibold text-sm transition-colors hover:border-slate-400 hover:text-white"
            >
              Cómo llegar
            </a>
          </div>
        </div>

        {/* ── Barra inferior: logo · ministerios · social ─── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <Image
              src="/assets/Logo.jpeg"
              alt="Logo IBERZ"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg object-cover"
              unoptimized
            />
            <div>
              <span className="font-bold text-white text-sm tracking-wide">IBERZ</span>
              <span className="text-slate-600 mx-2">·</span>
              <span className="text-slate-400 text-xs">Colonia Zacamil, Mejicanos</span>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-1.5">
            {ministryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-400 hover:text-white transition-colors text-xs"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 text-slate-500">
            <a
              href="https://www.facebook.com/iberzoficial/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Facebook IBERZ"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://youtube.com/@iglesiabautistaelredentorzacam?si=6YVpjUo7lGU77nQb"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-white/10 hover:text-white"
              aria-label="YouTube IBERZ"
            >
              <FaYoutube />
            </a>
            <a
              href="https://www.instagram.com/iberzoficial/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Instagram IBERZ"
            >
              <FaInstagram />
            </a>
            <span className="text-slate-700 text-xs ml-2">© 2026</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
