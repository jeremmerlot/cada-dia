/* Contenu pédagogique : A1 (unités 1 à 4). Format mots : [es, fr, exemple es, exemple fr, variantes acceptées]. */
const PR = ["yo", "tú", "él / ella", "nosotros", "vosotros", "ellos / ellas"];
const cj = (t, f) => ({ conj: t, rows: PR.map((p, i) => [p, f[i]]) });

const UNITS_A1 = [
  {
    id: "u1", lvl: "A1", t: "Saludos y presentaciones", fr: "Salutations et présentations",
    goals: ["Saluer et prendre congé à toute heure de la journée", "Dire votre nom, votre origine et demander celle de quelqu’un", "Remercier, s’excuser et répondre « ça va »"],
    g: {
      t: "« Ser », les pronoms et la prononciation",
      b: [
        "**Ser** = être pour l’identité, l’origine, la profession. Le pronom sujet est souvent omis : *Soy francés* suffit.",
        cj("ser (être)", ["soy", "eres", "es", "somos", "sois", "son"]),
        "**Négation** : *no* se place devant le verbe : *No soy español.*",
        "**Ponctuation** : ¿ et ¡ ouvrent la question ou l’exclamation. Les mots interrogatifs portent un accent : *¿Cómo? ¿Dónde? ¿Qué?*",
        { tip: "**Prononciation** : le *h* est muet (*hola* = « ola »), *j* = un « r » rauque (*jamón*), *ll* ≈ « y », *ñ* = « gn », *u* = toujours « ou », *z* et *c* devant e/i = « th » en Espagne (« s » en Amérique latine), *v* se prononce comme *b*." }
      ]
    },
    w: [
      ["hola", "salut", "¡Hola! ¿Qué tal?", "Salut ! Ça va ?"],
      ["buenos días", "bonjour (le matin)", "Buenos días, señora.", "Bonjour, madame."],
      ["buenas tardes", "bonjour (l’après-midi)", "Buenas tardes, ¿cómo está usted?", "Bonjour, comment allez-vous ?"],
      ["buenas noches", "bonne nuit / bonsoir (tard le soir)", "Buenas noches y hasta mañana.", "Bonne nuit et à demain."],
      ["adiós", "au revoir", "Adiós, hasta pronto.", "Au revoir, à bientôt."],
      ["hasta luego", "à tout à l’heure", "Hasta luego, nos vemos.", "À tout à l’heure, on se voit."],
      ["hasta mañana", "à demain", "Hasta mañana, Ana.", "À demain, Ana."],
      ["por favor", "s’il vous plaît / s’il te plaît", "Un café, por favor.", "Un café, s’il vous plaît."],
      ["gracias", "merci", "Muchas gracias.", "Merci beaucoup."],
      ["de nada", "de rien", "—Gracias. —De nada.", "— Merci. — De rien."],
      ["perdón", "pardon", "Perdón, ¿qué hora es?", "Pardon, quelle heure est-il ?", ["perdona", "disculpa", "disculpe"]],
      ["sí", "oui", "Sí, claro.", "Oui, bien sûr."],
      ["no", "non", "No, gracias.", "Non, merci."],
      ["¿cómo estás?", "comment vas-tu ?", "Hola, María, ¿cómo estás?", "Salut, María, comment vas-tu ?"],
      ["bien", "bien", "Estoy muy bien.", "Je vais très bien."],
      ["mal", "mal / mauvais", "Estoy un poco mal hoy.", "Je ne vais pas très bien aujourd’hui."],
      ["me llamo", "je m’appelle", "Me llamo Marc.", "Je m’appelle Marc."],
      ["mucho gusto", "enchanté(e)", "Mucho gusto, soy Léa.", "Enchantée, je suis Léa.", ["encantado", "encantada"]],
      ["¿de dónde eres?", "d’où es-tu ?", "¿De dónde eres? —Soy de Lyon.", "D’où es-tu ? — Je suis de Lyon."],
      ["el nombre", "le nom / le prénom", "¿Cuál es tu nombre?", "Quel est ton prénom ?"]
    ],
    x: [
      { t: "c", q: "Yo ___ francés.", o: ["soy", "eres", "es", "somos"], a: 0, w: "Pour l’origine ou la nationalité, on emploie *ser*. 1ʳᵉ personne : *soy*." },
      { t: "c", q: "Tú ___ de París.", o: ["eres", "es", "soy", "somos"], a: 0, w: "*Tú* → *eres*." },
      { t: "c", q: "Ella ___ mi amiga.", o: ["son", "es", "eres", "sois"], a: 1, w: "*Ella* (3ᵉ personne du singulier) → *es*." },
      { t: "t", q: "(ser) Nosotros ___ franceses.", a: ["somos"], w: "ser : soy, eres, es, **somos**, sois, son." },
      { t: "c", q: "¿___ te llamas?", o: ["Cómo", "Cuál", "Quién", "Dónde"], a: 0, w: "*¿Cómo te llamas?* (littéralement : comment t’appelles-tu ?). L’accent écrit marque l’interrogation." },
      { t: "c", q: "Buenos ___.", o: ["días", "día", "tardes", "noches"], a: 0, w: "On salue au pluriel : *buenos días*, *buenas tardes*, *buenas noches*." },
      { t: "t", q: "(ser) Ellos ___ de Madrid.", a: ["son"], w: "3ᵉ personne du pluriel : *son*." },
      { t: "c", q: "Perdón, ___ soy español.", o: ["no", "nada", "sin", "ni"], a: 0, w: "La négation se place devant le verbe : *no soy*." }
    ],
    s: [
      ["Bonjour, je m’appelle Marc.", "Hola, me llamo Marc.", ["Buenos días, me llamo Marc."]],
      ["Enchanté. Je suis français.", "Mucho gusto. Soy francés.", ["Encantado. Soy francés.", "Mucho gusto. Soy francesa.", "Encantada. Soy francesa."]],
      ["D’où êtes-vous ? Je suis de Paris.", "¿De dónde es usted? Soy de París.", []],
      ["Comment vas-tu ? Très bien, merci.", "¿Cómo estás? Muy bien, gracias.", []],
      ["À demain, au revoir !", "¡Hasta mañana, adiós!", ["¡Adiós, hasta mañana!", "¡Hasta mañana! ¡Adiós!"]],
      ["Pardon, je ne suis pas espagnol.", "Perdón, no soy español.", ["Perdón, no soy española.", "Perdona, no soy español."]],
      ["Bonne nuit, à demain.", "Buenas noches, hasta mañana.", []]
    ]
  },
  {
    id: "u2", lvl: "A1", t: "La familia y las personas", fr: "La famille et les personnes",
    goals: ["Présenter votre famille et vos amis", "Dire votre âge et celui des autres", "Accorder articles et adjectifs sans hésiter"],
    g: {
      t: "Articles, pluriel, accords et « tener »",
      b: [
        "**Articles** : *el / la* (le / la), *los / las* (les), *un / una* (un / une). Le genre suit souvent la terminaison : *-o* masculin, *-a* féminin (mais *el día*, *el problema*, *la mano*).",
        "**Pluriel** : + *s* après une voyelle (*amigo → amigos*), + *es* après une consonne (*papel → papeles*), *z → ces* (*lápiz → lápices*).",
        "**Accord** : l’adjectif s’accorde en genre et en nombre : *alto, alta, altos, altas*. Les nationalités en consonne prennent *-a* au féminin : *francés → francesa*.",
        cj("tener (avoir)", ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"]),
        { tip: "**L’âge** : on *a* des années → *Tengo 30 años*. Jamais *soy* ni *estoy*. Et le *ñ* est une vraie lettre : *año* ≠ *ano*." },
        { tip: "**Faux ami** : *los padres* = les parents (père et mère). *Los parientes* = les proches, la famille au sens large." }
      ]
    },
    w: [
      ["la familia", "la famille", "Mi familia es pequeña.", "Ma famille est petite."],
      ["el padre", "le père", "Mi padre trabaja mucho.", "Mon père travaille beaucoup.", ["papá"]],
      ["la madre", "la mère", "Mi madre es médica.", "Ma mère est médecin.", ["mamá"]],
      ["el hermano", "le frère", "Tengo un hermano mayor.", "J’ai un grand frère."],
      ["la hermana", "la sœur", "Mi hermana vive en Lyon.", "Ma sœur habite à Lyon."],
      ["el hijo", "le fils", "Su hijo tiene cinco años.", "Son fils a cinq ans."],
      ["la hija", "la fille (par rapport aux parents)", "Mi hija estudia en Madrid.", "Ma fille étudie à Madrid."],
      ["el abuelo", "le grand-père", "Mi abuelo es muy simpático.", "Mon grand-père est très sympathique."],
      ["la abuela", "la grand-mère", "Mi abuela cocina muy bien.", "Ma grand-mère cuisine très bien."],
      ["el tío", "l’oncle", "Mi tío vive en Sevilla.", "Mon oncle vit à Séville."],
      ["la tía", "la tante", "Mi tía es profesora.", "Ma tante est professeure."],
      ["el primo", "le cousin", "Mi primo vive aquí.", "Mon cousin habite ici.", ["la prima"]],
      ["el amigo", "l’ami", "Es mi mejor amigo.", "C’est mon meilleur ami."],
      ["la amiga", "l’amie", "Mi amiga es española.", "Mon amie est espagnole."],
      ["el marido", "le mari", "Su marido es francés.", "Son mari est français.", ["el esposo"]],
      ["la mujer", "la femme / l’épouse", "Su mujer se llama Carmen.", "Sa femme s’appelle Carmen.", ["la esposa"]],
      ["el hombre", "l’homme", "El hombre es alto.", "L’homme est grand."],
      ["el niño", "le petit garçon / l’enfant", "El niño juega en el parque.", "Le garçon joue dans le parc."],
      ["la niña", "la petite fille", "La niña tiene seis años.", "La petite fille a six ans."],
      ["los padres", "les parents (père et mère)", "Mis padres viven en Francia.", "Mes parents vivent en France."]
    ],
    x: [
      { t: "c", q: "Tengo 30 ___.", o: ["años", "ans", "anos", "año"], a: 0, w: "On *a* des « años » : *tener … años*. Le *ñ* est une lettre à part entière (*ano* ≠ *año*)." },
      { t: "c", q: "Mi hermana ___ dos hijos.", o: ["tiene", "es", "está", "hace"], a: 0, w: "*Tener* = avoir : *ella tiene*." },
      { t: "c", q: "Yo ___ 25 años.", o: ["tengo", "soy", "estoy", "hago"], a: 0, w: "L’âge s’exprime avec *tener*, jamais avec *ser* ou *estar*." },
      { t: "c", q: "___ casa es grande.", o: ["La", "El", "Los", "Las"], a: 0, w: "*Casa* est féminin singulier → *la*." },
      { t: "t", q: "(tener) Nosotros ___ un hermano.", a: ["tenemos"], w: "tener : tengo, tienes, tiene, **tenemos**, tenéis, tienen." },
      { t: "c", q: "Mis padres son ___.", o: ["simpáticos", "simpático", "simpática", "simpatico"], a: 0, w: "L’adjectif s’accorde avec *padres* (masculin pluriel) et garde son accent." },
      { t: "c", q: "Tengo dos ___ en Madrid.", o: ["amigos", "amigo", "amigoes", "amigs"], a: 0, w: "Pluriel : on ajoute *-s* après une voyelle." },
      { t: "c", q: "La niña es ___.", o: ["alta", "alto", "altos", "altas"], a: 0, w: "L’adjectif s’accorde avec *niña* : féminin singulier → *alta*." }
    ],
    s: [
      ["J’ai deux frères et une sœur.", "Tengo dos hermanos y una hermana.", []],
      ["Mon père s’appelle Pablo.", "Mi padre se llama Pablo.", []],
      ["Ma mère est française.", "Mi madre es francesa.", []],
      ["Mes parents sont sympathiques.", "Mis padres son simpáticos.", []],
      ["Nous avons une grande famille.", "Tenemos una familia grande.", ["Tenemos una gran familia."]],
      ["Mon ami est espagnol.", "Mi amigo es español.", []],
      ["Tu as une cousine ?", "¿Tienes una prima?", []]
    ]
  },
  {
    id: "u3", lvl: "A1", t: "Números, días y la hora", fr: "Nombres, jours et heure",
    goals: ["Compter jusqu’à cent et dire un âge ou un prix simple", "Demander et donner l’heure", "Situer un événement dans la semaine"],
    g: {
      t: "L’heure, les jours et « hay »",
      b: [
        "**L’heure** : *¿Qué hora es?* → *Es la una* (singulier), *Son las dos, las tres…* (pluriel). *y cuarto* (et quart), *y media* (et demie), *menos diez* (moins dix). *A las nueve* = à neuf heures.",
        "**Hay** = il y a (invariable, singulier comme pluriel) : *Hay un banco. Hay tres bancos.*",
        "**Nombres 16 à 29** : en un seul mot : *dieciséis, diecisiete… veintiuno, veintidós*. Ensuite avec *y* : *treinta y uno*.",
        "**Jours** : pas de majuscule. *El lunes* = lundi (ce lundi-là), *los lunes* = tous les lundis. *Hoy es lunes* : sans article.",
        { tip: "**Faux ami** : *mañana* = demain, mais aussi le matin (*por la mañana*)." }
      ]
    },
    w: [
      ["uno", "un (1)", "Tengo uno.", "J’en ai un."],
      ["dos", "deux (2)", "Dos cafés, por favor.", "Deux cafés, s’il vous plaît."],
      ["tres", "trois (3)", "Son las tres.", "Il est trois heures."],
      ["cuatro", "quatre (4)", "Somos cuatro.", "Nous sommes quatre."],
      ["cinco", "cinq (5)", "Tengo cinco euros.", "J’ai cinq euros."],
      ["seis", "six (6)", "Son las seis.", "Il est six heures."],
      ["siete", "sept (7)", "Me levanto a las siete.", "Je me lève à sept heures."],
      ["ocho", "huit (8)", "Trabajo ocho horas.", "Je travaille huit heures."],
      ["nueve", "neuf (9)", "Empiezo a las nueve.", "Je commence à neuf heures."],
      ["diez", "dix (10)", "Son las diez.", "Il est dix heures."],
      ["veinte", "vingt (20)", "Tengo veinte años.", "J’ai vingt ans."],
      ["cien", "cent (100)", "Cuesta cien euros.", "Ça coûte cent euros."],
      ["hoy", "aujourd’hui", "Hoy es lunes.", "Aujourd’hui, c’est lundi."],
      ["mañana", "demain", "Mañana vamos al parque.", "Demain, nous allons au parc."],
      ["ayer", "hier", "Ayer comí en casa.", "Hier, j’ai mangé à la maison."],
      ["la semana", "la semaine", "Trabajo cinco días por semana.", "Je travaille cinq jours par semaine."],
      ["el día", "le jour (masculin !)", "Es un buen día.", "C’est une belle journée."],
      ["el año", "l’an / l’année", "El año tiene doce meses.", "L’année a douze mois."],
      ["el lunes", "lundi", "El lunes trabajo en casa.", "Lundi, je travaille à la maison."],
      ["el fin de semana", "le week-end", "Este fin de semana viajo.", "Ce week-end, je voyage."]
    ],
    x: [
      { t: "c", q: "¿Qué hora ___?", o: ["es", "son", "está", "hay"], a: 0, w: "Dans la question, on emploie le singulier : *¿Qué hora es?*" },
      { t: "c", q: "___ las tres.", o: ["Son", "Es", "Está", "Hay"], a: 0, w: "À partir de deux heures, on met le pluriel : *Son las tres*." },
      { t: "c", q: "___ la una y media.", o: ["Es", "Son", "Están", "Hay"], a: 0, w: "Une heure = singulier : *Es la una*." },
      { t: "c", q: "¿Cuántos días ___ en una semana?", o: ["hay", "son", "están", "tienen"], a: 0, w: "*Hay* = il y a, invariable." },
      { t: "t", q: "Écrivez en lettres : 15", a: ["quince"], w: "15 = *quince*." },
      { t: "t", q: "Écrivez en lettres : 21", a: ["veintiuno", "veintiún"], w: "16 à 29 s’écrivent en un seul mot : *veintiuno*." },
      { t: "c", q: "Hoy es ___.", o: ["lunes", "el lunes", "en lunes", "los lunes"], a: 0, w: "Avec *hoy es*, pas d’article : *Hoy es lunes*." },
      { t: "c", q: "La clase es ___ lunes.", o: ["el", "en", "a", "de"], a: 0, w: "*El lunes* = lundi (ce lundi-là)." }
    ],
    s: [
      ["Quelle heure est-il ? Il est trois heures.", "¿Qué hora es? Son las tres.", []],
      ["Il est une heure et demie.", "Es la una y media.", []],
      ["Aujourd’hui, c’est lundi.", "Hoy es lunes.", []],
      ["À demain, à neuf heures.", "Hasta mañana, a las nueve.", []],
      ["J’ai vingt ans.", "Tengo veinte años.", []],
      ["Demain, c’est le week-end.", "Mañana es el fin de semana.", []],
      ["Ma sœur a dix ans.", "Mi hermana tiene diez años.", []]
    ]
  },
  {
    id: "u4", lvl: "A1", t: "Comer y beber", fr: "Manger et boire",
    goals: ["Commander un repas ou un café sans hésiter", "Dire ce que vous mangez, buvez, aimez ou non", "Demander l’addition et comprendre le serveur"],
    g: {
      t: "Le présent des verbes réguliers",
      b: [
        "Trois familles : *-ar*, *-er*, *-ir*. On retire la terminaison et on ajoute :",
        cj("hablar (parler)", ["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"]),
        cj("comer (manger)", ["como", "comes", "come", "comemos", "coméis", "comen"]),
        cj("vivir (vivre)", ["vivo", "vives", "vive", "vivimos", "vivís", "viven"]),
        "**Querer** (vouloir, e → ie) : *quiero, quieres, quiere, queremos, queréis, quieren*. Pour commander : *Quiero un café, por favor.*",
        { tip: "**Pas de partitif** : *Bebo agua* (je bois de l’eau), *Como pan* (je mange du pain). Jamais *del agua* ni *de la leche* dans ce sens." },
        "**Tu ou vous** : *tú* (informel), *usted* (vouvoiement, verbe à la 3ᵉ personne : *¿Quiere un café?*)."
      ]
    },
    w: [
      ["el agua", "l’eau", "Bebo agua todos los días.", "Je bois de l’eau tous les jours."],
      ["el café", "le café", "Quiero un café, por favor.", "Je voudrais un café, s’il vous plaît."],
      ["el té", "le thé", "El té está caliente.", "Le thé est chaud."],
      ["la leche", "le lait", "Café con leche, por favor.", "Un café au lait, s’il vous plaît."],
      ["el pan", "le pain", "Como pan con queso.", "Je mange du pain avec du fromage."],
      ["la carne", "la viande", "No como carne.", "Je ne mange pas de viande."],
      ["el pescado", "le poisson (à manger)", "Hoy comemos pescado.", "Aujourd’hui, nous mangeons du poisson."],
      ["el queso", "le fromage", "El queso es de España.", "Le fromage vient d’Espagne."],
      ["el vino", "le vin", "Un vino tinto, por favor.", "Un vin rouge, s’il vous plaît."],
      ["la cerveza", "la bière", "Una cerveza fría, por favor.", "Une bière fraîche, s’il vous plaît."],
      ["el desayuno", "le petit-déjeuner", "El desayuno es a las ocho.", "Le petit-déjeuner est à huit heures."],
      ["el almuerzo", "le déjeuner", "El almuerzo es a las dos.", "Le déjeuner est à deux heures.", ["la comida"]],
      ["la cena", "le dîner", "La cena es a las nueve.", "Le dîner est à neuf heures."],
      ["la cuenta", "l’addition", "La cuenta, por favor.", "L’addition, s’il vous plaît."],
      ["el camarero", "le serveur", "El camarero es muy amable.", "Le serveur est très aimable.", ["la camarera"]],
      ["tener hambre", "avoir faim", "Tengo hambre.", "J’ai faim."],
      ["tener sed", "avoir soif", "Tengo sed.", "J’ai soif."],
      ["rico", "bon / délicieux", "La paella está muy rica.", "La paella est délicieuse.", ["rica", "delicioso", "deliciosa"]],
      ["con", "avec", "Café con leche.", "Café au lait."],
      ["sin", "sans", "Café sin leche.", "Café sans lait."]
    ],
    x: [
      { t: "c", q: "Yo ___ café por la mañana.", o: ["bebo", "bebes", "bebe", "bebemos"], a: 0, w: "*Yo* → terminaison *-o* : *bebo*." },
      { t: "c", q: "Ella ___ pescado.", o: ["come", "como", "comes", "comen"], a: 0, w: "3ᵉ personne du singulier : *come*." },
      { t: "c", q: "Nosotros ___ en París.", o: ["vivimos", "vivo", "vives", "viven"], a: 0, w: "*Nosotros* + verbe en *-ir* → *-imos*." },
      { t: "t", q: "(hablar) Tú ___ español.", a: ["hablas"], w: "hablar : hablo, **hablas**, habla…" },
      { t: "t", q: "(querer) Yo ___ un café.", a: ["quiero"], w: "e → ie sauf *nosotros* et *vosotros* (*queremos, queréis*)." },
      { t: "c", q: "Bebo ___ agua.", o: ["(rien)", "del", "de la", "de"], a: 0, w: "Pas de partitif en espagnol : *Bebo agua*." },
      { t: "c", q: "Ellos ___ en un restaurante.", o: ["comen", "come", "comes", "comemos"], a: 0, w: "3ᵉ personne du pluriel : *-en*." },
      { t: "c", q: "Camarero, la ___, por favor.", o: ["cuenta", "cena", "leche", "carne"], a: 0, w: "*La cuenta* = l’addition (*la adición* n’existe pas dans ce sens)." }
    ],
    s: [
      ["Je voudrais un café au lait, s’il vous plaît.", "Quiero un café con leche, por favor.", ["Un café con leche, por favor."]],
      ["Nous mangeons du pain et du fromage.", "Comemos pan y queso.", []],
      ["Elle boit de l’eau et il boit du vin.", "Ella bebe agua y él bebe vino.", []],
      ["J’ai faim et j’ai soif.", "Tengo hambre y tengo sed.", ["Tengo hambre y sed."]],
      ["Le petit-déjeuner est délicieux.", "El desayuno está rico.", ["El desayuno es rico.", "El desayuno está delicioso."]],
      ["Je ne mange pas de viande.", "No como carne.", []],
      ["L’addition, s’il vous plaît.", "La cuenta, por favor.", []]
    ]
  }
];
