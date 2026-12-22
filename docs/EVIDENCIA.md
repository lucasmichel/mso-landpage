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

## Registro — wordmark no cabeçalho

- **Cenário:** rota institucional `/` em desenvolvimento local, com host `localhost`, em desktop e celular.
- **Resultado esperado:** “MeuSistemaOnline” aparece no cabeçalho com “Meu” regular, “Sistema” em negrito, “Online” coral e uma linha coral inferior; o nome acessível continua “Meu Sistema Online — início”.
- **Verificação planejada:** inspecionar desktop e celular no navegador, confirmar que o cabeçalho e a navegação não criam overflow horizontal e conferir o foco do link por teclado.
- **Status:** não verificado visualmente. O socket `/run/user/1000/docker.sock` retornou `permission denied` ao consultar o daemon rootless; a tentativa de iniciar o servidor Next local foi bloqueada com `listen EPERM` em `127.0.0.1:13300`. O host respondeu `200` ao HEAD de `next@16.5.2`; o GET inicial recebeu 11,8 MB de 45,6 MB em 120 segundos e expirou. A retomada baixou os 45.584.058 bytes, e o SHA-512 conferiu com o `pnpm-lock.yaml`. O Dockerfile usa `--fetch-timeout=600000 --network-concurrency=4`; ainda não foi possível testar o rebuild por falta de acesso ao daemon.
