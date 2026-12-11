import { headers } from 'next/headers';
import type { MetadataRoute } from 'next';
import { canonicalUrl, isIndexable, resolvePublicSite } from '@/lib/public-host';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = resolvePublicSite((await headers()).get('host'));
  if (!site || !isIndexable(site)) return [];

  return [{ url: canonicalUrl(site), priority: 1 }];
}
