import { getSiteUrl } from '@/data/routes.js';

export function GET() {
  const site = getSiteUrl();
  const body = `User-agent: *
Allow: /

Sitemap: ${site}/sitemap.xml
# AI agent index (llmstxt.org v2.1): ${site}/llms.txt
# Full Markdown context: ${site}/llms-full.txt
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
