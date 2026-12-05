export const HELD_PHRASES = ["kill myself", "suicide", "want to die", "end my life"] as const;

export const MATTER_LINES = ["You matter.", "Contact local emergency services.", "US 988."] as const;

export function sentenceIsHeld(value: string) {
  const text = value.toLowerCase().replace(/\s+/g, " ").trim();
  return HELD_PHRASES.some((phrase) => text.includes(phrase));
}
