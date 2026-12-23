# Cada día

Application d'espagnol (français → espagnol), 30 minutes par jour : test de niveau, séance quotidienne en cinq blocs, 12 unités A1 à B1 avec contrôle à 80 %.

La page est un fichier unique, `index.html`, servi par GitHub Pages. Elle s'installe sur l'écran d'accueil (manifeste, icône, mode hors ligne). La progression est enregistrée dans le navigateur (localStorage), sans synchronisation entre appareils.

## Modifier

- Contenu pédagogique : `src/content_a1.js`, `src/content_a2.js`, `src/content_b1.js`
- Logique : `src/core.js` (mémoire espacée, état), `src/engine.js` (séance, test de niveau, contrôles)
- Interface : `src/ui_session.js`, `src/ui_main.js`, `src/style.css`, `src/template.html`

Reconstruire la page après chaque modification :

```
node build.js
```

Cela réécrit `index.html` et `sw.js` à la racine (à commiter) et `dist/test.html` (version de test, non versionnée). `sw.js` change de version à chaque build, ce qui renouvelle le cache hors ligne.

Icône : modifier `icons/icon.svg`, puis `node tools/make_icons.js` pour régénérer les PNG.

## Tester

Nécessite `puppeteer-core` et Chrome (chemin `/usr/bin/google-chrome` dans les scripts).

```
node tests/test_logic.js   # contenu, évaluation des réponses, mémoire espacée
node tests/test_flow.js    # test de niveau, séance complète, lendemain, contrôle d'unité
node tests/test_states.js  # captures des écrans clés dans tests/shots/
node tests/test_pwa.js     # manifeste, icônes, hors ligne (lancer d'abord : python3 -m http.server 8765)
```
