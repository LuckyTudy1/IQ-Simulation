/**
 * Fills in the live opening status in the browser, and marks today's row in
 * the hours table.
 *
 * All of the reasoning lives in `lib/opening.ts`, which is unit-tested; this
 * file only moves values into the DOM. If anything here throws, the page keeps
 * the honest server-rendered fallback ("Opening hours") rather than a guess.
 */

import { business } from '../data/business.ts';
import { computeStatus, describeStatus, resolveNow } from '../lib/opening.ts';

const REFRESH_MS = 30_000;

function render(): void {
  const now = resolveNow(new Date(), business.hours.timeZone);
  if (!now) return;

  const status = describeStatus(computeStatus(business.hours.value, now), {
    verified: business.hours.verified,
  });

  for (const element of document.querySelectorAll<HTMLElement>('[data-open-status]')) {
    element.dataset.kind = status.kind;

    const headline = element.querySelector<HTMLElement>('[data-status-headline]');
    if (headline) headline.textContent = status.headline;

    const detail = element.querySelector<HTMLElement>('[data-status-detail]');
    if (detail) detail.textContent = status.detail;
  }

  // A row may cover several days (the grouped "Monday – Friday" line), so the
  // attribute holds a space-separated list.
  for (const row of document.querySelectorAll<HTMLElement>('[data-day]')) {
    const days = row.dataset.day?.split(' ') ?? [];
    row.toggleAttribute('data-today', days.includes(now.day));
  }
}

function start(): void {
  render();
  // Re-check periodically so a page left open still shows the right status,
  // and again when the visitor returns to the tab.
  window.setInterval(render, REFRESH_MS);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) render();
  });
}

start();
