// Pure date and price logic for the availability calendar. Dates are ISO strings (YYYY-MM-DD)
// handled in UTC, so a guest's time zone never shifts a booked night to the neighbouring day.

export interface StayRoom {
  id: string;
  name: string;
  pricePerNight: number;
  maxGuests: number;
  /** Booked nights as inclusive ranges: a night is the date the guest sleeps there. */
  booked: { from: string; to: string }[];
}

export interface StaySeason {
  name: string;
  months: number[];
  multiplier: number;
}

const DAY = 86_400_000;

export const toTime = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
export const toIso = (time: number) => new Date(time).toISOString().slice(0, 10);
export const addDays = (iso: string, days: number) => toIso(toTime(iso) + days * DAY);
export const nightsBetween = (arrival: string, departure: string) => Math.round((toTime(departure) - toTime(arrival)) / DAY);

export function todayIso(): string {
  const now = new Date();
  return toIso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

export function isBooked(room: StayRoom, night: string): boolean {
  const time = toTime(night);
  return room.booked.some((range) => time >= toTime(range.from) && time <= toTime(range.to));
}

export function seasonFor(seasons: StaySeason[], night: string): StaySeason | undefined {
  const month = Number(night.slice(5, 7));
  return seasons.find((season) => season.months.includes(month));
}

export function nightlyRate(room: StayRoom, seasons: StaySeason[], night: string): number {
  return Math.round(room.pricePerNight * (seasonFor(seasons, night)?.multiplier ?? 1));
}

export type StayProblem = 'tooShort' | 'booked' | 'tooManyGuests' | null;

export interface StayQuote {
  nights: number;
  total: number;
  /** Nights charged at a seasonal rate, grouped by season name. */
  seasonNights: { name: string; nights: number }[];
  problem: StayProblem;
}

export function quoteStay(
  room: StayRoom,
  seasons: StaySeason[],
  arrival: string,
  departure: string,
  guests: number,
  minimumNights: number,
): StayQuote {
  const nights = nightsBetween(arrival, departure);
  let total = 0;
  let bookedNight = false;
  const bySeason = new Map<string, number>();
  for (let i = 0; i < nights; i++) {
    const night = addDays(arrival, i);
    if (isBooked(room, night)) bookedNight = true;
    total += nightlyRate(room, seasons, night);
    const season = seasonFor(seasons, night);
    if (season && season.multiplier !== 1) bySeason.set(season.name, (bySeason.get(season.name) ?? 0) + 1);
  }
  const problem: StayProblem = bookedNight
    ? 'booked'
    : nights < minimumNights
      ? 'tooShort'
      : guests > room.maxGuests
        ? 'tooManyGuests'
        : null;
  return { nights, total, seasonNights: [...bySeason].map(([name, count]) => ({ name, nights: count })), problem };
}

/** Days shown for a month, Monday first, padded with nulls before the 1st. */
export function monthGrid(year: number, month: number): (string | null)[] {
  const first = Date.UTC(year, month, 1);
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const lead = (new Date(first).getUTCDay() + 6) % 7;
  return [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => toIso(first + i * DAY))];
}
