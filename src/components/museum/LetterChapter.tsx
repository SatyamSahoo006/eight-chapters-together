import { Sparkles, Stamp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface LetterChapterProps {
  isOpened: boolean;
  onOpenLetter: () => void;
  onCloseLetter?: () => void;
}

export function LetterChapter({ isOpened, onOpenLetter, onCloseLetter }: LetterChapterProps) {
  return (
    <section aria-labelledby="letter-heading" className="mx-auto max-w-2xl">
      <div className="text-center">
        <p className="text-xs tracking-[0.28em] text-primary uppercase">
          Chapter V · The Royal Letter
        </p>
        <h2
          id="letter-heading"
          className="mt-3 font-serif text-3xl font-normal tracking-[0.04em] text-foreground sm:text-5xl"
        >
          {isOpened ? "Unfolded for You" : "Sealed Until You Are Ready"}
        </h2>
      </div>

      <div className="mt-8">
        {!isOpened ? (
          <div className="relative overflow-hidden rounded-md border border-primary/35 bg-card/90 p-8 text-center shadow-2xl sm:p-12">
            {/* Subtle envelope flap geometry */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 border-b border-primary/20 bg-gradient-to-b from-primary/10 to-transparent"
            />

            <div className="relative z-10 flex flex-col items-center">
              <button
                type="button"
                onClick={onOpenLetter}
                aria-expanded="false"
                aria-label="Break the wax seal to open the letter"
                className="group relative flex size-24 items-center justify-center rounded-full border-2 border-primary/70 bg-burgundy text-burgundy-foreground shadow-[0_0_32px_oklch(0.365_0.102_12.5/0.55)] transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="absolute inset-1.5 rounded-full border border-primary/40" />
                <Stamp
                  className="size-8 text-primary transition-transform duration-300 group-hover:rotate-6"
                  aria-hidden="true"
                />
              </button>

              <p className="mt-7 font-serif text-2xl text-foreground">
                A private letter awaits inside
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Tap the burgundy wax seal when you are ready to unfold it.
              </p>

              <Button
                type="button"
                onClick={onOpenLetter}
                className="mt-7 gap-2 border border-primary/50 bg-primary/15 px-6 text-xs tracking-[0.2em] text-primary uppercase hover:bg-primary/25"
              >
                <Sparkles className="size-3.5" aria-hidden="true" />
                Break the Seal
              </Button>
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "animate-chapter-enter overflow-hidden rounded-md border border-primary/40 bg-foreground text-background shadow-2xl",
            )}
          >
            {/* Unfolded royal stationery */}
            <div className="border-b border-background/15 bg-burgundy px-6 py-4 text-center text-burgundy-foreground sm:px-10">
              <p className="text-[11px] tracking-[0.3em] text-primary uppercase">
                From the Archive · Chapter V
              </p>
            </div>

            <div className="space-y-5 px-6 py-8 font-serif text-lg leading-relaxed sm:px-12 sm:py-10 sm:text-xl">
              <p className="italic text-background/75">My dearest,</p>

              <p>
                If you have walked this far through these rooms, thank you for giving these words
                your time. I built this quiet space because some things deserve more care than a
                hurried text message.
              </p>

              <p>
                Even in the moments where distance or misunderstandings stood between us, my regard
                for you has remained steady. You matter to me—not out of habit, and not only when
                things are effortless, but in the real, everyday way that makes me want to be
                better.
              </p>

              <p>
                Whatever you choose when you reach the end of this exhibition, I wanted you to have
                something honest, unhurried, and unmistakably meant for you.
              </p>

              <p className="pt-3 text-right italic text-background/85">Always with care.</p>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-background/15 bg-background/5 px-6 py-4 text-xs text-background/75 sm:flex-row sm:px-10">
              <span>
                End of Milestone 1 · Chapters VI–VIII (Museum, Questions, Finale) continue next.
              </span>
              {onCloseLetter && (
                <button
                  type="button"
                  onClick={onCloseLetter}
                  className="text-[11px] tracking-[0.16em] text-burgundy uppercase underline-offset-4 hover:underline"
                >
                  Refold Letter
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
