import { getCollection } from 'astro:content';
import { getSiteUrl } from '@/data/routes.js';

type FeedItem = {
  title: string;
  description: string;
  link: string;
  pubDate: Date;
};

export async function GET() {
  const site = getSiteUrl();
  const feedItems: FeedItem[] = [];

  try {
    const blog = await getCollection('blog');
    for (const post of blog) {
      if (post.data.draft) continue;
      const prefix = post.data.lang === 'es' ? '/es/blog' : '/blog';
      feedItems.push({
        title: post.data.title,
        description: post.data.description,
        link: `${site}${prefix}/${post.id}/`,
        pubDate: post.data.pubDate,
      });
    }
  } catch {
    // Empty blog collection is valid.
  }

  try {
    const resources = await getCollection('resources');
    for (const resource of resources) {
      if (resource.data.draft) continue;
      feedItems.push({
        title: resource.data.title,
        description: resource.data.description,
        link: `${site}/resources/${resource.id}/`,
        pubDate: resource.data.pubDate,
      });
    }
  } catch {
    // Empty resources collection is valid.
  }

  feedItems.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  const items = feedItems
    .map(
      (item) => `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <description><![CDATA[${item.description}]]></description>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.link}</guid>
      <pubDate>${item.pubDate.toUTCString()}</pubDate>
    </item>`,
    )
    .join('');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Ulises Jeremias | Writing &amp; Free Technical Resources</title>
    <description>Field notes and standalone engineering blueprints on developer tooling, agent workflows, Linux workstations, and V systems</description>
    <link>${site}/resources</link>
    <language>en-us</language>${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
