import { useState, type ChangeEvent, type FormEvent } from "react";
import { Calendar, CheckCircle2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { parseDisplayDate } from "@/lib/journey-content";

export interface BirthdayRecord {
  displayDate: string;
  isoDate: string;
}

export interface BirthdayChapterProps {
  savedBirthday: BirthdayRecord | null;
  onConfirmBirthday: (record: BirthdayRecord) => void;
  onClearBirthday: () => void;
  onContinue: () => void;
}

function formatDateInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export function BirthdayChapter({
  savedBirthday,
  onConfirmBirthday,
  onClearBirthday,
  onContinue,
}: BirthdayChapterProps) {
  const [inputValue, setInputValue] = useState(savedBirthday?.displayDate ?? "");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatDateInput(event.target.value);
    setInputValue(formatted);
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = parseDisplayDate(inputValue);
    if (!parsed) {
      setErrorMessage(
        "Please enter a valid calendar date in DD/MM/YYYY format (for example, 14/02/2001).",
      );
      return;
    }

    setErrorMessage(null);
    onConfirmBirthday(parsed);
  };

  const handleEdit = () => {
    onClearBirthday();
    setErrorMessage(null);
  };

  return (
    <section aria-labelledby="birthday-heading" className="mx-auto max-w-xl">
      <div className="text-center">
        <p className="text-xs tracking-[0.28em] text-primary uppercase">Chapter II · Discovery</p>
        <h2
          id="birthday-heading"
          className="mt-3 font-serif text-3xl font-normal tracking-[0.04em] text-foreground sm:text-5xl"
        >
          A Date Worth Remembering
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          This isn&apos;t a password or a test—just a small way to record your birthday in the
          exhibition&apos;s guestbook. Once saved, it will be visible to the creator.
        </p>
      </div>

      <div className="mt-8 rounded-md border border-border bg-card/85 p-6 shadow-xl sm:p-8">
        {savedBirthday ? (
          <div className="space-y-6 text-center">
            <div className="mx-auto flex size-11 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
              <CheckCircle2 className="size-5" aria-hidden="true" />
            </div>

            <div>
              <p className="text-xs tracking-[0.22em] text-primary uppercase">
                Recorded for this visit
              </p>
              <p className="mt-2 font-serif text-3xl tracking-[0.08em] text-foreground">
                {savedBirthday.displayDate}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Held in your current session. When cloud persistence is added in a later milestone,
                this entry will be saved for the creator.
              </p>
            </div>

            <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={handleEdit}
                className="gap-2 border-border text-xs tracking-[0.14em] uppercase"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Change Date
              </Button>
              <Button
                type="button"
                onClick={onContinue}
                className="border border-primary/50 bg-burgundy text-xs tracking-[0.16em] text-burgundy-foreground uppercase hover:bg-burgundy/90"
              >
                Proceed to Chapter III
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="birthday-input"
                className="flex items-center gap-2 text-xs tracking-[0.18em] text-primary uppercase"
              >
                <Calendar className="size-3.5" aria-hidden="true" />
                Your Birthday (DD/MM/YYYY)
              </Label>
              <Input
                id="birthday-input"
                type="text"
                inputMode="numeric"
                autoComplete="bday"
                placeholder="DD/MM/YYYY"
                maxLength={10}
                value={inputValue}
                onChange={handleInputChange}
                aria-invalid={errorMessage ? "true" : "false"}
                aria-describedby={errorMessage ? "birthday-error" : "birthday-hint"}
                className="h-12 border-border bg-background/70 text-center font-serif text-xl tracking-[0.16em] text-foreground placeholder:text-muted-foreground/45"
              />
              <p id="birthday-hint" className="text-center text-xs text-muted-foreground">
                Day / Month / Four-digit Year
              </p>
            </div>

            {errorMessage && (
              <p
                id="birthday-error"
                role="alert"
                className="rounded-sm border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-center text-xs text-foreground"
              >
                {errorMessage}
              </p>
            )}

            <Button
              type="submit"
              className="w-full border border-primary/50 bg-burgundy py-5 text-xs tracking-[0.2em] text-burgundy-foreground uppercase hover:bg-burgundy/90"
            >
              Confirm Date
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
