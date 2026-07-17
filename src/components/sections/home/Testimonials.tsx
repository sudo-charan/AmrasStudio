import SectionHeading from "../../ui/SectionHeading";

const TESTIMONIALS = [
  { q: "It arrived like a small painting. My mother cried.", n: "Ananya R.", c: "Mumbai" },
  {
    q: "The most thoughtful bridal bouquet I could have imagined — and it will live on our shelf forever.",
    n: "Isha K.",
    c: "Bengaluru",
  },
  {
    q: "Every detail, from the wrapping to the note, felt like couture.",
    n: "Rhea M.",
    c: "Delhi",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 md:py-40 bg-[color:var(--stone)]/60">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Kind Words"
          title={
            <>
              Held by <em className="italic text-[color:var(--rose-deep)]">those</em> who received
              them
            </>
          }
          align="center"
        />
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.n}
              className="bg-[color:var(--ivory)] p-10 border border-[color:var(--border)] rounded-xl text-left"
            >
              <p className="font-serif text-2xl leading-snug text-[color:var(--foreground)]">
                "{t.q}"
              </p>
              <footer className="mt-8 label-eyebrow">
                {t.n} ·{" "}
                <span className="text-[color:var(--muted-foreground)] normal-case tracking-normal font-normal">
                  {t.c}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
