# asukey

Gestionnaire de mots de passe **local** pour Windows 11, chiffré de bout en bout, sans compte en ligne.

**Dernière version : 0.3.1** (10 décembre 2026)

- **Installer** : [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63) (conseillé : mises à jour automatiques)
- **Télécharger** : [https://sierrda-dev.github.io/asukey](https://sierrda-dev.github.io/asukey) (kit d'installation)
- **Déjà installé** (0.1.2 ou plus récent) : asukey propose les mises à jour tout seul.
- **Toutes les versions** : [Releases](https://github.com/sierrda-dev/asukey/releases) · [Journal des versions](CHANGELOG.md)

## Nouveautés de la 0.3.1

- **Nouvel écran de démarrage** : la première configuration ressemble désormais au reste d'asukey. Une seule surface Mica, claire ou sombre comme Windows, à la place du panneau spatial ; une colonne centrée, mise en page comme l'écran de verrouillage, avec le logo d'asukey ; les promesses, la protection et « Bien démarrer » dans des cartes au style des Réglages.
- **Repère d'étape** : « Étape 2 sur 4 · Mot de passe maître » et quatre traits en haut de chaque étape (profil, mot de passe maître, protection, bien démarrer) ; « Retour » à gauche, l'action principale à droite.
- **Mot de passe maître** : jauge de solidité en quatre segments, avec le niveau et le temps estimé dans la même couleur.
- **Protection** : le kit d'urgence et Windows Hello sur une même carte, chacun avec son bouton ; le résultat s'affiche à la place de la description.
- **Plus rien ne tourne en continu** pendant la configuration (aurore, étoiles et anneaux retirés) : seule la coche de « Ton coffre est créé » s'anime, une fois.
- Textes de la configuration raccourcis (23 anciens textes retirés, 20 nouveaux traduits en anglais).
- **Liste des éléments** : sélection en trois états, comme dans les listes de Windows. Dès que le bouton de la souris s'enfonce, la ligne prend la couleur d'accent pleine, celle des boutons « Nouvel élément » et « Modifier » (texte blanc) ; une autre ligne survolée, à la souris ou en faisant défiler, prend une version atténuée de ce bleu ; dès qu'on clique ailleurs (fiche, recherche, autre fenêtre), la sélection passe en gris. Coins de 8 px, nom du site ou titre en gras.
- **Séparation liste | fiche** : un trait net sépare la liste de la fiche (presque noir en sombre, gris en clair).
- **Barre de défilement fine** : dans la liste, la barre latérale, la fiche, l'éditeur, la Sentinelle, le partage, le profil, les réglages et la recherche rapide, une pastille gris clair de 6 px aux bouts arrondis, courte (un dixième de la hauteur, 48 px au plus) et décollée des bords, sans flèches ; elle n'apparaît, en fondu, que quand la souris est dans la zone, s'élargit au survol et se fait glisser. La molette, le clavier et le Narrateur font défiler comme avant.
- **Emplacement d'un élément** : le propriétaire et le coffre forment une seule étiquette sans fond en haut de la fiche, aux mêmes coins que « Modifier » et « ⋯ ». Un clic ouvre le panneau « Emplacement » : propriétaire, coffre avec le bouton « Déplacer », et qui d'autre y a accès.
- **Déplacer vers un autre coffre** : « Déplacer » affiche, dans le panneau « Emplacement » lui-même, « Déplacer cet élément dans : » avec une recherche et la liste des coffres (le coffre actuel et ceux en lecture seule sont grisés, avec la raison) ; un coffre partagé demande confirmation sur place. Pour plusieurs éléments à la fois, la même liste s'ouvre dans une fenêtre. « Annuler » reste possible juste après.
- **Nouvel élément** : la fenêtre « Que souhaites-tu ajouter ? » prend un fond légèrement teinté de la couleur d'accent ; les cartes de catégories s'encadrent d'accent au survol ; la bande « Plus de catégories » montre ses tuiles en éventail.
- **Barre latérale repliable** : un bouton de volet, à côté du ⋮, masque la barre latérale en la faisant glisser vers la gauche ; la liste prend la place et affiche en haut le titre de la vue (« Tous les éléments », nom du coffre…), et ⋮ + volet passent en haut à gauche pour la rouvrir. asukey s'en souvient au prochain lancement.
- **Pastilles plus lisibles** : le nombre d'alertes de la barre latérale passe sur une pastille rouge foncé plus grande, chiffre blanc en gras ; la robustesse d'un mot de passe dans la fiche (« Excellent »…) s'affiche en gras dans une pastille teintée, avec une jauge de quatre traits pleins à la place de l'anneau fin.
- **Synchronisation avec Dropbox** : connexion directe par le navigateur, comme OneDrive et Google Drive, sans application à installer. asukey n'a accès qu'à son dossier Applications/asukey. Activé dès que l'App key est renseignée dans le fichier local CloudApps.Dropbox.Local.cs (docs/CLOUD.md).
- **Synchronisation WebDAV** : Nextcloud, ownCloud, kDrive, pCloud, Koofr, NAS Synology ou QNAP, avec l'adresse WebDAV, l'identifiant et un mot de passe d'application. Le mot de passe est chiffré par Windows. https exigé, sauf sur le réseau local. Écritures conditionnelles (ETag) : deux appareils qui écrivent en même temps sont fusionnés.
- **Liste et fiche plus blanches** : sur le fond Mica, la couche de la liste et de la fiche est presque opaque (94 % en clair, 70 % en sombre, au lieu de 50 % et 30 %). La teinte du fond d'écran ne colore plus que la barre latérale et la barre du haut ; les cartes de la fiche sont en blanc pur en thème clair.
- **Texte un peu plus grand** : légendes à 13 px et texte courant à 15 px (au lieu de 12 et 14), barre latérale à 16 px ; boutons, champs et menus suivent. Les titres ne changent pas.
- **Fiche** : « Modifier » et « ⋯ » deviennent des boutons discrets comme « Partager » (icône et texte, sans fond ni contour, survol seulement).
- **Toutes les catégories** : nouvelle icône (pile de calques dans la couleur d'accent) à la place de la grille de quatre carrés.
- **Nouvelles icônes** : tout asukey passe au jeu d'icônes Lucide (licence ISC, mention dans À propos), au trait fin et arrondi, à la place de Segoe Fluent Icons. La police (Assets/Fonts/asukey-icons.ttf, 40 Ko) ne contient que les 107 icônes utilisées, placées sur les mêmes codes qu'avant ; une icône manquante retombe sur Segoe. L'étoile pleine des favoris reste celle de Windows. Pour en ajouter une : tools/icons/map.py puis tools/icons/build.py.
- **Sécurité de connexion** : dans la fiche d'un identifiant, un seul bloc compact sur une ligne : une jauge à trois segments (mot de passe, 2FA, clé d'accès), le niveau (« Connexion simple » en orange, « renforcée » ou « maximale » en vert) et deux pastilles d'icônes, clé d'accès et 2FA (vertes si en place, bleues si le site les accepte, grises sinon). Le détail s'affiche au survol ou au clic. Une seule action discrète, seulement s'il manque quelque chose que le site accepte : « Ajouter une clé d'accès », sinon « Activer le 2FA » (clic droit : « Ne plus proposer »). Rien à proposer au niveau maximal. Il remplace l'encadré « Clé d'accès disponible » et la mention « 2FA disponible » du bandeau d'alertes ; dans la liste, le point de couleur ne signale plus que les vrais problèmes. La Sentinelle garde ses deux tuiles, qui listent ces sites.
- **Fiche plus lisible** : libellés des champs en indigo au-dessus de leur valeur ; la carte ne garde que l'identifiant, le mot de passe et le code 2FA, les sites web passent dessous sans cadre ; titres de section en petites capitales (« DÉTAILS », « QUI A ACCÈS »), comme les mois de la liste ; grande icône de 64 px à côté du titre.
- **Aide** : lien texte « Aide » dans la couleur d'accent, à la place du bouton rond « ? ».
- **Netteté** : les icônes sont ramenées à des tailles paires (10, 12, 14, 16, 20, 24…) ; les tailles impaires ou fractionnaires (13, 15, 18 px…) les rendaient floues.
- **Recherche sans accents** : « ecole » trouve « École », dans la liste, la recherche rapide et « Nouvel élément ».
- **Fenêtre** : asukey rouvre à la même taille, à la même place et agrandie si elle l'était (taille par défaut au centre si l'écran a été débranché).
- **Liste vide** : boutons « Nouvel élément » et « Importer » directement sous le message.
- **Écran de verrouillage** : le menu ⋮ ne montre plus les cinq actions grisées qui demandaient le coffre ouvert.
- **Tutoiement partout** : les quatre derniers textes au « vous » (nouvel élément, remarques) passent au « tu ».
- **Nouveau bleu d'asukey** : #0570EB par défaut, toujours réglable dans Réglages › Apparence. Le même bleu partout, en clair comme en sombre : boutons d'accent (« Nouvel élément », « Modifier », « OK » des fenêtres), sélection de la liste, interrupteurs et cases à cocher (Windows éclaircissait l'accent en thème sombre). Texte blanc sur ce bleu.
- **Liste publique des sites à clés d'accès** : en plus du catalogue intégré, asukey utilise la liste communautaire de passkeys.2fa.directory (2factorauth, licence CC BY 4.0). Elle est téléchargée en entier au plus une fois par semaine et gardée sur l'ordinateur : la même pour tout le monde, aucun site de l'utilisateur n'est envoyé. Réglage dans Confidentialité ; mention de la source dans À propos et dans la politique de confidentialité.
- **Compilation sans avertissement CsWinRT1032** : les listes de champs (FieldDefs), le choix d'un dossier synchronisé et deux listes vides utilisent des tableaux ou listes concrets au lieu d'expressions de collection vers IReadOnlyList.

## Installer

1. Télécharge `asukey-0.3.1-kit.zip` depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Clic droit › **Extraire tout**, puis double-clic sur **Installer asukey**.
3. Windows demande d'approuver l'éditeur d'asukey une seule fois par ordinateur.

## Sécurité

Les paquets sont signés par le certificat [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer) ; Windows refuse une mise à jour signée par un autre. Le site ne reçoit rien de ton coffre : l'application y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json).

Ce dépôt contient le site de téléchargement et des mises à jour. Il est publié par `tools/release.ps1 -Publish`.
