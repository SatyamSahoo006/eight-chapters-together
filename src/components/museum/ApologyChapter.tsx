export function ApologyChapter() {
  return (
    <section aria-labelledby="apology-heading" className="mx-auto max-w-2xl">
      <div className="text-center">
        <p className="text-xs tracking-[0.28em] text-primary uppercase">
          Chapter III · Accountability
        </p>
        <h2
          id="apology-heading"
          className="mt-3 font-serif text-3xl font-normal tracking-[0.04em] text-foreground sm:text-5xl"
        >
          An Honest Apology
        </h2>
      </div>

      <article className="mt-8 rounded-md border border-border bg-card/85 p-7 shadow-xl sm:p-10">
        <div className="space-y-5 font-serif text-xl leading-relaxed text-foreground/90 sm:text-2xl">
          <p>
            I am sorry for the moments where my impatience, silence, or lack of care made you feel
            unheard or unvalued.
          </p>
          <p>
            You deserved steadiness, gentler words, and someone who listened without getting
            defensive. When I fell short of that, the weight of it landed on you—and that was never
            fair.
          </p>
          <p className="text-primary">
            I am not asking you to forget how that felt. I only want you to know that I see my part
            clearly, and I take full responsibility for it.
          </p>
        </div>

        <div className="mt-8 border-t border-border/60 pt-4 text-right text-xs tracking-[0.2em] text-muted-foreground uppercase">
          Exhibition Plaque III · Plainly Spoken
        </div>
      </article>
    </section>
  );
}
