/** Duração inclusiva em meses entre dois `YYYY-MM`. `endedAt` nulo = mês atual. */
export function experienceDurationMonths(
  startedAt: string,
  endedAt: string | null,
  now = new Date(),
): number | null {
  const start = parseYearMonth(startedAt);
  if (!start) return null;

  const end = endedAt
    ? parseYearMonth(endedAt)
    : { year: now.getFullYear(), month: now.getMonth() + 1 };
  if (!end) return null;

  const months = (end.year - start.year) * 12 + (end.month - start.month) + 1;
  return months < 1 ? null : months;
}

export function formatExperienceDuration(
  startedAt: string,
  endedAt: string | null,
  lang: string,
  now = new Date(),
): string | null {
  const months = experienceDurationMonths(startedAt, endedAt, now);
  if (months == null) return null;

  const years = Math.floor(months / 12);
  const rest = months % 12;
  const isPt = lang === "pt";

  const yearLabel = (count: number) =>
    isPt ? (count === 1 ? "1 ano" : `${count} anos`) : count === 1 ? "1 year" : `${count} years`;
  const monthLabel = (count: number) =>
    isPt ? (count === 1 ? "1 mês" : `${count} meses`) : count === 1 ? "1 month" : `${count} months`;

  if (years === 0) return monthLabel(rest);
  if (rest === 0) return yearLabel(years);
  return isPt
    ? `${yearLabel(years)} e ${monthLabel(rest)}`
    : `${yearLabel(years)} and ${monthLabel(rest)}`;
}

function parseYearMonth(value: string): { year: number; month: number } | null {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  return { year, month };
}
