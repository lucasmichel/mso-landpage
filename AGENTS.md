# Instruções do projeto — mso-landpage

`mso-landpage` é o serviço público de apresentação do ecossistema MSO. A documentação canônica de arquitetura, SEO e negócio fica no checkout irmão `meuSistemaOnline/meuSistemaOnline/docs`; a atividade atual é [`14/ATV-002`](../meuSistemaOnline/meuSistemaOnline/docs/14-produto-descoberta/atividades/ATV-002-mso-landpage-container-dominios.md).

## Regras

- Este serviço serve páginas institucionais, páginas públicas de produto e páginas públicas de clientes aprovadas. Cérebro, administração e APIs pertencem aos seus aplicativos próprios.
- O host é entrada não confiável. Valide domínio e slug no servidor. Não use host, slug ou DNS como autorização ou identidade do cliente.
- Nunca invente conteúdo institucional/comercial, preço, funcionalidade, depoimento ou dado de cliente. Produto deriva do Manifesto aprovado; conteúdo de cliente precisa ser explicitamente público e aprovado.
- Renderize HTML e metadados no servidor. Canonical e sitemap devem conter somente URLs públicas aprovadas. Manter indexação desligada até haver conteúdo publicado e aprovado.
- `robots.txt` e `noindex` não substituem autenticação. Não coloque rotas privadas neste serviço.
- No Linux/WSL, use somente Docker Engine rootless com `DOCKER_CONTEXT=rootless` e `MSO_WSL_ROOTLESS=1`, conforme as instruções canônicas do checkout principal. Não instale ferramentas no host.
- Não configure ou altere DNS, certificados, Traefik de produção, firewall, VPS ou ferramentas de webmaster sem pedido explícito.
- Não versione `.env`, credenciais, tokens nem dados reais de clientes. Não publicar nem fazer push sem solicitação do usuário.

Antes de mudar stack, roteamento ou metadados, leia `../meuSistemaOnline/meuSistemaOnline/docs/15-processo-convencoes-engenharia/STACK_FRONTEND.md` e o documento de arquitetura correspondente.

## Design e qualidade visual

- Consulte `DESIGN.md` para os tokens e padrões visuais deste checkout. Ele descreve o estado inicial e os critérios de evolução, não aprova conteúdo comercial nem publicação.
- Para novas páginas, traduza o pedido em brief visual concreto (público, objetivo, conteúdo aprovado, hierarquia, tokens, estados e comportamento responsivo) antes de implementar. Use `.agents/skills/mso-landpage-design/SKILL.md`.
- Para criar direção de arte, briefs de imagens/vídeo ou prompts de mídia, use `.agents/skills/mso-landpage-art-direction/SKILL.md`. Gere ou integre ativos apenas a partir de conteúdo autorizado e preserve seus termos de uso e proveniência.
- Para revisão visual, use `.agents/skills/mso-landpage-a11y/SKILL.md` junto com QA visual. Verifique teclado, foco, nomes acessíveis, estrutura semântica, contraste, alvos de toque e movimento reduzido.
- Prefira HTML semântico, CSS e APIs nativas da plataforma quando atendem ao caso. Não instale ferramentas ou dependências sugeridas por guias externos sem revisar seus scripts, efeitos e necessidade para a tarefa.
- Mantenha conteúdo e metadados renderizados no servidor. Componentes interativos devem ser client-side apenas quando necessário, sem converter conteúdo público em dependência de JavaScript.
