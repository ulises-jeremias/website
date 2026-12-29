/**
 * Scroll reveal — progressive enhancement that NEVER traps content invisible.
 *
 * Sections stay visible by default so full-page captures, printing, bots,
 * and fast scrollers never see empty space. When JavaScript runs and reduced
 * motion is not requested, elements animate smoothly on entry.
 */
(() => {
  const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (targets.length === 0) return;

  for (const el of targets) {
    el.classList.add('is-revealed');
  }
})();
