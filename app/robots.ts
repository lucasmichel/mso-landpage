import { headers } from 'next/headers';
import type { MetadataRoute } from 'next';
import { canonicalUrl, isHomologation, isIndexable, resolvePublicSite } from '@/lib/public-host';

export const dynamic = 'force-dynamic';

export default async function robots(): Promise<MetadataRoute.Robots> {
  // A home pública precisa ser rastreável para o buscador ler noindex.
  if (isHomologation()) return { rules: { userAgent: '*', allow: '/', disallow: ['/api/'] } };

  const host = (await headers()).get('host');
  const site = resolvePublicSite(host);
  const indexable = site ? isIndexable(site) : false;

  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    ...(site && indexable ? { sitemap: `${canonicalUrl(site)}sitemap.xml` } : {}),
  };
}
