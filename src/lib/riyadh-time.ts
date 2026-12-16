export const RIYADH_TIME_ZONE = "Asia/Riyadh";
export const RIYADH_UTC_OFFSET = "+03:00";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

const partsFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: RIYADH_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function validDate(value: string | Date): Date {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) throw new RangeError("Invalid instant.");
  return date;
}

function riyadhParts(value: string | Date) {
  const parts = partsFormatter.formatToParts(validDate(value));
  const read = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value;
  const year = read("year");
  const month = read("month");
  const day = read("day");
  const hour = read("hour");
  const minute = read("minute");
  if (!year || !month || !day || hour === undefined || minute === undefined) {
    throw new RangeError("Could not format the instant in Asia/Riyadh.");
  }
  return { year, month, day, hour, minute };
}

/** Convert a Saudi wall-clock slot to UTC without relying on the device time zone. */
export function riyadhWallTimeToUtc(date: string, time: string): string {
  if (!DATE_PATTERN.test(date) || !TIME_PATTERN.test(time)) {
    throw new RangeError("Expected YYYY-MM-DD and HH:mm in Asia/Riyadh.");
  }
  const instant = new Date(`${date}T${time}:00${RIYADH_UTC_OFFSET}`);
  const actual = riyadhParts(instant);
  const [year, month, day] = date.split("-");
  const [hour, minute] = time.split(":");
  if (actual.year !== year || actual.month !== month || actual.day !== day || actual.hour !== hour || actual.minute !== minute) {
    throw new RangeError("The Saudi calendar date does not exist.");
  }
  return instant.toISOString();
}

export function riyadhDateKey(value: string | Date): string {
  const { year, month, day } = riyadhParts(value);
  return `${year}-${month}-${day}`;
}

export function formatRiyadhTime(value: string | Date, locale = "ar-SA"): string {
  return new Intl.DateTimeFormat(locale, {
    timeZone: RIYADH_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(validDate(value));
}

export function formatRiyadhDateTime(value: string | Date, locale = "ar-SA"): string {
  return new Intl.DateTimeFormat(locale, {
    timeZone: RIYADH_TIME_ZONE,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(validDate(value));
}
