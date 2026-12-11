# Avaliação: Scrolltide AI Studio

Revisão em 11/12/2026 do repositório [scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill), para avaliar o uso no `mso-landpage`.

## Resumo

O repositório oferece uma skill para criar sites com uma interação de rolagem marcante: sequência de quadros, parallax, caminhos desenhados durante o scroll, carrosséis horizontais e heróis com vídeo. Também inclui exemplos completos, padrões, recomendações visuais e um script de screenshots em checkpoints.

Pode ajudar quando houver um briefing aprovado para uma página comercial ou institucional que realmente se beneficie de scrollytelling. Não é uma dependência necessária para o placeholder atual e não fornece um agente de IA separado. A skill é escrita para Claude; suas práticas podem ser seguidas por Codex, mas o comando de instalação de plugin `/plugin` é específico do Claude Code.

## O que aproveitar

- **Método de trabalho:** definir público, objetivo, ideia central da rolagem e tom antes de implementar.
- **Padrões técnicos:** uma única rotina de scroll, animações vinculadas ao progresso, conteúdo responsivo e checagem em vários pontos da página.
- **QA visual:** capturar posições do início ao fim em desktop e celular, observando conteúdo que para de se mover, overflow horizontal, fontes, vídeos e dependências remotas.
- **Skill de apoio:** manter orientações para tarefas de landing page num arquivo `SKILL.md` compatível com Codex, se o time decidir adotá-las no catálogo canônico de agentes/skills.

## O que não importar

- Não copiar os nove projetos da biblioteca nem seus ativos para este repositório. A licença permite usá-los para produzir sites próprios/de clientes, mas proíbe redistribuir os builds e ativos como templates, prompts, temas ou kits. Consulte a [licença do projeto](https://github.com/scrolltide/ai-studio-skill/blob/main/LICENSE) e os [termos da Scrolltide](https://www.scrolltide.co/terms) antes de qualquer uso de um build específico.
- Não instalar o plugin Claude neste projeto como se fosse uma integração do Codex. O README descreve instalação no Claude Code/Claude.ai.
- Não adicionar Lenis, Playwright, WebGL, dependências ou downloads de mídia só por causa da skill. Adote apenas se uma página aprovada precisar desses recursos e após revisar versões, licença, origem dos ativos, impacto de performance e compatibilidade com Next.js.
- Não usar house style ou conteúdo de exemplo como identidade comercial da MSO. Preços, funcionalidades, promessas, depoimentos e informações de clientes precisam vir de fontes aprovadas.

## Compatibilidade com `mso-landpage`

O projeto usa Next.js 16 com App Router e React 19, entrega conteúdo renderizado no servidor e ainda exibe placeholders `noindex`. A skill recomenda preservar o framework existente e isolar interações em componentes client-side; isso é compatível em princípio com Next.js. Para este serviço, preservar renderização, metadados e indexação controlada é essencial.

Uma animação não pode alterar canonical, sitemap, indexação, validação de host/slug nem o limite entre conteúdo público e privado. Animações devem respeitar `prefers-reduced-motion`, funcionar por teclado e toque, degradar sem JavaScript sempre que possível e não esconder texto necessário. Não carregar conteúdo de terceiros por URL remota em runtime sem revisão.

## Skills e agentes para este projeto

O catálogo canônico `meusAgentes` já define `mso-frontend` e `mso-seo` para o repositório principal MSO. São os perfis mais próximos para implementação de componentes Next.js e revisão de metadados. `mso-qa-visual` pode orientar a inspeção visual quando a página for implementada. O catálogo ainda não associa esses perfis ao checkout `mso-landpage`; não duplique definições aqui. Se a equipe quiser habilitá-los como perfis gerenciados deste checkout, atualize a associação no catálogo `meusAgentes` e confirme que os agentes/skills existentes cobrem as regras específicas deste projeto.

O repositório Scrolltide não oferece agente especializado separado. A skill `scrolltide-ai-studio` pode ser uma referência de fluxo para trabalho criativo, mas deve ser adaptada às políticas do MSO e à configuração de agentes gerenciados, sem importar cegamente suas instruções voltadas ao Claude.

## Uso recomendado

Quando existir conteúdo aprovado e uma necessidade real de uma experiência guiada pelo scroll:

1. Leia `AGENTS.md`, a atividade `14/ATV-002` e a documentação canônica de frontend e SEO do checkout principal.
2. Faça um briefing com público, ação esperada, conteúdo aprovado, identidade visual e uma frase descrevendo o momento da rolagem. Se não houver motivo para animação, use uma página estática.
3. Escolha somente um padrão técnico necessário. Reimplemente a ideia em componentes client-side pequenos, mantendo o conteúdo e os metadados no servidor.
4. Use imagens/vídeos aprovados ou produzidos para o projeto. Registre a origem e a licença dos ativos. Não copie templates completos ou seus arquivos de mídia para distribuição.
5. Revise acessibilidade, movimento reduzido, celular, carregamento, uso de CPU, navegação por teclado, host/canonical, robots e sitemap.
6. Faça inspeção visual em checkpoints no desktop e no celular. Se usar Playwright ou outro pacote, primeiro revise a origem e os comandos de instalação; rode-os somente quando necessários e autorizados pelo escopo da tarefa.

## Auditoria de comandos

Nesta avaliação não clonei o repositório, instalei pacotes nem executei scripts. O README apresenta comandos de instalação do plugin Claude, instalação de Playwright/Chromium para screenshots e scripts de manutenção (`node tools/check.mjs` e `node tools/pack.mjs`). Eles não são necessários para consultar as instruções. Em especial, os scripts de manutenção modificam/geram artefatos e não devem ser executados no projeto MSO. Antes de rodar qualquer comando obtido de terceiros, leia seu conteúdo e confirme diretório de trabalho, efeitos em arquivos, downloads, subprocessos e rede.

## Fontes

- [README do repositório](https://github.com/scrolltide/ai-studio-skill)
- [Instruções da skill](https://github.com/scrolltide/ai-studio-skill/blob/main/skills/scrolltide-ai-studio/SKILL.md)
- [Licença](https://github.com/scrolltide/ai-studio-skill/blob/main/LICENSE)
- `mso-landpage/AGENTS.md`, `package.json`, `app/page.tsx` e `src/lib/public-host.ts`
- `meuSistemaOnline/meuSistemaOnline/docs/15-processo-convencoes-engenharia/STACK_FRONTEND.md`
