import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { MsoLandpageAnchor } from '@/components/mso-landpage-anchor';
import { canonicalUrl, isIndexable, resolvePublicSite } from '@/lib/public-host';

const whatsappUrl = 'https://wa.me/5581993031302';
const phoneUrl = 'tel:+5581993031302';
const phoneLabel = '(81) 99303-1302';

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

function ContactLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'contact-links contact-links--compact' : 'contact-links'}>
      <a className="button button--primary" href={whatsappUrl} target="_blank" rel="noreferrer">
        Fale com a MSO pelo WhatsApp
        <span className="button__arrow" aria-hidden="true">↗</span>
      </a>
      <a className="phone-link" href={phoneUrl}>
        <span className="phone-link__label">ou ligue</span> {phoneLabel}
      </a>
    </div>
  );
}

function CompanyLandingPage() {
  return (
    <div className="site-shell">
      <MsoLandpageAnchor className="skip-link" href="#conteudo">Pular para o conteúdo</MsoLandpageAnchor>

      <header className="site-header">
        <div className="site-header__inner">
          <MsoLandpageAnchor className="wordmark" href="#inicio" ariaLabel="Meu Sistema Online — início">
            <span>Meu Sistema Online</span>
          </MsoLandpageAnchor>
          <nav className="main-nav" aria-label="Navegação principal">
            <MsoLandpageAnchor href="#como-funciona">Como funciona</MsoLandpageAnchor>
            <MsoLandpageAnchor href="#proposito">Nosso propósito</MsoLandpageAnchor>
            <MsoLandpageAnchor className="main-nav__contact" href="#contato">Contato</MsoLandpageAnchor>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero section-wrap" id="inicio" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="location-line"><span aria-hidden="true" /> Moreno e cidades vizinhas</p>
            <h1 id="hero-title">Software pensado para quem faz o negócio acontecer.</h1>
            <p className="hero__description">
              A MSO cria softwares de baixo custo e adaptados à rotina de microempresas e profissionais autônomos,
              com atendimento próximo e humanizado.
            </p>
            <ContactLinks />
            <p className="hero__note">Tecnologia com conversa direta, desde a primeira ideia.</p>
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
            <span className="hero-art__spark hero-art__spark--one" />
            <span className="hero-art__spark hero-art__spark--two" />
            <span className="hero-art__spark hero-art__spark--three" />
          </div>
          <MsoLandpageAnchor className="scroll-cue" href="#como-funciona">
            <span>Conheça nosso jeito de criar</span>
            <span className="scroll-cue__line" aria-hidden="true" />
          </MsoLandpageAnchor>
        </section>

        <section className="process section-wrap" aria-labelledby="como-funciona">
          <div className="section-intro">
            <p className="section-kicker">Uma parceria próxima</p>
            <h2 id="como-funciona">A solução começa entendendo a sua rotina.</h2>
            <p>
              Cada negócio tem seu jeito de trabalhar. A tecnologia precisa partir dessa realidade e ajudar onde faz diferença.
            </p>
          </div>

          <div className="process__body">
            <svg className="process__connector" viewBox="0 0 24 500" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M12 0V500" pathLength="1" />
            </svg>
            <ol className="steps">
              <li className="step">
                <span className="step__number">01</span>
                <div>
                  <h3>Começamos pela necessidade</h3>
                  <p>Conversamos sobre o trabalho do dia a dia e entendemos o que uma ferramenta pode facilitar.</p>
                </div>
                <span className="step__symbol step__symbol--coral" aria-hidden="true">↗</span>
              </li>
              <li className="step">
                <span className="step__number">02</span>
                <div>
                  <h3>Criamos uma solução adequada</h3>
                  <p>Desenvolvemos software com propósito claro, pensado para a realidade de quem vai usar.</p>
                </div>
                <span className="step__symbol step__symbol--gold" aria-hidden="true">＋</span>
              </li>
              <li className="step">
                <span className="step__number">03</span>
                <div>
                  <h3>Adaptamos quando faz sentido</h3>
                  <p>Se outro negócio tem uma necessidade parecida, podemos aproveitar uma base e ajustá-la ao seu contexto.</p>
                </div>
                <span className="step__symbol step__symbol--coral" aria-hidden="true">◎</span>
              </li>
            </ol>
          </div>
        </section>

        <section className="intelligence section-wrap" aria-labelledby="intelligence-title">
          <div className="intelligence__visual" aria-hidden="true">
            <span className="intelligence__ring intelligence__ring--one" />
            <span className="intelligence__ring intelligence__ring--two" />
            <span className="intelligence__center" />
            <span className="intelligence__dot intelligence__dot--one" />
            <span className="intelligence__dot intelligence__dot--two" />
            <span className="intelligence__dot intelligence__dot--three" />
          </div>
          <div className="intelligence__copy">
            <p className="section-kicker">Inteligência com propósito</p>
            <h2 id="intelligence-title">Tecnologia boa entende as pessoas que a usam.</h2>
            <p>
              Software inteligente começa com uma solução bem pensada e adaptada ao negócio. Recursos de inteligência artificial
              entram quando fazem sentido e estão disponíveis no produto.
            </p>
          </div>
        </section>

        <section className="purpose section-wrap" aria-labelledby="proposito">
          <div className="purpose__mark" aria-hidden="true">“</div>
          <p className="section-kicker">O que nos move</p>
          <h2 id="proposito">Criar ferramentas que facilitem a rotina e ajudem os negócios a buscar mais rentabilidade e qualidade de vida.</h2>
          <p className="purpose__note">Um propósito para construir tecnologia que esteja a serviço de quem empreende.</p>
        </section>

        <section className="contact section-wrap" aria-labelledby="contato">
          <div className="contact__copy">
            <p className="section-kicker">Perto para conversar</p>
            <h2 id="contato">Tem uma necessidade no seu negócio?</h2>
            <p>Conte para a MSO. Vamos conversar sobre uma solução possível para a sua rotina.</p>
          </div>
          <ContactLinks compact />
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <MsoLandpageAnchor className="wordmark wordmark--footer" href="#inicio">
          <span>Meu Sistema Online</span>
        </MsoLandpageAnchor>
        <span>Moreno e cidades vizinhas</span>
        <a href={phoneUrl}>{phoneLabel}</a>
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
