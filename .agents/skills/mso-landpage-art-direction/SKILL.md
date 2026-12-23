---
name: mso-landpage-art-direction
description: Planeje direção de arte, selecione ou gere mídias para páginas do mso-landpage; não para ajustes de texto, layout ou auditoria de acessibilidade.
---

# Direção de arte e mídia — mso-landpage

## Brief de mídia

Antes de escolher ou gerar um ativo, registre:

- função do ativo na história da página e conteúdo que ele ajuda a explicar;
- sujeito, ação e contexto reais, com fatos e referências fornecidos/aprovados;
- enquadramento, composição, hierarquia do ponto focal, espaço para texto, paleta, material, luz e atmosfera;
- proporção e variantes necessárias para desktop/celular;
- texto que precisa aparecer exatamente (ou a decisão de não incluir texto na imagem);
- movimento, duração e transição para vídeo, quando aplicável;
- alternativa estática, poster, alt text ou indicação de imagem decorativa;
- origem, titularidade, direitos de imagem, licença e necessidade de rotular mídia sintética.

## Prompts para imagem

Use uma descrição de cena em linguagem clara, não uma lista de adjetivos: sujeito + ação + contexto + composição + iluminação/material + direção de estilo + requisitos de entrega. Descreva o que deve permanecer consistente entre variantes e o que precisa mudar. Prefira composições com leitura clara e espaço negativo deliberado quando haverá texto HTML sobreposto.

Não peça ao gerador para criar logotipos, screenshots de interface com texto preciso, marcas de terceiros ou detalhes factuais não fornecidos. Renderize títulos, preços, rótulos e conteúdo factual como HTML para controle, acessibilidade e responsividade. Quando texto dentro da imagem for imprescindível, revisar caractere por caractere e manter alternativa acessível.

## Prompts para vídeo

Descreva uma tomada por vez: sujeito e ação, cenário, enquadramento/movimento de câmera, luz, ritmo, estilo e som apenas se houver propósito. Para continuidade, indique os elementos que devem permanecer invariáveis e especifique quadro inicial/final apenas quando o fluxo e a ferramenta suportarem. Planeje corte em loop, poster, autoplay sem som, controles quando houver áudio e alternativa para movimento reduzido.

Não fixe resolução, duração, proporção, formato ou disponibilidade de função com base em um artigo promocional. Confirme os parâmetros atuais na documentação oficial da ferramenta escolhida antes de gerar. Não use áudio/vídeo para transmitir informação essencial que não esteja disponível em texto.

## Direção visual

- Derive cor, textura, escala e luz do brief aprovado e da identidade MSO, não de um moodboard externo tomado como marca.
- Use uma metáfora visual coerente e uma paleta com contraste testado. Cor e gradiente devem guiar compreensão ou hierarquia; evitar efeitos que disputem atenção com conteúdo.
- Mantenha o conteúdo principal dominante. Use mídia sob medida quando trouxer significado; se for só decoração, avalie se é necessária.
- Não copie wordmarks, ícones proprietários, composição distintiva ou identidade visual de outra empresa.
- Trate referências como inspiração de técnica/composição; registre autoria e procedência dos ativos usados.

## Entrega e integração

Especifique nome de arquivo, formato, dimensões/proporção alvo, ponto focal/crop para mobile, texto alternativo e otimização. Guarde ativos aprovados no projeto com caminhos relativos e licença/proveniência rastreável. Nunca referencie caminho local absoluto de máquina ou URL de download temporária no código final.

Antes de usar qualquer serviço de geração, integração, skill ou CLI, confira disponibilidade, política, termos, custo e o que será enviado ao serviço. Não instale nem execute ferramentas de geração sem revisar o comando e suas permissões. Não envie conteúdo confidencial, dados de cliente ou materiais sem direitos de uso.

Na revisão, verifique a composição renderizada no desktop e celular, recorte, contraste do texto sobre mídia, compressão, carregamento, movimento reduzido e alternativa sem mídia.

## Evidência da revisão

Registre no [aceite da Landing](../../../docs/EVIDENCIA.md) a fonte/licença, a comparação do recorte nas larguras testadas e a alternativa estática ou sem mídia, quando aplicável. Renderização local não prova que o novo ativo está publicado.
