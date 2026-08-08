import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { business } from '../data/business.ts';
import type { OpeningHours } from '../data/business.ts';
import {
  computeStatus,
  describeStatus,
  findNextOpening,
  formatPeriod,
  formatTime,
  groupHours,
  hasUsableHours,
  parseTime,
  resolveNow,
} from './opening.ts';

const shopHours = business.hours.value;

const allDayClosed: OpeningHours = {
  monday: null,
  tuesday: null,
  wednesday: null,
  thursday: null,
  friday: null,
  saturday: null,
  sunday: null,
};

const overnightHours: OpeningHours = {
  ...allDayClosed,
  friday: { open: '22:00', close: '02:00' },
};

const malformedHours = {
  ...allDayClosed,
  monday: { open: '25:00', close: 'nonsense' },
} as unknown as OpeningHours;

describe('parseTime', () => {
  test('parses valid 24-hour times', () => {
    assert.equal(parseTime('00:00'), 0);
    assert.equal(parseTime('05:30'), 330);
    assert.equal(parseTime('15:00'), 900);
    assert.equal(parseTime('23:59'), 1439);
  });

  test('rejects malformed or out-of-range times', () => {
    for (const value of ['', '5:3', '24:00', '12:60', 'half past five', '1200', '-1:00']) {
      assert.equal(parseTime(value), null, `expected ${JSON.stringify(value)} to be rejected`);
    }
  });
});

describe('formatTime', () => {
  test('uses plain spoken time', () => {
    assert.equal(formatTime(330), '5.30am');
    assert.equal(formatTime(360), '6am');
    assert.equal(formatTime(900), '3pm');
    assert.equal(formatTime(780), '1pm');
    assert.equal(formatTime(720), 'midday');
    assert.equal(formatTime(0), 'midnight');
  });

  test('wraps values beyond a single day', () => {
    assert.equal(formatTime(1440), 'midnight');
    assert.equal(formatTime(1560), '2am');
  });
});

describe('formatPeriod', () => {
  test('formats trading periods and closed days', () => {
    assert.equal(formatPeriod({ open: '05:30', close: '15:00' }), '5.30am – 3pm');
    assert.equal(formatPeriod({ open: '06:00', close: '13:00' }), '6am – 1pm');
    assert.equal(formatPeriod(null), 'Closed');
  });

  test('treats malformed data as closed rather than throwing', () => {
    assert.equal(formatPeriod({ open: '??', close: '15:00' }), 'Closed');
  });
});

describe('computeStatus with the shop\'s reported hours', () => {
  test('open during the middle of a weekday', () => {
    const status = computeStatus(shopHours, { day: 'wednesday', minutes: 9 * 60 });
    assert.equal(status.kind, 'open');
    assert.equal(status.closesAt, 900);
  });

  test('open exactly at the opening minute', () => {
    const status = computeStatus(shopHours, { day: 'monday', minutes: 330 });
    assert.equal(status.kind, 'open');
  });

  test('closed exactly at the closing minute', () => {
    const status = computeStatus(shopHours, { day: 'monday', minutes: 900 });
    assert.equal(status.kind, 'closed');
  });

  test('closing soon inside the final half hour', () => {
    const status = computeStatus(shopHours, { day: 'thursday', minutes: 900 - 20 });
    assert.equal(status.kind, 'closing-soon');
    assert.equal(status.closesAt, 900);
  });

  test('not closing soon just outside the final half hour', () => {
    const status = computeStatus(shopHours, { day: 'thursday', minutes: 900 - 31 });
    assert.equal(status.kind, 'open');
  });

  test('opening soon within the hour before opening', () => {
    const status = computeStatus(shopHours, { day: 'tuesday', minutes: 330 - 30 });
    assert.equal(status.kind, 'opening-soon');
    assert.equal(status.nextOpen?.minutes, 330);
    assert.equal(status.nextOpen?.daysAhead, 0);
  });

  test('plainly closed well before opening', () => {
    const status = computeStatus(shopHours, { day: 'tuesday', minutes: 2 * 60 });
    assert.equal(status.kind, 'closed');
    assert.equal(status.nextOpen?.day, 'tuesday');
  });

  test('closed on Sunday and points at Monday', () => {
    const status = computeStatus(shopHours, { day: 'sunday', minutes: 10 * 60 });
    assert.equal(status.kind, 'closed');
    assert.equal(status.nextOpen?.day, 'monday');
    assert.equal(status.nextOpen?.daysAhead, 1);
    assert.equal(status.nextOpen?.minutes, 330);
  });

  test('Saturday afternoon skips Sunday and points at Monday', () => {
    const status = computeStatus(shopHours, { day: 'saturday', minutes: 14 * 60 });
    assert.equal(status.kind, 'closed');
    assert.equal(status.nextOpen?.day, 'monday');
    assert.equal(status.nextOpen?.daysAhead, 2);
  });

  test('just after midnight on Sunday is closed, not opening soon', () => {
    const status = computeStatus(shopHours, { day: 'sunday', minutes: 0 });
    assert.equal(status.kind, 'closed');
    assert.equal(status.nextOpen?.day, 'monday');
  });

  test('the minute after midnight on Monday is closed until 5.30am', () => {
    const status = computeStatus(shopHours, { day: 'monday', minutes: 1 });
    assert.equal(status.kind, 'closed');
    assert.equal(status.nextOpen?.daysAhead, 0);
    assert.equal(status.nextOpen?.minutes, 330);
  });
});

