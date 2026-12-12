# Auditoria editorial, dezembro de 2026

Revisão dos 104 dossiês publicados em portalnocturna.com.br, feita a partir do plano de ajustes para o AdSense (Onda 1 e Onda 2). A leitura foi feita pela API pública, sem alterar o banco. As correções ficam em `dist/admin/text-fixes.json` e são aplicadas pelo painel (**Revisão de texto pendente**), depois de baixar a cópia de segurança.

## Problemas encontrados e correções preparadas

1. **Notas internas publicadas.** O dossiê `christa-pike-colleen-slemmer-knoxville-1995` exibia no resumo e no texto, nos três idiomas, avisos como "ATUALIZAÇÃO NECESSÁRIA antes de publicar". As seis frases são removidas.
2. **Dossiê duplicado.** O mesmo caso aparece em `christa-pike-colleen-slemmer-knoxville-1995` (1º de outubro) e em `christa-pike-colleen-slemmer-revisao-outubro-2026` (11 de outubro, mais completo e atualizado). A versão antiga passa para rascunho, e seus endereços nos três idiomas redirecionam (308) para a revisão (`vercel.json`).
3. **Avisos de conteúdo.** 68 dossiês recebem um aviso de uma frase nos três idiomas, mostrado acima do título (tabela abaixo).
4. **Títulos com apelidos sensacionalistas.** Três títulos são reescritos nos três idiomas, mantendo o apelido apenas no texto, onde é explicado:
   - "O “Canibal de Montreal”: o assassinato de Jun Lin…" vira "Jun Lin: o assassinato em Montreal e o que o julgamento provou";
   - "Os Canibais de Garanhuns: … além do horror" vira "Garanhuns: três vítimas, dois julgamentos e a história por trás do caso";
   - "Pedro Alonso López: o Monstro dos Andes…" vira "Pedro Alonso López: os crimes nos Andes e a conta que os processos não fecham".

   Os endereços (slugs) não mudam.

## O que foi verificado e está em ordem

- Todos os dossiês têm ao menos 3 fontes HTTPS.
- Os três idiomas têm extensão equivalente (nenhuma versão com menos de 70% do texto da maior).
- Os textos têm entre 681 e cerca de 2.000 palavras em português.
- Não há travessões.
- O dossiê de Eugene Albert Horsch, caso em andamento, já afirma que ele "não foi acusado pelas mortes ou desaparecimentos" e data a última checagem (19 de outubro de 2026).
- Mantidos por serem nomes do próprio caso ou do tema, e não rótulos de pessoas:
  - "Mr Cruel", apelido usado pela polícia de Victoria;
  - "Chupacabra" e "Poveglia… lenda de terror", que tratam de lenda e criptozoologia.

## Pendências editoriais (exigem pesquisa e não foram alteradas)

- **Seção "o que está provado e o que está em disputa".** A maioria dos dossiês termina com uma seção sobre os limites da prova ("Limites da prova", "O que permanece em aberto"), mas com títulos variados. Uma heurística não encontrou seção desse tipo, com título reconhecível, em 34 dossiês. Ao revisar cada lote, padronize o fechamento conforme a anatomia em GUIA-EDITORIAL.md.
- **Data do evento.** 26 dossiês não têm o campo Data do evento preenchido.
- **Casos em andamento a revisar a cada trimestre:**
  - Christa Pike (situação judicial e médica após 30 de setembro de 2026);
  - Eugene Albert Horsch;
  - Dr. Gloves;
  - University of Cosmic Intelligence;
  - Serra Leoa (BBC);
  - MH370 (buscas de 2025-2026);
  - Joanna Lopez.
- **Dossiês-âncora do plano**:
  - Bella/Hagley Wood (modelo);
  - Renraku Matsumura;
  - Todd Kohlhepp;
  - Katherine Ann Olson;
  - Armin Meiwes;
  - Kuřim;
  - Eugene Albert Horsch.
  
  Todos já recebem o aviso de conteúdo (exceto Renraku Matsumura, que não trata de violência) e o novo fechamento da página. Ao revisar cada um, padronize o fechamento conforme a anatomia em GUIA-EDITORIAL.md.
- **Regra das duas fontes.** A página de método não menciona a exigência de duas fontes independentes. Só acrescente essa regra se ela descrever a prática real.

## Avisos de conteúdo

