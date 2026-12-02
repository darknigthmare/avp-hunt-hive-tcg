# AVP — Collection d’illustrations des cartes

État construit le **2026-10-06T00:13:34Z** à partir du catalogue **1.0.0**.

Le catalogue contient **158 cartes**. **153 illustrations sont disponibles**, dont **2 PNG à retoucher**. **5 cartes restent sans image** : **0 bloquées par le quota**, **5 refusées par le système de sécurité**, **0 autres blocages**, **0 en attente** et **0 à vérifier**.

Les retouches sont un sous-ensemble des images disponibles : elles ne sont pas comptées comme images absentes. Cette livraison est un état documenté du travail et ne certifie pas une reproduction 1:1.

## Consulter la galerie

1. Conserver tous les fichiers et le dossier `images` ensemble après extraction de l’archive.
2. Ouvrir `index.html` dans un navigateur récent : aucun serveur ou compte n’est nécessaire.
3. Rechercher un nom, un identifiant ou un numéro de collection, puis filtrer par faction, type, statut ou suivi de fidélité. Les filtres distinguent aussi quota et sécurité.
4. Cliquer sur une illustration pour l’agrandir. Les flèches du clavier parcourent les images du résultat filtré ; Échap ferme la vue.
5. Déplier « Références, choix et limites » pour consulter la représentation retenue et ses sources. Le lien PNG donne accès au fichier indépendant.

La galerie fonctionne sous `file://` : ses métadonnées sont embarquées dans le HTML et ses images sont locales. Aucun service, script, police ou image externe n’est chargé automatiquement. Ouvrir volontairement une référence web nécessite une connexion internet.

## Fichiers fournis

| Fichier ou dossier | Contenu |
| --- | --- |
| `index.html` | Galerie française, recherche, filtres et visionneuse grand format. |
| `images/ID.png` | Illustrations indépendantes, sans cadre de carte. |
| `tracking/ID.json` | Métadonnées originales et consigne de génération de chaque carte traitée. |
| `manifest.json` | Inventaire normalisé de toutes les cartes, dimensions et SHA-256 des fichiers présents. |
| `catalogue_illustrations.csv` | Table en UTF-8 avec BOM, séparateur point-virgule, utilisable dans Excel. |
| `controle_integrite.json` | Contrôles techniques, fichiers manquants ou inconnus, doublons et anomalies. |
| `REPRISE_ILLUSTRATIONS.json` | Toutes les images manquantes et les retouches, avec défauts, consignes et références disponibles ; aucune exécution automatique. |
| `REFERENCES_REPRISE.json`, `references/` | Si présents, correspondance des références sauvegardées et documents de travail ; aucune référence n’est une image de remplacement. |
| `versions/` | Images, suivis et index antérieurs conservés pour retracer les corrections. |
| `catalogue_source_v1.0.0.json` | Catalogue de jeu original conservé. |
| `rebuild_delivery.py` | Script de reconstruction des sorties consultables. |

## Couverture par faction

| Faction | Cartes | Disponibles | Dont à retoucher | Absentes : quota | Absentes : sécurité | Autres blocages | En attente | À vérifier |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Xénomorphes | 31 | 26 | 0 | 0 | 5 | 0 | 0 | 0 |
| Hybrides AVP | 13 | 13 | 1 | 0 | 0 | 0 | 0 | 0 |
| Ingénieurs & Pathogène | 20 | 20 | 0 | 0 | 0 | 0 | 0 | 0 |
| Yautja | 50 | 50 | 1 | 0 | 0 | 0 | 0 | 0 |
| Humains & Synthétiques | 43 | 43 | 0 | 0 | 0 | 0 | 0 | 0 |
| Neutres | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

## Fidélité et interprétation

Illustrations générées visant la fidélité aux incarnations indiquées. Elles ne constituent pas une certification 1:1 avec les photogrammes ou accessoires originaux. Les images marquées « À retoucher » restent consultables avec leur défaut documenté ; « Sans retouche signalée » n’est pas une validation 1:1. Les compositions et interprétations sont documentées carte par carte.

Les versions de films, de jeux ou de comics sont indiquées dans les métadonnées. Les cartes de prototype ou de version coupée sont signalées séparément ; cette mention ne transforme pas une reconstruction interprétée en scène canonique. Les effets de jeu restent ceux du catalogue, sans ajout de propriétés biologiques ou techniques aux représentations.

Le statut **Disponible** signifie qu’un PNG déclaré généré est présent et lisible. Le badge **À retoucher** identifie les défauts précis constatés sur certaines images existantes. Le filtre **Sans retouche signalée** signifie seulement qu’aucune retouche n’est explicitement ouverte dans le suivi : il ne constitue pas une validation artistique. Le contrôle technique ne certifie ni la fidélité anatomique ni une correspondance pixel à pixel avec les œuvres.

## Images existantes à retoucher

Ces PNG restent consultables et téléchargeables. Le défaut est affiché sur leur carte et dans la visionneuse ; la consigne de correction, lorsqu’elle a été préparée, se trouve dans les détails et dans le fichier de reprise.

