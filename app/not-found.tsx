import SiteFooter from "@/components/site-footer";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <>
      <main id="contenido" className="flex-1">
        <div className="shell py-24 sm:py-32">
          <p className="text-lg font-semibold text-accent">Error 404</p>
          <h1 className="mt-3 font-display text-[min(2.25rem,11.5vw)] font-semibold leading-tight tracking-[-0.03em] sm:text-6xl 2xl:text-7xl">
            Página no encontrada
          </h1>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink-2">
            La página que buscas no existe o cambió de dirección.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-accent px-7 py-3.5 font-semibold text-paper transition-colors hover:bg-accent-dim"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