| Dossiê | Aviso (PT) |
|---|---|
| `alejandra-ico-chub-femicidio-chisec-justica` | de feminicídio |
| `amityville-defeo-lutz-1974-1976` | de homicídio e violência contra crianças ou adolescentes |
| `anneliese-michel-klingenberg-1976` | da morte de uma jovem após exorcismos |
| `aokigahara-mar-de-arvores-monte-fuji` | de suicídio |
| `armin-meiwes-bernd-brandes-julgamento-consentimento` | de homicídio e canibalismo |
| `assassinato-jun-lin-montreal-2012` | de homicídio e canibalismo |
| `assassinatos-lago-bodom-espoo-1960` | de homicídio |
| `ayotzinapa-43-iguala-2014` | de desaparecimento forçado e violência |
| `bella-olmo-da-bruxa-hagley-wood` | de homicídio |
| `canibais-de-garanhuns-tres-vitimas-dois-julgamentos` | de homicídio e canibalismo |
| `casa-dos-lamentos-guanajuato` | de relatos lendários de assassinatos e suicídio |
| `castelinho-rua-apa-1937` | de homicídio e suicídio |
| `castelo-cachtice-condessa-erzsebet-bathory` | de homicídio e tortura |
| `cecil-hotel-historia-los-angeles` | de homicídio e suicídio |
| `charles-manson-familia-tate-labianca-1969` | de homicídio |
| `chernobyl-desastre-nuclear-1986` | de um desastre com muitas vítimas |
| `christa-pike-colleen-slemmer-knoxville-1995` | de homicídio e tortura |
| `christa-pike-colleen-slemmer-revisao-outubro-2026` | de homicídio e tortura |
| `christine-chubbuck-1974` | de suicídio |
| `columbine-high-school-1999` | de um ataque a uma escola, homicídio e suicídio |
| `craig-peyer-cara-knott-mercy-road-1986` | de homicídio |
| `dalia-negra-elizabeth-short-1947` | de homicídio e mutilação |
| `death-avenue-nova-york-trens-cowboys` | de mortes de crianças |
| `desaparecimentos-vale-da-morte-1996-2022` | de mortes sem explicação definitiva |
| `don-henry-kevin-ives-trilhos-arkansas-1987` | de homicídio e violência contra crianças ou adolescentes |
| `dr-gloves-fotografias-investigacao` | de suspeita de abuso de crianças |
| `eugene-albert-horsch-investigacao-casa-olney` | da investigação de mortes e desaparecimentos de mulheres |
| `explosoes-guadalajara-1992-analco` | de um desastre com muitas vítimas |
| `frog-boys-daegu-cinco-meninos-1991` | de homicídio e violência contra crianças ou adolescentes |
| `gabriel-kuhn-blumenau-2007` | de homicídio, violência sexual e violência contra crianças ou adolescentes |
| `heavens-gate-portao-do-ceu` | de suicídio e mortes em massa |
| `ilha-das-bonecas-xochimilco` | da morte de uma criança |
| `ilha-de-poveglia-veneza` | de mortes em massa |
| `irmaos-bever-broken-arrow-2015` | de homicídio e violência contra crianças ou adolescentes |
| `irmaos-ibraim-pedro-henrique-oliveira` | de homicídio e violência sexual |
| `jennifer-fairgate-misterio-do-quarto-2805` | de uma morte sem explicação definitiva |
| `jim-jones-templo-dos-povos-jonestown-1978` | de mortes em massa, suicídio e mortes de crianças |
| `julgamentos-bruxas-de-salem-1692` | de execuções |
| `katherine-ann-olson-michael-john-anderson-craigslist` | de homicídio |
| `kurim-barbora-skrlova-abuso-criancas-2007` | de maus-tratos contra crianças |
| `lazaro-barbosa-de-souza-2021` | de homicídio e violência sexual |
| `lobisomem-iml-curitiba-paraibinha` | de uma morte violenta |
| `madeleine-mccann-praia-da-luz` | do desaparecimento de uma criança |
| `mascaras-de-chumbo-morro-do-vintem-1966` | de mortes sem explicação definitiva |
| `massacre-de-realengo-2011` | de um ataque a uma escola, mortes de crianças e suicídio |
| `massacre-de-suzano-2019` | de um ataque a uma escola e homicídio |
| `meninos-de-deus-children-of-god` | de abuso sexual de crianças |
| `michelle-wilkins-craigslist-aurora-dynel-lane` | de violência contra uma gestante e a morte de um bebê |
| `mothman-point-pleasant-silver-bridge-1966-1967` | de um desastre com muitas vítimas |
| `mr-cruel-melbourne-casos-1987-1991` | de homicídio e abuso sexual de crianças |
| `muecate-nampula-25-mortes-familia-muhamade-2021` | de mortes sem explicação definitiva |
| `mulher-de-isdalen-bergen-1970` | de uma morte sem explicação definitiva |
| `omayra-sanchez-armero-1985` | de um desastre com muitas vítimas e a morte de uma criança |
| `passo-dyatlov-ural-1959` | de mortes sem explicação definitiva |
| `pedro-alonso-lopez-monstro-dos-andes` | de homicídio e abuso sexual de crianças |
| `revisao-caso-evandro-guaratuba-1992` | de homicídio, violência contra crianças ou adolescentes e tortura |
| `revisao-incendio-edificio-joelma-1974` | de um desastre com muitas vítimas |
| `robert-pickton-mulheres-desaparecidas-vancouver` | de homicídio |
| `roberto-wagner-fernandes-tres-mortes-florida-londrina` | de homicídio e violência sexual |
| `rodney-alcala-assassino-the-dating-game` | de homicídio, violência sexual e violência contra crianças ou adolescentes |
| `rodney-marks-morte-metanol-polo-sul` | de uma morte sem explicação definitiva |
| `rui-pedro-teixeira-mendonca-lousada-1998` | do desaparecimento de uma criança |
| `serra-leoa-comercio-suposto-partes-humanas-investigacao-bbc` | de supostos assassinatos rituais |
| `todd-kohlhepp-superbike-kala-brown-sete-homicidios` | de homicídio e violência sexual |
| `university-of-cosmic-intelligence-desaparecidos` | de desaparecimentos, inclusive de crianças |
| `voo-mh370-2014` | de um desastre com muitas vítimas |
| `xavier-dupont-de-ligonnes-nantes-2011` | de homicídio e violência contra crianças ou adolescentes |
| `yuba-county-five-desaparecimento-1978` | de mortes sem explicação definitiva |
