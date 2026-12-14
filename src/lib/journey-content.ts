export type YesNo = "yes" | "no";

export const chapters = [
  "Welcome",
  "Birthday",
  "Apology",
  "Promise",
  "Letter",
  "Museum",
  "Questions",
  "Finale",
] as const;

export const personalityQuestions = [
  {
    questionKey: "personality_01",
    prompt: "Your first personality question will go here.",
    options: [
      { optionKey: "choice_a", label: "Choice A" },
      { optionKey: "choice_b", label: "Choice B" },
      { optionKey: "choice_c", label: "Choice C" },
      { optionKey: "choice_d", label: "Choice D" },
    ],
  },
  {
    questionKey: "personality_02",
    prompt: "Your second personality question will go here.",
    options: [
      { optionKey: "choice_a", label: "Choice A" },
      { optionKey: "choice_b", label: "Choice B" },
      { optionKey: "choice_c", label: "Choice C" },
      { optionKey: "choice_d", label: "Choice D" },
    ],
  },
  {
    questionKey: "personality_03",
    prompt: "Your third personality question will go here.",
    options: [
      { optionKey: "choice_a", label: "Choice A" },
      { optionKey: "choice_b", label: "Choice B" },
      { optionKey: "choice_c", label: "Choice C" },
      { optionKey: "choice_d", label: "Choice D" },
    ],
  },
  {
    questionKey: "personality_04",
    prompt: "Your fourth personality question will go here.",
    options: [
      { optionKey: "choice_a", label: "Choice A" },
      { optionKey: "choice_b", label: "Choice B" },
      { optionKey: "choice_c", label: "Choice C" },
      { optionKey: "choice_d", label: "Choice D" },
    ],
  },
] as const;

export const relationshipQuestions = [
  { questionKey: "relationship_01", prompt: "Would you give us another chance?" },
  { questionKey: "relationship_02", prompt: "Do you love me?" },
  { questionKey: "relationship_03", prompt: "Can you imagine us growing together?" },
  { questionKey: "relationship_04", prompt: "Would you like to build a future with me?" },
  { questionKey: "relationship_05", prompt: "Would you like to be my partner?" },
] as const;

export const museumRooms = [
  { roomKey: "room_01", label: "Room One", subtitle: "The first exhibition" },
  { roomKey: "room_02", label: "Room Two", subtitle: "A room to be named" },
  { roomKey: "room_03", label: "Room Three", subtitle: "A room to be named" },
  { roomKey: "room_04", label: "Room Four", subtitle: "A room to be named" },
  { roomKey: "room_05", label: "Room Five", subtitle: "A room to be named" },
] as const;

export function isValidCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

/**
 * Validates a DD/MM/YYYY string against real calendar dates and returns
 * both the normalized ISO date (YYYY-MM-DD) and formatted display string.
 */
export function parseDisplayDate(value: string): { isoDate: string; displayDate: string } | null {
  const trimmed = value.trim();
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
  if (!match) return null;

  const dayStr = match[1];
  const monthStr = match[2];
  const yearStr = match[3];
  if (!dayStr || !monthStr || !yearStr) return null;

  const year = Number(yearStr);
  const currentYear = new Date().getFullYear();
  if (year < 1900 || year > currentYear) return null;

  const isoDate = `${yearStr}-${monthStr}-${dayStr}`;
  if (!isValidCalendarDate(isoDate)) return null;

  return {
    isoDate,
    displayDate: `${dayStr}/${monthStr}/${yearStr}`,
  };
}
