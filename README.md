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

O nome do projeto Compose é `mso-landpage`; o container gerado, a imagem local `mso-landpage-web:local` e a rede `mso-landpage-net` usam o prefixo canônico `mso-`. Para parar e remover o container e a rede local, execute `docker compose down` no mesmo checkout, mantendo `DOCKER_CONTEXT=rootless` e `MSO_WSL_ROOTLESS=1`.

A página institucional local apresenta a proposta da MSO para microempresas e profissionais autônomos de Moreno e região. O runtime atual ainda contém o protótipo legado do host de produto (por exemplo, `automovel.localhost`); hosts de cliente retornam 404. Não use o protótipo para publicar páginas comerciais ou de lojistas. Retirá-lo e ligar os hosts ao satélite exigem uma migração futura explícita; esta documentação não altera o runtime. A indexação permanece desligada por padrão. Para produção, falta gerar e versionar `pnpm-lock.yaml`, concluir a aprovação de conteúdo e metadados, criar o roteamento da borda e validar certificado, DNS, sitemap e indexação.

## Estado

Atividade em andamento: `14/ATV-002` no repositório principal. Este é um checkout Git independente com remoto SSH configurado. DNS, certificado, roteamento de produção e publicação do site continuam pendentes.

## CI e promoção por ambiente

As únicas branches permanentes da Landing são `develop` e `main`. Desenvolvimento acontece no checkout local; uma branch temporária serve para revisão e testes, não é um ambiente de deploy. Prefira uma branch temporária por mudança. Encerre-a só depois de conferir que a revisão integrada preserva o conteúdo e as verificações passaram, especialmente após squash ou cherry-pick.

| Ambiente | Gatilho | Destino |
| --- | --- | --- |
| Desenvolvimento | Compose rootless no checkout local | Loopback, sem deploy em servidor |
| Homologação | Push em `develop`, após o job de testes | `hml-landpage`, com aprovação no environment |
| Produção | Promoção deliberada para `main`, após o job de testes | `producao-landpage`, com controles e credenciais próprios |

Os workflows permanentes são `deploy-hml` e `deploy-prod`. O teste compila a Landing em runner descartável e confere HTTP 200, `noindex` e HTTP 404 para host inesperado. O pull request para `develop` aciona os testes de homologação sem deploy. Como o push em `develop` pode acionar publicação mesmo ao alterar só documentação, valide a janela antes de integrar; não use `[skip ci]` como substituto do fluxo.

Cada environment deve permitir só a branch correspondente e aplicar a aprovação configurada. O destino usa conta, porta e chaves independentes; o comando restrito `deploy-landing SHA` só deve aceitar a revisão autorizada e sinalizar sucesso com `MSO_LANDING_DEPLOYED:SHA` após verificar o runtime.

- Homologação: variável de repositório `LANDING_ENABLE_HOMOLOGACAO`, variável de environment `LANDING_DEPLOY_ENABLED`, secrets `HML_LANDING_KEY`, `HML_LANDING_KNOWN_HOSTS`, `HML_LANDING_HOST` e variável `HML_LANDING_PORT`.
- Produção: variável de repositório `LANDING_ENABLE_PRODUCAO`, variável de environment `LANDING_DEPLOY_ENABLED`, secrets `LANDING_DEPLOY_KEY`, `LANDING_KNOWN_HOSTS`, `LANDING_HOST` e variável `LANDING_PORT`. Nunca reutilize credenciais de homologação.

Referência: [promoção de ambientes no MSO](https://github.com/lucasmichel/meuSistemaOnline/blob/develop/docs/11-devops-cicd-versionamento/PROMOCAO_AMBIENTES.md).

### Coordenação com manutenção do host

Na homologação, a inspeção somente leitura de 25/12/2026 constatou que o
publicador SSH restrito `/usr/local/libexec/mso-hml-deploy-landing` adquire
`flock -n` no arquivo `/home/mso-landpage/app/deploy.lock` antes de
clone/fetch/build/Compose. Preserve a aquisição exclusiva até o término da
publicação e validação; não substitua o arquivo por outro inode nem o remova
durante a operação. A rotina semanal do `mso-create-server` deve adquirir
esse mesmo lock antes de atualizar ou reiniciar o host. Se ocupado, nenhum
patch/reboot será aplicado. A confirmação de concorrência real em HML
depende da ativação controlada da manutenção e do publicador autorizado.
A produção, quando existir, terá contrato próprio; não copie caminhos HML.

A versão canônica do receptor restrito está em
`infra/deploy/mso-hml-deploy-landing`. Ela mantém a validação do comando
e da revisão na ponta de develop, e acrescenta a consulta obrigatória ao
gate após o lock. Antes do build, preserva por tag o ID da imagem ativa; se o
novo contêiner ou os checks HTTP falharem, restaura a imagem anterior e repete
os checks e confere o ID da imagem ativa. Se a restauração não puder ser
confirmada, preserva a tag de recuperação e retorna falha. Na adoção HML (ainda pendente), instale primeiro
o gate do `mso-create-server --stage`; compare o receptor ativo contra
a versão revisada, obtenha a aprovação da alteração, preserve backup e
restrições SSH e substitua o receptor no mesmo caminho por arquivo
root:root 0755. O teste descartável
`python3 infra/deploy/test_hml_deploy_gate.py` prova recusa antes de
Git/Compose, inclusive sob concorrência; não instala nada na VPS.
