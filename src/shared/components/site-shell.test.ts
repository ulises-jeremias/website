import { describe, expect, it } from 'vitest';
import { access, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const componentsDirectory = dirname(fileURLToPath(import.meta.url));
const sourceDirectory = resolve(componentsDirectory, '../..');

async function readSource(path: string): Promise<string> {
  return readFile(resolve(sourceDirectory, path), 'utf8');
}

describe('global site shell', () => {
  it('renders the homepage through the same SectionLayout shell as every world', async () => {
    const [homepage, homeEs, homeView] = await Promise.all([
      readSource('pages/index.astro'),
      readSource('pages/es/index.astro'),
      readSource('features/home/components/HomePageView.astro'),
    ]);

    expect(homepage).toMatch(/HomePageView/);
    expect(homeEs).toMatch(/HomePageView/);
    expect(homeView).toMatch(
      /import SectionLayout from ['"]\.\.\/\.\.\/\.\.\/layouts\/SectionLayout\.astro['"]|SectionLayout/,
    );
    expect(homepage).not.toMatch(/import (?:Header|Footer) from/);
    expect(homeView).toContain('<SectionLayout');
  });

  it('derives desktop and mobile navigation from one canonical projection with language switchers', async () => {
    const [header, mobile] = await Promise.all([
      readSource('shared/components/SiteHeader.astro'),
      readSource('shared/components/MobileNav.astro'),
    ]);

    expect(header).toContain('getPrimaryNavigation');
    expect(header).toContain('<MobileNav');
    expect(header).toContain('<DigitalNestMark');
    expect(header).toContain('site-header__lang');
    expect(header).toContain('hreflang={alternate.locale}');
    expect(mobile).not.toContain("from '@/data/project-worlds");
    expect(mobile).toContain('PrimaryNavigationItem[]');
    expect(mobile).toContain('hreflang={alternate.locale}');
    expect(header).toContain('data-compact-navigation');
    expect(mobile).toContain('id="site-navigation-drawer"');
    expect(mobile).not.toContain('<aside');
    expect(mobile).toContain("element.setAttribute('inert', '')");
    expect(mobile).toContain("element.setAttribute('aria-hidden', 'true')");
    expect(mobile).toContain("element.removeAttribute('inert')");
    expect(mobile).toContain("element.removeAttribute('aria-hidden')");
  });

  it('exports ProjectStatusBadge and ProjectEchoCard with audit statuses and aesthetic echo support', async () => {
    const [badge, echoCard] = await Promise.all([
      readSource('shared/components/ProjectStatusBadge.astro'),
      readSource('shared/components/ProjectEchoCard.astro'),
    ]);

    expect(badge).toContain('getStatusLabel');
    expect(badge).toContain('project-status-badge');
    expect(echoCard).toContain('data-project-aesthetic={aestheticId}');
    expect(echoCard).toContain('<ProjectStatusBadge');
  });

  it('sources footer routes and contact links from canonical data', async () => {
    const footer = await readSource('shared/components/SiteFooter.astro');

    expect(footer).toContain('getFooterRouteGroups');
    expect(footer).toContain("from '@/data/profile");
    expect(footer).not.toMatch(/mailto:[\w.+-]+@[\w.-]+/);
    expect(footer).not.toContain('Astro 7');
  });

  it('uses original SVG identity instead of emoji shell icons', async () => {
    const shell = (
      await Promise.all([
        readSource('shared/components/SiteHeader.astro'),
        readSource('shared/components/MobileNav.astro'),
        readSource('shared/components/SiteFooter.astro'),
      ])
    ).join('\n');

    expect(shell).not.toMatch(/[⬢☰✕🐦]/u);
    expect(shell).toContain('<svg');
  });

  it('keeps decorative and informative interface icon modes explicit', async () => {
    const icon = await readSource('shared/components/Icon.astro');

    expect(icon).toMatch(/size\?: 16 \| 20 \| 24/);
    expect(icon).toContain("aria-hidden={decorative ? 'true' : undefined}");
    expect(icon).toContain("role={label ? 'img' : undefined}");
    expect(icon).toContain('aria-labelledby={label ? id : undefined}');
    expect(icon).toContain('<title id={id}>{label}</title>');
    expect(icon).toContain('focusable="false"');
  });

  it('removes the superseded homepage-only header and footer components', async () => {
    await expect(access(resolve(componentsDirectory, 'Header.astro'))).rejects.toThrow();
    await expect(access(resolve(componentsDirectory, 'Footer.astro'))).rejects.toThrow();
  });
});
