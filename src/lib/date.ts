// Date helpers for the backend's ISO LocalDateTime format ("YYYY-MM-DDTHH:mm:ss", no timezone).

const pad = (n: number): string => String(n).padStart(2, "0");

/** ISO LocalDateTime → friendly display, e.g. "Dec 31, 2026". Returns "" on invalid input. */
export function formatDueDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** JS Date → "YYYY-MM-DDTHH:mm:ss" (local, no timezone) to match the backend's LocalDateTime. */
export function toApiDateTime(date: Date): string {
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
}

/** True when a todo's due date is in the past and it isn't completed. */
export function isOverdue(dueDate: string, completed: boolean): boolean {
  if (completed || !dueDate) return false;
  const d = new Date(dueDate);
  if (Number.isNaN(d.getTime())) return false;
  return d.getTime() < Date.now();
}
