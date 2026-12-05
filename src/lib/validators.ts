export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 120);
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "line";
}

const PERSON_NAME = /^[A-Za-z][A-Za-z .'-]{0,78}[A-Za-z.]$/;

export function validPersonName(value: string) {
  return value.length >= 2 && value.length <= 80 && PERSON_NAME.test(value);
}

export function sentenceError(value: string) {
  const trimmed = value.trim();
  if (trimmed.length < 8) return "Write one sentence.";
  if (trimmed.length > 240) return "Keep the sentence to 240 characters.";
  if (/[\r\n]/.test(value)) return "Use a single line for the sentence.";
  if (!/[.!?]$/.test(trimmed)) return "End the sentence with a period, question mark, or exclamation mark.";
  if (/[.!?]/.test(trimmed.slice(0, -1))) return "Keep a single sentence.";
  return "";
}

export function safeNextPath(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/dashboard";
  return value;
}
