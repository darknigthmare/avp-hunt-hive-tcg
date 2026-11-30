# Alien Base — archive historique V1 conservée hors du jeu

Ce lot conserve les notices **Alien_base public V1** associées à la recherche historique. Il s’agit d’un **snapshot figé**, pas du référentiel actuel ni d’une admission automatique au combat. Les 115 profils, 200 armes et 158 identités TCG sont des données de référence, non des certifications visuelles 1:1.

**État du jeu actuel :** le catalogue live de `AVP: HUNT // HIVE TCG` utilise déjà `src/alien-base.js`, export public **TCG V3**, avec ses 158 cartes conservées. Les modules historiques `src/alien-base-public-v1.js` et `src/alien-base-bridge.js` restent **source-only** : aucun script du `index.html`, aucun chemin du serveur public et aucune entrée du service worker ne les chargent. Le V1 ne peut donc pas remplacer `window.AVP_ALIEN_BASE` V3.

Les empreintes et commits d’origine sont conservés dans le fichier V1. Pour consulter cet instantané depuis les sources, importer explicitement `src/alien-base-bridge.js` dans un outil documentaire dédié ; ne pas l’activer implicitement dans le navigateur. Les cartes, coûts, statistiques, decks et sauvegardes du jeu restent inchangés.

**Validation ciblée :** `node --test tests/alien-base-reference.test.mjs`. La CI dédiée valide l’inventaire historique, la correspondance de ses 158 identités et l’isolation du runtime V3. L’ancien cahier de réception V1 ne démontre ni nouvelle couverture Gaska ni synchronisation temps réel avec `alien_base`.
