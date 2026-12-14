import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { ApologyChapter } from "@/components/museum/ApologyChapter";
import { BirthdayChapter, type BirthdayRecord } from "@/components/museum/BirthdayChapter";
import { LetterChapter } from "@/components/museum/LetterChapter";
import { MuseumShell } from "@/components/museum/MuseumShell";
import { PromiseChapter } from "@/components/museum/PromiseChapter";
import { WelcomeChapter } from "@/components/museum/WelcomeChapter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "THE MUSEUM OF US · Entrance" },
      {
        name: "description",
        content: "An eight-chapter interactive museum experience of honesty, memory, and care.",
      },
    ],
  }),
  component: MuseumExperience,
});

const MILESTONE_1_MAX_CHAPTER = 4; // Chapters 0..4 (Welcome -> Letter)

export function MuseumExperience() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [maxUnlockedIndex, setMaxUnlockedIndex] = useState(0);
  const [savedBirthday, setSavedBirthday] = useState<BirthdayRecord | null>(null);
  const [letterOpened, setLetterOpened] = useState(false);

  const goToChapter = (index: number) => {
    const clamped = Math.max(0, Math.min(index, MILESTONE_1_MAX_CHAPTER));
    setActiveChapterIndex(clamped);
    setMaxUnlockedIndex((prev) => Math.max(prev, clamped));
  };

  const handleBegin = () => {
    goToChapter(1);
  };

  const handleConfirmBirthday = (record: BirthdayRecord) => {
    setSavedBirthday(record);
    setMaxUnlockedIndex((prev) => Math.max(prev, 2));
  };

  const handleNext = () => {
    if (activeChapterIndex < MILESTONE_1_MAX_CHAPTER) {
      goToChapter(activeChapterIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (activeChapterIndex > 0) {
      setActiveChapterIndex(activeChapterIndex - 1);
    }
  };

  // Require a confirmed birthday before advancing past Chapter II
  const canProceed = activeChapterIndex !== 1 || savedBirthday !== null;

  const nextLabel =
    activeChapterIndex === 1
      ? "To Apology"
      : activeChapterIndex === 2
        ? "To Promise"
        : activeChapterIndex === 3
          ? "To Royal Letter"
          : "Continue";

  return (
    <MuseumShell
      activeChapterIndex={activeChapterIndex}
      maxUnlockedIndex={maxUnlockedIndex}
      onSelectChapter={goToChapter}
      {...(activeChapterIndex > 0 ? { onPrevious: handlePrevious } : {})}
      {...(activeChapterIndex > 0 && activeChapterIndex < MILESTONE_1_MAX_CHAPTER
        ? { onNext: handleNext, nextLabel, canProceed }
        : {})}
    >
      {activeChapterIndex === 0 && <WelcomeChapter onBegin={handleBegin} />}
      {activeChapterIndex === 1 && (
        <BirthdayChapter
          savedBirthday={savedBirthday}
          onConfirmBirthday={handleConfirmBirthday}
          onClearBirthday={() => setSavedBirthday(null)}
          onContinue={() => goToChapter(2)}
        />
      )}
      {activeChapterIndex === 2 && <ApologyChapter />}
      {activeChapterIndex === 3 && <PromiseChapter />}
      {activeChapterIndex === 4 && (
        <LetterChapter
          isOpened={letterOpened}
          onOpenLetter={() => setLetterOpened(true)}
          onCloseLetter={() => setLetterOpened(false)}
        />
      )}
    </MuseumShell>
  );
}
