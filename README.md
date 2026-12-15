# mso-landpage

Site institucional do Meu Sistema Online: um serviço Next.js independente e containerizado para apresentar a empresa, seus serviços e canais de contato. A página pode direcionar visitantes aos sites dos produtos, mas não renderiza nem administra as páginas comerciais ou vitrines deles no desenho-alvo.

## Limite entre as aplicações

| Host planejado | Responsabilidade |
|---|---|
| `meusistemaonline.app.br` | Site institucional da empresa, neste repositório. |
| `automovel.meusistemaonline.app.br` | Landing comercial do Automóvel, mantida pelo próprio satélite. |
| `<cliente>.automovel.meusistemaonline.app.br` | Vitrine pública personalizável do lojista, servida pelo satélite Automóvel e gerida por usuário autorizado na administração do tenant. |
| `admin.automovel.meusistemaonline.app.br` | Administração autenticada do satélite Automóvel, não uma vitrine pública. |
| `cerebro.meusistemaonline.app.br` | Acesso ao Cérebro, fora deste serviço. |

O lojista configura e publica apenas o conteúdo da sua própria vitrine. O satélite resolve o tenant e restringe no servidor o que pode ser editado ou publicado. O site institucional não armazena conteúdo de vitrine e não depende de dados internos de clientes.

Os hosts são parte do desenho, não evidência de configuração de DNS, TLS ou roteamento. A referência canônica está no checkout irmão, em `../meuSistemaOnline/meuSistemaOnline/docs/01-infraestrutura/INFRAESTRUTURA.md` e `../meuSistemaOnline/meuSistemaOnline/docs/14-produto-descoberta/atividades/ATV-002-mso-landpage-container-dominios.md`.

## Execução local

O Compose publica somente em loopback. No Linux/WSL, use o daemon rootless exigido pelo projeto principal:

```sh
export DOCKER_CONTEXT=rootless
export MSO_WSL_ROOTLESS=1
export PUBLIC_BASE_DOMAIN=localhost
export LANDPAGE_INDEXABLE=false
docker compose up -d --build
```

Abra a página institucional em <http://localhost:13300/>. Teste a resposta com `curl -fsS http://localhost:13300/`.

O nome do projeto Compose é `mso-landpage`; os containers, imagens e redes criados por ele usam esse prefixo. Para parar e remover os containers e a rede local, execute `docker compose down` no mesmo checkout, mantendo `DOCKER_CONTEXT=rootless` e `MSO_WSL_ROOTLESS=1`.

A página institucional local apresenta a proposta da MSO para microempresas e profissionais autônomos de Moreno e região. O runtime atual ainda contém o protótipo legado do host de produto (por exemplo, `automovel.localhost`); hosts de cliente retornam 404. Não use o protótipo para publicar páginas comerciais ou de lojistas. Retirá-lo e ligar os hosts ao satélite exigem uma migração futura explícita; esta documentação não altera o runtime. A indexação permanece desligada por padrão. Para produção, falta gerar e versionar `pnpm-lock.yaml`, concluir a aprovação de conteúdo e metadados, criar o roteamento da borda e validar certificado, DNS, sitemap e indexação.

## Estado

Atividade em andamento: `14/ATV-002` no repositório principal. Este é um checkout Git independente com remoto SSH configurado. DNS, certificado, roteamento de produção e publicação do site continuam pendentes.

## CI e homologação privada

O workflow **CI da landing** compila e testa este repositório em runner descartável: HTTP 200 na página inicial, `noindex` e HTTP 404 para host inesperado. Não faz deploy nem acessa segredos.

### Entrega contínua por branch

- Push em `develop`: testa e encaminha para `hml-landpage`.
- Push em `main`: testa e encaminha para `producao-landpage`.
- Cada destino usa conta/chave/host independentes e revisão do responsável no GitHub. A entrega não usa segredos do outro ambiente. Enquanto o destino não estiver preparado, os testes são executados mas não há publicação.
- Para ativar, o responsável deve proteger o environment com a branch exata e revisor, cadastrar `LANDING_DEPLOY_KEY`, `LANDING_KNOWN_HOSTS`, `LANDING_HOST` e a variável `LANDING_PORT`, e configurar o comando restrito no servidor. O servidor deve aceitar somente a revisão exata autorizada (`deploy-landing SHA`) e responder `MSO_LANDING_DEPLOYED:SHA` após validar a revisão realmente implantada. O antigo comando sem SHA **não** serve para este fluxo.
- Só então configure a variável de environment `LANDING_DEPLOY_ENABLED=true` e a variável de repositório correspondente: `LANDING_ENABLE_HOMOLOGACAO=true` ou `LANDING_ENABLE_PRODUCAO=true`. Sem esses controles, o deploy fica bloqueado. Nunca use credencial de homologação em produção.
- O fluxo da landing por develop usa os segredos HML_LANDING_KEY, HML_LANDING_KNOWN_HOSTS, HML_LANDING_HOST e HML_LANDING_PORT (variável) já aprovados. O servidor verifica que o SHA coincide com a ponta do develop no repositório oficial; revisões ultrapassadas são recusadas.
