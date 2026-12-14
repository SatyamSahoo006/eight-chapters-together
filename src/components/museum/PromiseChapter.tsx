const REALISTIC_PROMISES = [
  {
    number: "01",
    title: "To listen before defending",
    detail:
      "When something hurts or feels off, I will hear you out completely first instead of rushing to explain myself.",
  },
  {
    number: "02",
    title: "To communicate plainly",
    detail:
      "No guessing games or shutting down. If I need a moment to collect my thoughts, I will say so and come back to the conversation.",
  },
  {
    number: "03",
    title: "To show care in ordinary days",
    detail:
      "Not grand gestures to make up for absence, but consistent patience, respect, and presence in everyday moments.",
  },
  {
    number: "04",
    title: "To respect your pace and boundaries",
    detail:
      "Trust is rebuilt slowly through actions, not words on a screen. I will honor your space and never pressure your answer.",
  },
] as const;

export function PromiseChapter() {
  return (
    <section aria-labelledby="promise-heading" className="mx-auto max-w-3xl">
      <div className="text-center">
        <p className="text-xs tracking-[0.28em] text-primary uppercase">Chapter IV · Reassurance</p>
        <h2
          id="promise-heading"
          className="mt-3 font-serif text-3xl font-normal tracking-[0.04em] text-foreground sm:text-5xl"
        >
          What I Can Promise You
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Nothing theatrical or impossible—only the grounded commitments I intend to live by.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {REALISTIC_PROMISES.map((item) => (
          <article
            key={item.number}
            className="rounded-md border border-border bg-card/80 p-6 transition-colors hover:border-primary/45"
          >
            <span className="font-serif text-sm tracking-[0.22em] text-primary">{item.number}</span>
            <h3 className="mt-2 font-serif text-2xl font-normal text-foreground">{item.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
