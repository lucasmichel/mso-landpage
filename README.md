# mso-landpage

Serviço Next.js independente e containerizado para páginas públicas do Meu Sistema Online: institucional, comercial dos produtos e páginas de clientes que tenham conteúdo público próprio aprovado.

## Hosts planejados

| Host | Conteúdo | Estado |
|---|---|---|
| `meusistemaonline.app.br` | Página institucional da MSO | Domínio em aquisição; conteúdo e publicação pendentes |
| `automovel.meusistemaonline.app.br` | Página comercial do Automóvel | Pendente de conteúdo aprovado |
| `<cliente>.automovel.meusistemaonline.app.br` | Página pública do cliente | Pendente de fonte de dados e aprovação individual |

O Cérebro fica em `cerebro.meusistemaonline.app.br`; a administração do Automóvel fica em `admin.automovel.meusistemaonline.app.br`. Esses hosts não são atendidos por este serviço. A configuração real de DNS/TLS e borda está pendente e não deve ser inferida deste checkout. Consulte a documentação canônica em `../meuSistemaOnline/meuSistemaOnline/docs/01-infraestrutura/INFRAESTRUTURA.md` e `../meuSistemaOnline/meuSistemaOnline/docs/14-produto-descoberta/atividades/ATV-002-mso-landpage-container-dominios.md`.

## Execução local

O Compose publica somente em loopback. No Linux/WSL, use o daemon rootless exigido pelo projeto principal:

```sh
export DOCKER_CONTEXT=rootless
export MSO_WSL_ROOTLESS=1
export PUBLIC_BASE_DOMAIN=localhost
export LANDPAGE_INDEXABLE=false
docker compose up -d --build
```

Abra a página institucional em <http://localhost:13300/>. Para consultar o placeholder do produto:

```sh
curl -H 'Host: localhost' http://127.0.0.1:13300/
curl -H 'Host: automovel.localhost' http://127.0.0.1:13300/
```

O nome do projeto Compose é `mso-landpage`; os containers, imagens e redes criados por ele usam esse prefixo. Para parar e remover os containers e a rede local, execute `docker compose down` no mesmo checkout, mantendo `DOCKER_CONTEXT=rootless` e `MSO_WSL_ROOTLESS=1`.

A página institucional local apresenta a proposta da MSO para microempresas e profissionais autônomos de Moreno e região. A página do produto permanece como placeholder; hosts de cliente retornam 404 até que a origem do conteúdo público e a aprovação estejam implementadas. A indexação permanece desligada por padrão. Para produção, falta gerar e versionar `pnpm-lock.yaml`, concluir a aprovação de conteúdo e metadados, criar o roteamento da borda e validar certificado, DNS, sitemap e indexação.

## Estado

Atividade em andamento: `14/ATV-002` no repositório principal. Este é um checkout Git independente com remoto SSH configurado. DNS, certificado, roteamento de produção e publicação do site continuam pendentes.

## CI e homologação privada

O workflow **CI da landing** compila e testa este repositório em runner descartável: HTTP 200 na página inicial, `noindex` e HTTP 404 para host inesperado. Não faz deploy nem acessa segredos.

O workflow **Deploy privado da landing** é manual, somente da `main` deste repositório. Antes de habilitar, proteja o environment `hml-landpage` para aceitar só a `main`, cadastre a chave exclusiva de deploy e a chave pública verificada do servidor, configure o endereço e a porta de SSH. O servidor aceita apenas a operação restrita `deploy-landing`; ele fixa a revisão autorizada, não confia no SHA enviado pelo runner. Não reutilize chave do Cérebro nem chave pessoal. Sem cadastro de credenciais novas, o workflow contínua indisponível e a implantação existente não é alterada. Sem publicação de DNS ou alteração no firewall.

### Entrega contínua por branch

- Push em `develop`: testa e encaminha para `hml-landpage`.
- Push em `main`: testa e encaminha para `producao-landpage`.
- Cada destino usa conta/chave/host independentes e revisão do responsável no GitHub. A entrega não usa segredos do outro ambiente. Enquanto o destino não estiver preparado, os testes são executados mas não há publicação.
- Para ativar, o responsável deve proteger o environment com a branch exata e revisor, cadastrar `LANDING_DEPLOY_KEY`, `LANDING_KNOWN_HOSTS`, `LANDING_HOST` e a variável `LANDING_PORT`, e configurar o comando restrito no servidor. O servidor deve aceitar somente a revisão exata autorizada (`deploy-landing SHA`) e responder `MSO_LANDING_DEPLOYED:SHA` após validar a revisão realmente implantada. O antigo comando sem SHA **não** serve para este fluxo.
- Só então configure a variável de environment `LANDING_DEPLOY_ENABLED=true` e a variável de repositório correspondente: `LANDING_ENABLE_HOMOLOGACAO=true` ou `LANDING_ENABLE_PRODUCAO=true`. Sem esses controles, o deploy fica bloqueado. Nunca use credencial de homologação em produção.
- O workflow manual anterior de prévia fica durante a transição; ele não publica por push. Develop reaproveita os segredos HML_LANDING_KEY, HML_LANDING_KNOWN_HOSTS, HML_LANDING_HOST e HML_LANDING_PORT (variável) já aprovados. O servidor verifica que o SHA coincide com a ponta do develop no repositório oficial; revisões ultrapassadas são recusadas.
