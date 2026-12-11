# Prompt de implementação — landing page institucional MSO

Quero criar a landing page institucional do Meu Sistema Online no projeto `mso-landpage`.

## Antes de implementar

1. Leia `AGENTS.md`, `DESIGN.md`, `README.md`, `.agents/skills/mso-landpage-design/SKILL.md` e `.agents/skills/mso-landpage-a11y/SKILL.md`.
2. Inspecione as rotas Next.js, metadados, estilos, assets e estado do Git.
3. Consulte a documentação canônica indicada em `AGENTS.md`. Diferencie conteúdo aprovado, decisões de produto, planos futuros e exemplos.
4. Use as informações deste brief como orientação institucional aprovada pelo responsável da MSO. Para funcionalidades específicas de produto, preços, clientes, resultados ou métricas, use apenas fontes oficiais aprovadas.

## Objetivo e proposta

Apresentar a MSO como uma empresa de software próxima de microempresas e profissionais autônomos de Moreno e cidades vizinhas. A empresa cria soluções a partir de necessidades reais dos negócios. Quando uma solução também fizer sentido para outros clientes, pode-se partir de uma base existente e adaptá-la ao contexto de cada negócio.

A MSO quer oferecer softwares inteligentes, acessíveis e com atendimento ativo e humanizado. “Inteligente” inclui tanto soluções bem pensadas e adaptadas ao trabalho de cada negócio quanto recursos reais de IA quando existirem no produto. Não afirme que todos os produtos usam IA; só descreva capacidades de IA que estejam implementadas e documentadas.

Use esta frase de benefício como mensagem institucional:

> Criar ferramentas que facilitem a rotina e ajudem os negócios a buscar mais rentabilidade e qualidade de vida.

Apresente rentabilidade e qualidade de vida como objetivos que as ferramentas podem apoiar, sem garantir resultados. “Baixo custo” é um posicionamento da empresa; não invente preços, percentuais de economia nem alegações comparativas não comprovadas. Explique a proximidade local e o atendimento humano de forma positiva, sem identificar clientes nem atacar fornecedores ou concorrentes.

## Público e região

- Público prioritário: microempresas e profissionais autônomos.
- Região de atendimento: Moreno e cidades vizinhas.
- Escreva em português brasileiro, com linguagem simples, próxima e profissional. Explique termos técnicos; não use “vibecoding”.
- Não amplie para “qualquer pessoa” sem motivo: mantenha o foco em quem empreende e precisa de ferramentas de software.

## Contato e chamada para ação

O contato inicial deve ser por telefone ou WhatsApp, usando o mesmo número informado pelo responsável: **(81) 99303-1302**.

- WhatsApp: `https://wa.me/5581993031302`
- Ligação: `tel:+5581993031302`
- CTA principal: “Fale com a MSO pelo WhatsApp”.
- Também permita ligar, com rótulo claro. Não crie formulário nem prometa horário de atendimento, prazo de resposta ou disponibilidade que não foram informados.

## Direção visual

Use a **Variação A — Sunset & Electric Coral** de `docs/paleta_cores/design.md_varia_o_a_sunset_electric_coral.md` como direção visual escolhida para esta landing page. A escolha prioriza um acento coral/quente que combina com proximidade e atendimento humano, mantendo uma expressão tecnológica. Não misture as outras três paletas.

Antes de aplicar os tokens:

- confira e corrija os pares de contraste usados nos componentes reais;
- adapte os tokens à stack presente no projeto, usando CSS custom properties em `app/globals.css`; não presuma Tailwind;
- atualize `DESIGN.md` para registrar a paleta A como direção aprovada para esta landing page, preservando a distinção entre essa decisão e a identidade visual global da empresa, se esta ainda não estiver formalizada;
- mantenha layout claro e legível. Use gradientes, sombras e movimento apenas quando reforçarem a hierarquia ou ajudarem a contar a proposta da MSO.

## Hero e animações de rolagem

