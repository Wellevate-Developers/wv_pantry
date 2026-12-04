/** Lea Marie Somoson - Date Utility Functions AND Helpers **/

// --- Helpers ---
type DateInput = Date | string | undefined;

function safeDate(input: DateInput): Date | null {
  if (!input) return null;
  if (!(input instanceof Date) && typeof input !== "string") return null;
  const d = input instanceof Date ? input : new Date(input);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatDate(date: string): string {
  const utcDate = safeDate(date);
  if (!utcDate) return "";

  const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
  });
  const formatDate = dateTimeFormatter.format(utcDate);

  return formatDate;
}

// -----------------------------------------------------
