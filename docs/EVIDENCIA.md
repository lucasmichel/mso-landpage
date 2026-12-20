# Evidência de aceite da Landing

Use esta ficha junto ao brief do projeto. Antes de editar, registre rota, cenário, resultado esperado e comando ou procedimento de verificação.

| Critério | Evidência esperada |
| --- | --- |
| Build e tipo | Comando, revisão e código de saída. |
| Homologação | Host institucional aprovado, HTTP 200, faixa visível, metadado `noindex, nofollow`, `robots.txt` permitindo ler o noindex e sem Sitemap; sitemap sem URLs; ausência do canonical no HTML. Host desconhecido responde 404. |
| Produção simulada | Indique que é local. Para o modo aprovado e indexável, prove ausência da faixa HML, canonical e sitemap do host aprovado e resultado de robots. Não use simulação como autorização de indexação ou como prova de que produção está ativa. |
| Mobile e acessibilidade | Inspecione a mesma rota no navegador em celular e desktop. Registre viewport, captura/medida, overflow, CTA e menu, teclado e foco, contraste e movimento reduzido. Automação não prova conformidade nem substitui verificação manual. |
| Publicação | Separe CI, marcador `MSO_LANDING_DEPLOYED:<SHA>`, revisão efetivamente ativa e smoke no destino. CI verde com deploy na fila não prova publicação. HTTP 200 em revisão anterior reprova o aceite da nova. |
| Rollback | Registre se foi testado, apenas planejado ou não se aplica, conforme o escopo. Não inicie deploy/reinício para produzir evidência. |

Atribua a cada critério **comprovado**, **reprovado**, **não verificado** ou **não se aplica** (com justificativa). Guarde revisão, ambiente, URL/comando, resultado esperado e observado e evidência. Se houve regressão, repita o mesmo caso antes/depois quando possível; se não puder automatizar, documente os passos e a limitação. Não copie segredos, dados de clientes nem material sem licença.

O sensor automatizado existente é `.agent/check-cycle.sh <identificador-único>`; use apenas em laboratório local rootless com as dependências já autorizadas. Ele compila, roda dois modos em contêineres descartáveis e usa `.agent/landing-sensor.py` com um navegador compatível. Registre qualquer dependência ausente e não atribua ao sensor cobertura que ele não executou.
