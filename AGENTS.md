# Instruções do projeto — mso-landpage

`mso-landpage` é exclusivamente o site institucional da empresa Meu Sistema Online. A documentação canônica de arquitetura, SEO e negócio fica no checkout irmão `meuSistemaOnline/meuSistemaOnline/docs`; a atividade atual é [`14/ATV-002`](../meuSistemaOnline/meuSistemaOnline/docs/14-produto-descoberta/atividades/ATV-002-mso-landpage-container-dominios.md).

## Regras

- Este serviço serve apenas a página institucional da empresa. Pode apontar links para os produtos; cada satélite é dono da sua landing comercial e das suas vitrines públicas. Cada vitrine pertence a um tenant e é configurada por usuário autorizado na administração do satélite. Cérebro, administração e APIs ficam em seus próprios aplicativos.
- O host é entrada não confiável: valide o domínio institucional no servidor. Não use host ou DNS como autorização. A resolução de tenant pertence ao satélite, não a este serviço.
- Nunca invente conteúdo institucional, preço, funcionalidade ou depoimento. Não copie conteúdos comerciais de produtos ou dados de clientes para este site.
- O placeholder de produto que ainda existe no runtime é legado; não expandi-lo nem usá-lo como caminho de publicação. Remoção e migração de roteamento exigem uma tarefa explícita.
- Renderize HTML e metadados no servidor. Canonical e sitemap devem conter somente URLs públicas aprovadas. Manter indexação desligada até haver conteúdo publicado e aprovado.
- `robots.txt` e `noindex` não substituem autenticação. Não coloque rotas privadas neste serviço.
- No Linux/WSL, use somente Docker Engine rootless com `DOCKER_CONTEXT=rootless` e `MSO_WSL_ROOTLESS=1`, conforme as instruções canônicas do checkout principal. Não instale ferramentas no host.
- Não configure ou altere DNS, certificados, Traefik de produção, firewall, VPS ou ferramentas de webmaster sem pedido explícito.
- Não versione `.env`, credenciais, tokens nem dados reais de clientes. Não publicar nem fazer push sem solicitação do usuário.

Antes de mudar stack, roteamento ou metadados, leia `../meuSistemaOnline/meuSistemaOnline/docs/15-processo-convencoes-engenharia/STACK_FRONTEND.md` e o documento de arquitetura correspondente.

## Branches e ambientes

- Use apenas `develop` e `main` como branches permanentes da aplicação. Desenvolvimento acontece localmente; branch temporária organiza revisão, não define ambiente.
- Decida antes do push: `develop` roda CI e pode implantar em `hml-landpage`; `main` é promoção deliberada para `producao-landpage`, nunca limpeza de branches. Não desative guardas ou pule CI para adiantar integração.
- Após integrar uma branch temporária, confira que seus commits ou conteúdo foram preservados e que o CI terminou. Só então remova a branch. Se houver replay ou squash, compare o conteúdo antes de excluir.
- Siga o [fluxo canônico do MSO](https://github.com/lucasmichel/meuSistemaOnline/blob/develop/docs/11-devops-cicd-versionamento/PROMOCAO_AMBIENTES.md).

## Design e qualidade visual

- Consulte `DESIGN.md` para os tokens e padrões visuais deste checkout. Ele descreve o estado inicial e os critérios de evolução, não aprova conteúdo comercial nem publicação.
- Para novas páginas, traduza o pedido em brief visual concreto (público, objetivo, conteúdo aprovado, hierarquia, tokens, estados e comportamento responsivo) antes de implementar. Use `.agents/skills/mso-landpage-design/SKILL.md`.
- Para criar direção de arte, briefs de imagens/vídeo ou prompts de mídia, use `.agents/skills/mso-landpage-art-direction/SKILL.md`. Gere ou integre ativos apenas a partir de conteúdo autorizado e preserve seus termos de uso e proveniência.
- Para revisão visual, use `.agents/skills/mso-landpage-a11y/SKILL.md` junto com QA visual. Verifique teclado, foco, nomes acessíveis, estrutura semântica, contraste, alvos de toque e movimento reduzido.
- Prefira HTML semântico, CSS e APIs nativas da plataforma quando atendem ao caso. Não instale ferramentas ou dependências sugeridas por guias externos sem revisar seus scripts, efeitos e necessidade para a tarefa.
- Mantenha conteúdo e metadados renderizados no servidor. Componentes interativos devem ser client-side apenas quando necessário, sem converter conteúdo público em dependência de JavaScript.

## Evidência de aceite

Antes de editar, defina o cenário, o resultado esperado e como comprová-lo. Ao concluir, use a [ficha de evidência da Landing](docs/EVIDENCIA.md). Para falha corrigida, registre o teste de regressão ou um roteiro reproduzível com evidência antes/depois, se disponível. Não conclua por nota subjetiva nem confunda CI verde com publicação.