- Mantenha o cabeçalho fixo no topo durante a rolagem, com fundo legível sobre o conteúdo. Os links do menu devem apontar para seções existentes e parar abaixo do cabeçalho, sem deixar títulos encobertos. Mantenha todos os links úteis visíveis e acionáveis também em telas estreitas.
- Anime as seções reais da página conforme entram na área visível, com revelações coordenadas e escalonadas de títulos, textos, cards e elementos visuais. Use movimento curto e discreto para conduzir a leitura, sem prender nem substituir a rolagem nativa.
- Dê ao elemento circular abstrato do hero um movimento lento e leve, como flutuação ou pulsação. Ele deve complementar as animações das seções sem distrair da mensagem nem parecer uma funcionalidade real do produto.
- Mantenha estáveis os destinos do menu enquanto a animação acontece: não desloque o título âncora nem seu contêiner durante a entrada, para que o cabeçalho fixo não o cubra.
- O movimento deve apoiar a narrativa: uma necessidade cotidiana de um negócio local se transforma numa ferramenta de software adaptada, que ajuda a simplificar a rotina.
- Como funcionalidades concretas dos produtos ainda não foram especificadas, represente essa ideia com formas, linhas, tipografia ou composição abstrata. Não invente telas de sistema, métricas, dados, clientes ou capacidades de produto.
- Mantenha o nome “Meu Sistema Online” estático como wordmark textual; não crie nem anime um logotipo sem asset aprovado.
- A navegação vertical deve continuar nativa e previsível. Não prenda a rolagem, não force scroll-snap, não bloqueie avanço/retorno e não faça o conteúdo depender de uma animação terminar.
- Título, texto principal e CTA do hero devem estar visíveis e legíveis desde o carregamento inicial. As demais seções podem iniciar uma revelação com `opacity` e deslocamento curto vinculados à rolagem, sem depender de JavaScript ou de uma sequência terminar para expor o conteúdo.
- Mantenha o conteúdo no HTML acessível e mostre-o por completo em uma apresentação estática quando o recurso não for suportado ou quando o movimento reduzido estiver ativo.
- Respeite `prefers-reduced-motion`: desative movimentos ligados ao scroll e revele todo o conteúdo sem animação. Desative também a rolagem suave nesse modo. Mantenha uma apresentação estática equivalente quando JavaScript ou recursos de animação não estiverem disponíveis.
- Prefira efeitos leves e eficientes; não adicione biblioteca de animação, vídeo ou WebGL sem necessidade justificada. Não use movimento contínuo que distraia nem efeitos dependentes de hover.
- Revise a experiência em desktop e celular, incluindo toque, legibilidade, desempenho percebido, overflow e movimento reduzido.

## Conteúdo e estrutura

Proponha uma página de uma tela longa, com seções apenas quando ajudarem a explicar a proposta:

1. Cabeçalho com o nome “Meu Sistema Online” e navegação simples para seções existentes.
2. Abertura com uma mensagem direta sobre software acessível e próximo para quem empreende em Moreno e região, seguida do CTA para WhatsApp.
3. Como a MSO trabalha: partir de uma necessidade real, criar uma solução e, quando fizer sentido, adaptar uma base para negócios semelhantes.
4. Benefícios pretendidos: facilitar a rotina e apoiar os negócios na busca por rentabilidade e qualidade de vida. Não converter objetivos em garantias.
5. Seção de contato com telefone e WhatsApp.
6. Rodapé apenas com dados confirmados. Não invente razão social, CNPJ, endereço, e-mail, redes sociais, horário ou clientes.

Não invente catálogo de produtos, funcionalidades, preços, clientes, depoimentos, números de resultados, certificações ou casos de sucesso. Não use a história de “Seu João” e “Seu Zé” com nomes ou como depoimento; ela serve apenas para explicar internamente o modelo de criação e adaptação.

## Requisitos de implementação

- Preserve Next.js App Router e renderização no servidor para conteúdo e metadados.
- Use componentes client-side apenas para interações que realmente dependam do navegador.
- Preserve validação de host, canonical, robots e sitemap.
- Mantenha `noindex` até o conteúdo público ser aprovado e a publicação autorizada.
- Garanta responsividade, semântica, contraste, foco visível, navegação por teclado e respeito a `prefers-reduced-motion`.
- Evite dependências novas e imagens externas. Se não houver logo aprovado nos assets, use o nome em texto, sem inventar logotipo.
- Não altere DNS, certificados, infraestrutura, publicação ou configuração de indexação.
- Não faça commit nem push.

## Entrega

Implemente a página e atualize a documentação visual correspondente. Ao terminar, resuma as mudanças, liste os arquivos afetados e informe verificações feitas ou pendentes, incluindo revisão de acessibilidade e contraste. Não declare revisão visual sem observar a página renderizada.
