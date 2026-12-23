---
name: mso-landpage-design
description: Planeje ou implemente layout, componentes e conteúdo público do mso-landpage. Use direção de arte apenas para mídia e a skill a11y para auditoria visual/acessível.
---

# Design de páginas públicas MSO

## Antes de desenhar

1. Siga AGENTS; consulte DESIGN.md para design, README para comandos e somente fontes canônicas pertinentes à tarefa.
2. Inspecione a página, CSS, componentes, assets e dependências existentes. Separe estilos implementados de intenção futura.
3. Faça um brief curto: público, objetivo da visita, mensagem principal, conteúdo aprovado, ação desejada, páginas/estados, identidade aprovada, dispositivos e limitações.
4. Não invente marca, funcionalidades, preço, resultado, depoimento, métrica ou informação de cliente. Registre como pendência o conteúdo que não tenha fonte aprovada.

## Brief verificável

Converta pedidos vagos em especificação com:

- tipo de página e público;
- mensagem principal e hierarquia de seções;
- conteúdo factual e fonte aprovada;
- tokens de `DESIGN.md` ou proposta explicitamente não aprovada;
- comportamento em celular e desktop;
- ações, estados vazios/erro/carregamento e destino real de links/formulários;
- requisitos de semântica, teclado, contraste e movimento reduzido.

Faça perguntas apenas sobre fatos necessários que não possam ser inferidos com segurança. Não gere conteúdo fictício para completar o layout.

## Direção visual

- Escolha uma direção visual própria para a página com base em público, conteúdo aprovado e identidade confirmada. Evite cair automaticamente em gradientes neon, bege artesanal, glassmorphism ou um hero de duas colunas.
- Deixe propósito, tipografia, proporção, cor e mídia criarem a hierarquia. Use superfícies, chips, cartões, selos e efeitos somente quando comunicarem estrutura ou estado.
- Ajuste a primeira dobra ao tipo de página: página de produto pode merecer um hero; páginas utilitárias ou de leitura devem abrir no conteúdo.
- Mantenha escala tipográfica e linguagem visual consistentes do início ao rodapé. Não adote regras numéricas universais de fonte/layout sem avaliar conteúdo e viewport.
- Use animação para esclarecer estado ou guiar uma história, nunca para esconder conteúdo, bloquear leitura ou criar telemetria fictícia. Respeite movimento reduzido.
- Use `.agents/skills/mso-landpage-art-direction/SKILL.md` ao especificar ativos visuais ou prompts para geradores de imagem/vídeo.

## Implementação

- Preserve Next.js App Router, React Server Components e HTML/metadados renderizados no servidor. Use `'use client'` apenas para interação que dependa do browser.
- Use `DESIGN.md` como registro do sistema visual do projeto; mantenha tokens com papéis claros, não uma lista de valores sem semântica.
- Prefira CSS e APIs nativas modernas com fallback razoável. Verifique suporte e compatibilidade para APIs novas antes de depender delas.
- Não adicione biblioteca, fonte, imagem externa, animação ou efeito visual sem necessidade demonstrável e revisão de custo, licença, acessibilidade e performance.
- Evite layout shift, overflow horizontal e texto essencial dependente de animação. Respeite `prefers-reduced-motion`.
- Preserve validação de host/slug, canonical, robots, sitemap e regras de aprovação de conteúdo do projeto.

## Revisão

Compare a implementação com o brief em celular e desktop. Revise estados vazios, foco, hover, erro e carregamento quando existirem. Verifique hierarquia visual, alinhamento, ritmo de espaço, quebras de texto, imagens, contraste, teclado e movimento reduzido. Não declare revisão visual sem evidência de navegador ou screenshots observadas. Atualize `DESIGN.md` somente para decisões aprovadas.

## Referências de método

Use ideias gerais de extração de tokens e especificação estruturada, sem copiar uma paleta ou estilo demonstrativo de terceiros. Modern Web Guidance é uma referência viva: consulte sua documentação atual quando uma implementação depender de API CSS/HTML recente; não execute `npx ... install` ou pacotes de terceiros sem revisar o pacote e o comando.

## Evidência por cenário

Use [a ficha de evidência da Landing](../../../docs/EVIDENCIA.md) para classificar o resultado de cada critério. Em regressão visual, registre rota, viewport, captura ou medida antes/depois e a mesma interação nos dois testes. Build aprovado não prova aparência nem publicação.
