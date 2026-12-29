"""Textos das páginas institucionais (Sobre, Contato, método, comentários e perguntas frequentes) em PT, EN e ES.

Cada seção é (subtítulo, [parágrafos]) ou (subtítulo, {"list": [itens]}). Nos textos, {email} vira o link de
contato e [[página|texto]] vira um link para outra página do site (chaves de SITE_PAGES em build_pages.py).
Ao mudar uma regra descrita aqui, atualize PAGES_UPDATED: a data aparece no fim de cada página.
Não descreva práticas que o site não segue (veja GUIA-EDITORIAL.md).
"""

PAGES_UPDATED = "2026-12-29"

INFO_PAGES = {
    "about": {
        "pt": {
            "title": "Sobre o Nocturna", "back": "Voltar ao atlas",
            "description": "O que é o Nocturna, o que você encontra nos dossiês, quem mantém o projeto e como pedir correções.",
            "lead": "O Nocturna é um atlas interativo de histórias incomuns ligadas a lugares reais. Em vez de uma lista de casos, o ponto de partida é o mapa: você escolhe uma cidade ou um ponto do globo e descobre o que aconteceu ali e nos arredores.",
            "sections": [
                ("O que você encontra aqui", ["Dossiês sobre crimes e casos não resolvidos, desaparecimentos, fenômenos sem explicação aceita, acidentes e desastres, lendas e lugares marcados pela história. Cada dossiê tem versões em português, inglês e espanhol, com resumo, texto completo, localização no mapa, lista de fontes e sugestões de leitura para continuar a investigação."]),
                ("Como trabalhamos", ["Os dossiês partem de fontes públicas e verificáveis, separam o que está documentado do que é disputado ou não foi demonstrado e recebem uma classificação: documentado, relato não verificado ou ficção. O método completo, incluindo o cuidado com vítimas, casos em andamento e localização, está em [[method|Como os dossiês são feitos]]."]),
                ("Correções", ["Se você encontrar um erro, uma fonte quebrada ou uma informação desatualizada, escreva para {email}. Analisamos cada pedido e corrigimos o texto quando necessário. Familiares e pessoas citadas também podem pedir a revisão de trechos que as envolvam. Veja os detalhes em [[contact|Contato]]."]),
                ("Comentários", ["Leitores podem comentar os dossiês sem criar conta. Todo comentário passa por moderação antes de aparecer, conforme a [[comments|Política de comentários]]."]),
                ("Quem faz o Nocturna", ["O Nocturna é um projeto independente mantido por Rafael Correia. Contato: {email}. Dúvidas comuns estão em [[faq|Perguntas frequentes]]."]),
            ],
        },
        "en": {
            "title": "About Nocturna", "back": "Back to the atlas",
            "description": "What Nocturna is, what the dossiers contain, who runs the project and how to request corrections.",
            "lead": "Nocturna is an interactive atlas of unusual stories tied to real places. Instead of a list of cases, the starting point is the map: you choose a city or a point on the globe and discover what happened there and nearby.",
            "sections": [
                ("What you will find here", ["Dossiers on crimes and unsolved cases, disappearances, phenomena without an accepted explanation, accidents and disasters, legends and places marked by history. Each dossier has Portuguese, English and Spanish versions, with a summary, the full text, a map location, a list of sources and suggested reading to continue the investigation."]),
                ("How we work", ["Dossiers start from public, verifiable sources, separate what is documented from what is disputed or has not been shown, and carry a classification: documented, unverified account or fiction. The full method, including how we handle victims, ongoing cases and locations, is in [[method|How the dossiers are made]]."]),
                ("Corrections", ["If you find an error, a broken source or outdated information, write to {email}. We review every request and correct the text when needed. Relatives and people mentioned can also ask us to review passages that concern them. See the details on the [[contact|Contact]] page."]),
                ("Comments", ["Readers can comment on dossiers without an account. Every comment is moderated before it appears, under the [[comments|Comment policy]]."]),
                ("Who runs Nocturna", ["Nocturna is an independent project run by Rafael Correia. Contact: {email}. Common questions are answered in the [[faq|FAQ]]."]),
            ],
        },
        "es": {
            "title": "Acerca de Nocturna", "back": "Volver al atlas",
            "description": "Qué es Nocturna, qué contienen los dosieres, quién mantiene el proyecto y cómo solicitar correcciones.",
            "lead": "Nocturna es un atlas interactivo de historias insólitas ligadas a lugares reales. En lugar de una lista de casos, el punto de partida es el mapa: eliges una ciudad o un punto del globo y descubres qué ocurrió allí y en los alrededores.",
            "sections": [
                ("Qué encontrarás aquí", ["Dosieres sobre crímenes y casos sin resolver, desapariciones, fenómenos sin explicación aceptada, accidentes y desastres, leyendas y lugares marcados por la historia. Cada dosier tiene versiones en portugués, inglés y español, con resumen, texto completo, ubicación en el mapa, lista de fuentes y lecturas sugeridas para seguir investigando."]),
                ("Cómo trabajamos", ["Los dosieres parten de fuentes públicas y verificables, separan lo documentado de lo que está en disputa o no se ha demostrado y llevan una clasificación: documentado, relato no verificado o ficción. El método completo, incluido el cuidado con las víctimas, los casos en curso y la ubicación, está en [[method|Cómo se hacen los dosieres]]."]),
                ("Correcciones", ["Si encuentras un error, una fuente rota o información desactualizada, escribe a {email}. Revisamos cada solicitud y corregimos el texto cuando es necesario. Los familiares y las personas mencionadas también pueden pedir la revisión de los pasajes que les conciernen. Consulta los detalles en [[contact|Contacto]]."]),
                ("Comentarios", ["Los lectores pueden comentar los dosieres sin crear una cuenta. Todo comentario pasa por moderación antes de aparecer, según la [[comments|Política de comentarios]]."]),
                ("Quién hace Nocturna", ["Nocturna es un proyecto independiente a cargo de Rafael Correia. Contacto: {email}. Las dudas habituales están en [[faq|Preguntas frecuentes]]."]),
            ],
        },
    },
    "method": {
        "pt": {
            "title": "Como os dossiês são feitos", "back": "Voltar ao atlas",
            "description": "O método editorial do Nocturna: fontes, verificação, classificação, casos em andamento, imagens, localização, comentários e correções.",
            "lead": "O Nocturna é um atlas de histórias incomuns ligadas a lugares reais. Cada dossiê parte de fontes públicas e verificáveis: decisões e processos judiciais, relatórios oficiais, arquivos de jornais e revistas, livros e estudos acadêmicos. Toda afirmação factual do texto deve poder ser conferida nas fontes listadas ao final dele. Não inventamos fontes, datas, números nem citações.",
            "sections": [
                ("Como escolhemos e verificamos", ["Escolhemos histórias com registro documental suficiente para sustentar um texto completo. Quando o registro é fraco, a história entra como relato, não como fato (veja a classificação abaixo). Damos preferência à fonte primária: a decisão judicial antes da reportagem sobre ela, o documento oficial antes do resumo de imprensa.", "Quando as versões de um caso divergem, apresentamos a divergência e indicamos o que está documentado, o que é disputado e o que não foi demonstrado. Essa separação faz parte de cada dossiê, no próprio texto ou em uma seção final."]),
                ("A classificação de cada história", {"list": [
                    "Documentado: os fatos centrais estão registrados em fontes confiáveis, como documentos oficiais, decisões judiciais ou imprensa de referência.",
                    "Relato não verificado: a história circula em relatos, tradição oral ou testemunhos, mas os fatos centrais não puderam ser confirmados. O dossiê explica de onde vem o relato e o que se sabe sobre ele.",
                    "Ficção: obra ou lenda declaradamente ficcional, apresentada como tal.",
                ]}),
                ("Casos em andamento e pessoas citadas", ["Em investigações em curso e casos sem julgamento, escrevemos na linguagem da acusação: quem não foi condenado é tratado como suspeito ou acusado, nunca como autor. Revisamos esses dossiês quando há decisão, acusação formal ou arquivamento, e a data da última atualização aparece no fim de cada dossiê."]),
                ("Imagens e tom", ["Escrevemos com sobriedade, sem sensacionalismo. Não publicamos fotos de corpos, de cenas de crime ou de instrumentos de violência, nem detalhes gráficos que não sejam necessários para entender o caso. Os dossiês não trazem fotos próprias; quando indicamos imagens, documentos ou vídeos, eles aparecem como links externos na seção Explore mais, com o tipo de material indicado. Dossiês que descrevem crimes violentos, suicídio, mortes em massa ou violência contra crianças começam com um aviso de conteúdo, logo acima do título."]),
                ("Localização no mapa", ["Muitos casos envolvem pessoas reais. Em crimes, locais ligados a vítimas e residências, o mapa mostra apenas a região aproximada (cerca de 1 km), sem endereço nem Street View. Lugares públicos, como monumentos, edifícios conhecidos e sítios naturais, aparecem no ponto exato."]),
                ("Comentários", ["Leitores podem comentar sem criar conta. Todo comentário passa por moderação antes de aparecer, conforme a [[comments|Política de comentários]]. Comentários que tragam fontes novas são bem-vindos e podem levar a uma atualização do dossiê."]),
                ("Correções e atualizações", ["Se você encontrar um erro, uma fonte quebrada ou uma informação desatualizada, escreva para {email}, informando o endereço da página e, se possível, a fonte que sustenta a correção. Analisamos cada pedido, corrigimos o texto quando necessário e atualizamos a data exibida no dossiê. Familiares e pessoas citadas também podem pedir a revisão de trechos que as envolvam."]),
            ],
            "note": "O Nocturna é mantido por Rafael Correia. Esta página complementa as páginas [[about|Sobre]] e [[privacy|Privacidade]].",
        },
        "en": {
            "title": "How the dossiers are made", "back": "Back to the atlas",
            "description": "Nocturna's editorial method: sources, verification, classification, ongoing cases, images, location, comments and corrections.",
            "lead": "Nocturna is an atlas of unusual stories tied to real places. Each dossier starts from public, verifiable sources: court rulings and case files, official reports, newspaper and magazine archives, books and academic studies. Every factual claim in the text should be checkable in the sources listed at the end. We do not invent sources, dates, figures or quotations.",
            "sections": [
                ("How we choose and verify", ["We choose stories with enough documentary record to support a full text. When the record is weak, the story is presented as an account, not as fact (see the classification below). We prefer the primary source: the court ruling before the report about it, the official document before the press summary.", "When accounts of a case diverge, we present the differences and indicate what is documented, what is disputed and what has not been shown. This separation is part of each dossier, in the text itself or in a closing section."]),
                ("How each story is classified", {"list": [
                    "Documented: the central facts are recorded in reliable sources, such as official documents, court rulings or reputable press.",
                    "Unverified account: the story circulates through accounts, oral tradition or testimony, but the central facts could not be confirmed. The dossier explains where the account comes from and what is known about it.",
                    "Fiction: an openly fictional work or legend, presented as such.",
                ]}),
                ("Ongoing cases and people mentioned", ["In ongoing investigations and cases without a trial, we write in the language of the accusation: anyone not convicted is treated as a suspect or defendant, never as the perpetrator. We review these dossiers when there is a ruling, a formal charge or a dismissal, and the date of the latest update appears at the end of each dossier."]),
                ("Images and tone", ["We write soberly, without sensationalism. We do not publish photos of bodies, crime scenes or instruments of violence, nor graphic details that are not needed to understand the case. Dossiers do not carry their own photos; when we point to images, documents or videos, they appear as external links in the Explore further section, with the type of material indicated. Dossiers that describe violent crime, suicide, mass deaths or violence against children open with a content warning just above the title."]),
                ("Location on the map", ["Many cases involve real people. For crimes, places linked to victims and private homes, the map shows only the approximate area (about 1 km), with no address or Street View. Public places, such as monuments, well-known buildings and natural sites, appear at the exact point."]),
                ("Comments", ["Readers can comment without an account. Every comment is moderated before it appears, under the [[comments|Comment policy]]. Comments that bring new sources are welcome and may lead to an update of the dossier."]),
                ("Corrections and updates", ["If you find an error, a broken source or outdated information, write to {email} with the page address and, if possible, the source that supports the correction. We review every request, correct the text when needed and update the date shown on the dossier. Relatives and people mentioned can also ask us to review passages that concern them."]),
            ],
            "note": "Nocturna is run by Rafael Correia. This page complements the [[about|About]] and [[privacy|Privacy]] pages.",
        },
        "es": {
            "title": "Cómo se hacen los dosieres", "back": "Volver al atlas",
            "description": "El método editorial de Nocturna: fuentes, verificación, clasificación, casos en curso, imágenes, ubicación, comentarios y correcciones.",
            "lead": "Nocturna es un atlas de historias insólitas ligadas a lugares reales. Cada dosier parte de fuentes públicas y verificables: sentencias y expedientes judiciales, informes oficiales, archivos de periódicos y revistas, libros y estudios académicos. Toda afirmación factual del texto debe poder comprobarse en las fuentes citadas al final. No inventamos fuentes, fechas, cifras ni citas.",
            "sections": [
                ("Cómo elegimos y verificamos", ["Elegimos historias con registro documental suficiente para sostener un texto completo. Cuando el registro es débil, la historia se presenta como relato, no como hecho (consulta la clasificación más abajo). Preferimos la fuente primaria: la sentencia antes que la noticia sobre ella, el documento oficial antes que el resumen de prensa.", "Cuando las versiones de un caso difieren, presentamos las diferencias e indicamos qué está documentado, qué está en disputa y qué no se ha demostrado. Esa separación forma parte de cada dosier, en el propio texto o en una sección final."]),
                ("La clasificación de cada historia", {"list": [
                    "Documentado: los hechos centrales constan en fuentes fiables, como documentos oficiales, sentencias judiciales o prensa de referencia.",
                    "Relato no verificado: la historia circula en relatos, tradición oral o testimonios, pero los hechos centrales no pudieron confirmarse. El dosier explica de dónde viene el relato y qué se sabe de él.",
                    "Ficción: obra o leyenda declaradamente ficticia, presentada como tal.",
                ]}),
                ("Casos en curso y personas mencionadas", ["En investigaciones abiertas y casos sin juicio, escribimos con el lenguaje de la acusación: quien no ha sido condenado es tratado como sospechoso o acusado, nunca como autor. Revisamos esos dosieres cuando hay sentencia, acusación formal o archivo, y la fecha de la última actualización aparece al final de cada dosier."]),
                ("Imágenes y tono", ["Escribimos con sobriedad, sin sensacionalismo. No publicamos fotos de cuerpos, escenas del crimen o instrumentos de violencia, ni detalles gráficos que no sean necesarios para entender el caso. Los dosieres no incluyen fotos propias; cuando señalamos imágenes, documentos o vídeos, aparecen como enlaces externos en la sección Explora más, con el tipo de material indicado. Los dosieres que describen crímenes violentos, suicidio, muertes masivas o violencia contra menores empiezan con un aviso de contenido, justo encima del título."]),
                ("Ubicación en el mapa", ["Muchos casos involucran a personas reales. En crímenes, lugares vinculados a víctimas y viviendas, el mapa muestra solo la zona aproximada (alrededor de 1 km), sin dirección ni Street View. Los lugares públicos, como monumentos, edificios conocidos y parajes naturales, aparecen en el punto exacto."]),
                ("Comentarios", ["Los lectores pueden comentar sin crear una cuenta. Todo comentario pasa por moderación antes de aparecer, según la [[comments|Política de comentarios]]. Los comentarios que aporten fuentes nuevas son bienvenidos y pueden dar lugar a una actualización del dosier."]),
                ("Correcciones y actualizaciones", ["Si encuentras un error, una fuente rota o información desactualizada, escribe a {email} indicando la dirección de la página y, si es posible, la fuente que respalda la corrección. Revisamos cada solicitud, corregimos el texto cuando es necesario y actualizamos la fecha que muestra el dosier. Los familiares y las personas mencionadas también pueden pedir la revisión de los pasajes que les conciernen."]),
            ],
            "note": "Nocturna está a cargo de Rafael Correia. Esta página complementa las páginas [[about|Acerca de]] y [[privacy|Privacidad]].",
        },
    },
    "comments": {
        "pt": {
            "title": "Política de comentários", "back": "Voltar ao atlas",
            "description": "Regras de moderação dos comentários do Nocturna: o que é publicado, o que é recusado e como pedir a remoção de um comentário.",
            "lead": "Os comentários existem para acrescentar contexto, fontes e memória aos dossiês. Qualquer pessoa pode comentar sem criar conta, informando apenas um nome público e o texto. Nenhum comentário aparece no site antes de ser lido e aprovado pela moderação.",
            "sections": [
                ("O que publicamos", {"list": [
                    "Informações, lembranças e perguntas relacionadas ao caso ou ao lugar.",
                    "Fontes novas (documentos, reportagens, decisões), de preferência com link.",
                    "Discordâncias sobre a interpretação do dossiê, feitas com respeito.",
                ]}),
                ("O que não publicamos", {"list": [
                    "Ataques pessoais, ofensas, ódio ou discriminação contra qualquer pessoa ou grupo.",
                    "Dados pessoais de terceiros, como endereço, telefone, documentos ou fotos de vítimas, familiares, suspeitos ou testemunhas.",
                    "Acusações sem fonte contra pessoas vivas, inclusive apontar culpados em casos sem condenação.",
                    "Celebração, apologia ou incentivo a crimes, violência, automutilação ou suicídio.",
                    "Descrições gráficas de violência ou de corpos, e qualquer conteúdo sexual envolvendo menores.",
                    "Propaganda, links sem relação com o dossiê, spam e mensagens repetidas.",
                ]}),
                ("Como funciona a moderação", ["Os comentários são lidos antes da publicação e podem ser aprovados, recusados ou removidos depois, se deixarem de cumprir esta política. Não editamos o texto de quem comenta: um comentário é publicado como foi escrito ou não é publicado. Comentários aprovados aparecem no dossiê e também para quem explora a região da história no mapa."]),
                ("Pedidos de remoção", ["Se um comentário menciona você, sua família ou contém um erro, escreva para {email} com o endereço da página e o trecho do comentário. Pedidos de familiares e de pessoas citadas têm prioridade. Veja também a [[privacy|Política de privacidade]]."]),
            ],
            "note": "Esta política vale para todos os dossiês. O método editorial está em [[method|Como os dossiês são feitos]].",
        },
        "en": {
            "title": "Comment policy", "back": "Back to the atlas",
            "description": "How comments on Nocturna are moderated: what is published, what is declined and how to request the removal of a comment.",
            "lead": "Comments exist to add context, sources and memory to the dossiers. Anyone can comment without an account, giving only a public name and the text. No comment appears on the site before it is read and approved by moderation.",
            "sections": [
                ("What we publish", {"list": [
                    "Information, recollections and questions related to the case or the place.",
                    "New sources (documents, reports, rulings), preferably with a link.",
                    "Respectful disagreement with how the dossier interprets the case.",
                ]}),
                ("What we do not publish", {"list": [
                    "Personal attacks, insults, hate or discrimination against any person or group.",
                    "Other people's personal data, such as addresses, phone numbers, documents or photos of victims, relatives, suspects or witnesses.",
                    "Unsourced accusations against living people, including naming culprits in cases without a conviction.",
                    "Celebrating, glorifying or encouraging crime, violence, self-harm or suicide.",
                    "Graphic descriptions of violence or of bodies, and any sexual content involving minors.",
                    "Advertising, links unrelated to the dossier, spam and repeated messages.",
                ]}),
                ("How moderation works", ["Comments are read before publication and may be approved, declined or removed later if they stop complying with this policy. We do not edit commenters' text: a comment is published as written or not at all. Approved comments appear on the dossier and also to people exploring the story's area on the map."]),
                ("Removal requests", ["If a comment mentions you or your family, or contains an error, write to {email} with the page address and the passage of the comment. Requests from relatives and people mentioned take priority. See also the [[privacy|Privacy policy]]."]),
            ],
            "note": "This policy applies to every dossier. The editorial method is described in [[method|How the dossiers are made]].",
        },
        "es": {
            "title": "Política de comentarios", "back": "Volver al atlas",
            "description": "Cómo se moderan los comentarios en Nocturna: qué se publica, qué se rechaza y cómo pedir la retirada de un comentario.",
            "lead": "Los comentarios existen para añadir contexto, fuentes y memoria a los dosieres. Cualquier persona puede comentar sin crear una cuenta, indicando solo un nombre público y el texto. Ningún comentario aparece en el sitio antes de ser leído y aprobado por la moderación.",
            "sections": [
                ("Qué publicamos", {"list": [
                    "Información, recuerdos y preguntas relacionadas con el caso o el lugar.",
                    "Fuentes nuevas (documentos, reportajes, sentencias), preferiblemente con enlace.",
                    "Desacuerdos respetuosos con la interpretación del dosier.",
                ]}),
                ("Qué no publicamos", {"list": [
                    "Ataques personales, insultos, odio o discriminación contra cualquier persona o grupo.",
                    "Datos personales de terceros, como direcciones, teléfonos, documentos o fotos de víctimas, familiares, sospechosos o testigos.",
                    "Acusaciones sin fuente contra personas vivas, incluido señalar culpables en casos sin condena.",
                    "Celebración, apología o incitación a crímenes, violencia, autolesiones o suicidio.",
                    "Descripciones gráficas de violencia o de cuerpos, y cualquier contenido sexual que involucre a menores.",
                    "Publicidad, enlaces sin relación con el dosier, spam y mensajes repetidos.",
                ]}),
                ("Cómo funciona la moderación", ["Los comentarios se leen antes de publicarse y pueden aprobarse, rechazarse o retirarse después si dejan de cumplir esta política. No editamos el texto de quien comenta: un comentario se publica tal como fue escrito o no se publica. Los comentarios aprobados aparecen en el dosier y también para quien explora la zona de la historia en el mapa."]),
                ("Solicitudes de retirada", ["Si un comentario te menciona a ti o a tu familia, o contiene un error, escribe a {email} con la dirección de la página y el fragmento del comentario. Las solicitudes de familiares y personas mencionadas tienen prioridad. Consulta también la [[privacy|Política de privacidad]]."]),
            ],
            "note": "Esta política se aplica a todos los dosieres. El método editorial está en [[method|Cómo se hacen los dosieres]].",
        },
    },
    "faq": {
        "pt": {
            "title": "Perguntas frequentes", "back": "Voltar ao atlas",
            "description": "Respostas sobre o Nocturna: fontes, classificação dos dossiês, localização no mapa, correções, sugestões de histórias, comentários e privacidade.",
            "lead": "Respostas curtas para as dúvidas mais comuns sobre o atlas. Se a sua não estiver aqui, escreva para {email}.",
            "sections": [
                ("De onde vêm as informações dos dossiês?", ["De fontes públicas e verificáveis, listadas ao final de cada dossiê: decisões judiciais, documentos oficiais, arquivos de imprensa, livros e estudos acadêmicos. O método está em [[method|Como os dossiês são feitos]]."]),
                ("O que significam “Documentado”, “Relato não verificado” e “Ficção”?", ["É a classificação de cada história. Documentado indica que os fatos centrais estão registrados em fontes confiáveis; relato não verificado, que a história circula, mas seus fatos centrais não foram confirmados; ficção, que se trata de obra ou lenda declaradamente ficcional."]),
                ("Por que alguns lugares aparecem com localização aproximada?", ["Em crimes, locais ligados a vítimas e residências, o mapa mostra só a região (cerca de 1 km), para não expor endereços de pessoas reais. Lugares públicos aparecem no ponto exato."]),
                ("Os dossiês têm fotos?", ["Não. O Nocturna não publica fotos de corpos, cenas de crime ou instrumentos de violência. Quando um documento, imagem ou vídeo ajuda a entender o caso, ele é indicado como link externo na seção Explore mais."]),
                ("Encontrei um erro. Como peço a correção?", ["Escreva para {email} com o endereço da página e, se possível, a fonte que sustenta a correção. Analisamos cada pedido e, quando o texto muda, a data de atualização do dossiê também muda."]),
                ("Como sugiro uma história?", ["Escreva para {email} com o nome do caso ou do lugar, a cidade e o país e, principalmente, as fontes que você conhece (reportagens, processos, livros). Priorizamos histórias ligadas a um lugar identificável e com registro documental suficiente; casos sem fontes não viram dossiê."]),
                ("Posso comentar? Por que meu comentário não apareceu?", ["Pode, sem criar conta. Todo comentário passa por moderação antes de aparecer, e alguns são recusados por não cumprirem a [[comments|Política de comentários]], por exemplo quando trazem dados pessoais ou acusações sem fonte."]),
                ("Os casos são atualizados?", ["Sim. Casos em andamento são revisados quando há decisão judicial, acusação formal ou arquivamento, e a data da última atualização aparece no fim de cada dossiê."]),
                ("O site usa cookies ou anúncios?", ["O site só mede visitas com o Google Analytics se você permitir no aviso de privacidade. Os anúncios ainda não estão ativos. Os detalhes estão na [[privacy|Política de privacidade]]."]),
            ],
        },
        "en": {
            "title": "Frequently asked questions", "back": "Back to the atlas",
            "description": "Answers about Nocturna: sources, how dossiers are classified, map locations, corrections, story suggestions, comments and privacy.",
            "lead": "Short answers to the most common questions about the atlas. If yours is not here, write to {email}.",
            "sections": [
                ("Where does the information in the dossiers come from?", ["From public, verifiable sources listed at the end of each dossier: court rulings, official documents, press archives, books and academic studies. The method is described in [[method|How the dossiers are made]]."]),
                ("What do “Documented”, “Unverified account” and “Fiction” mean?", ["They are each story's classification. Documented means the central facts are recorded in reliable sources; unverified account, that the story circulates but its central facts were not confirmed; fiction, that it is an openly fictional work or legend."]),
                ("Why do some places appear with an approximate location?", ["For crimes, places linked to victims and private homes, the map shows only the area (about 1 km), so as not to expose real people's addresses. Public places appear at the exact point."]),
                ("Do the dossiers have photos?", ["No. Nocturna does not publish photos of bodies, crime scenes or instruments of violence. When a document, image or video helps explain the case, it is listed as an external link in the Explore further section."]),
                ("I found an error. How do I request a correction?", ["Write to {email} with the page address and, if possible, the source that supports the correction. We review every request and, when the text changes, the dossier's update date changes too."]),
                ("How do I suggest a story?", ["Write to {email} with the name of the case or place, the city and country and, above all, the sources you know of (reports, court cases, books). We prioritize stories tied to an identifiable place and with enough documentary record; cases without sources do not become dossiers."]),
                ("Can I comment? Why didn't my comment appear?", ["Yes, without an account. Every comment is moderated before it appears, and some are declined for not complying with the [[comments|Comment policy]], for example when they include personal data or unsourced accusations."]),
                ("Are cases updated?", ["Yes. Ongoing cases are reviewed when there is a court ruling, a formal charge or a dismissal, and the date of the latest update appears at the end of each dossier."]),
                ("Does the site use cookies or ads?", ["The site only measures visits with Google Analytics if you allow it in the privacy notice. Ads are not active yet. Details are in the [[privacy|Privacy policy]]."]),
            ],
        },
        "es": {
            "title": "Preguntas frecuentes", "back": "Volver al atlas",
            "description": "Respuestas sobre Nocturna: fuentes, clasificación de los dosieres, ubicación en el mapa, correcciones, sugerencias de historias, comentarios y privacidad.",
            "lead": "Respuestas breves a las dudas más habituales sobre el atlas. Si la tuya no está aquí, escribe a {email}.",
            "sections": [
                ("¿De dónde sale la información de los dosieres?", ["De fuentes públicas y verificables, citadas al final de cada dosier: sentencias judiciales, documentos oficiales, archivos de prensa, libros y estudios académicos. El método está en [[method|Cómo se hacen los dosieres]]."]),
                ("¿Qué significan “Documentado”, “Relato no verificado” y “Ficción”?", ["Es la clasificación de cada historia. Documentado indica que los hechos centrales constan en fuentes fiables; relato no verificado, que la historia circula, pero sus hechos centrales no se confirmaron; ficción, que se trata de una obra o leyenda declaradamente ficticia."]),
                ("¿Por qué algunos lugares aparecen con ubicación aproximada?", ["En crímenes, lugares vinculados a víctimas y viviendas, el mapa muestra solo la zona (alrededor de 1 km), para no exponer direcciones de personas reales. Los lugares públicos aparecen en el punto exacto."]),
                ("¿Los dosieres tienen fotos?", ["No. Nocturna no publica fotos de cuerpos, escenas del crimen ni instrumentos de violencia. Cuando un documento, una imagen o un vídeo ayuda a entender el caso, se indica como enlace externo en la sección Explora más."]),
                ("Encontré un error. ¿Cómo pido la corrección?", ["Escribe a {email} con la dirección de la página y, si es posible, la fuente que respalda la corrección. Revisamos cada solicitud y, cuando el texto cambia, también cambia la fecha de actualización del dosier."]),
                ("¿Cómo sugiero una historia?", ["Escribe a {email} con el nombre del caso o del lugar, la ciudad y el país y, sobre todo, las fuentes que conozcas (reportajes, procesos, libros). Damos prioridad a historias ligadas a un lugar identificable y con suficiente registro documental; los casos sin fuentes no se convierten en dosier."]),
                ("¿Puedo comentar? ¿Por qué no apareció mi comentario?", ["Sí, sin crear una cuenta. Todo comentario pasa por moderación antes de aparecer, y algunos se rechazan por no cumplir la [[comments|Política de comentarios]], por ejemplo cuando incluyen datos personales o acusaciones sin fuente."]),
                ("¿Se actualizan los casos?", ["Sí. Los casos en curso se revisan cuando hay sentencia, acusación formal o archivo, y la fecha de la última actualización aparece al final de cada dosier."]),
                ("¿El sitio usa cookies o anuncios?", ["El sitio solo mide las visitas con Google Analytics si lo permites en el aviso de privacidad. Los anuncios todavía no están activos. Los detalles están en la [[privacy|Política de privacidad]]."]),
            ],
        },
    },
    "contact": {
        "pt": {
            "title": "Contato", "back": "Voltar ao atlas",
            "description": "Como falar com o Nocturna: correções, pedidos de familiares e pessoas citadas, remoção de comentários, privacidade e sugestões de histórias.",
            "lead": "O Nocturna é mantido por Rafael Correia. Para falar com o projeto, escreva para {email}. Lemos todas as mensagens; pedidos de familiares, de pessoas citadas e sobre privacidade são atendidos primeiro.",
            "sections": [
                ("Correções editoriais", ["Para apontar um erro de fato, data, nome ou uma fonte quebrada, informe o endereço da página do dossiê, o trecho em questão e, se possível, a fonte que sustenta a correção. Quando o texto muda, a data de atualização exibida no dossiê também muda."]),
                ("Familiares e pessoas citadas", ["Se um dossiê trata de você ou de alguém da sua família, você pode pedir a revisão de trechos, a correção de informações ou a retirada de detalhes pessoais que não sejam necessários para entender o caso. Esses pedidos têm prioridade e são tratados com discrição."]),
                ("Remoção de comentários", ["Para pedir a remoção ou correção de um comentário, envie o endereço da página e o trecho do comentário. As regras de moderação estão na [[comments|Política de comentários]]."]),
                ("Privacidade e dados", ["Para perguntar como seus dados são tratados ou exercer seus direitos, escreva para o mesmo endereço. O que o site coleta está descrito na [[privacy|Política de privacidade]]."]),
                ("Sugestões de histórias", ["Envie o nome do caso ou do lugar, a cidade e o país e as fontes que você conhece. Priorizamos histórias ligadas a um lugar identificável e com registro documental suficiente. Veja como trabalhamos em [[method|Como os dossiês são feitos]]."]),
                ("Ao escrever", ["Não envie dados pessoais sensíveis por e-mail além do necessário para o seu pedido."]),
            ],
        },
        "en": {
            "title": "Contact", "back": "Back to the atlas",
            "description": "How to reach Nocturna: corrections, requests from relatives and people mentioned, comment removal, privacy and story suggestions.",
            "lead": "Nocturna is run by Rafael Correia. To reach the project, write to {email}. We read every message; requests from relatives, from people mentioned and about privacy are handled first.",
            "sections": [
                ("Editorial corrections", ["To point out an error of fact, date or name, or a broken source, include the dossier's page address, the passage in question and, if possible, the source that supports the correction. When the text changes, the update date shown on the dossier changes too."]),
                ("Relatives and people mentioned", ["If a dossier concerns you or a member of your family, you can ask us to review passages, correct information or remove personal details that are not needed to understand the case. These requests take priority and are handled discreetly."]),
                ("Comment removal", ["To request the removal or correction of a comment, send the page address and the passage of the comment. Moderation rules are in the [[comments|Comment policy]]."]),
                ("Privacy and data", ["To ask how your data is handled or to exercise your rights, write to the same address. What the site collects is described in the [[privacy|Privacy policy]]."]),
                ("Story suggestions", ["Send the name of the case or place, the city and country and the sources you know of. We prioritize stories tied to an identifiable place and with enough documentary record. See how we work in [[method|How the dossiers are made]]."]),
                ("When you write", ["Do not send sensitive personal data by email beyond what your request needs."]),
            ],
        },
        "es": {
            "title": "Contacto", "back": "Volver al atlas",
            "description": "Cómo contactar con Nocturna: correcciones, solicitudes de familiares y personas mencionadas, retirada de comentarios, privacidad y sugerencias de historias.",
            "lead": "Nocturna está a cargo de Rafael Correia. Para contactar con el proyecto, escribe a {email}. Leemos todos los mensajes; las solicitudes de familiares, de personas mencionadas y sobre privacidad se atienden primero.",
            "sections": [
                ("Correcciones editoriales", ["Para señalar un error de hecho, fecha o nombre, o una fuente rota, indica la dirección de la página del dosier, el fragmento en cuestión y, si es posible, la fuente que respalda la corrección. Cuando el texto cambia, también cambia la fecha de actualización que muestra el dosier."]),
                ("Familiares y personas mencionadas", ["Si un dosier trata de ti o de alguien de tu familia, puedes pedir la revisión de pasajes, la corrección de información o la retirada de detalles personales que no sean necesarios para entender el caso. Estas solicitudes tienen prioridad y se tratan con discreción."]),
                ("Retirada de comentarios", ["Para pedir la retirada o corrección de un comentario, envía la dirección de la página y el fragmento del comentario. Las reglas de moderación están en la [[comments|Política de comentarios]]."]),
                ("Privacidad y datos", ["Para consultar cómo se tratan tus datos o ejercer tus derechos, escribe a la misma dirección. Lo que el sitio recoge se describe en la [[privacy|Política de privacidad]]."]),
                ("Sugerencias de historias", ["Envía el nombre del caso o del lugar, la ciudad y el país y las fuentes que conozcas. Damos prioridad a historias ligadas a un lugar identificable y con suficiente registro documental. Consulta cómo trabajamos en [[method|Cómo se hacen los dosieres]]."]),
                ("Al escribir", ["No envíes por correo datos personales sensibles más allá de lo necesario para tu solicitud."]),
            ],
        },
    },
}
