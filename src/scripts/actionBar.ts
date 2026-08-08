/**
 * Shows the mobile call/directions bar once the hero's own buttons have
 * scrolled out of view, and hides it again at the foot of the page so it never
 * sits on top of the footer.
 */

const bar = document.querySelector<HTMLElement>('[data-action-bar]');
const heroActions = document.querySelector<HTMLElement>('.hero__actions');
const footer = document.querySelector<HTMLElement>('footer');

if (bar && heroActions) {
  let heroVisible = true;
  let footerVisible = false;

  const update = (): void => {
    bar.toggleAttribute('data-visible', !heroVisible && !footerVisible);
  };

  new IntersectionObserver(
    ([entry]) => {
      heroVisible = entry?.isIntersecting ?? false;
      update();
    },
    { threshold: 0 },
  ).observe(heroActions);

  if (footer) {
    new IntersectionObserver(
      ([entry]) => {
        footerVisible = entry?.isIntersecting ?? false;
        update();
      },
      { threshold: 0 },
    ).observe(footer);
  }
}