describe('computeStatus edge cases', () => {
  test('periods running past midnight stay open into the next day', () => {
    assert.equal(computeStatus(overnightHours, { day: 'friday', minutes: 23 * 60 }).kind, 'open');
    assert.equal(computeStatus(overnightHours, { day: 'saturday', minutes: 60 }).kind, 'open');
    assert.equal(computeStatus(overnightHours, { day: 'saturday', minutes: 2 * 60 }).kind, 'closed');
  });

  test('an overnight period reports the correct closing time', () => {
    const status = computeStatus(overnightHours, { day: 'saturday', minutes: 60 });
    assert.equal(status.closesAt, 120);
  });

  test('a shop with no trading periods at all reports unknown', () => {
    const status = computeStatus(allDayClosed, { day: 'monday', minutes: 600 });
    assert.equal(status.kind, 'unknown');
    assert.equal(status.nextOpen, null);
  });

  test('malformed hours never produce a confident answer', () => {
    const status = computeStatus(malformedHours, { day: 'monday', minutes: 600 });
    assert.equal(status.kind, 'unknown');
  });

  test('hasUsableHours guards missing data', () => {
    assert.equal(hasUsableHours(shopHours), true);
    assert.equal(hasUsableHours(allDayClosed), false);
    assert.equal(hasUsableHours(undefined), false);
    assert.equal(hasUsableHours(null), false);
  });

  test('findNextOpening returns null when nothing is ever open', () => {
    assert.equal(findNextOpening(allDayClosed, { day: 'monday', minutes: 0 }), null);
  });

  test('every minute of the week produces a status without throwing', () => {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;
    for (const day of days) {
      for (let minutes = 0; minutes < 1440; minutes += 1) {
        const status = computeStatus(shopHours, { day, minutes });
        assert.ok(
          ['open', 'closing-soon', 'opening-soon', 'closed'].includes(status.kind),
          `unexpected status ${status.kind} at ${day} ${minutes}`,
        );
      }
    }
  });
});

describe('groupHours', () => {
  test('collapses the shop week into three lines', () => {
    const groups = groupHours(shopHours);
    assert.deepEqual(
      groups.map((group) => [group.label, group.hours]),
      [
        ['Monday – Friday', '5.30am – 3pm'],
        ['Saturday', '6am – 1pm'],
        ['Sunday', 'Closed'],
      ],
    );
  });

  test('every day is accounted for exactly once', () => {
    const days = groupHours(shopHours).flatMap((group) => group.days);
    assert.equal(days.length, 7);
    assert.equal(new Set(days).size, 7);
  });

  test('a uniform week collapses to a single line', () => {
    const groups = groupHours(allDayClosed);
    assert.equal(groups.length, 1);
    assert.equal(groups[0]?.label, 'Monday – Sunday');
    assert.equal(groups[0]?.hours, 'Closed');
  });
});

describe('resolveNow', () => {
  test('reads London wall-clock time during GMT', () => {
    // 09:30 UTC on Wednesday 14 January 2026 — London is on GMT (UTC+0).
    const now = resolveNow(new Date('2026-01-14T09:30:00Z'), 'Europe/London');
    assert.deepEqual(now, { day: 'wednesday', minutes: 9 * 60 + 30 });
  });

  test('applies British Summer Time', () => {
    // 09:30 UTC on Wednesday 15 July 2026 — London is on BST (UTC+1).
    const now = resolveNow(new Date('2026-07-15T09:30:00Z'), 'Europe/London');
    assert.deepEqual(now, { day: 'wednesday', minutes: 10 * 60 + 30 });
  });

  test('handles the spring-forward boundary', () => {
    // 01:30 UTC on Sunday 29 March 2026 is 02:30 BST — the clocks have moved.
    const now = resolveNow(new Date('2026-03-29T01:30:00Z'), 'Europe/London');
    assert.deepEqual(now, { day: 'sunday', minutes: 2 * 60 + 30 });
  });

  test('handles midnight without rolling to hour 24', () => {
    const now = resolveNow(new Date('2026-01-14T00:00:00Z'), 'Europe/London');
    assert.deepEqual(now, { day: 'wednesday', minutes: 0 });
  });

  test('returns null for an unusable timezone', () => {
    assert.equal(resolveNow(new Date(), 'Not/AZone'), null);
  });
});

describe('describeStatus wording', () => {
  test('hedges while the hours are unverified', () => {
    const open = describeStatus(
      computeStatus(shopHours, { day: 'monday', minutes: 9 * 60 }),
      { verified: false },
    );
    assert.equal(open.headline, 'Usually open now');
    assert.equal(open.detail, 'Until 3pm');
  });

  test('states the status plainly once the hours are verified', () => {
    const open = describeStatus(
      computeStatus(shopHours, { day: 'monday', minutes: 9 * 60 }),
      { verified: true },
    );
    assert.equal(open.headline, 'Open now');
  });

  test('names the next opening day when shut', () => {
    const sunday = describeStatus(
      computeStatus(shopHours, { day: 'sunday', minutes: 10 * 60 }),
      { verified: true },
    );
    assert.equal(sunday.headline, 'Closed');
    assert.equal(sunday.detail, 'Opens tomorrow at 5.30am');
  });

  test('says "Monday" rather than "in 2 days"', () => {
    const saturday = describeStatus(
      computeStatus(shopHours, { day: 'saturday', minutes: 14 * 60 }),
      { verified: true },
    );
    assert.equal(saturday.detail, 'Opens Monday at 5.30am');
  });

  test('falls back to a neutral message when hours are unusable', () => {
    const unknown = describeStatus(
      computeStatus(allDayClosed, { day: 'monday', minutes: 0 }),
      { verified: true },
    );
    assert.equal(unknown.kind, 'unknown');
    assert.equal(unknown.headline, 'See opening hours');
  });
});