| ID | Carte | Défaut documenté |
| --- | --- | --- |
| `Y_SCAR` | Scar | Bio-masque simplifié et marque frontale géométrique inventée ; rétablir relief et glyphe de Scar dans AVP2004. Épaulières et plastron anguleux à remplacer par les grandes plaques courbes du costume AVP. |
| `H_PREDALIEN` | Predalien | L’extrémité haute de la crête arrière est coupée par le bord supérieur ; un cadrage légèrement plus large permettrait de voir la tête entière. |

## Cartes sans illustration disponible

Une carte bloquée conserve sa place et son nom avec une mention explicite. Elle ne reçoit aucune fausse miniature, autre créature ou image de substitution. Les messages de refus originaux restent dans les fichiers de suivi et dans les champs bruts du manifeste.

| ID | Carte | Statut |
| --- | --- | --- |
| `X_QUEEN_MOTHER` | Queen Mother | Bloquée — sécurité |
| `X_BIG_CHAP` | Big Chap — Organisme parfait | Bloquée — sécurité |
| `X_SCORCHED` | Scorched Xenomorph | Bloquée — sécurité |
| `X_WARDEN` | Warden | Bloquée — sécurité |
| `T_X_PERFECT` | Organisme parfait | Bloquée — sécurité |

## Travail restant et historique

Aucun blocage de quota n’est actif dans le suivi courant. Les anciennes dates et tentatives restent dans les suivis et versions archivés. Les **5 refus de sécurité** encore actifs restent non résolus ; une échéance de quota ne les résout pas.

`REPRISE_ILLUSTRATIONS.json` contient **7 entrées** dans l’ordre du catalogue : **5 illustrations manquantes** et **2 retouches d’images existantes**. Chaque entrée conserve son motif, la consigne disponible, les liens de source et les chemins des références. Pour les retouches, le PNG actuel est explicitement indiqué comme image d’entrée. Une consigne de correction absente est signalée ; elle n’est pas remplacée par une nouvelle génération de toute la carte.

Ce fichier est une liste de travail. **Aucune reprise automatique n’est programmée.** Ouvrir la galerie ou relancer le script de reconstruction ne lance aucune génération. Les refus de sécurité sont documentés séparément ; ils ne sont pas placés dans une procédure automatique de nouvelle tentative.

Lorsqu’un index `REFERENCES_REPRISE.json` est fourni, les chemins originaux sont reliés aux copies présentes dans la livraison. Les éventuels fichiers absents ou chemins situés hors du dossier sont signalés dans chaque entrée de reprise. Les références web et images de travail servent à préparer la suite ; la galerie n’affiche que les PNG générés.

Les dossiers `resume/` et `notes/` peuvent conserver des préparations datées des lots précédents. **La galerie et `REPRISE_ILLUSTRATIONS.json` donnent l’état courant** ; les documents antérieurs ne rouvrent pas une tâche déjà résolue.

## Contrôle technique

Le dernier contrôle recense **0 erreur(s)** et **0 avertissement(s)**. Les détails complets figurent dans `controle_integrite.json`.

Le script vérifie le nombre de cartes attendu, les identifiants et leur unicité, les index, la validité binaire et le décodage des PNG, les dimensions réelles, les empreintes SHA-256, les fichiers de suivi incohérents, les contenus PNG identiques et les fichiers hors catalogue dans `images` ou `tracking`. Il calcule ses empreintes sur les octets des fichiers. Aucun PNG n’est redimensionné, réencodé ou remplacé.

Les modifications concurrentes pendant la construction sont signalées. Si la production continue, relancer le script lorsque toutes les cartes traitées ont été enregistrées pour disposer du bilan final.

## Reconstruire la livraison

Prérequis : Python 3.9 ou ultérieur et Pillow. Depuis ce dossier :

```bash
python rebuild_delivery.py
```

Depuis un autre répertoire, passer le chemin du script ; il retrouve son dossier automatiquement. L’option `--directory CHEMIN` permet d’expliciter le dossier contenant les entrées.

```bash
python rebuild_delivery.py --strict
```

`--strict` renvoie un code de sortie 2 en présence d’erreurs techniques après avoir écrit le rapport. Les blocages de génération, cartes en attente et retouches visuelles ne sont pas des erreurs de fichier. `--require-complete` renvoie un code 3 tant que toutes les cartes n’ont pas une illustration disponible ; cette option vérifie la présence des images, pas leur fidélité artistique. Sans ces options, un état partiel valide produit les sorties avec un code 0.

Seuls `index.html`, `manifest.json`, `catalogue_illustrations.csv`, `README_FR.md`, `REPRISE_ILLUSTRATIONS.json` et `controle_integrite.json` sont reconstruits. Le catalogue source, les PNG, les fichiers de suivi et les références restent intacts. Aucun serveur n’est démarré et aucune publication, génération d’image ou requête réseau n’est effectuée.
