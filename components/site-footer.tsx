import { weeklyServices } from "@/components/schedules-section";
import { ministryLinks } from "@/lib/ministries";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";

const socials = [
  { label: "YouTube", href: "https://www.youtube.com/@iberzoficial", icon: <FaYoutube /> },
  { label: "Facebook", href: "https://www.facebook.com/iberzoficial/", icon: <FaFacebookF /> },
  { label: "Instagram", href: "https://www.instagram.com/iberzoficial/", icon: <FaInstagram /> },
];

const columnTitle = "font-display text-xl font-semibold";
const linkClass = "text-ink-2 transition-colors hover:text-ink hover:underline underline-offset-4";

export default function SiteFooter() {
  return (
    <footer className="on-deep">
      <div className="shell grid gap-12 py-16 sm:grid-cols-3 sm:py-20 xl:grid-cols-12">
        <div className="sm:col-span-3 xl:col-span-6 xl:pr-10">
          <p className="max-w-[28ch] font-display text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl 2xl:text-5xl">
            Establecidos en la Colonia Zacamil para proclamar el evangelio de Cristo, edificar a los
            creyentes y servir a Mejicanos con amor y verdad.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#horarios"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-7 py-3.5 font-semibold text-paper transition-colors hover:bg-accent-dim"
            >
              Ver horarios
            </Link>
            <a
              href="https://maps.app.goo.gl/KX4yKpJmiiVtTZuq5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-rule px-7 py-3.5 font-semibold transition-colors hover:border-accent"
            >
              Cómo llegar
            </a>
          </div>
        </div>

        <nav aria-label="Ministerios" className="xl:col-span-2">
          <h2 className={columnTitle}>Ministerios</h2>
          <ul className="mt-4 space-y-3">
            {ministryLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="xl:col-span-2">
          <h2 className={columnTitle}>Cada semana</h2>
          <ul className="mt-4 space-y-3">
            {weeklyServices.map((service) => (
              <li key={service.title}>
                <span className="block font-semibold">
                  {service.day}, {service.time}
                </span>
                <span className="block text-ink-2">{service.title}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="xl:col-span-2">
          <h2 className={columnTitle}>Redes</h2>
          <ul className="mt-4 space-y-3">
            {socials.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-3 ${linkClass}`}
                >
                  <span aria-hidden>{item.icon}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule py-8">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/Logo.jpeg"
              alt="Logo IBERZ"
              width={72}
              height={40}
              className="h-10 w-10 rounded-lg object-cover"
            />
            <p className="text-sm">
              <span className="block font-semibold">IBERZ</span>
              <span className="block text-ink-2">Colonia Zacamil, Mejicanos</span>
            </p>
          </div>
          <p className="text-sm text-ink-2">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
