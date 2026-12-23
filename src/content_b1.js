/* Contenu pédagogique : B1 (unités 9 à 12) + test de niveau. */
const UNITS_B1 = [
  {
    id: "u9", lvl: "B1", t: "Salud y tiempo libre", fr: "Santé et loisirs",
    goals: ["Décrire une habitude ou un souvenir du passé", "Expliquer un problème de santé à un médecin ou en pharmacie", "Parler de vos loisirs d’avant et d’aujourd’hui"],
    g: {
      t: "L’imparfait (« imperfecto »)",
      b: [
        "L’imparfait décrit les habitudes, le décor et l’état dans le passé : *Cuando era niño, jugaba al fútbol.*",
        cj("hablar → imparfait", ["hablaba", "hablabas", "hablaba", "hablábamos", "hablabais", "hablaban"]),
        cj("comer / vivir → imparfait", ["comía", "comías", "comía", "comíamos", "comíais", "comían"]),
        "Trois irréguliers seulement : *ser* → era, eras, era, éramos, erais, eran ; *ir* → iba, ibas, iba, íbamos, ibais, iban ; *ver* → veía, veías…",
        "**Imparfait ou prétérit ?** Habitude, durée, décor → *imperfecto* (*Hacía frío, llovía*). Action ponctuelle ou terminée → *indefinido* (*Ayer fui al médico*). Marqueurs de l’imparfait : *siempre, antes, cada día, todos los domingos, de niño*.",
        "**Jugar** (u → ue) : *juego*, avec *a* : *jugar al fútbol*. **Doler** (o → ue) se comporte comme *gustar* : *Me duele la cabeza*.",
        { tip: "**Faux ami** : *estar constipado* = être enrhumé (et non constipé !). *Estreñido* = constipé." }
      ]
    },
    w: [
      ["la salud", "la santé", "La salud es importante.", "La santé est importante."],
      ["el médico", "le médecin", "Voy al médico.", "Je vais chez le médecin.", ["la médica", "el doctor", "la doctora"]],
      ["la farmacia", "la pharmacie", "La farmacia está cerca.", "La pharmacie est près d’ici."],
      ["el dolor", "la douleur", "Tengo dolor de cabeza.", "J’ai mal à la tête."],
      ["la cabeza", "la tête", "Me duele la cabeza.", "J’ai mal à la tête."],
      ["el estómago", "l’estomac / le ventre", "Me duele el estómago.", "J’ai mal au ventre."],
      ["la fiebre", "la fièvre", "Tengo fiebre.", "J’ai de la fièvre."],
      ["enfermo", "malade", "Mi hijo está enfermo.", "Mon fils est malade.", ["enferma"]],
      ["cansado", "fatigué", "Estoy muy cansado.", "Je suis très fatigué.", ["cansada"]],
      ["constipado", "enrhumé (faux ami !)", "Estoy constipado.", "Je suis enrhumé.", ["resfriado", "constipada", "resfriada"]],
      ["el deporte", "le sport", "Me gusta el deporte.", "J’aime le sport."],
      ["jugar", "jouer", "Juego al tenis.", "Je joue au tennis."],
      ["correr", "courir", "Corro por la mañana.", "Je cours le matin."],
      ["leer", "lire", "Leo antes de dormir.", "Je lis avant de dormir."],
      ["la película", "le film", "Vimos una película.", "Nous avons vu un film."],
      ["el concierto", "le concert", "El concierto fue genial.", "Le concert était génial."],
      ["el tiempo libre", "le temps libre", "En mi tiempo libre leo.", "Pendant mon temps libre, je lis."],
      ["pasear", "se promener", "Me gusta pasear por la playa.", "J’aime me promener sur la plage."],
      ["cuando", "quand", "Cuando era niño, vivía aquí.", "Quand j’étais enfant, je vivais ici."],
      ["antes", "avant / autrefois", "Antes vivía en París.", "Avant, je vivais à Paris."]
    ],
    x: [
      { t: "c", q: "Cuando era niño, ___ al fútbol.", o: ["jugaba", "jugué", "juego", "jugó"], a: 0, w: "Habitude passée → imparfait : *jugaba*." },
      { t: "c", q: "Ayer yo ___ al médico.", o: ["fui", "iba", "voy", "ido"], a: 0, w: "*Ayer* : action ponctuelle terminée → prétérit : *fui*." },
      { t: "t", q: "(ser) Yo ___ muy pequeño.", a: ["era"], w: "ser à l’imparfait : **era**, eras, era, éramos, erais, eran." },
      { t: "t", q: "(ir) Nosotros ___ a la playa cada verano.", a: ["íbamos"], w: "ir à l’imparfait : iba, ibas, iba, **íbamos**, ibais, iban." },
      { t: "c", q: "Estaba ___ porque trabajaba mucho.", o: ["cansado", "cansando", "cansar", "cansa"], a: 0, w: "Après *estar*, un adjectif d’état : *cansado*." },
      { t: "c", q: "De niño, todos los domingos ___ a mis abuelos.", o: ["visitaba", "visité", "visito", "visitaré"], a: 0, w: "Habitude répétée dans le passé → imparfait." },
      { t: "t", q: "(tener) Yo ___ fiebre cuando era pequeña.", a: ["tenía"], w: "tener à l’imparfait : **tenía**, tenías, tenía…" },
      { t: "c", q: "Hoy me duele ___ cabeza.", o: ["la", "mi", "una", "el"], a: 0, w: "Avec les parties du corps, on met l’article défini : *me duele la cabeza*." }
    ],
    s: [
      ["Quand j’étais petit, je jouais au football.", "Cuando era pequeño, jugaba al fútbol.", ["Cuando era niño, jugaba al fútbol.", "Cuando era pequeño, jugaba a fútbol."]],
      ["Hier, j’ai eu de la fièvre.", "Ayer tuve fiebre.", []],
      ["J’ai mal à la tête.", "Me duele la cabeza.", []],
      ["Je suis fatigué parce que je cours beaucoup.", "Estoy cansado porque corro mucho.", []],
      ["Chaque dimanche, nous allions au parc.", "Cada domingo íbamos al parque.", ["Todos los domingos íbamos al parque."]],
      ["Elle est enrhumée.", "Está constipada.", ["Está resfriada.", "Ella está constipada.", "Ella está resfriada."]],
      ["J’aimais lire pendant mon temps libre.", "Me gustaba leer en mi tiempo libre.", []]
    ]
  },
  {
    id: "u10", lvl: "B1", t: "Trabajo y estudios", fr: "Travail et études",
    goals: ["Parler de votre travail et de vos missions", "Dire ce que vous avez déjà fait, pas encore fait, jamais fait", "Suivre un échange professionnel simple"],
    g: {
      t: "Le passé composé (« pretérito perfecto »)",
      b: [
        "**Haber + participe passé** : *he, has, ha, hemos, habéis, han* + *-ado* (verbes en -ar) ou *-ido* (-er / -ir) : *he hablado, he comido, he vivido*.",
        cj("haber (auxiliaire)", ["he", "has", "ha", "hemos", "habéis", "han"]),
        "Le participe ne s’accorde jamais et rien ne s’intercale : *No he terminado.*",
        "**Irréguliers** : hacer → *hecho*, decir → *dicho*, escribir → *escrito*, ver → *visto*, poner → *puesto*, volver → *vuelto*, abrir → *abierto*.",
        "**Quand ?** Période non terminée : *hoy, esta semana, este año, ya, todavía no, alguna vez, nunca* → *perfecto*. Période terminée : *ayer, la semana pasada, en 2020* → *indefinido*.",
        { tip: "**Régions** : en Espagne, on emploie davantage le *perfecto* ; en Amérique latine, l’*indefinido* l’emporte souvent, même avec *hoy* ou *esta semana*." },
        "**Ya / todavía** : *¿Ya has comido?* — *Todavía no.* (pas encore). *Todavía* peut aussi vouloir dire « encore »."
      ]
    },
    w: [
      ["la empresa", "l’entreprise", "Trabajo en una empresa grande.", "Je travaille dans une grande entreprise."],
      ["el jefe", "le chef / le patron", "Mi jefe está en la reunión.", "Mon chef est en réunion.", ["la jefa"]],
      ["el compañero", "le collègue", "Mi compañero me ayudó.", "Mon collègue m’a aidé.", ["la compañera"]],
      ["la reunión", "la réunion", "La reunión empieza a las diez.", "La réunion commence à dix heures."],
      ["el contrato", "le contrat", "Firmé el contrato ayer.", "J’ai signé le contrat hier."],
      ["el sueldo", "le salaire", "El sueldo es bueno.", "Le salaire est bon.", ["el salario"]],
      ["el horario", "l’horaire / les horaires", "Mi horario es flexible.", "Mes horaires sont flexibles."],
      ["la entrevista", "l’entretien (d’embauche)", "Tengo una entrevista mañana.", "J’ai un entretien demain."],
      ["la experiencia", "l’expérience", "Tengo mucha experiencia.", "J’ai beaucoup d’expérience."],
      ["el proyecto", "le projet (de travail)", "El proyecto va bien.", "Le projet se passe bien."],
      ["la formación", "la formation", "La formación dura una semana.", "La formation dure une semaine."],
      ["el plazo", "le délai / l’échéance", "El plazo termina el viernes.", "Le délai se termine vendredi."],
      ["el equipo", "l’équipe", "Mi equipo es excelente.", "Mon équipe est excellente."],
      ["el resultado", "le résultat", "Los resultados son buenos.", "Les résultats sont bons."],
      ["el objetivo", "l’objectif", "Nuestro objetivo es crecer.", "Notre objectif est de grandir."],
      ["entregar", "remettre / livrer", "Debo entregar el informe hoy.", "Je dois remettre le rapport aujourd’hui."],
      ["cobrar", "toucher (un salaire)", "Cobro a final de mes.", "Je suis payé en fin de mois."],
      ["renunciar", "démissionner", "Ha renunciado a su puesto.", "Il a démissionné de son poste."],
      ["aprender", "apprendre", "He aprendido mucho.", "J’ai beaucoup appris."],
      ["ya", "déjà", "Ya he terminado.", "J’ai déjà fini."]
    ],
    x: [
      { t: "c", q: "Esta semana ___ mucho.", o: ["he trabajado", "trabajaba", "trabajaré", "había trabajado"], a: 0, w: "*Esta semana* = période non terminée → *perfecto*." },
      { t: "c", q: "¿___ has terminado el informe?", o: ["Ya", "Sin", "Para", "Aún no"], a: 0, w: "*¿Ya has terminado…?* = as-tu déjà terminé… ?" },
      { t: "c", q: "Todavía no ___ el contrato.", o: ["he firmado", "firmaba", "firmaré", "había firmado"], a: 0, w: "*Todavía no* + *perfecto* : pas encore." },
      { t: "t", q: "(escribir) Hoy he ___ tres correos.", a: ["escrito"], w: "Participe irrégulier : *escrito*." },
      { t: "t", q: "(hacer) Ya hemos ___ el proyecto.", a: ["hecho"], w: "Participe irrégulier : *hecho*." },
      { t: "c", q: "Ayer ___ una reunión.", o: ["tuvimos", "hemos tenido", "tenemos", "habíamos tenido"], a: 0, w: "*Ayer* = période terminée → *indefinido* : *tuvimos*." },
      { t: "c", q: "Este año ___ cuatro proyectos.", o: ["hemos terminado", "terminábamos", "terminasteis", "habíamos terminado"], a: 0, w: "*Este año* = période en cours → *perfecto*." },
      { t: "t", q: "(decir) Mi jefe me ha ___ que sí.", a: ["dicho"], w: "Participe irrégulier : *dicho*." }
    ],
    s: [
      ["Cette semaine, nous avons eu trois réunions.", "Esta semana hemos tenido tres reuniones.", []],
      ["Je n’ai pas encore terminé le projet.", "Todavía no he terminado el proyecto.", ["Aún no he terminado el proyecto."]],
      ["As-tu déjà parlé avec le chef ?", "¿Ya has hablado con el jefe?", []],
      ["Hier, j’ai signé le contrat.", "Ayer firmé el contrato.", []],
      ["Elle a écrit un rapport très long.", "Ha escrito un informe muy largo.", ["Ella ha escrito un informe muy largo."]],
      ["Qu’as-tu fait ce mois-ci ?", "¿Qué has hecho este mes?", ["¿Qué ha hecho usted este mes?"]],
      ["Nous n’avons jamais travaillé ensemble.", "Nunca hemos trabajado juntos.", ["Nunca hemos trabajado juntas."]]
    ]
  },
  {
    id: "u11", lvl: "B1", t: "Planes y opiniones", fr: "Projets et opinions",
    goals: ["Parler de projets et faire des prévisions", "Donner votre avis, nuancer et vous opposer poliment", "Formuler une demande ou un conseil avec le conditionnel"],
    g: {
      t: "Futur, conditionnel et opinions",
      b: [
        "**Futur simple** : infinitif + *é, ás, á, emos, éis, án* : *hablaré, comerás, vivirá*.",
        cj("tener → futur", ["tendré", "tendrás", "tendrá", "tendremos", "tendréis", "tendrán"]),
        "**Conditionnel** : infinitif + *ía, ías, ía, íamos, íais, ían* : *hablaría, comerías*. Politesse : *¿Podría ayudarme?* Conseil : *En tu lugar, yo cambiaría.*",
        "**Irréguliers (mêmes racines aux deux temps)** : tener → *tendr-*, hacer → *har-*, decir → *dir-*, poder → *podr-*, salir → *saldr-*, venir → *vendr-*, querer → *querr-*, saber → *sabr-*.",
        "**Futur proche ou futur ?** *Voy a viajar* (prévu, proche). *Viajaré* (plus formel, prédiction, promesse).",
        "**Donner son avis** : *Creo que* + indicatif (*Creo que es verdad*). *No creo que* demande le subjonctif (unité suivante).",
        { tip: "**Esperar** = espérer ET attendre : *Espero el tren* (j’attends le train) ; *Espero que vengas* (j’espère que tu viens)." }
      ]
    },
    w: [
      ["la opinión", "l’avis / l’opinion", "En mi opinión, es una buena idea.", "À mon avis, c’est une bonne idée."],
      ["opinar", "penser (donner son avis)", "¿Qué opinas?", "Qu’en penses-tu ?"],
      ["creer que", "croire que / penser que", "Creo que tienes razón.", "Je crois que tu as raison."],
      ["estar de acuerdo", "être d’accord", "Estoy de acuerdo contigo.", "Je suis d’accord avec toi."],
      ["sin embargo", "cependant", "Es caro; sin embargo, vale la pena.", "C’est cher ; cependant, ça en vaut la peine."],
      ["aunque", "bien que / même si", "Voy, aunque estoy cansado.", "J’y vais, même si je suis fatigué."],
      ["por eso", "c’est pourquoi", "Estudió mucho; por eso aprobó.", "Il a beaucoup étudié ; c’est pourquoi il a réussi."],
      ["además", "de plus / en plus", "Además, es muy barato.", "De plus, c’est très bon marché."],
      ["a pesar de", "malgré", "A pesar del ruido, dormí bien.", "Malgré le bruit, j’ai bien dormi."],
      ["el plan", "le projet / le plan", "Tengo un plan para el verano.", "J’ai un projet pour l’été."],
      ["el futuro", "l’avenir / le futur", "Pienso mucho en el futuro.", "Je pense beaucoup à l’avenir."],
      ["la ventaja", "l’avantage", "La ventaja es el precio.", "L’avantage, c’est le prix."],
      ["el inconveniente", "l’inconvénient", "El inconveniente es la distancia.", "L’inconvénient, c’est la distance."],
      ["quizás", "peut-être", "Quizás tienes razón.", "Peut-être que tu as raison.", ["quizá", "tal vez"]],
      ["probablemente", "probablement", "Probablemente llegaré tarde.", "J’arriverai probablement en retard."],
      ["depender de", "dépendre de", "Depende del tiempo.", "Ça dépend de la météo."],
      ["esperar", "espérer / attendre", "Espero el tren.", "J’attends le train."],
      ["mejorar", "améliorer", "Quiero mejorar mi español.", "Je veux améliorer mon espagnol."],
      ["cambiar", "changer", "Voy a cambiar de trabajo.", "Je vais changer de travail."],
      ["decidir", "décider", "Hay que decidir pronto.", "Il faut décider vite."]
    ],
    x: [
      { t: "c", q: "Mañana ___ a Madrid.", o: ["viajaré", "viajo", "viajaría", "viajaba"], a: 0, w: "Futur simple : infinitif + *é* → *viajaré*." },
      { t: "t", q: "(tener) El año que viene ___ más tiempo.", a: ["tendré"], w: "Racine irrégulière *tendr-* + *é*." },
      { t: "t", q: "(hacer) ¿Qué ___ tú en mi lugar?", a: ["harías"], w: "Conditionnel de *hacer* : racine *har-* + *ías*." },
      { t: "c", q: "¿___ ayudarme, por favor?", o: ["Podría", "Puedo", "Podré", "Pude"], a: 0, w: "Le conditionnel adoucit une demande : *¿Podría…?*" },
      { t: "c", q: "Creo ___ es una buena idea.", o: ["que", "de", "a", "qué"], a: 0, w: "*Creer que* + indicatif." },
      { t: "c", q: "Estoy ___ contigo.", o: ["de acuerdo", "acuerdo", "en acuerdo", "a acuerdo"], a: 0, w: "*Estar de acuerdo* = être d’accord." },
      { t: "c", q: "Es caro; ___, es muy bueno.", o: ["sin embargo", "por eso", "porque", "entonces"], a: 0, w: "*Sin embargo* marque une opposition." },
      { t: "c", q: "Estudió mucho; ___ aprobó.", o: ["por eso", "sin embargo", "aunque", "pero"], a: 0, w: "*Por eso* marque la conséquence." }
    ],
    s: [
      ["Je crois que ce sera difficile.", "Creo que será difícil.", []],
      ["Demain, il pleuvra probablement.", "Mañana probablemente lloverá.", ["Probablemente lloverá mañana."]],
      ["À ta place, je changerais de travail.", "En tu lugar, cambiaría de trabajo.", ["Yo en tu lugar cambiaría de trabajo."]],
      ["Pourriez-vous m’aider, s’il vous plaît ?", "¿Podría ayudarme, por favor?", ["¿Podría usted ayudarme, por favor?", "¿Me podría ayudar, por favor?"]],
      ["Je ne suis pas d’accord, mais je comprends.", "No estoy de acuerdo, pero entiendo.", []],
      ["Ça dépend du prix.", "Depende del precio.", []],
      ["Nous déciderons la semaine prochaine.", "Decidiremos la semana próxima.", ["Decidiremos la próxima semana."]]
    ]
  },
  {
    id: "u12", lvl: "B1", t: "Deseos y consejos", fr: "Souhaits et conseils",
    goals: ["Exprimer un souhait, un doute ou un conseil", "Utiliser le subjonctif présent avec les déclencheurs courants", "Distinguer « demander une chose » et « poser une question »"],
    g: {
      t: "Le subjonctif présent",
      b: [
        "**Formation** : partez de *yo* au présent (*hablo → habl-*), puis les terminaisons « s’inversent » : verbes en *-ar* → *e* ; verbes en *-er / -ir* → *a*.",
        cj("hablar → subjonctif", ["hable", "hables", "hable", "hablemos", "habléis", "hablen"]),
        cj("comer → subjonctif", ["coma", "comas", "coma", "comamos", "comáis", "coman"]),
        "**Irréguliers** : ser → *sea*, ir → *vaya*, tener → *tenga*, hacer → *haga*, decir → *diga*, venir → *venga*, salir → *salga*, poder → *pueda*, querer → *quiera*.",
        "**Déclencheurs** : volonté (*quiero que*), conseil (*te aconsejo que*), sentiment (*me alegro de que*), doute (*dudo que, no creo que*), expressions impersonnelles (*es importante que*), but (*para que*), *antes de que*, futur après *cuando / en cuanto* (*Mañana, cuando llegue…*), *ojalá*.",
        { tip: "**Même sujet → infinitif** : *Quiero ir* (je veux y aller). **Sujets différents → que + subjonctif** : *Quiero que vayas.*" },
        { tip: "**Conseiller** : le français dit « je te conseille de manger moins ». L’espagnol préfère *Te aconsejo que comas menos.*" },
        "**Pedir ou preguntar ?** *Pedir* = demander une chose (*Pido un café*). *Preguntar* = poser une question (*Pregunto la hora*)."
      ]
    },
    w: [
      ["recomendar", "recommander", "Te recomiendo este libro.", "Je te recommande ce livre."],
      ["aconsejar", "conseiller", "Te aconsejo descansar.", "Je te conseille de te reposer."],
      ["pedir", "demander / commander (une chose)", "Pido un café.", "Je commande un café."],
      ["preferir", "préférer", "Prefiero el té.", "Je préfère le thé."],
      ["permitir", "permettre", "No me permiten entrar.", "On ne me permet pas d’entrer."],
      ["necesitar", "avoir besoin de", "Necesito ayuda.", "J’ai besoin d’aide."],
      ["dudar", "douter", "Dudo que sea verdad.", "Je doute que ce soit vrai."],
      ["alegrarse de", "se réjouir de", "Me alegro de verte.", "Je suis content de te voir."],
      ["ojalá", "pourvu que / si seulement", "¡Ojalá llueva!", "Pourvu qu’il pleuve !"],
      ["el consejo", "le conseil", "Gracias por el consejo.", "Merci pour le conseil."],
      ["la duda", "le doute", "No hay duda.", "Il n’y a aucun doute."],
      ["es importante que", "il est important que", "Es importante que descanses.", "Il est important que tu te reposes."],
      ["es posible que", "il est possible que", "Es posible que llegue tarde.", "Il est possible que j’arrive en retard."],
      ["es necesario que", "il faut que", "Es necesario que estudies.", "Il faut que tu étudies."],
      ["para que", "pour que", "Te llamo para que vengas.", "Je t’appelle pour que tu viennes."],
      ["antes de que", "avant que", "Llámame antes de que salgas.", "Appelle-moi avant que tu sortes."],
      ["en cuanto", "dès que", "Te aviso en cuanto llegue.", "Je te préviens dès que j’arrive."],
      ["tal vez", "peut-être (que)", "Tal vez venga mañana.", "Peut-être qu’il viendra demain.", ["quizás", "quizá"]],
      ["el deseo", "le souhait / le désir", "Mi deseo es viajar.", "Mon souhait est de voyager."],
      ["conseguir", "réussir à / obtenir", "Quiero conseguir un buen trabajo.", "Je veux obtenir un bon travail."]
    ],
    x: [
      { t: "c", q: "Quiero que tú ___ conmigo.", o: ["vengas", "vienes", "venir", "vendrás"], a: 0, w: "*Querer que* (sujets différents) + subjonctif : *vengas*." },
      { t: "c", q: "Es importante que ellos ___ la verdad.", o: ["digan", "dicen", "dirán", "dijeron"], a: 0, w: "Expression impersonnelle + *que* → subjonctif : *digan*." },
      { t: "t", q: "(hablar) Espero que ella ___ español.", a: ["hable"], w: "-ar → terminaison en *e* : *hable*." },
      { t: "t", q: "(comer) Quiero que ustedes ___ aquí.", a: ["coman"], w: "-er → terminaison en *a* : *coman*." },
      { t: "c", q: "Quiero ___ al cine.", o: ["ir", "que voy", "que vaya", "que iré"], a: 0, w: "Même sujet : infinitif, sans *que*." },
      { t: "c", q: "Mañana, cuando ___ a casa, te llamaré.", o: ["llegue", "llego", "llegaré", "llegaba"], a: 0, w: "*Cuando* + action future → subjonctif." },
      { t: "c", q: "No creo que ___ posible.", o: ["sea", "es", "será", "fue"], a: 0, w: "*No creer que* → subjonctif : *sea*." },
      { t: "c", q: "Ojalá ___ buen tiempo mañana.", o: ["haga", "hace", "hará", "hizo"], a: 0, w: "*Ojalá* + subjonctif." }
    ],
    s: [
      ["Je veux que tu viennes à la fête.", "Quiero que vengas a la fiesta.", []],
      ["Il est important que nous parlions.", "Es importante que hablemos.", []],
      ["Je te conseille de manger moins.", "Te aconsejo que comas menos.", ["Te aconsejo comer menos."]],
      ["J’espère que tu vas bien.", "Espero que estés bien.", ["Espero que estéis bien.", "Espero que esté bien."]],
      ["Appelle-moi quand tu arrives.", "Llámame cuando llegues.", []],
      ["Pourvu qu’il fasse beau demain !", "¡Ojalá haga buen tiempo mañana!", ["¡Ojalá mañana haga buen tiempo!"]],
      ["Je ne crois pas que ce soit possible.", "No creo que sea posible.", []]
    ]
  }
];

