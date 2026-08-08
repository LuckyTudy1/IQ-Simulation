/**
 * Mobile navigation and the sticky-header rule.
 *
 * The menu is a plain <nav> toggled by a real <button>, so the browser gives
 * us keyboard behaviour and screen-reader semantics for free. This file adds
 * only the three things native HTML does not: closing on Escape, closing after
 * a link is followed, and returning focus to the button.
 */

const DESKTOP_QUERY = '(min-width: 60.0625rem)';

const header = document.querySelector<HTMLElement>('[data-header]');
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const nav = document.querySelector<HTMLElement>('#site-nav');

function setMenu(open: boolean): void {
  if (!toggle || !nav) return;

  nav.toggleAttribute('data-open', open);
  toggle.setAttribute('aria-expanded', String(open));

  const openIcon = toggle.querySelector<HTMLElement>('[data-menu-icon="open"]');
  const closeIcon = toggle.querySelector<HTMLElement>('[data-menu-icon="close"]');
  openIcon?.toggleAttribute('hidden', open);
  closeIcon?.toggleAttribute('hidden', !open);
}

function isOpen(): boolean {
  return nav?.hasAttribute('data-open') ?? false;
}

if (toggle && nav) {
  toggle.addEventListener('click', () => setMenu(!isOpen()));

  // Following an in-page link should reveal the section, not leave the menu
  // covering it.
  nav.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Resizing past the breakpoint reveals the desktop nav; leaving the mobile
  // state behind would strand the toggle in an "expanded" state.
  const desktop = window.matchMedia(DESKTOP_QUERY);
  desktop.addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });
}

if (header) {
  // A sentinel immediately above the header is cheaper and smoother than a
  // scroll listener, and it scrolls out of view at exactly the moment the
  // header sticks. The negative margin keeps it out of the layout.
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'height:1px;margin-bottom:-1px;';
  header.parentElement?.insertBefore(sentinel, header);

  new IntersectionObserver(
    ([entry]) => {
      header.toggleAttribute('data-stuck', !entry?.isIntersecting);
    },
    { threshold: 0 },
  ).observe(sentinel);
}
