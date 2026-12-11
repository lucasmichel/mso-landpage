# Sistema visual — mso-landpage

Este documento registra os estilos observados no placeholder atual e orienta sua evolução. Não representa aprovação de identidade de marca nem conteúdo comercial.

## Estado observado

- Fundo claro `#f8fafc`, texto principal `#16202a` e fonte Arial/Helvetica.
- Cartão branco com borda `#dbe3ea`, raio de `1rem` e sombra discreta.
- Texto auxiliar `#4c5a66`; destaque `#426b78`.
- Título fluido via `clamp`, corpo com entrelinha confortável.
- Layout centralizado, largura máxima do cartão de `42rem` e padding responsivo.

Esses valores vêm de `app/globals.css` e são valores do placeholder, não uma decisão final de branding.

## Tokens CSS de referência

Ao implementar uma página aprovada, consolidar cores e medidas como custom properties em `:root` e consumir os tokens nos componentes. Manter contraste suficiente nos estados reais, inclusive sobre mídia.

| Token | Valor observado | Uso |
|---|---|---|
| `--color-page` | `#f8fafc` | Fundo da página |
| `--color-surface` | `#ffffff` | Superfícies de conteúdo |
| `--color-text` | `#16202a` | Texto principal |
| `--color-text-muted` | `#4c5a66` | Texto auxiliar |
| `--color-accent` | `#426b78` | Ênfase atual; validar como cor de marca antes de consolidar |
| `--color-border` | `#dbe3ea` | Bordas sutis |
| `--radius-card` | `1rem` | Cartões |
| `--content-width` | `42rem` | Largura do cartão do placeholder |

## Regras de composição

- Definir uma hierarquia clara: uma mensagem principal por página, subtítulo explicativo e ação somente quando houver destino funcional aprovado.
- Usar escala tipográfica responsiva, limitar o comprimento de linha e manter espaçamento consistente entre seções.
- O visual deve servir ao conteúdo e à identidade MSO aprovada; não presumir que “glassmorphism”, gradientes ou efeitos de scroll sejam a marca.
- Evitar texto dentro de imagens, superfícies translúcidas sobre fundos sem contraste testado, movimento decorativo contínuo e fontes remotas sem necessidade.
- Tratar layouts desktop e celular como estados planejados. Não esconder conteúdo essencial em breakpoints estreitos.

## Estados e acessibilidade

- Estados de foco visíveis e coerentes com o acento; hover não pode ser o único sinal de interação.
- Cores não são o único meio de comunicar estado. Links, botões e campos precisam de nome e propósito claros.
- Respeitar `prefers-reduced-motion`; fornecer alternativa sem animação e não atrelar leitura ou navegação ao scroll.
- Garantir leitura em zoom, ordem lógica do DOM, landmarks e headings sem saltos indevidos.

## Evolução

Atualizar este arquivo quando decisões visuais forem aprovadas. Registrar valores, papéis, estados e exemplos de uso. Distinguir decisões confirmadas de propostas; não inferir marca a partir de referências externas.
