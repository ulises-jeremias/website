import { expect, test } from '@playwright/test';

const routes = [
  '/',
  '/about/',
  '/agentic/',
  '/agent-toolkit/',
  '/agentic-workstation/',
  '/blog/',
  '/community/',
  '/create-awesome/',
  '/dotfiles/',
  '/open-source/',
  '/agentic-harness/',
  '/hornero-os/',
  '/projects/',
  '/sponsor/',
  '/v/',
  '/404.html',
  '/es/',
  '/es/about/',
  '/es/agentic/',
  '/es/agent-toolkit/',
  '/es/agentic-workstation/',
  '/es/blog/',
  '/es/community/',
  '/es/create-awesome/',
  '/es/dotfiles/',
  '/es/open-source/',
  '/es/agentic-harness/',
  '/es/hornero-os/',
  '/es/projects/',
  '/es/sponsor/',
  '/es/v/',
] as const;

test.describe('WCAG 1.4.10 reflow', () => {
  for (const viewport of [
    { label: '320px', width: 320 },
    { label: '360px', width: 360 },
    { label: '390px', width: 390 },
    { label: '200%-equivalent 640px', width: 640 },
  ]) {
    for (const route of routes) {
      test(`${route} does not scroll horizontally at ${viewport.label}`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.setViewportSize({ width: viewport.width, height: 800 });
        await page.goto(route);

        const overflow = await page.evaluate(() => {
          const doc = document.documentElement;
          const viewport = doc.clientWidth;
          const offenders = [...document.querySelectorAll<HTMLElement>('*')]
            .filter((element) => {
              const style = getComputedStyle(element);
              const rect = element.getBoundingClientRect();
              let parent = element.parentElement;
              let hasScrollableAncestor = false;
              while (parent && parent !== document.body) {
                const parentStyle = getComputedStyle(parent);
                if (parentStyle.overflowX === 'auto' || parentStyle.overflowX === 'scroll') {
                  hasScrollableAncestor = true;
                  break;
                }
                parent = parent.parentElement;
              }
              return (
                !hasScrollableAncestor &&
                style.display !== 'none' &&
                style.visibility !== 'hidden' &&
                rect.width > 0 &&
                rect.height > 0 &&
                (rect.left < -1 || rect.right > viewport + 1)
              );
            })
            .slice(0, 10)
            .map((element) => {
              const rect = element.getBoundingClientRect();
              return {
                tag: element.tagName.toLowerCase(),
                className: element.className,
                left: Math.round(rect.left),
                right: Math.round(rect.right),
                width: Math.round(rect.width),
                text: (element.textContent ?? '').trim().slice(0, 48),
                ancestors: (() => {
                  const values: Array<{ tag: string; className: string; overflowX: string }> = [];
                  let parent = element.parentElement;
                  while (parent && values.length < 4) {
                    values.push({
                      tag: parent.tagName.toLowerCase(),
                      className: parent.className,
                      overflowX: getComputedStyle(parent).overflowX,
                    });
                    parent = parent.parentElement;
                  }
                  return values;
                })(),
              };
            });
          return offenders;
        });
        expect(overflow, `${route} has visible horizontal overflow at ${viewport.label}`).toEqual([]);
      });
    }
  }
});
