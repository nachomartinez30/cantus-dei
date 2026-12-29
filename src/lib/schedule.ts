/** Date (`YYYY-MM-DD`) and time (`HH:MM`) of the Mass; empty when not chosen. */
export type MassSchedule = { date: string; time: string };

/** Today in the visitor's time zone, as `YYYY-MM-DD`. */
export function getToday() {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** "Sábado 16 de enero de 2027" */
export function formatDate(date: string) {
  // Read and written in UTC, so that the time zone never changes the day.
  const parts = new Intl.DateTimeFormat("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).formatToParts(new Date(`${date}T00:00:00Z`));
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = get("weekday");
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)} ${get("day")} de ${get("month")} de ${get("year")}`;
}

/** "5:00 p.m." */
export function formatTime(time: string) {
  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  return `${hour % 12 || 12}:${minutes} ${hour < 12 ? "a.m." : "p.m."}`;
}
