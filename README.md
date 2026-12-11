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
docker compose up -d --build
```

Consulte o site usando um Host conhecido, por exemplo:

```sh
curl -H 'Host: meusistemaonline.app.br' http://127.0.0.1:13300/
curl -H 'Host: automovel.meusistemaonline.app.br' http://127.0.0.1:13300/
```

O conteúdo inicial é um placeholder `noindex`, não uma página pronta para publicação. O host de cliente permanece 404 até que a origem do conteúdo público e a aprovação estejam implementadas. Para produção, falta gerar e versionar `pnpm-lock.yaml`, concluir conteúdo e metadados, criar o roteamento da borda e validar certificado, DNS, sitemap e indexação.

## Estado

Atividade em andamento: `14/ATV-002` no repositório principal. Este é um checkout Git independente com remoto SSH configurado. DNS, certificado, roteamento de produção e publicação do site continuam pendentes.
