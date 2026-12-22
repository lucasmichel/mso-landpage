# Sistema visual — mso-landpage

## Direção atual da landing institucional

A landing institucional usa a **Variação A — Sunset & Electric Coral** como direção visual escolhida para esta página. A escolha combina uma base escura tecnológica com acentos quentes que apoiam a proposta de proximidade e atendimento humano. Isso não formaliza, por si só, uma identidade corporativa global para todos os produtos MSO.

Os valores primitivos foram adaptados da proposta em `docs/paleta_cores/design.md_varia_o_a_sunset_electric_coral.md` para os componentes existentes e para CSS nativo. A proposta original também sugere Tailwind, mas este checkout não usa Tailwind.

## Tokens CSS

Os tokens são definidos em `app/globals.css` como custom properties:

| Token | Valor | Uso |
|---|---|---|
| `--color-canvas` | `#0E0B16` | Fundo principal |
| `--color-deep` | `#0F0C15` | Fundo de elementos de foco e contraste |
| `--color-surface` | `#1D1624` | Superfície de conteúdo |
| `--color-surface-raised` | `#2E2538` | Superfície elevada, quando necessária |
| `--color-text` | `#FFFFFF` | Texto principal |
| `--color-text-secondary` | `#CBD5E1` | Texto de apoio |
| `--color-text-muted` | `#94A3B8` | Texto auxiliar menor |
| `--color-border` | `#475569` | Contornos visíveis |
| `--color-accent` | `#FF5E3A` | Ação principal, links e ênfase |
| `--color-accent-hover` | `#FF7657` | Hover da ação principal |
| `--color-accent-warm` | `#FF9900` | Destaques e anel de foco |
| `--color-accent-foreground` | `#0F0C15` | Texto sobre a ação coral |

## Contraste usado

Razões calculadas pela fórmula de contraste WCAG para as combinações utilizadas nesta página; os valores abaixo são arredondados a duas casas. AA exige 4.5:1 para texto normal e 3:1 para texto grande.

| Combinação | Razão | Uso |
|---|---:|---|
| `#FFFFFF` sobre `#0E0B16` | 19.48:1 | Títulos e texto principal |
| `#CBD5E1` sobre `#0E0B16` | 13.12:1 | Texto de apoio |
| `#94A3B8` sobre `#0E0B16` | 7.60:1 | Texto auxiliar |
| `#FF5E3A` sobre `#0E0B16` | 6.41:1 | Links/ênfase coral |
| `#FF5E3A` sobre `#1D1624` | 5.80:1 | Ênfase coral em superfície |
| `#0F0C15` sobre `#FF5E3A` | 6.38:1 | Texto do CTA principal |
| `#FFFFFF` sobre `#FF5E3A` | 3.04:1 | Não usar para texto normal no CTA |
| `#FF9900` sobre `#0E0B16` | 9.10:1 | Destaques e foco |

`#64748B` não é usado como texto normal. A proposta de paleta lista alguns pares de contraste como estimativas; esses valores foram recalculados para os usos reais desta landing page. O anel de foco usa offset para permanecer separado do preenchimento coral do CTA.

## Composição e movimento

- Tipografia de sistema, sem download de fontes. Uma hierarquia clara, texto em português brasileiro e conteúdo centrado em negócios locais.
- Wordmark do cabeçalho “MeuSistemaOnline”: “Meu” em peso regular, “Sistema” em negrito e “Online” em coral, com traço coral inferior. O nome acessível permanece “Meu Sistema Online”; esse tratamento é específico da landing institucional.
- Cabeçalho de largura total fixo no topo durante a rolagem, com links âncora para seções reais e espaço de rolagem para que os títulos não fiquem sob o menu.
- A arte do hero e os elementos de apoio são vetores abstratos em CSS/SVG, sem representar telas, métricas ou funcionalidades de produtos.
- Entrada escalonada do texto do hero, flutuação leve da arte circular e revelação progressiva das seções, títulos, etapas, conteúdo e contato conforme entram na área visível. Uma linha acompanha a sequência real de etapas. Os títulos usados como destino do menu mantêm a posição estável e aparecem abaixo do cabeçalho fixo; a rolagem continua nativa, sem pinning ou scroll-snap.
- `prefers-reduced-motion` mantém o conteúdo estático e visível. As revelações usam CSS scroll-driven animations sem JavaScript; navegadores sem suporte exibem o conteúdo completo e legível, junto dos vetores estáticos.
- Layouts de desktop e celular ajustam a composição sem ocultar conteúdo essencial.

## Evolução

Manter este arquivo alinhado com as decisões aprovadas e com os tokens efetivamente usados. Uma mudança para outra paleta exige revisar os componentes, pares de contraste, estados de interação e preferência de movimento.
