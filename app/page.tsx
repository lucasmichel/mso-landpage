import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { LandingEffects } from '@/components/landing-effects';
import { AudienceArt, ServiceIcon, WorkflowArt } from '@/components/section-art';
import { MsoLandpageAnchor } from '@/components/mso-landpage-anchor';
import { canonicalUrl, isHomologation, isIndexable, resolvePublicSite } from '@/lib/public-host';

const whatsappUrl = 'https://wa.me/5581993031302';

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
  const canonical = isHomologation() ? undefined : canonicalUrl(site);
  return {
    title: site.title,
    description: site.description,
    ...(canonical ? { alternates: { canonical } } : {}),
    robots: { index: indexable, follow: indexable },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      ...(canonical ? { url: canonical } : {}),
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

function CompanyLandingPage() {
  return (
    <div className="site-shell">
      <LandingEffects />
      <MsoLandpageAnchor className="skip-link" href="#conteudo">Pular para o conteúdo</MsoLandpageAnchor>

      {isHomologation() && (
        <p className="homologation-banner">Ambiente de homologação — página em teste, não é o site oficial</p>
      )}

      <header className="site-header">
        <div className="site-header__inner">
          <MsoLandpageAnchor className="wordmark" href="#inicio" ariaLabel="Meu Sistema Online — início">
            <span className="wordmark__text" aria-hidden="true">
              <span>Meu</span><span className="wordmark__system">Sistema</span><span className="wordmark__online">Online</span>
            </span>
          </MsoLandpageAnchor>
          <nav className="main-nav" aria-label="Navegação principal">
            <MsoLandpageAnchor href="#servicos">Serviços</MsoLandpageAnchor>
            <MsoLandpageAnchor href="#como-funciona">Como funciona</MsoLandpageAnchor>
            <MsoLandpageAnchor href="#para-quem">Para quem</MsoLandpageAnchor>
          </nav>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section className="hero section-wrap" id="inicio" tabIndex={-1} aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="location-line"><span aria-hidden="true" /> Tecnologia para pequenos negócios</p>
            <h1 id="hero-title">Sistema sob medida, automações, sites e apps.</h1>
            <p className="hero__description">Tudo para atender às suas necessidades.</p>
            <div className="contact-links">
              <a className="button button--primary" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Fale com a gente! Pelo WhatsApp">
                Fale com a gente!
                <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.2-4.3a8.5 8.5 0 1 1 15.8-4.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M9 7.5c-.6 0-1.4.7-1.4 1.8 0 2.7 4.2 6.8 6.8 6.8 1 0 1.9-.7 1.9-1.5 0-.3-.1-.5-.5-.7l-1.8-.9c-.4-.2-.6-.1-.8.2l-.6.7a7.4 7.4 0 0 1-3-3l.6-.7c.2-.2.3-.4.1-.8l-.8-1.7c-.1-.2-.3-.2-.5-.2Z" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-art__glow" />
            <div className="hero-art__orbit hero-art__orbit--outer" />
            <div className="hero-art__orbit hero-art__orbit--middle" />
            <div className="hero-art__orbit hero-art__orbit--inner" />
            <svg className="hero-art__drawing" viewBox="0 0 520 520" fill="none" focusable="false">
              <defs>
                <linearGradient id="hero-flow" x1="94" y1="380" x2="414" y2="136" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FF5E3A" />
                  <stop offset="1" stopColor="#FF9900" />
                </linearGradient>
                <radialGradient id="hero-core" cx="0" cy="0" r="1" gradientTransform="translate(260 258) rotate(90) scale(168)" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FF5E3A" stopOpacity=".26" />
                  <stop offset="1" stopColor="#FF5E3A" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="260" cy="258" r="168" fill="url(#hero-core)" />
              <path className="hero-art__route" d="M91 338C145 338 153 208 222 208C292 208 287 314 355 314C398 314 406 235 430 189" pathLength={1} stroke="url(#hero-flow)" strokeWidth="2" strokeLinecap="round" />
              <path d="M92 338H133M387 258L430 189" stroke="#CBD5E1" strokeOpacity=".28" strokeWidth="1" strokeDasharray="3 8" />
              <circle cx="91" cy="338" r="7" fill="#FF5E3A" />
              <circle cx="222" cy="208" r="5" fill="#FF9900" />
              <circle cx="355" cy="314" r="6" fill="#FF7657" />
              <circle cx="430" cy="189" r="8" fill="#FF9900" />
              <circle cx="260" cy="258" r="52" stroke="#CBD5E1" strokeOpacity=".2" />
              <circle cx="260" cy="258" r="35" stroke="#FF5E3A" strokeOpacity=".5" />
              <circle cx="260" cy="258" r="7" fill="#FFF1EE" />
            </svg>
            <span className="hero-art__planet" />
            <span className="hero-art__satellite hero-art__satellite--outer" />
            <span className="hero-art__satellite hero-art__satellite--inner" />
          </div>
        </section>

        <div className="section-grid">
          <section className="process section-wrap" id="servicos" tabIndex={-1} aria-labelledby="servicos-title">
            <div className="section-intro">
              <h2 id="servicos-title">Serviços</h2>
            </div>

            <ul className="steps" role="list">
              <li className="step">
                <ServiceIcon service="systems" />
                <div>
                  <h3>Sistemas sob medida</h3>
                  <p>Software adaptado à rotina do seu negócio.</p>
                </div>
              </li>
              <li className="step">
                <ServiceIcon service="automation" />
                <div>
                  <h3>Automação</h3>
                  <p>Não fique preso a tarefas repetitivas do dia a dia.</p>
                </div>
              </li>
              <li className="step">
                <ServiceIcon service="sites" />
                <div>
                  <h3>Sites</h3>
                  <p>Páginas para apresentar seu negócio.</p>
                </div>
              </li>
              <li className="step">
                <ServiceIcon service="apps" />
                <div>
                  <h3>Apps</h3>
                  <p>Aplicativos para usar no celular.</p>
                </div>
              </li>
            </ul>
          </section>

          <section className="feature section-wrap" id="como-funciona" tabIndex={-1} aria-labelledby="workflow-title">
            <div className="section-intro">
              <h2 id="workflow-title">Como funciona</h2>
              <p>
                Combinamos experiência técnica e inteligência artificial para analisar, entender e propor soluções para sua demanda.
                Usamos ferramentas modernas para agilizar o desenvolvimento e criar um software alinhado às necessidades do seu negócio.
              </p>
            </div>
            <WorkflowArt />
          </section>

          <section className="feature section-wrap" id="para-quem" tabIndex={-1} aria-labelledby="para-quem-title">
            <div className="section-intro">
              <h2 id="para-quem-title">Para quem quer simplificar o dia a dia.</h2>
              <p>
                Para clínicas, farmácias, comércios, microempresas e profissionais autônomos.
              </p>
              <ul>
                <li><strong>Clínicas:</strong> conciliar agenda, prontuários e relatórios mensais.</li>
                <li><strong>Farmácias:</strong> acompanhar o estoque sem depender de várias planilhas.</li>
                <li><strong>Comércios:</strong> organizar o atendimento e os pedidos que chegam pelo WhatsApp.</li>
              </ul>
            </div>
            <AudienceArt />
          </section>
        </div>
      </main>

      <footer className="site-footer section-wrap">
        <MsoLandpageAnchor className="wordmark wordmark--footer" href="#inicio">
          <span>Meu Sistema Online</span>
        </MsoLandpageAnchor>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">Contato pelo WhatsApp</a>
      </footer>
    </div>
  );
}

function ProductPlaceholder() {
  return (
    <main className="product-placeholder">
      <section className="product-placeholder__card" aria-labelledby="product-title">
        <p className="section-kicker">Produto Automóvel</p>
        <h1 id="product-title">Apresentação do produto em preparação</h1>
        <p>Este endereço está reservado para conteúdo público aprovado. A página não está pronta para divulgação ou indexação.</p>
      </section>
    </main>
  );
}

export default async function HomePage() {
  const site = await currentSite();
  if (!site || site.kind === 'tenant') notFound();

  return site.kind === 'company' ? <CompanyLandingPage /> : <ProductPlaceholder />;
}
