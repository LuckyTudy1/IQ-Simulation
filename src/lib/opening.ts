/**
 * Opening-status logic for Passfield Stores.
 *
 * Kept free of DOM and framework code so it can run at build time, in the
 * browser, and under `node --test`. All reasoning happens in "minutes since
 * local midnight", which sidesteps date arithmetic entirely.
 *
 * The shop's local time is Europe/London, so British Summer Time matters.
 * `resolveNow` asks Intl for the wall-clock time in that zone rather than
 * doing any offset maths, which means BST transitions are handled by the
 * platform's timezone database instead of by us.
 */

import { WEEKDAYS, WEEKDAY_LABELS } from '../data/business.ts';
import type { DayHours, OpeningHours, TradingPeriod, Weekday } from '../data/business.ts';

const MINUTES_PER_DAY = 24 * 60;

/** A shop closing within this many minutes is reported as "closing soon". */
export const CLOSING_SOON_MINUTES = 30;

/** A shop opening within this many minutes is reported as "opening soon". */
export const OPENING_SOON_MINUTES = 60;

export type StatusKind = 'open' | 'closing-soon' | 'opening-soon' | 'closed' | 'unknown';

/** The shop's wall-clock position: which day it is and how far into it we are. */
export interface LocalNow {
  readonly day: Weekday;
  readonly minutes: number;
}

export interface StatusResult {
  readonly kind: StatusKind;
  /** Minutes past local midnight at which the current period ends. */
  readonly closesAt: number | null;
  /** The next time the shop opens, when it is currently shut. */
  readonly nextOpen: { readonly day: Weekday; readonly minutes: number; readonly daysAhead: number } | null;
}

export interface StatusText {
  readonly kind: StatusKind;
  /** Short status phrase for the utility strip and hours card. */
  readonly headline: string;
  /** Supporting sentence. Empty when there is nothing useful to add. */
  readonly detail: string;
}

/** Parses "HH:MM" into minutes past midnight, or null if malformed. */
export function parseTime(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

/**
 * Normalises a trading period to `[open, close)` in minutes, where `close`
 * may exceed 1440 if the period runs past midnight. Returns null if the data
 * is malformed or describes a zero-length period.
 */
function normalisePeriod(period: TradingPeriod): { open: number; close: number } | null {
  const open = parseTime(period.open);
  const close = parseTime(period.close);
  if (open === null || close === null) return null;
  if (open === close) return null;
  return { open, close: close < open ? close + MINUTES_PER_DAY : close };
}

function dayIndex(day: Weekday): number {
  return WEEKDAYS.indexOf(day);
}

function dayAtOffset(day: Weekday, offset: number): Weekday {
  const index = (dayIndex(day) + offset + WEEKDAYS.length * 2) % WEEKDAYS.length;
  return WEEKDAYS[index]!;
}

function periodFor(hours: OpeningHours, day: Weekday): { open: number; close: number } | null {
  const value: DayHours | undefined = hours[day];
  if (!value) return null;
  return normalisePeriod(value);
}

/** True when the hours object has at least one usable trading period. */
export function hasUsableHours(hours: OpeningHours | undefined | null): boolean {
  if (!hours) return false;
  return WEEKDAYS.some((day) => periodFor(hours, day) !== null);
}

/**
 * Reads the current wall-clock day and time in the given timezone.
 * Returns null if the environment cannot resolve the zone, so callers can
 * fall back to a neutral message rather than showing a wrong status.
 */
export function resolveNow(date: Date, timeZone: string): LocalNow | null {
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      weekday: 'long',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(date);
  } catch {
    return null;
  }

  const lookup = (type: Intl.DateTimeFormatPartTypes): string | undefined =>
    parts.find((part) => part.type === type)?.value;

  const weekday = lookup('weekday')?.toLowerCase() as Weekday | undefined;
  const hour = Number(lookup('hour'));
  const minute = Number(lookup('minute'));

  if (!weekday || !WEEKDAYS.includes(weekday)) return null;
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return null;

  return { day: weekday, minutes: (hour % 24) * 60 + minute };
}

/**
 * Works out whether the shop is open, using today's period and any period
 * from yesterday that runs past midnight.
 */
export function computeStatus(hours: OpeningHours, now: LocalNow): StatusResult {
  if (!hasUsableHours(hours)) {
    return { kind: 'unknown', closesAt: null, nextOpen: null };
  }

  // Yesterday's period is checked first: if it spilled past midnight it is the
  // one currently running, and today's period cannot have started yet.
  const candidates: { period: { open: number; close: number }; position: number }[] = [];

  const yesterday = periodFor(hours, dayAtOffset(now.day, -1));
  if (yesterday && yesterday.close > MINUTES_PER_DAY) {
    candidates.push({ period: yesterday, position: now.minutes + MINUTES_PER_DAY });
  }

  const today = periodFor(hours, now.day);
  if (today) {
    candidates.push({ period: today, position: now.minutes });
  }

  for (const { period, position } of candidates) {
    if (position >= period.open && position < period.close) {
      const minutesLeft = period.close - position;
      return {
        kind: minutesLeft <= CLOSING_SOON_MINUTES ? 'closing-soon' : 'open',
        closesAt: period.close % MINUTES_PER_DAY,
        nextOpen: null,
      };
    }
  }

  const nextOpen = findNextOpening(hours, now);
  if (!nextOpen) {
    return { kind: 'closed', closesAt: null, nextOpen: null };
  }

  const minutesUntilOpen = nextOpen.daysAhead * MINUTES_PER_DAY + nextOpen.minutes - now.minutes;
  return {
    kind: minutesUntilOpen <= OPENING_SOON_MINUTES ? 'opening-soon' : 'closed',
    closesAt: null,
    nextOpen,
  };
}

