import { ArrowRight, Info } from "lucide-react";

import { Button } from "@/components/ui/button";

export interface WelcomeChapterProps {
  onBegin: () => void;
}

export function WelcomeChapter({ onBegin }: WelcomeChapterProps) {
  return (
    <section aria-labelledby="welcome-heading" className="mx-auto max-w-2xl text-center">
      <p className="text-xs tracking-[0.32em] text-primary uppercase">
        Private Exhibition · Eight Chapters
      </p>

      <h1
        id="welcome-heading"
        className="mt-5 font-serif text-4xl font-normal tracking-[0.06em] text-foreground sm:text-6xl md:text-7xl"
      >
        THE MUSEUM OF US
      </h1>

      <div
        aria-hidden="true"
        className="mx-auto my-7 h-px w-24 bg-gradient-to-r from-transparent via-primary/70 to-transparent"
      />

      <p className="mx-auto max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
        A quiet, eight-chapter walk through honesty, accountability, and care. Take each room at
        your own pace—nothing here is rushed, and nothing asks for a performance.
      </p>

      {/* Transparency notice required by content rules */}
      <div className="mx-auto mt-8 max-w-lg rounded-md border border-border bg-card/80 px-5 py-4 text-left shadow-sm">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div className="space-y-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <p className="font-medium text-foreground/90">Before you step inside</p>
            <p>
              When you share a date or answer a question in this exhibition, your submitted
              responses are meant to be saved and visible to the creator. In this opening preview,
              entries are held only in your current browser session until cloud persistence is
              connected.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Button
          type="button"
          size="lg"
          onClick={onBegin}
          className="group gap-3 border border-primary/50 bg-burgundy px-8 py-6 text-xs tracking-[0.22em] text-burgundy-foreground uppercase shadow-lg transition-colors hover:bg-burgundy/90"
        >
          Enter the Exhibition
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Button>
      </div>
    </section>
  );
}
