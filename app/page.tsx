import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { canonicalUrl, isIndexable, resolvePublicSite } from '@/lib/public-host';

async function currentSite() {
  return resolvePublicSite((await headers()).get('host'));
}

export async function generateMetadata(): Promise<Metadata> {
  const site = await currentSite();
  if (!site) {
    return { title: 'Página indisponível', robots: { index: false, follow: false } };
  }

  if (site.kind === 'tenant') {
    return { title: site.title, robots: { index: false, follow: false } };
  }

  const indexable = isIndexable(site);
  return {
    title: site.title,
    description: site.description,
    alternates: { canonical: canonicalUrl(site) },
    robots: { index: indexable, follow: indexable },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      url: canonicalUrl(site),
      siteName: 'Meu Sistema Online',
      title: site.title,
      description: site.description,
    },
    twitter: {
      card: 'summary',
      title: site.title,
      description: site.description,
    },
  };
}

export default async function HomePage() {
  const site = await currentSite();
  if (!site || site.kind === 'tenant') notFound();

  const isCompany = site.kind === 'company';

  return (
    <main>
      <section className="notice" aria-labelledby="page-title">
        <p className="eyebrow">{isCompany ? 'Meu Sistema Online' : 'Produto Automóvel'}</p>
        <h1 id="page-title">{isCompany ? 'Página institucional em preparação' : 'Apresentação do produto em preparação'}</h1>
        <p className="description">
          Este endereço está reservado para conteúdo público aprovado. A página não está pronta para divulgação ou indexação.
        </p>
      </section>
    </main>
  );
}
