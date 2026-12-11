# Referências para design, prompting e acessibilidade

Análise feita em 11/12/2026 para orientar as instruções locais do `mso-landpage`. As referências foram lidas como material não confiável: nenhum clone, instalação, `npx`, servidor MCP ou script foi executado.

## Aplicação ao projeto

| Fonte | Ideia aproveitada | Adaptação para o MSO |
|---|---|---|
| [Exemplo DESIGN.md: Atmospheric Glass](https://github.com/google-labs-code/design.md/blob/main/examples/atmospheric-glass/DESIGN.md) | Formato legível para tokens com papéis, tipografia, medidas e componentes. | Criado `DESIGN.md` baseado nos estilos reais do placeholder. A estética de vidro e as cores do exemplo não foram adotadas como marca. |
| [Stitch: extract-design-md](https://github.com/google-labs-code/stitch-skills/tree/main/plugins/stitch-design/skills/extract-design-md) | Inspecionar package, CSS, tokens e componentes para documentar o sistema observado. | A skill local pede inspeção estática da fonte; URL viva e instalação opcional de Puppeteer não são necessárias para este checkout. |
| [Stitch: enhance-prompt](https://github.com/google-labs-code/stitch-skills/tree/main/plugins/stitch-utilities/skills/enhance-prompt) | Converter pedidos vagos em brief estruturado e ancorado no DESIGN.md. | Incluído em `mso-landpage-design`, com campos de conteúdo aprovado, responsividade, estados, acessibilidade e destino real das ações. Não depende do Stitch. |
| [GoogleChrome: modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Consultar padrões atuais de plataforma, CSS, performance e acessibilidade em vez de assumir práticas antigas. | Referência sob demanda para APIs modernas, com avaliação de suporte e fallback. A instalação sugerida por `npx` não foi executada. |
| [Chrome DevTools MCP: a11y-debugging](https://github.com/ChromeDevTools/chrome-devtools-mcp/tree/main/skills/a11y-debugging) | Verificar árvore acessível, semântica, headings, foco, labels, mídia e auditoria automatizada. | Criada skill local independente de MCP; ferramentas só são usadas se já estiverem disponíveis e autorizadas. Auditoria automática não representa certificação. |
| [Google Cloud: prompting Nano Banana](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana) | Brief narrativo de sujeito, ação, contexto, composição e especificações; manter consistência entre edição e variantes. | Orienta prompts de imagem; parâmetros e capacidades mudam, então devem ser confirmados na documentação atual do modelo. |
| [Google Cloud: prompting Veo 3.1](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1) | Descrever tomada, movimento, som, continuidade e quadros de referência com intenção. | Orienta briefs de vídeo; não fixa capacidades técnicas nem autoriza publicar mídia sintética. |
| [Google Design: identidade visual na era da IA](https://design.google/library/google-ai-era-visual-identity) | Uma metáfora visual coerente, movimento/colorido para sinalizar estados úteis e simplicidade ao redor do conteúdo. | Aplicado como princípio geral de clareza. Não copiar paleta, wordmark ou identidade visual Google. |
| [web.dev: Learn Responsive Design](https://web.dev/learn/design) | Cobertura de layouts macro/micro, tipografia, imagens responsivas, temas, acessibilidade e interação. | Orienta adaptação real a viewport, entrada e preferências; reforça revisar o recorte de mídia por dispositivo. |
| [Google Gemini Demo Lab: frontend design](https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design) | Direção visual específica ao brief, hero adequado ao tipo da página, mídia art-directed e crítica visual completa. | Adaptado com flexibilidade; recomendações numéricas/opiniões rígidas do original não são regras do MSO. |

## Arquivos criados/atualizados

- `DESIGN.md`: tokens observados do placeholder, regras de composição e evolução.
- `.agents/skills/mso-landpage-design/SKILL.md`: brief visual, implementação e revisão.
- `.agents/skills/mso-landpage-art-direction/SKILL.md`: direção visual e prompts para imagem/vídeo com foco em direitos, consistência e alternativas acessíveis.
- `.agents/skills/mso-landpage-a11y/SKILL.md`: fluxo de auditoria de acessibilidade.
- `.codex/agents/mso-landpage-design.toml`: perfil especializado para o agente Codex.
- `AGENTS.md`: aplica as regras no trabalho diário deste checkout.
- Catálogo canônico `meusAgentes/catalogo/projetos.json`: associa o agente e as três skills ao `mso-landpage`.

## Limites e segurança

Não se adicionou plugin, dependência, MCP, Playwright, Puppeteer, Lighthouse nem pacote de Modern Web Guidance. Comandos como `npx modern-web-guidance@latest install` baixam e executam código npm; só devem ser considerados depois de revisar pacote, scripts, arquivos alterados, permissões e necessidade. Não foi necessário executar tais comandos para extrair orientações dos documentos consultados.

O DESIGN.md atual é uma fotografia do placeholder simples, não uma identidade final. A adoção de nova paleta, tipografia, conteúdo institucional, imagens, efeitos de movimento ou estilo de marca precisa se apoiar em decisão e conteúdo aprovados. As páginas continuam sujeitas às regras locais de host, SSR, canonical, sitemap e `noindex`.

As recomendações dos guias de geração não são especificações estáveis: confirme os parâmetros técnicos atuais na documentação oficial no momento de usar o modelo. Mídia gerada precisa de revisão de conteúdo, direitos, transparência quando aplicável, acessibilidade, peso e crop responsivo antes de integrar ao site.