/** Scans forward up to a week for the next time the shop opens. */
export function findNextOpening(
  hours: OpeningHours,
  now: LocalNow,
): { day: Weekday; minutes: number; daysAhead: number } | null {
  for (let daysAhead = 0; daysAhead <= WEEKDAYS.length; daysAhead += 1) {
    const day = dayAtOffset(now.day, daysAhead);
    const period = periodFor(hours, day);
    if (!period) continue;
    if (daysAhead === 0 && period.open <= now.minutes) continue;
    return { day, minutes: period.open, daysAhead };
  }
  return null;
}

/**
 * Formats minutes past midnight in the plain style people use out loud:
 * "3pm", "5.30am", "midday".
 */
export function formatTime(minutes: number): string {
  const total = ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const hour24 = Math.floor(total / 60);
  const minute = total % 60;

  if (hour24 === 12 && minute === 0) return 'midday';
  if (hour24 === 0 && minute === 0) return 'midnight';

  const suffix = hour24 < 12 ? 'am' : 'pm';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return minute === 0
    ? `${hour12}${suffix}`
    : `${hour12}.${String(minute).padStart(2, '0')}${suffix}`;
}

/** Formats a day's trading period for the hours table. */
export function formatPeriod(value: DayHours): string {
  if (!value) return 'Closed';
  const period = normalisePeriod(value);
  if (!period) return 'Closed';
  return `${formatTime(period.open)} – ${formatTime(period.close)}`;
}

export interface HoursGroup {
  /** e.g. "Monday – Friday" or "Saturday". */
  readonly label: string;
  /** e.g. "5.30am – 3pm" or "Closed". */
  readonly hours: string;
  readonly days: readonly Weekday[];
}

/**
 * Collapses the week into runs of consecutive days that share the same hours,
 * so the compact ticket can say "Monday – Friday" instead of listing five
 * identical rows. Derived from the data, never hand-written.
 */
export function groupHours(hours: OpeningHours): HoursGroup[] {
  const groups: HoursGroup[] = [];

  for (const day of WEEKDAYS) {
    const formatted = formatPeriod(hours[day]);
    const previous = groups.at(-1);

    if (previous && previous.hours === formatted) {
      groups[groups.length - 1] = {
        ...previous,
        days: [...previous.days, day],
        label: `${WEEKDAY_LABELS[previous.days[0]!]} – ${WEEKDAY_LABELS[day]}`,
      };
      continue;
    }

    groups.push({ label: WEEKDAY_LABELS[day], hours: formatted, days: [day] });
  }

  return groups;
}

/**
 * Turns a computed status into wording.
 *
 * When the hours have not been confirmed by the owner, the wording is hedged
 * ("Usually open") so the site never states something it cannot stand behind.
 */
export function describeStatus(result: StatusResult, options: { verified: boolean }): StatusText {
  const { verified } = options;
  const openWord = verified ? 'Open now' : 'Usually open now';
  const closedWord = verified ? 'Closed' : 'Usually closed now';

  switch (result.kind) {
    case 'open':
      return {
        kind: result.kind,
        headline: openWord,
        detail: result.closesAt === null ? '' : `Until ${formatTime(result.closesAt)}`,
      };

    case 'closing-soon':
      return {
        kind: result.kind,
        headline: verified ? 'Closing soon' : 'Usually closing about now',
        detail: result.closesAt === null ? '' : `Closes at ${formatTime(result.closesAt)}`,
      };

    case 'opening-soon':
      return {
        kind: result.kind,
        headline: verified ? 'Opening soon' : 'Usually opens shortly',
        detail: result.nextOpen ? `Opens at ${formatTime(result.nextOpen.minutes)}` : '',
      };

    case 'closed':
      return {
        kind: result.kind,
        headline: closedWord,
        detail: result.nextOpen ? nextOpenSentence(result.nextOpen) : '',
      };

    default:
      return {
        kind: 'unknown',
        headline: 'See opening hours',
        detail: '',
      };
  }
}

function nextOpenSentence(nextOpen: { day: Weekday; minutes: number; daysAhead: number }): string {
  const time = formatTime(nextOpen.minutes);
  if (nextOpen.daysAhead === 0) return `Opens at ${time}`;
  if (nextOpen.daysAhead === 1) return `Opens tomorrow at ${time}`;
  return `Opens ${WEEKDAY_LABELS[nextOpen.day]} at ${time}`;
}
