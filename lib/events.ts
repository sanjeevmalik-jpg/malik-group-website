import eventsFile from "@/data/events.json";

export type CommunityEvent = {
  title: string;
  date: string;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
  venue: string;
  city: string;
  category: string;
  description: string;
  price: string | null;
  sourceUrl: string;
  lastVerified: string;
};

export const eventsLastUpdated = eventsFile.lastUpdated;

const events = eventsFile.events as CommunityEvent[];

export function easternToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
}


export function isUpcoming(event: CommunityEvent, today = easternToday()): boolean {
  return (event.endDate || event.date) >= today;
}


export function upcomingEvents(now = new Date()): CommunityEvent[] {
  const today = easternToday(now);
  return events
    .filter((event) => isUpcoming(event, today))
    .sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
}


export function formatEventDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}


export function monthLabel(iso: string): string {
  const [year, month] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

function utcDate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}


function part(iso: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(utcDate(iso));
}


/** True when an event runs past its start date. */
function isMultiDay(event: CommunityEvent): boolean {
  return Boolean(event.endDate && event.endDate !== event.date);
}


/** Calendar-style badge for a tile: large day number(s) over a short month, e.g. "25" / "DEC" or "25–28" / "DEC". */
export function eventDateBadge(event: CommunityEvent): { day: string; month: string; label: string } {
  const day = String(Number(event.date.slice(8, 10)));
  const month = part(event.date, { month: "short" }).toUpperCase();
  if (!isMultiDay(event) || !event.endDate) {
    return { day, month, label: formatEventDate(event.date) };
  }
  const endDay = String(Number(event.endDate.slice(8, 10)));
  const endMonth = part(event.endDate, { month: "short" }).toUpperCase();
  const sameMonth = event.date.slice(0, 7) === event.endDate.slice(0, 7);
  return {
    day: `${day}–${endDay}`,
    month: sameMonth ? month : `${month}–${endMonth}`,
    label: `${formatEventDate(event.date)} to ${formatEventDate(event.endDate)}`,
  };
}


/** Full date line with weekday, e.g. "Fri, Dec 25" or "Fri, Dec 25 – Mon, Dec 28". */
export function formatEventDateRange(event: CommunityEvent): string {
  if (!isMultiDay(event) || !event.endDate) return formatEventDate(event.date);
  return `${formatEventDate(event.date)} – ${formatEventDate(event.endDate)}`;
}


/** Time line, e.g. "6:00 PM – 9:00 PM" or "9:00 AM"; null when the organizer lists no time. */
export function formatEventTime(event: CommunityEvent): string | null {
  if (event.startTime && event.endTime) return `${event.startTime} – ${event.endTime}`;
  return event.startTime || event.endTime || null;
}

