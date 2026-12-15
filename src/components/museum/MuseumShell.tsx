import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";

import { Atmosphere } from "@/components/museum/Atmosphere";
import { Button } from "@/components/ui/button";
import { chapters } from "@/lib/journey-content";
import { cn } from "@/lib/utils";

export interface MuseumShellProps {
  activeChapterIndex: number;
  maxUnlockedIndex: number;
  onSelectChapter: (index: number) => void;
  onPrevious?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  canProceed?: boolean;
  children: ReactNode;
}

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"] as const;

export function MuseumShell({
  activeChapterIndex,
  maxUnlockedIndex,
  onSelectChapter,
  onPrevious,
  onNext,
  nextLabel = "Continue",
  canProceed = true,
  children,
}: MuseumShellProps) {
  const activeChapter = chapters[activeChapterIndex] ?? chapters[0];
  const activeRoman = ROMAN_NUMERALS[activeChapterIndex] ?? "I";

  return (
    <div className="museum-spotlight relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Layered cinematic room — re-keys on chapter change so the room cross-fades. */}
      <Atmosphere key={activeChapterIndex} chapterIndex={activeChapterIndex} />

      {/* Top architectural curatorial bar */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => onSelectChapter(0)}
            className="group flex items-baseline gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="font-serif text-sm tracking-[0.22em] text-primary uppercase sm:text-base">
              The Museum of Us
            </span>
          </button>

          <div className="flex items-center gap-3 text-xs tracking-[0.18em] text-muted-foreground uppercase">
            <span>Chapter {activeRoman} / VIII</span>
            <span className="hidden text-primary/80 sm:inline">·</span>
            <span className="hidden text-foreground/90 sm:inline">{activeChapter}</span>
          </div>
        </div>

        {/* Eight-chapter rail */}
        <nav
          aria-label="Exhibition chapters"
          className="mx-auto max-w-5xl border-t border-border/40 px-4 py-2 sm:px-6"
        >
          <ol className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:justify-between sm:gap-2">
            {chapters.map((chapter, index) => {
              const isActive = index === activeChapterIndex;
              const isAvailable = index <= maxUnlockedIndex;
              const roman = ROMAN_NUMERALS[index] ?? String(index + 1);

              return (
                <li key={chapter} className="shrink-0">
                  <button
                    type="button"
                    disabled={!isAvailable}
                    onClick={() => isAvailable && onSelectChapter(index)}
                    aria-current={isActive ? "step" : undefined}
                    className={cn(
                      "flex items-center gap-1.5 rounded-sm px-2 py-1 text-[11px] tracking-[0.14em] uppercase transition-colors",
                      isActive && "bg-primary/15 text-primary ring-1 ring-primary/40",
                      !isActive &&
                        isAvailable &&
                        "text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
                      !isAvailable && "cursor-not-allowed text-muted-foreground/45",
                    )}
                  >
                    <span className="font-serif text-xs">{roman}</span>
                    <span className="hidden md:inline">{chapter}</span>
                    {!isAvailable && <Lock className="size-2.5 opacity-60" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </header>

      {/* Main exhibition stage */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-11rem)] max-w-4xl flex-col justify-center px-4 py-10 sm:px-6 sm:py-16">
        <div key={activeChapterIndex} className="animate-chapter-enter">
          {children}
        </div>
      </main>

      {/* Bottom chapter navigation */}
      {(onPrevious || onNext) && (
        <footer className="relative z-20 border-t border-border/50 bg-background/75 backdrop-blur-sm">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div>
              {onPrevious ? (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={onPrevious}
                  className="gap-2 text-xs tracking-[0.16em] text-muted-foreground uppercase hover:text-foreground"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  Previous
                </Button>
              ) : (
                <span className="text-[11px] tracking-[0.18em] text-muted-foreground/60 uppercase">
                  Entrance Hall
                </span>
              )}
            </div>

            <div>
              {onNext && (
                <Button
                  type="button"
                  onClick={onNext}
                  disabled={!canProceed}
                  className="gap-2 border border-primary/40 bg-primary/15 px-5 text-xs tracking-[0.16em] text-primary uppercase hover:bg-primary/25 disabled:opacity-45"
                >
                  {nextLabel}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
