# AVP: HUNT // HIVE TCG — illustrations V2, original 153/158

Cette branche d'archive isolée conserve le ZIP original intégral `AVP_TCG_Illustrations_V2_153_sur_158.zip`, sans transformation ni recompression. Elle constitue une sauvegarde du projet AVP: HUNT // HIVE TCG, distincte du ZIP de mise à jour V2 de 125 111 063 octets archivé précédemment.

| Original | Octets | SHA-256 |
| --- | ---: | --- |
| `AVP_TCG_Illustrations_V2_153_sur_158.zip` | 461952454 | `58038b56f934c584952ac5b03e001ac837906c0d4f2ff329b527fa33dfd4da10` |

## Contenu préservé

Le ZIP contient 498 membres : les 153 illustrations actuelles, des références visuelles, des versions antérieures et les catalogues, suivis, bilans et outils de galerie du projet. Les 276 images matricielles du ZIP sont préservées. Les 498 membres représentent 480 338 702 octets non compressés et possèdent leurs empreintes SHA-256, SHA-1, Git et CRC32 dans `MEMBERS.json`.

Il s'agit de l'état historique 153/158 : cinq illustrations restent absentes et deux images existantes sont signalées comme à retoucher par les fichiers d'origine. Ces états historiques sont conservés sans nouvelle génération et sans certification nouvelle de fidélité des illustrations. `MANIFEST.json` reprend les identifiants concernés.

Le ZIP inchangé est divisé en 56 blocs binaires ordonnés d'au plus 8 Mio. Le manifeste décrit chaque bloc et les empreintes du fichier complet. Cette branche d'archive désactive le déploiement Git et n'intègre aucune application à déployer.

## État de vérification

L’original a été relu intégralement via l’API GitHub au commit fixé : **461 952 454 octets et 56 blocs** correspondent aux sources octet pour octet. Les **498 membres du ZIP** ont aussi passé les contrôles de taille, SHA-256, SHA-1, identité Git et CRC32. Le manifeste indique `complete: true` et `remote_verified: true`. `VERIFICATION.json` documente cette relecture du commit de contenu `e9c95d7331ecee2fc9bd3a570f8ba3a41cba67d1`. Les 56 blocs ont été comparés sur tous leurs octets par leurs représentations base64 complètes. Aucun clone n’a été réalisé. Les blocs et l’original restent inchangés lors de l’ajout de cette preuve.

## Vérifier et restaurer

Télécharger la branche complète, puis utiliser Python 3 :

```bash
git clone --single-branch --branch archive/gpt-avp-tcg-illustrations-v2-153-original-20261211 https://github.com/darknigthmare/avp-hunt-hive-tcg.git avp-tcg-illustrations-v2-original
cd avp-tcg-illustrations-v2-original
python3 restore_archives.py --verify-only
python3 restore_archives.py --output-dir /chemin/vers/un/dossier/existant
```

La vérification seule ne recrée pas le grand ZIP. La restauration refuse d'écraser un original existant et contrôle les blocs, le ZIP complet et ses 498 membres. Aucun membre n'est extrait ou exécuté. Après restauration, le propriétaire peut extraire le ZIP et consulter sa galerie HTML locale.

La conservation de certains membres dans d'autres archives ne remplace pas celle des octets de ce ZIP original.