/* Test de niveau : 6 questions par niveau, trois compétences (v = vocabulaire, g = grammaire, t = traduction). */
const PLACEMENT = [
  // A1
  { l: "A1", k: "v", q: "Comment dit-on « merci » en espagnol ?", o: ["gracias", "por favor", "de nada", "perdón"], a: 0, w: "*Gracias* = merci. *De nada* = de rien." },
  { l: "A1", k: "v", q: "Comment dit-on « le lait » ?", o: ["la leche", "el queso", "el pan", "la carne"], a: 0, w: "*La leche* (féminin)." },
  { l: "A1", k: "g", q: "Complétez : Yo ___ francés.", o: ["soy", "eres", "es", "somos"], a: 0, w: "*Ser* à la 1ʳᵉ personne : *soy*." },
  { l: "A1", k: "g", q: "Complétez : Ella ___ dos hermanos.", o: ["tiene", "es", "está", "hace"], a: 0, w: "*Tener* = avoir : *ella tiene*." },
  { l: "A1", k: "t", q: "Traduisez : « J’ai vingt ans. »", o: ["Tengo veinte años.", "Soy veinte años.", "Estoy veinte años.", "Hago veinte años."], a: 0, w: "L’âge s’exprime avec *tener*." },
  { l: "A1", k: "t", q: "Traduisez : « Nous mangeons du pain. »", o: ["Comemos pan.", "Comemos del pan.", "Comemos de pan.", "Comemos al pan."], a: 0, w: "Pas de partitif en espagnol." },
  // A2
  { l: "A2", k: "v", q: "Comment dit-on « se lever » ?", o: ["levantarse", "despertarse", "acostarse", "ducharse"], a: 0, w: "*Levantarse* = se lever. *Despertarse* = se réveiller." },
  { l: "A2", k: "v", q: "Que veut dire « Estoy constipado » ?", o: ["Je suis enrhumé.", "Je suis constipé.", "Je suis fatigué.", "Je suis en colère."], a: 0, w: "Faux ami : *constipado* = enrhumé." },
  { l: "A2", k: "g", q: "Complétez : Ella ___ ocho horas cada noche.", o: ["duerme", "dorme", "duermen", "duermes"], a: 0, w: "*Dormir* : o → ue à la 3ᵉ personne : *duerme*." },
  { l: "A2", k: "g", q: "Complétez : Ayer ___ al cine.", o: ["fui", "voy", "iré", "ir"], a: 0, w: "*Ayer* → prétérit : *fui*." },
  { l: "A2", k: "t", q: "Traduisez : « Il y a deux jours, nous sommes allés à Madrid. »", o: ["Hace dos días fuimos a Madrid.", "Hay dos días fuimos a Madrid.", "Hace dos días fuimos en Madrid.", "Desde dos días fuimos a Madrid."], a: 0, w: "« Il y a » (temps écoulé) = *hace*." },
  { l: "A2", k: "t", q: "Traduisez : « Je n’aime pas ces chaussures. »", o: ["No me gustan estos zapatos.", "No me gusta estos zapatos.", "No gusto estos zapatos.", "No amo estos zapatos."], a: 0, w: "*Gustar* s’accorde avec la chose aimée : *gustan*." },
  // B1
  { l: "B1", k: "v", q: "Que peut signifier « esperar » ?", o: ["Attendre ou espérer", "Seulement « espérer »", "Seulement « s’attendre à »", "Expirer"], a: 0, w: "*Esperar* = attendre ET espérer." },
  { l: "B1", k: "v", q: "Comment dit-on « cependant » ?", o: ["sin embargo", "por eso", "además", "aunque"], a: 0, w: "*Sin embargo* marque l’opposition." },
  { l: "B1", k: "g", q: "Complétez : Si tuviera más dinero, ___ una casa.", o: ["compraría", "compraré", "compro", "compré"], a: 0, w: "*Si* + imparfait du subjonctif → conditionnel." },
  { l: "B1", k: "g", q: "Complétez : Quiero que tú ___ conmigo.", o: ["vengas", "vienes", "venir", "vendrás"], a: 0, w: "*Querer que* + subjonctif." },
  { l: "B1", k: "t", q: "Traduisez : « À ta place, je changerais de travail. »", o: ["En tu lugar, cambiaría de trabajo.", "En tu lugar, cambiaré de trabajo.", "En tu lugar, cambiaba de trabajo.", "En tu lugar, cambio de trabajo."], a: 0, w: "Conseil / hypothèse → conditionnel." },
  { l: "B1", k: "t", q: "Traduisez : « Pourvu qu’il fasse beau ! »", o: ["¡Ojalá haga buen tiempo!", "¡Ojalá hace buen tiempo!", "¡Ojalá hará buen tiempo!", "¡Ojalá hizo buen tiempo!"], a: 0, w: "*Ojalá* + subjonctif présent." },
  // B2
  { l: "B2", k: "v", q: "Comment dit-on « malgré » ?", o: ["a pesar de", "después de", "debido a", "gracias a"], a: 0, w: "*A pesar de* = malgré." },
  { l: "B2", k: "v", q: "Que signifie « desempeñar un cargo » ?", o: ["Occuper un poste", "Démissionner", "Licencier quelqu’un", "Déménager"], a: 0, w: "*Desempeñar* = exercer, remplir (une fonction)." },
  { l: "B2", k: "g", q: "Complétez : Si hubiera sabido la verdad, no ___.", o: ["habría venido", "vendré", "venía", "he venido"], a: 0, w: "Hypothèse irréelle du passé : *si + plus-que-parfait du subjonctif* → *conditionnel passé*." },
  { l: "B2", k: "g", q: "Complétez : Me sorprendió que no ___ nada.", o: ["dijera", "dijo", "dice", "diga"], a: 0, w: "Verbe principal au passé + sentiment → *imparfait du subjonctif*." },
  { l: "B2", k: "t", q: "Traduisez : « Il fallait que je parte. »", o: ["Era necesario que me fuera.", "Era necesario que me voy.", "Era necesario que me iré.", "Era necesario irme que."], a: 0, w: "Il fallait que + subjonctif imparfait." },
  { l: "B2", k: "t", q: "Traduisez : « Je regrette de ne pas être venu. »", o: ["Lamento no haber venido.", "Lamento no venir.", "Lamento de no haber venido.", "Lamento que no vine."], a: 0, w: "*Lamentar* + infinitif passé, sans préposition." }
];

const UNITS = [].concat(UNITS_A1, UNITS_A2, UNITS_B1);
