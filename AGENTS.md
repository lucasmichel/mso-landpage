# Instruções do projeto — mso-landpage

`mso-landpage` é exclusivamente o site institucional da empresa Meu Sistema Online. Documentação canônica de arquitetura, SEO e negócio: `docs/` na raiz Git do checkout irmão `meuSistemaOnline` (atividade `14/ATV-002`). Localize a raiz, inclusive se o clone estiver aninhado.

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

Ao mudar stack, roteamento ou metadados, consulte apenas os trechos pertinentes de `docs/15-processo-convencoes-engenharia/STACK_FRONTEND.md` e arquitetura do checkout canônico.

## Branches e ambientes

- Use apenas `develop` e `main` como branches permanentes da aplicação. Desenvolvimento acontece localmente; branch temporária organiza revisão, não define ambiente.
- Decida antes do push: `develop` roda CI e pode implantar em `hml-landpage`; `main` é promoção deliberada para `producao-landpage`, nunca limpeza de branches. Não desative guardas ou pule CI para adiantar integração.
- Após integrar uma branch temporária, confira que seus commits ou conteúdo foram preservados e que o CI terminou. Só então remova a branch. Se houver replay ou squash, compare o conteúdo antes de excluir.
- Siga o [fluxo canônico do MSO](https://github.com/lucasmichel/meuSistemaOnline/blob/develop/docs/11-devops-cicd-versionamento/PROMOCAO_AMBIENTES.md).

## Design e qualidade visual

- Consulte `DESIGN.md` para os tokens e padrões visuais deste checkout. Ele descreve o estado inicial e os critérios de evolução, não aprova conteúdo comercial nem publicação.
- Novas páginas: use a skill `mso-landpage-design` para brief, layout, conteúdo e implementação. Não carregue o guia de mídia ou a auditoria de acessibilidade sem necessidade específica.
- Para direção de arte ou briefs/prompts de mídia, use `.agents/skills/mso-landpage-art-direction/SKILL.md`. Gere ou integre ativos apenas a partir de conteúdo autorizado e preserve seus termos de uso e proveniência.
- Para revisão visual, use `.agents/skills/mso-landpage-a11y/SKILL.md` junto com QA visual. Verifique teclado, foco, nomes acessíveis, estrutura semântica, contraste, alvos de toque e movimento reduzido.
- Prefira HTML semântico, CSS e APIs nativas da plataforma quando atendem ao caso. Não instale ferramentas ou dependências sugeridas por guias externos sem revisar seus scripts, efeitos e necessidade para a tarefa.
- Mantenha conteúdo e metadados renderizados no servidor. Componentes interativos devem ser client-side apenas quando necessário, sem converter conteúdo público em dependência de JavaScript.

## Evidência de aceite

Antes de editar, defina o cenário, o resultado esperado e como comprová-lo. Ao concluir, use a [ficha de evidência da Landing](docs/EVIDENCIA.md). Para falha corrigida, rode primeiro o menor teste de regressão ou roteiro com evidência antes/depois; depois execute o gate exigido, sem reduzir cobertura. Em tarefas longas, checkpoint curto e logs filtrados sem dados reais. Não conclua por nota subjetiva nem confunda CI verde com publicação.

## Roteamento de agentes Codex — custo e risco

Antes de agir, classifique a solicitação: implementação, correção, revisão ou tarefa simples/documentação; classifique risco (normal/crítico). Planeje com Luna High. Para tarefa direta de baixo risco, prefira Luna Medium ao abrir a sessão; se já estiver em High, execute diretamente, sem delegar só para trocar esforço. Em dúvida sobre o risco, adote a classificação mais conservadora. Implementação/bug: Luna High no escopo pertinente; prove regressão e execute o gate. Revisão sem pedido de correção: somente leitura e achados concretos, não edite.

Para mudanças críticas (segurança, autorização, tenant, dados/migrations/seeders, inicialização/infra de risco ou financeiro), delegue explicitamente ao perfil Astra High **independente do executor**; aguarde o resultado antes do aceite. Trate falha/lacuna com correção focada e nova revisão pertinente. Não execute operações destrutivas ou publique sem as autorizações aplicáveis. Se um perfil/modelo estiver indisponível, registre bloqueio do aceite crítico, sem simulá-lo. O orquestrador não troca seu próprio modelo automaticamente; o seletor da sessão controla o principal, os perfis TOML controlam os subagentes. Use Max apenas se necessário e autorizado pelo usuário; não lance agentes paralelos por ritual. Retorne resumos com critérios, comandos/exit codes e lacunas; não confunda escolha de modelo com prova de qualidade.

Planejamento e implementação visual/bug: mso_landpage_design; revisão comum de conteúdo/a11y: Luna High com as skills de design/a11y. Segurança, privacidade, exposição pública ou roteamento de ambiente: mso_landpage_critical_reviewer.
