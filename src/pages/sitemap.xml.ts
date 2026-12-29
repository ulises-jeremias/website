import { getCollection } from 'astro:content';
import { getCanonicalUrl, getFooterRoutes, getSiteUrl } from '@/data/routes.js';

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (character) => {
    const entities: Record<string, string> = {
      '<': '&lt;',
      '>': '&gt;',
      '&': '&amp;',
      "'": '&apos;',
      '"': '&quot;',
    };
    return entities[character] ?? character;
  });
}

function blogPath(id: string, lang: 'en' | 'es' = 'en'): string {
  const encoded = id
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return lang === 'es' ? `/es/blog/${encoded}` : `/blog/${encoded}`;
}

function resourcePath(id: string, lang: 'en' | 'es' = 'en'): string {
  const encoded = id
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return lang === 'es' ? `/es/resources/${encoded}` : `/resources/${encoded}`;
}

export async function GET() {
  const site = getSiteUrl();
  const routes = Array.from(
    new Set(
      [...getFooterRoutes('en'), ...getFooterRoutes('es')]
        .map((route) => route.path)
        .filter((path) => !path.includes('[')),
    ),
  );

  let blogEntries: Array<{ loc: string; lastmod: string }> = [];
  let hasEnPosts = false;
  let hasEsPosts = false;
  try {
    const posts = await getCollection('blog');
    const published = posts.filter((post) => !post.data.draft);
    hasEnPosts = published.some((post) => (post.data.lang ?? 'en') === 'en');
    hasEsPosts = published.some((post) => post.data.lang === 'es');
    blogEntries = published.map((post) => ({
      loc: getCanonicalUrl(blogPath(post.id, post.data.lang === 'es' ? 'es' : 'en'), site),
      lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
    }));
  } catch {
    blogEntries = [];
    hasEnPosts = false;
    hasEsPosts = false;
  }

  let resourceEntries: Array<{ loc: string; lastmod: string }> = [];
  try {
    const resources = await getCollection('resources');
    const publishedResources = resources.filter(
      (entry) => !entry.data.draft && typeof entry.data.lastVerified === 'string',
    );
    resourceEntries = publishedResources.flatMap((entry) => {
      const lastmod = new Date(`${entry.data.lastVerified}T00:00:00.000Z`).toISOString();
      return [
        {
          loc: getCanonicalUrl(resourcePath(entry.id, 'en'), site),
          lastmod,
        },
        {
          loc: getCanonicalUrl(resourcePath(entry.id, 'es'), site),
          lastmod,
        },
      ];
    });
  } catch {
    resourceEntries = [];
  }

  // The empty Writing index is noindexed (#396) - exclude per-locale blog indexes
  // until published posts exist in that locale so search engines never see a noindexed sitemap URL.
  const sitemapRoutes = routes.filter((path) => {
    if (path === '/blog') return hasEnPosts;
    if (path === '/es/blog') return hasEsPosts;
    return true;
  });

  const dynamicEntries = [...blogEntries, ...resourceEntries];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes
  .map(
    (path) => `  <url>
    <loc>${escapeXml(getCanonicalUrl(path, site))}</loc>
  </url>`,
  )
  .concat(
    dynamicEntries.map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
  </url>`,
    ),
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
