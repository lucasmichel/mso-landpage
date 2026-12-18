export type PublicSite =
  | { kind: 'company'; hostname: string; title: string; description: string }
  | { kind: 'product'; hostname: string; title: string; description: string }
  | { kind: 'tenant'; hostname: string; slug: string; title: string; description: string };

function normalizeHost(value: string | null | undefined): string | null {
  const host = value?.split(',')[0]?.trim().toLowerCase().replace(/\.$/, '');
  if (!host || /[^a-z0-9.:-]/.test(host)) return null;

  // Request Host may include a development port. IPv6 literals are not public hosts here.
  return host.replace(/:\d+$/, '');
}

function validSingleLabel(label: string): boolean {
  return label.length <= 63 && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label);
}

export function resolvePublicSite(requestHost: string | null | undefined): PublicSite | null {
  const host = normalizeHost(requestHost);
  if (!host) return null;

  const baseDomain = (process.env.PUBLIC_BASE_DOMAIN || 'meusistemaonline.app.br')
    .trim()
    .toLowerCase()
    .replace(/\.$/, '');
  const productLabel = (process.env.PRODUCT_HOST_LABEL || 'automovel').trim().toLowerCase();
  if (!baseDomain || !validSingleLabel(productLabel)) return null;

  if (host === baseDomain) {
    return {
      kind: 'company',
      hostname: baseDomain,
      title: 'Sistemas sob medida | Meu Sistema Online',
      description: 'Sistemas sob medida, automações, sites e aplicativos para pequenos negócios.',
    };
  }

  const productHost = `${productLabel}.${baseDomain}`;
  if (host === productHost) {
    return {
      kind: 'product',
      hostname: productHost,
      title: 'Automóvel | Meu Sistema Online',
      description: 'A apresentação pública do produto ainda está em preparação.',
    };
  }

  const tenantSuffix = `.${productHost}`;
  if (host.endsWith(tenantSuffix)) {
    const slug = host.slice(0, -tenantSuffix.length);
    if (!validSingleLabel(slug) || slug === 'admin') return null;

    return {
      kind: 'tenant',
      hostname: host,
      slug,
      title: 'Página não publicada | Meu Sistema Online',
      description: 'Esta página pública ainda não foi publicada.',
    };
  }

  return null;
}

export function canonicalUrl(site: PublicSite): string {
  return `https://${site.hostname}/`;
}

export function isHomologation(): boolean {
  return process.env.LANDPAGE_ENV === 'homologacao';
}

export function isIndexable(site: PublicSite): boolean {
  return !isHomologation() && site.kind !== 'tenant' && process.env.LANDPAGE_INDEXABLE?.trim().toLowerCase() === 'true';
}
