/* Contenu pédagogique : A2 (unités 5 à 8). */
const UNITS_A2 = [
  {
    id: "u5", lvl: "A2", t: "La ciudad y los lugares", fr: "La ville et les lieux",
    goals: ["Demander et indiquer un chemin", "Dire où se trouve un lieu et où vous allez", "Annoncer ce que vous allez faire bientôt"],
    g: {
      t: "« Estar », « ir » et la ville",
      b: [
        cj("estar (être, se trouver)", ["estoy", "estás", "está", "estamos", "estáis", "están"]),
        cj("ir (aller)", ["voy", "vas", "va", "vamos", "vais", "van"]),
        "**Ser ou estar ?** *Ser* : identité, origine, nature (*Soy de París*). *Estar* : lieu et état (*Estoy en casa. El banco está cerca.*)",
        "**Hay ou está ?** *Hay* présente quelque chose d’indéfini (*Hay un banco en la plaza*). *Está* situe quelque chose de connu (*El banco está allí*).",
        "**Ir a** + lieu : *Voy a la estación.* **Ir a + infinitif** = futur proche : *Voy a comer.* Contractions : *a + el = al*, *de + el = del*.",
        { tip: "*Estoy en casa* = je suis à la maison : préposition *en*, pas d’article. *Voy a casa* = je rentre." }
      ]
    },
    w: [
      ["la ciudad", "la ville", "Madrid es una ciudad grande.", "Madrid est une grande ville."],
      ["la calle", "la rue", "Vivo en esta calle.", "J’habite dans cette rue."],
      ["la casa", "la maison", "Estoy en casa.", "Je suis à la maison."],
      ["la tienda", "le magasin", "La tienda abre a las nueve.", "Le magasin ouvre à neuf heures."],
      ["la estación", "la gare / la station", "La estación está cerca.", "La gare est près d’ici."],
      ["el aeropuerto", "l’aéroport", "El aeropuerto está lejos.", "L’aéroport est loin."],
      ["el hotel", "l’hôtel", "El hotel está en la plaza.", "L’hôtel est sur la place."],
      ["la plaza", "la place", "La plaza es muy bonita.", "La place est très jolie."],
      ["el parque", "le parc", "Voy al parque.", "Je vais au parc."],
      ["el banco", "la banque", "El banco cierra a las dos.", "La banque ferme à deux heures."],
      ["aquí", "ici", "Estoy aquí.", "Je suis ici."],
      ["allí", "là-bas", "El banco está allí.", "La banque est là-bas.", ["allá"]],
      ["cerca", "près", "Mi casa está cerca.", "Ma maison est près d’ici."],
      ["lejos", "loin", "El mar está lejos.", "La mer est loin."],
      ["a la derecha", "à droite", "Gire a la derecha.", "Tournez à droite."],
      ["a la izquierda", "à gauche", "El hotel está a la izquierda.", "L’hôtel est à gauche."],
      ["todo recto", "tout droit", "Siga todo recto.", "Continuez tout droit.", ["todo derecho"]],
      ["¿dónde está?", "où est… ?", "¿Dónde está la estación?", "Où est la gare ?"],
      ["el barrio", "le quartier", "Vivo en un barrio tranquilo.", "J’habite dans un quartier calme."],
      ["la dirección", "l’adresse (et la direction)", "¿Cuál es tu dirección?", "Quelle est ton adresse ?"]
    ],
    x: [
      { t: "c", q: "El hotel ___ cerca de la estación.", o: ["está", "es", "hay", "va"], a: 0, w: "Pour situer quelque chose, on emploie *estar*." },
      { t: "c", q: "Yo ___ de Francia.", o: ["soy", "estoy", "voy", "tengo"], a: 0, w: "L’origine se dit avec *ser*." },
      { t: "c", q: "___ un banco en la plaza.", o: ["Hay", "Está", "Es", "Tiene"], a: 0, w: "*Hay* introduit un élément indéfini (*un banco*)." },
      { t: "t", q: "(ir) Nosotros ___ al parque.", a: ["vamos"], w: "ir : voy, vas, va, **vamos**, vais, van." },
      { t: "c", q: "Voy ___ supermercado.", o: ["al", "a el", "a la", "en el"], a: 0, w: "*a + el* se contracte toujours en *al*." },
      { t: "c", q: "Mañana ___ a viajar.", o: ["voy", "estoy", "soy", "tengo"], a: 0, w: "Futur proche : *ir a + infinitif*." },
      { t: "c", q: "¿Dónde ___ el aeropuerto?", o: ["está", "es", "hay", "va"], a: 0, w: "On demande une position : *estar*." },
      { t: "c", q: "Madrid ___ en España.", o: ["está", "es", "hay", "va"], a: 0, w: "Situer une ville : *estar*." }
    ],
    s: [
      ["Où est la gare ?", "¿Dónde está la estación?", []],
      ["L’hôtel est près de la place.", "El hotel está cerca de la plaza.", []],
      ["Tout droit, puis à droite.", "Todo recto y a la derecha.", ["Todo recto, a la derecha."]],
      ["Je vais au parc.", "Voy al parque.", []],
      ["Il y a une banque dans la rue.", "Hay un banco en la calle.", []],
      ["Nous allons à l’aéroport demain.", "Mañana vamos al aeropuerto.", ["Vamos al aeropuerto mañana."]],
      ["Je suis à la maison.", "Estoy en casa.", []]
    ]
  },
  {
    id: "u6", lvl: "A2", t: "Mi día a día", fr: "Ma journée type",
    goals: ["Décrire votre journée de l’heure du réveil au coucher", "Utiliser des verbes pronominaux et à diphtongue sans erreur", "Dire à quelle fréquence vous faites les choses"],
    g: {
      t: "Verbes pronominaux et verbes à diphtongue",
      b: [
        "**Pronominaux** : le pronom se place avant le verbe et s’accorde avec le sujet :",
        cj("levantarse (se lever)", ["me levanto", "te levantas", "se levanta", "nos levantamos", "os levantáis", "se levantan"]),
        "**Diphtongue** : dans certains verbes, la voyelle du radical change aux personnes accentuées (pas *nosotros* ni *vosotros*).",
        cj("empezar (e → ie)", ["empiezo", "empiezas", "empieza", "empezamos", "empezáis", "empiezan"]),
        cj("volver (o → ue)", ["vuelvo", "vuelves", "vuelve", "volvemos", "volvéis", "vuelven"]),
        "Même schéma : *dormir → duermo*, *acostarse → me acuesto*, *despertarse → me despierto*.",
        "**Fréquence** : *siempre, normalmente, a veces, nunca*. Avec *nunca* devant le verbe, pas de *no* : *Nunca duermo la siesta.* Après le verbe : *No duermo nunca.*",
        { tip: "**Tarde** : *la tarde* = l’après-midi, mais *tarde* sans article = tard. *Temprano* = tôt." }
      ]
    },
    w: [
      ["despertarse", "se réveiller", "Me despierto a las seis.", "Je me réveille à six heures."],
      ["levantarse", "se lever", "Me levanto temprano.", "Je me lève tôt."],
      ["ducharse", "prendre une douche", "Me ducho por la mañana.", "Je prends une douche le matin."],
      ["desayunar", "prendre le petit-déjeuner", "Desayuno café y pan.", "Je prends un café et du pain au petit-déjeuner."],
      ["trabajar", "travailler", "Trabajo en una oficina.", "Je travaille dans un bureau."],
      ["volver", "revenir / rentrer", "Vuelvo a casa a las seis.", "Je rentre à la maison à six heures."],
      ["dormir", "dormir", "Duermo ocho horas.", "Je dors huit heures."],
      ["acostarse", "se coucher", "Me acuesto a las once.", "Je me couche à onze heures."],
      ["empezar", "commencer", "La clase empieza a las nueve.", "Le cours commence à neuf heures."],
      ["terminar", "finir / terminer", "Termino a las cinco.", "Je finis à cinq heures."],
      ["cenar", "dîner", "Cenamos a las nueve.", "Nous dînons à neuf heures."],
      ["la mañana", "le matin", "Por la mañana corro.", "Le matin, je cours."],
      ["la tarde", "l’après-midi", "Por la tarde trabajo.", "L’après-midi, je travaille."],
      ["la noche", "la nuit / la soirée", "Por la noche leo.", "Le soir, je lis."],
      ["temprano", "tôt", "Salgo temprano.", "Je pars tôt."],
      ["siempre", "toujours", "Siempre desayuno en casa.", "Je prends toujours le petit-déjeuner à la maison."],
      ["nunca", "jamais", "Nunca bebo café por la noche.", "Je ne bois jamais de café le soir."],
      ["a veces", "parfois", "A veces ceno fuera.", "Parfois, je dîne dehors."],
      ["normalmente", "normalement", "Normalmente como a las dos.", "Normalement, je déjeune à deux heures."],
      ["el trabajo", "le travail", "Mi trabajo empieza a las nueve.", "Mon travail commence à neuf heures."]
    ],
    x: [
      { t: "c", q: "Yo me ___ a las siete.", o: ["levanto", "levantas", "levanta", "levantamos"], a: 0, w: "*Yo me levanto* : le pronom précède le verbe." },
      { t: "c", q: "La clase ___ a las nueve.", o: ["empieza", "empeza", "empezas", "empiezan"], a: 0, w: "e → ie à la 3ᵉ personne du singulier : *empieza*." },
      { t: "t", q: "(volver) Yo ___ a casa a las seis.", a: ["vuelvo"], w: "o → ue : *vuelvo*." },
      { t: "t", q: "(dormir) Tú ___ ocho horas.", a: ["duermes"], w: "o → ue : *duermes*." },
      { t: "c", q: "Nosotros ___ a las once.", o: ["nos acostamos", "acostamos", "se acuestan", "me acuesto"], a: 0, w: "Pronom *nos* pour *nosotros* ; pas de diphtongue à la 1ʳᵉ personne du pluriel." },
      { t: "c", q: "Nunca ___ tarde.", o: ["me levanto", "no me levanto", "levanto", "se levanto"], a: 0, w: "Avec *nunca* devant le verbe, on n’ajoute pas *no*." },
      { t: "c", q: "Ellos ___ en casa.", o: ["duermen", "dormen", "durmen", "duerman"], a: 0, w: "3ᵉ personne du pluriel : *duermen* (o → ue)." },
      { t: "c", q: "Yo normalmente ___ a las ocho.", o: ["desayuno", "desayunas", "desayunamos", "desayunan"], a: 0, w: "1ʳᵉ personne du singulier : *-o*." }
    ],
    s: [
      ["Je me lève à sept heures.", "Me levanto a las siete.", []],
      ["Il se couche toujours tôt.", "Siempre se acuesta temprano.", ["Se acuesta siempre temprano."]],
      ["Nous commençons à travailler à neuf heures.", "Empezamos a trabajar a las nueve.", []],
      ["Je ne dors jamais l’après-midi.", "Nunca duermo por la tarde.", ["No duermo nunca por la tarde.", "Nunca duermo en la tarde."]],
      ["Elle rentre du travail à six heures.", "Vuelve del trabajo a las seis.", ["Ella vuelve del trabajo a las seis."]],
      ["Le matin, je prends une douche et le petit-déjeuner.", "Por la mañana me ducho y desayuno.", []],
      ["Parfois, nous dînons tard.", "A veces cenamos tarde.", []]
    ]
  },
  {
    id: "u7", lvl: "A2", t: "De viaje", fr: "En voyage",
    goals: ["Acheter un billet et réserver un trajet", "Raconter un voyage terminé au passé", "Signaler un retard ou un problème de bagage"],
    g: {
      t: "Le prétérit (« indefinido »)",
      b: [
        "Pour une action terminée à un moment précis du passé : *ayer, anoche, la semana pasada, hace dos días* (il y a deux jours).",
        cj("hablar → prétérit", ["hablé", "hablaste", "habló", "hablamos", "hablasteis", "hablaron"]),
        cj("comer / vivir → prétérit", ["comí", "comiste", "comió", "comimos", "comisteis", "comieron"]),
        cj("ir / ser → prétérit", ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"]),
        "**Irréguliers fréquents** : tener → *tuve*, hacer → *hice / hizo*, poder → *pude*, venir → *vine*, decir → *dije*.",
        "**Orthographe** : *llegar → llegué*, *buscar → busqué*, *empezar → empecé* (pour garder le son).",
        { tip: "**Accents** : *hablé* (j’ai parlé) ≠ *hable* ; *habló* (il a parlé) ≠ *hablo* (je parle). L’accent change le temps et la personne." },
        { tip: "**Il y a** (temps écoulé) = *hace* : *Hace tres días llegué.* Jamais *hay*. Et *billete* en Espagne, *boleto* en Amérique latine." }
      ]
    },
    w: [
      ["el viaje", "le voyage", "Fue un viaje largo.", "Ce fut un long voyage."],
      ["el billete", "le billet", "Compré un billete de tren.", "J’ai acheté un billet de train.", ["el boleto", "el ticket", "el pasaje"]],
      ["el tren", "le train", "El tren sale a las diez.", "Le train part à dix heures."],
      ["el autobús", "le bus / l’autocar", "Voy en autobús.", "Je vais en bus."],
      ["el avión", "l’avion", "El avión llegó tarde.", "L’avion est arrivé en retard."],
      ["el coche", "la voiture", "Viajamos en coche.", "Nous avons voyagé en voiture.", ["el carro", "el auto"]],
      ["la maleta", "la valise", "Perdí mi maleta.", "J’ai perdu ma valise."],
      ["la reserva", "la réservation", "Hice la reserva ayer.", "J’ai fait la réservation hier."],
      ["el vuelo", "le vol", "El vuelo es a las ocho.", "Le vol est à huit heures."],
      ["el andén", "le quai", "El tren está en el andén tres.", "Le train est sur le quai trois."],
      ["la salida", "la sortie / le départ", "La salida es a las nueve.", "Le départ est à neuf heures."],
      ["la llegada", "l’arrivée", "La llegada es a las once.", "L’arrivée est à onze heures."],
      ["el retraso", "le retard", "El tren llegó con retraso.", "Le train est arrivé avec du retard.", ["la demora"]],
      ["la huelga", "la grève", "Mañana hay huelga de trenes.", "Demain, il y a une grève des trains."],
      ["el equipaje", "les bagages", "Mi equipaje es pequeño.", "Mes bagages sont petits."],
      ["viajar", "voyager", "Viajo mucho por trabajo.", "Je voyage beaucoup pour le travail."],
      ["llegar", "arriver", "Llegamos a las seis.", "Nous arrivons à six heures."],
      ["salir", "partir / sortir", "El tren sale del andén dos.", "Le train part du quai deux."],
      ["comprar", "acheter", "Quiero comprar un billete.", "Je veux acheter un billet."],
      ["perder", "perdre / rater", "Perdí el tren.", "J’ai raté le train."]
    ],
    x: [
      { t: "c", q: "Ayer yo ___ al aeropuerto.", o: ["llegué", "llegó", "llego", "llegaba"], a: 0, w: "*Ayer* + action terminée → prétérit. 1ʳᵉ personne : *llegué* (g → gu)." },
      { t: "c", q: "El tren ___ a las ocho.", o: ["salió", "salí", "salieron", "salimos"], a: 0, w: "3ᵉ personne du singulier : *salió* (avec accent)." },
      { t: "t", q: "(comprar) Yo ___ un billete.", a: ["compré"], w: "-ar : **compré**, compraste, compró…" },
      { t: "t", q: "(ir) Nosotros ___ a Madrid el año pasado.", a: ["fuimos"], w: "ir / ser : fui, fuiste, fue, **fuimos**…" },
      { t: "c", q: "Yo ___ mi maleta hace dos días.", o: ["perdí", "perdió", "pierdo", "perdía"], a: 0, w: "*Hace dos días* = il y a deux jours → prétérit." },
      { t: "c", q: "Ellos ___ en avión.", o: ["viajaron", "viajó", "viajé", "viajamos"], a: 0, w: "3ᵉ personne du pluriel : *-aron*." },
      { t: "c", q: "Llegué ___ tres horas.", o: ["hace", "desde", "por", "en"], a: 0, w: "« Il y a trois heures » = *hace tres horas*." },
      { t: "t", q: "(hacer) Tú ___ la reserva ayer.", a: ["hiciste"], w: "hacer → *hice, hiciste, hizo…* (c → z devant o)." }
    ],
    s: [
      ["Hier, j’ai acheté un billet de train.", "Ayer compré un billete de tren.", ["Ayer compré un boleto de tren."]],
      ["Le vol est arrivé avec deux heures de retard.", "El vuelo llegó con dos horas de retraso.", []],
      ["Nous avons voyagé en avion la semaine dernière.", "Viajamos en avión la semana pasada.", ["La semana pasada viajamos en avión."]],
      ["Il y a trois jours, j’ai perdu ma valise.", "Hace tres días perdí mi maleta.", ["Perdí mi maleta hace tres días."]],
      ["Le train est parti du quai deux.", "El tren salió del andén dos.", []],
      ["Ils sont allés à la gare en voiture.", "Fueron a la estación en coche.", ["Fueron a la estación en carro."]],
      ["Tu as fait la réservation ?", "¿Hiciste la reserva?", []]
    ]
  },
  {
    id: "u8", lvl: "A2", t: "En casa y de compras", fr: "À la maison et en courses",
    goals: ["Dire ce que vous aimez ou n’aimez pas", "Demander un prix, une taille et payer", "Comparer deux choses et décrire un logement"],
    g: {
      t: "« Gustar », comparer et montrer",
      b: [
        "**Gustar** fonctionne à l’envers : la chose aimée est le sujet. *Me gusta el café* (le café me plaît). Pluriel : *Me gustan los zapatos.* Avec un verbe : *Me gusta viajar.*",
        cj("gustar (plaire)", ["(a mí) me gusta", "(a ti) te gusta", "(a él / ella) le gusta", "(a nosotros) nos gusta", "(a vosotros) os gusta", "(a ellos) les gusta"]),
        "**Comparer** : *más … que*, *menos … que*, *tan … como*. Irréguliers : bueno → *mejor*, malo → *peor*.",
        "**Démonstratifs** : *este / esta* (près de moi), *ese / esa* (près de toi), *aquel / aquella* (loin). Pluriel : *estos, estas, esos, esas*.",
        "**Costar** (o → ue) : *cuesta* (un seul article), *cuestan* (plusieurs).",
        { tip: "Pour « je n’aime pas », *no* se place devant *me* : *No me gusta*. On ne dit jamais *yo gusto el café*." }
      ]
    },
    w: [
      ["la ropa", "les vêtements", "Compro ropa nueva.", "J’achète des vêtements neufs."],
      ["la camisa", "la chemise", "Me gusta esta camisa.", "J’aime cette chemise."],
      ["los pantalones", "le pantalon", "Los pantalones son azules.", "Le pantalon est bleu."],
      ["los zapatos", "les chaussures", "Necesito zapatos nuevos.", "J’ai besoin de chaussures neuves."],
      ["el abrigo", "le manteau", "El abrigo es caro.", "Le manteau est cher."],
      ["el precio", "le prix", "¿Cuál es el precio?", "Quel est le prix ?"],
      ["barato", "bon marché", "Es muy barato.", "C’est très bon marché.", ["barata"]],
      ["caro", "cher", "Es demasiado caro.", "C’est trop cher.", ["cara"]],
      ["la talla", "la taille (vêtement)", "¿Qué talla usa?", "Quelle taille faites-vous ?"],
      ["probarse", "essayer (un vêtement)", "¿Puedo probarme esto?", "Puis-je essayer ceci ?"],
      ["pagar", "payer", "Pago con tarjeta.", "Je paie par carte."],
      ["la tarjeta", "la carte (bancaire)", "¿Aceptan tarjeta?", "Vous acceptez la carte ?"],
      ["el dinero", "l’argent", "No tengo dinero.", "Je n’ai pas d’argent."],
      ["el piso", "l’appartement", "Mi piso es pequeño.", "Mon appartement est petit.", ["el apartamento", "el departamento"]],
      ["la habitación", "la chambre / la pièce", "La habitación es grande.", "La chambre est grande."],
      ["la cocina", "la cuisine", "La cocina es moderna.", "La cuisine est moderne."],
      ["el baño", "la salle de bains", "El baño está a la izquierda.", "La salle de bains est à gauche."],
      ["el salón", "le salon", "El salón tiene un sofá.", "Le salon a un canapé.", ["la sala"]],
      ["alquilar", "louer", "Quiero alquilar un piso.", "Je veux louer un appartement."],
      ["el alquiler", "le loyer", "El alquiler es caro.", "Le loyer est cher."]
    ],
    x: [
      { t: "c", q: "Me ___ el café.", o: ["gusta", "gustan", "gusto", "gustas"], a: 0, w: "Le sujet est *el café* (singulier) → *gusta*." },
      { t: "c", q: "Me ___ los zapatos.", o: ["gustan", "gusta", "gusto", "gustar"], a: 0, w: "Le sujet est *los zapatos* (pluriel) → *gustan*." },
      { t: "c", q: "A ella ___ gusta viajar.", o: ["le", "la", "se", "lo"], a: 0, w: "Pronom indirect de la 3ᵉ personne : *le*." },
      { t: "c", q: "Este abrigo es más caro ___ ese.", o: ["que", "de", "como", "a"], a: 0, w: "*Más … que* = plus … que." },
      { t: "c", q: "Esta camisa es tan barata ___ la otra.", o: ["como", "que", "de", "a"], a: 0, w: "*Tan … como* = aussi … que." },
      { t: "c", q: "___ pantalones son más baratos.", o: ["Estos", "Esta", "Estas", "Este"], a: 0, w: "*Pantalones* est masculin pluriel → *estos*." },
      { t: "t", q: "(costar) Los zapatos ___ cincuenta euros.", a: ["cuestan"], w: "Sujet pluriel + o → ue : *cuestan*." },
      { t: "c", q: "Este piso es ___ que ese.", o: ["mejor", "más bueno", "más mejor", "muy bueno"], a: 0, w: "*Bueno* devient *mejor* : jamais *más bueno* ni *más mejor*." }
    ],
    s: [
      ["J’aime cette chemise, mais elle est trop chère.", "Me gusta esta camisa, pero es demasiado cara.", []],
      ["Je n’aime pas ces chaussures.", "No me gustan estos zapatos.", []],
      ["Combien coûte ce manteau ?", "¿Cuánto cuesta este abrigo?", []],
      ["Puis-je essayer cette chemise ?", "¿Puedo probarme esta camisa?", []],
      ["Je paie par carte.", "Pago con tarjeta.", []],
      ["Mon salon est plus grand que ma cuisine.", "Mi salón es más grande que mi cocina.", []],
      ["Elle aime voyager.", "Le gusta viajar.", ["A ella le gusta viajar."]]
    ]
  }
];
