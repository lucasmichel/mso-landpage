---
name: mso-landpage-a11y
description: Audite acessibilidade em páginas públicas do mso-landpage, incluindo teclado, foco, contraste e movimento reduzido; não para revisão apenas textual.
---

# Revisão de acessibilidade — mso-landpage

## Processo

1. Inspecione DOM e estilos, leia o brief e `DESIGN.md`; identifique rotas e estados públicos envolvidos.
2. Revise semântica: landmarks, um título principal claro, níveis de heading, ordem DOM igual à leitura visual e links/botões com nomes compreensíveis.
3. Revise mídia e formulários: texto alternativo contextual ou `alt=""` para decoração; rótulo associado a cada campo; mensagens de erro ligadas ao campo e anunciáveis.
4. Revise teclado: Tab/Shift+Tab, foco visível, ordem lógica, acionamento por teclado, ausência de armadilhas e controles que não dependam de hover ou gesto complexo.
5. Revise contraste de texto e controles em seus estados reais, zoom/reflow e alvos de toque em viewport móvel.
6. Revise animações: `prefers-reduced-motion`, ausência de flashes, movimento não essencial e conteúdo disponível sem completar uma sequência de scroll.
7. Se houver browser disponível, compare árvore de acessibilidade, screenshot e foco real. Automatização pode apontar problemas, mas não substitui revisão manual.

## Ferramentas externas

O skill `a11y-debugging` do Chrome DevTools MCP descreve snapshots da árvore de acessibilidade e auditoria Lighthouse. Use esses recursos apenas quando o MCP já estiver configurado e autorizado. Não instale servidor MCP, Chrome, Lighthouse ou dependências como parte automática da revisão. Se uma instalação for necessária, examine os comandos, efeitos e permissões antes de executá-la.

Modern Web Guidance pode fornecer recomendações atuais de plataforma e acessibilidade. Consulte documentação oficial específica para APIs recentes; não assuma suporte universal e inclua fallback ou degradação segura.

## Entrega

Liste cada problema com elemento/rota, passos para reproduzir, impacto para a pessoa usuária, evidência, correção sugerida e estado (corrigido, pendente ou não verificável). Não declare conformidade normativa com base apenas numa pontuação automatizada.

## Evidência de regressão

Para falha corrigida, repita no mesmo navegador, viewport e estado; registre a interação (ex.: Tab até o CTA), a expectativa e o resultado antes/depois. Distinga medições automatizadas de teste manual. Se um deles não rodou, marque o critério não verificado ou delimite explicitamente a cobertura, conforme [a ficha da Landing](../../../docs/EVIDENCIA.md).
