import DoveMark from "@/components/dove-mark";
import Reveal from "@/components/reveal";

export default function VerseSection() {
  return (
    <section
      className="relative overflow-hidden border-t border-[var(--color-rule)] py-24 dark:border-slate-800 sm:py-36"
      style={{ background: "var(--color-paper)" }}
    >
      <DoveMark
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-10 h-32 w-32 -translate-x-1/2 text-[var(--color-accent)] opacity-[0.06] sm:h-44 sm:w-44"
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-serif text-3xl font-bold leading-snug text-[var(--color-ink)] dark:text-white sm:text-4xl lg:text-5xl">
            &ldquo;Y aquel Verbo fue hecho carne, y habitó entre nosotros&hellip;
            lleno de gracia y de verdad.&rdquo;
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] dark:text-[var(--color-gold)]">
            Juan 1:14
          </p>
        </Reveal>
      </div>
    </section>
  );
}
