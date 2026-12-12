# Guia editorial dos dossiês do Nocturna

Siga este guia ao escrever ou revisar qualquer dossiê, seja por pessoa ou por IA. O painel e a API recusam textos fora destas regras de pontuação.

## Tom e credibilidade

- Texto de jornalismo investigativo: claro, sóbrio, respeitoso com vítimas e famílias. Sem sensacionalismo, sem fórmulas de efeito ("e é aí que tudo muda", "mas há um detalhe").
- Cada afirmação factual precisa de fonte verificável (HTTPS) listada em **Fontes**. Não invente fontes, datas, números ou citações.
- Separe sempre o que está **documentado**, o que é **disputado** e o que **não foi demonstrado**. Classificação: `documented` (documentado), `unverified` (relato não verificado) ou `fiction` (ficção).
- Escreva os três idiomas (PT, EN e ES) com o mesmo conteúdo, adaptando a naturalidade de cada língua. Não traduza nomes próprios de obras, instituições e lugares quando o original for o usual.

## Pontuação (obrigatório)

- **Não use travessão (—) nem meia-risca (–).** A API recusa o texto.
  - Explicação no meio da frase: use vírgulas ou parênteses. "O retrato repetido depois de sua morte, o da jovem que teria ido a Hollywood, é..."
  - Enumeração intercalada: parênteses. "Esses fatos (a data, as vítimas e a cena) aparecem..."
  - Conclusão ou explicação: dois-pontos ou nova frase.
  - Intervalos e nomes compostos: hífen comum. "1610-1611", "Portland-Seattle". Em prosa, prefira "entre 1987 e 1988".
  - Subtítulos: sem travessão. "## O que o arquivo diz e o que não diz".
- Aspas: “ ” em português e inglês; « » ou “ ” em espanhol.
- Evite reticências e pontos de exclamação.

## Formatação do texto (Markdown simples)

O site converte estas marcas; o leitor nunca vê os símbolos:

- `## Subtítulo` (e `### Seção` se necessário), sempre em linha própria.
- `**negrito**` para datas, números ou termos-chave, com moderação (no máximo alguns por seção).
- `*itálico*` para títulos de obras, jornais e nomes científicos.
- Listas com `- item` ou `1. item`.
- Links: `[texto](https://...)`. Prefira colocar fontes na lista **Fontes**.
- Separe parágrafos com uma linha em branco. Não use tabelas, HTML, citações com `>` nem emojis.

Estrutura recomendada: resumo de 1 a 2 frases (até 300 caracteres), texto com 4 a 7 subtítulos, e uma seção final que separe documentado, disputado e não demonstrado.

## Anatomia de um dossiê

O método público está em [Como os dossiês são feitos](https://portalnocturna.com.br/pt/como-os-dossies-sao-feitos.html). Cada dossiê segue esta ordem:

1. **Aviso de conteúdo** (campo do painel, uma frase por idioma, até 400 caracteres, sem quebra de linha) quando o caso envolve crime violento, suicídio, mortes em massa ou violência contra crianças. Modelo: "Este dossiê trata de homicídio e violência sexual." / "This dossier deals with murder and sexual violence." / "Este dosier trata sobre homicidio y violencia sexual." Nomeie o tema, sem detalhes.
2. **Resumo sóbrio**: o que aconteceu, onde, quando e por que o caso importa, sem adjetivos de impacto.
3. **Linha do tempo** com datas verificáveis.
4. **O que está provado e o que está em disputa**: seção explícita separando documentado, disputado e não demonstrado.
5. **Contexto**: lugar, época, investigação, impacto nas vítimas e na comunidade.
6. **Fontes primárias** (decisões judiciais, documentos oficiais, arquivos de imprensa) na lista Fontes; materiais complementares em Explore mais.
7. **Fechamento** gerado pelo site: classificação, datas de publicação e de atualização, responsável editorial e link para o método, além de três dossiês próximos ("Continue explorando") e o link para a política de comentários.

Títulos descrevem o caso, não o rotulam: prefira o nome da vítima, o lugar e o fato ("Jun Lin: o assassinato em Montreal e o julgamento") a apelidos midiáticos ("O Canibal de Montreal"). Se o apelido for parte da história, explique-o no texto.

## Casos em andamento

- Para pessoas acusadas e não condenadas, escreva "acusado de", "segundo a acusação", "a defesa nega". Preserve a presunção de inocência e não antecipe veredito.
- Registre no texto a data da última checagem ("até 19 de outubro de 2026") e atualize o campo **Atualizado em** a cada revisão.
- Revise os casos em andamento a cada trimestre (decisões novas, recursos, execuções, identificações).
- Nunca publique notas internas ("atualizar antes de publicar", "verificar"): resolva a pendência ou deixe o dossiê em revisão.
- Não publique duas versões do mesmo caso. Atualize o dossiê existente; se a versão nova tiver outro identificador, tire a antiga do ar e redirecione o endereço antigo em `vercel.json`.

## Checklist antes de publicar

- [ ] Três idiomas completos, com o mesmo conteúdo.
- [ ] Toda afirmação factual tem fonte HTTPS na lista Fontes; nada inventado.
- [ ] Seção que separa documentado, disputado e não demonstrado.
- [ ] Aviso de conteúdo preenchido nos três idiomas quando o caso pede.
- [ ] Título e resumo sem sensacionalismo e sem notas internas.
- [ ] Linguagem de presunção de inocência em casos sem condenação.
- [ ] Localização aproximada marcada em crimes, vítimas e residências.
- [ ] Sem travessões; Markdown simples.
- [ ] Classificação correta (documentado, relato não verificado ou ficção).
- [ ] Datas de publicação e atualização corretas.

## Correções em lote pelo painel

Revisões editoriais preparadas pelo desenvolvedor ficam em `dist/admin/text-fixes.json` e aparecem no painel como **Revisão de texto pendente** enquanto ainda se aplicam. Cada item troca um trecho (`from` → `to`), preenche um campo vazio (`set`, usado para o aviso de conteúdo) ou muda a situação da história (`field: "status"`). Baixe a cópia de segurança antes de aplicar.

## Localização

- **Padrão: local exato.** Posicione as coordenadas no lugar do episódio e, se for um lugar público com nome conhecido, preencha **Nome ou endereço público** (ex.: "Edifício Martinelli, São Paulo"). O Street View é opcional.
- **Marque "Mostrar localização aproximada"** em crimes, locais ligados a vítimas, residências, escolas atingidas e qualquer ponto que identifique pessoas. O site publica só a região (cerca de 1 km), sem endereço nem Street View.
- Cidade, região e país sempre preenchidos.

## Texto pronto para pedir um dossiê a uma IA

> Escreva um dossiê para o Nocturna seguindo o GUIA-EDITORIAL.md: jornalismo investigativo sóbrio, fontes HTTPS verificáveis, separação entre documentado, disputado e não demonstrado; três versões (PT, EN, ES) com título, resumo de até 300 caracteres e texto em Markdown simples (## subtítulos, **negrito** com moderação, *itálico* para obras). Não use travessão (—) nem meia-risca (–): use vírgulas, parênteses, dois-pontos ou hífen. Informe o local exato (nome ou endereço público para o Google Maps) ou indique que a localização deve ser aproximada, em casos de crime, vítimas ou residências. Inclua um aviso de conteúdo de uma frase por idioma se o caso envolver crime violento, suicídio, mortes em massa ou violência contra crianças, e uma seção que separe o que está provado do que está em disputa.
