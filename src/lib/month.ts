export const MONTH_COUNT = "MONTH_COUNT";

export function monthKeyFromDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function currentMonthKey(date = new Date()) {
  return monthKeyFromDate(date);
}

export function previousMonthKey(date = new Date()) {
  return monthKeyFromDate(new Date(date.getFullYear(), date.getMonth() - 1, 1));
}

export function monthTitle(key: string) {
  const [year, month] = key.split("-").map(Number);
  if (!year || !month) return key;
  return new Date(year, month - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function filingLine(count: number, key: string) {
  const verb = count === 1 ? "note falls" : "notes fall";
  return `${count} ${verb} in ${monthTitle(key)}.`;
}

export function ymd(year: number, monthIndex: number, day: number) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function todayYmd(now = new Date()) {
  return ymd(now.getFullYear(), now.getMonth(), now.getDate());
}

export function isYmd(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export function isFutureYmd(value: string, now = new Date()) {
  return value > todayYmd(now);
}
