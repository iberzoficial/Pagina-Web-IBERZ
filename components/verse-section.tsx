import DoveMark from "@/components/dove-mark";

export default function VerseSection() {
  return (
    <section className="gable-top bg-accent text-paper dark:bg-accent-pale dark:text-ink">
      <div className="shell grid items-center gap-8 py-24 sm:py-32 lg:grid-cols-12 lg:py-40">
        <figure className="lg:col-span-8">
          <blockquote className="font-display text-[clamp(2.25rem,5vw,6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-balance">
            &ldquo;Y aquel Verbo fue hecho carne, y habitó entre nosotros&hellip; lleno de gracia y de
            verdad.&rdquo;
          </blockquote>
          <figcaption className="mt-8 font-display text-2xl font-semibold">Juan 1:14</figcaption>
        </figure>
        <DoveMark className="order-first h-28 w-28 opacity-80 lg:order-none lg:col-span-4 lg:h-auto lg:w-full lg:max-w-[28rem] lg:justify-self-end lg:opacity-40" />
      </div>
    </section>
  );
}
