/**
 * Focus tips (FocusTip.astro): hover and keyboard focus open them in CSS; this adds click or tap to
 * pin one open (for touch screens), and closes it on Escape or a click anywhere else.
 */
export function initFocusTips(): void {
  const tips = [...document.querySelectorAll<HTMLElement>('[data-focus-tip]')];
  if (!tips.length) return;
  const btnOf = (tip: HTMLElement): HTMLButtonElement | null => tip.querySelector('.focus-tip__btn');
  const set = (tip: HTMLElement, open: boolean): void => {
    tip.classList.toggle('is-open', open);
    btnOf(tip)?.setAttribute('aria-expanded', String(open));
  };
  const closeAll = (except?: HTMLElement): void => tips.forEach((t) => { if (t !== except) set(t, false); });

  for (const tip of tips) {
    btnOf(tip)?.addEventListener('click', () => {
      const open = !tip.classList.contains('is-open');
      closeAll(tip);
      set(tip, open);
    });
  }
  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element) || !e.target.closest('[data-focus-tip]')) closeAll();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = tips.find((t) => t.classList.contains('is-open') || t.contains(document.activeElement));
    if (!open) return;
    set(open, false);
    btnOf(open)?.blur();
  });
}
