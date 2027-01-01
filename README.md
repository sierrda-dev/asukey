# asukey

Gestionnaire de mots de passe **local** pour Windows 11 et macOS. Tes mots de passe restent sur ton ordinateur, dans un fichier chiffré. Tu n’as pas de compte en ligne à créer.

**Dernière version : 1.0.1** (31 décembre 2026)

- **Installer** : [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63) (conseillé : mises à jour automatiques)

- **macOS** : [asukey 1.0.1 pour Mac](https://github.com/sierrda-dev/asukey/releases/download/v1.0.1/asukey-1.0.1-mac.dmg) (`.dmg` notarisé, macOS 13 ou plus récent)
- **Télécharger l’installateur** : [https://sierrda-dev.github.io/asukey](https://sierrda-dev.github.io/asukey) — double-clic sur `asukey-1.0.1-setup.exe`
- **Déjà installé** (version qui lit l’installateur) : asukey propose les mises à jour tout seul.
- **asukey 0.4.2 déjà installé hors du Microsoft Store** : cette copie ne pourra plus se mettre à jour toute seule. Télécharge l’installateur ci-dessous et double-clique dessus. Ton coffre est conservé.
- **Toutes les versions** : [Releases](https://github.com/sierrda-dev/asukey/releases) · [Journal des versions](CHANGELOG.md)

## Nouveautés de la 1.0.1

- **Rien ne se perd en silence** : si le fichier du coffre ne peut pas être écrit (disque plein, fichier pris par OneDrive ou un antivirus, accès refusé), asukey te le dit, garde ta modification et réessaie tout seul jusqu’à ce que ce soit enregistré.
  - **Notes, adresses et clés SSH de plusieurs lignes** : modifier la fiche n’en garde plus seulement la première ligne. Une ligne perdue avant cette version se retrouve en bas de la fiche, dans « Historique des modifications ».
  - Fermer asukey pendant une saisie : le brouillon est bien écrit avant la fermeture.
  - Une action qui échoue (corbeille, archives, déplacement, partage…) affiche maintenant pourquoi. En cas de problème imprévu, le message est clair, sans texte technique.
  - Un mot de passe maître, une clé secrète ou un kit d’urgence qui n’a pas pu être enregistré ne change rien au coffre.
  - Un fichier devenu illisible ou remplacé par un autre coffre n’est plus écrasé : ta modification attend. S’il reste illisible, tu peux le mettre de côté et enregistrer.
  - Déplacer un élément d’un coffre à l’autre ne peut plus le faire disparaître si l’enregistrement échoue.
- **Synchronisation plus sûre** : chaque liaison cloud reste attachée à son coffre. Ouvrir un autre coffre ne peut plus l’envoyer à la place du précédent, et asukey vérifie l’identité du coffre avant de l’envoyer.
  - **Modifications simultanées** : une modification dans l’app, le navigateur ou une clé d’accès, et la synchronisation passent maintenant l’une après l’autre.
  - **Restaurer une sauvegarde ou déplacer le coffre** : asukey attend la fin du dernier enregistrement, qui pouvait remettre l’ancien contenu. Une deuxième restauration n’écrase plus la copie du coffre gardée avant la première.
  - **Plusieurs éléments** : déplacer, taguer ou archiver une sélection s’enregistre en une seule fois.
  - **Kit d’urgence et clé secrète** : un changement fait sur un autre appareil est repris au lieu d’être annulé.
  - **Mode voyage** : s’il a été activé ou désactivé sur un autre appareil, asukey te demande quel état garder avant d’écrire.
  - **Google Drive** : asukey le reconnaît même quand ses fichiers sont copiés sur le PC ou rangés dans un dossier au lieu d’un lecteur. S’il est installé sans être connecté, asukey propose de l’ouvrir, et la page se met à jour toute seule.
- **Partage corrigé** : les éléments qui reviennent quand tu arrêtes un partage ne disparaissent plus à la synchronisation suivante. Un coffre partagé garde aussi sa bonne référence après une fusion.
  - Créer un coffre partagé n’écrase plus un fichier du même nom.
  - Arrêter un partage enregistre d’abord ton coffre, puis supprime le fichier partagé.
  - Si un coffre partagé ne peut pas être écrit, asukey te le dit et annule la modification.
  - Les éléments et les pièces jointes venus d’un coffre partagé sont contrôlés avant d’être utilisés.
- **Verrouillage plus sûr** : asukey se verrouille et efface la clé même si le dernier enregistrement échoue. Windows Hello ne se relance plus aussitôt après, la caméra pouvait rouvrir le coffre dans la seconde.
  - Appuie sur Entrée, ou reviens plus tard sur la fenêtre, pour relancer Windows Hello. Tu peux aussi taper ton mot de passe maître tout de suite.
  - **Mot de passe maître refusé** : le curseur revient dans le champ, tu peux retaper sans cliquer.
- **Un accueil** : asukey s’ouvre sur une page qui rassemble ce que tu utilises, comme sur iPhone et iPad.
  - **Champs épinglés** : passe la souris sur un champ d’une fiche et clique sur l’épingle. Il se copie ensuite d’un clic depuis l’accueil, code 2FA compris. Les mots de passe restent masqués.
  - **Favoris, Récents, Souvent utilisés** : des cartes à replier. « Personnaliser l’accueil » choisit lesquelles afficher et dans quel ordre. Fais glisser tes champs épinglés et tes favoris pour les ranger, ou utilise Ctrl+Maj+flèches. asukey ne retient que la référence des éléments ouverts, sur cet ordinateur, et tu peux l’effacer.
  - **Navigateur** : tant qu’il n’est pas associé, l’accueil et la fin du premier démarrage proposent d’installer ou d’associer l’extension. Le conseil se ferme d’un clic.
  - **Mots de passe à changer** : l’accueil en donne le nombre, et « Voir » ouvre la Sentinelle.
- **Plus simple à lire** : Suki, la mascotte, n’est pas dans cette version, ni dans l’extension. Ses conseils utiles restent là où tu en as besoin.
  - **Sur une fiche** : quand un mot de passe a fuité, est trop faible ou sert à plusieurs sites, asukey le dit en tête de la fiche, avec « Le changer » et « Ignorer ». Plusieurs problèmes forment une liste.
  - **Des menus en liste** : « Nouvel élément », « Filtrer » et « Options » s’ouvrent juste sous leur bouton, avec une icône de couleur par ligne. La page ne bouge plus.
  - **Fiche** : une clé d’accès se repère à son dégradé violet, et une carte claire montre ce qui protège la connexion (mot de passe, code 2FA, clé d’accès).
  - **Copier toujours visible** : sur une connexion, pour l’identifiant, le mot de passe et le code 2FA.
  - **Réglages** : la colonne de gauche devient la liste des rubriques, les plus utiles en haut, avec « Retour au coffre ». Le raccourci de la recherche rapide s’écrit comme sur ton clavier.
  - **Fenêtre étroite** : Accueil, Liste et Sentinelle restent sous la barre du haut, avec le nombre de mots de passe à changer.
  - **Extension du navigateur** : elle reprend les écrans de l’app, en plus arrondi. La liste signale les mots de passe à changer, la fiche affiche la clé d’accès et « Copier » reste visible. Le code 2FA se renouvelle tout seul.
  - **Défilement** : la barre fine se voit dès qu’il reste quelque chose plus bas, et les boîtes ne coupent plus une ligne en deux.
  - **Compte** : plus de pilule en bas de la barre latérale. Ta photo, ton nom, et un point de couleur pour la synchronisation.
  - **Plus de couleur** : icônes de la barre latérale et des Réglages, éléments sans logo. Sur l’accueil, les champs épinglés deviennent bleu vif, et un trait jaune montre le temps qui reste à un code 2FA.
- **Une recherche rapide qui comprend tes demandes** : appelle-la depuis n’importe quelle application avec **Ctrl+Maj+Espace**, ou d’un clic sur l’icône d’asukey près de l’heure. Elle s’ouvre au-dessus de ce que tu fais, puis te rend le clavier.
  - **Demande** : « code » et le nom d’un site, « un mot de passe solide », « ajoute une carte », « qu’est-ce qui expire bientôt ? ». Elle propose, Entrée copie ou ouvre. Rien n’est copié avant.
  - **Changer un mot de passe** : l’ancien et le nouveau restent au-dessus du site, prêts à copier, jusqu’à « C’est changé ».
  - **Coffre verrouillé** : Windows Hello ouvre le coffre depuis la recherche rapide, sans la grande fenêtre.
  - **Icône près de l’heure** : fermer la fenêtre laisse asukey ouverte, et le verrouillage automatique continue. Clic droit puis « Quitter asukey » pour la fermer. L’icône se retire dans Réglages › Apparence.
  - **Barre des tâches** : clic droit sur asukey pour ouvrir la recherche rapide, générer un mot de passe ou verrouiller (version installée).
  - **Messages** : ils restent le temps de les lire. « Annuler » reste 10 secondes et revient si un autre message passe devant.
- **Coffres** : chaque coffre a une pilule de couleur avec sa première lettre, ou une icône à choisir parmi 60, les mêmes que sur Mac et iPhone. Un nouveau coffre prend une couleur bien différente des autres, et ceux qui se ressemblaient sont séparés une fois.
  - « Créer un nouveau coffre » fonctionne quand tu en as déjà un : le nouveau reçoit son propre fichier.
- **Liste** : après une mise à la corbeille ou aux archives, l’élément voisin s’ouvre, plus le premier de la liste. Suppr met à la corbeille avec « Annuler », Début et Fin vont aux deux bouts.
  - Un identifiant sans nom d’utilisateur affiche « Sans identifiant » au lieu d’un tiret, et les archives vides ont leur message.
  - **Problèmes nommés** : à côté du point de couleur, un mot dit le plus grave : Fuite, Réutilisé, Faible ou À corriger.
  - **Liste vide ou recherche sans résultat** : le panneau de droite le dit aussi, et suit dès que la liste se remplit.
  - **Filtre actif** : le titre de la liste reste entier, et le bouton porte un nom court.
  - Quand tu tries, filtres ou supprimes, les lignes glissent jusqu’à leur nouvelle place.
  - Après une copie, une coche apparaît, et un anneau se vide jusqu’à l’effacement du presse-papiers.
  - Les codes 2FA et le score de la Sentinelle changent en faisant rouler leurs chiffres. Si Windows coupe les animations, tout s’affiche d’un coup.
  - Les éléments s’effacent en douceur sous l’en-tête quand tu fais défiler.
  - **Au clavier** : dans une fiche ouverte, Ctrl+C copie l’identifiant, Ctrl+Maj+C le mot de passe, Ctrl+Alt+C le code 2FA, et Ctrl+E la modifie. Maj+F1 montre tous les raccourcis.
  - **Trier** : par titre, date de création, date de modification, fréquence ou dernier usage, dans les deux sens. asukey retient ton choix.
  - **Filtrer** : en plus des catégories, seulement les éléments avec une clé d’accès, avec un code 2FA, ou à changer.
  - **Recherche** : le contour du champ devient bleu pendant que tu cherches. Entrée ouvre le premier résultat, sans passer par les flèches.
  - **Fiche** : elle ne remonte plus en haut quand tu ajoutes un favori ou quand la synchronisation passe.
- **Modifier un élément** : la clé de la 2FA est masquée, comme un mot de passe. L’œil l’affiche, et le code affiché suit l’heure.
  - **Ajouter une 2FA sans recopier la clé** : asukey lit le QR code du site à l’écran, même derrière sa fenêtre, ou dans une image copiée, après ton accord. Tout se passe sur ton ordinateur.
  - Changer un mot de passe : le nouveau n’est copié qu’une fois enregistré dans le coffre.
- **Réglages et barre latérale** : les interrupteurs s’alignent sur le bord droit, avec les boutons. Sécurité, Confidentialité, Clés d’accès et Clés SSH ont chacun leur icône.
  - **Réglages plus vivants** : la capsule glisse d’une rubrique à l’autre, et les lignes arrivent l’une après l’autre.
  - Un trait sépare les tags d’Archives et Corbeille.
  - **Configurer un autre appareil** : les étapes reprennent les mots du premier démarrage.
  - **Textes** : plus de « élément(s) », le singulier et le pluriel sont écrits. « Clé d’accès », « Notes », « Clé d’API » et « Carte bancaire » portent le même nom partout. Un guillemet ou un point d’interrogation ne passe plus seul à la ligne.
- **Nouveautés après une mise à jour** : asukey les lit dans le journal livré avec l’application, sans se connecter à son site.



## Nouveautés sur Mac

- **asukey arrive sur Mac** : une application native pour macOS 13 ou plus récent, sur Apple Silicon et Intel. Elle ouvre le même fichier `.vault` que la version Windows, avec le même mot de passe maître.
  - Range le coffre dans iCloud Drive, OneDrive, Dropbox ou un autre dossier synchronisé : les modifications du PC et du Mac sont fusionnées.
  - Déverrouillage par mot de passe maître, clé secrète ou Touch ID. Verrouillage automatique et à la mise en veille.
- **Rien ne se perd en silence** : si le fichier du coffre ne peut pas être écrit, asukey te le dit, garde ta modification et réessaie tout seul. Il te prévient aussi avant de quitter.
  - Un mot de passe maître ou un kit d’urgence qui n’a pas pu être enregistré ne change rien au coffre.
  - Dans l’éditeur, une saisie qui n’a pas pu être enregistrée reste ouverte avec la raison.
  - Déplacer un élément d’un coffre à l’autre, ou arrêter un partage, ne le fait plus disparaître à la synchronisation suivante.
  - Une sélection déplacée, taguée ou archivée s’enregistre en une seule fois.
  - Un fichier devenu illisible ou remplacé par un autre coffre n’est pas écrasé : ta modification attend. S’il reste illisible, tu peux le mettre de côté et enregistrer.
  - Un kit d’urgence créé sur un autre appareil est repris au lieu d’être annulé.
  - Si le Mode voyage a été activé ou désactivé sur un autre appareil, asukey te demande quel état garder avant d’écrire.
- **Remplissage dans Safari et les apps** : tes mots de passe sont proposés au bon endroit, avec Touch ID ou le mot de passe maître à chaque fois. À activer dans Réglages › Navigateur.
  - Clés d’accès (macOS 14 et plus) : connexion et création. Une clé créée dans Safari rejoint le coffre au déverrouillage suivant d’asukey, et attend tant que le coffre n’est pas vraiment enregistré.
  - Codes 2FA (macOS 15 et plus).
  - Site trompeur : une alerte si l’adresse imite celle d’un site du coffre, et une confirmation avant de remplir.
- **Accueil** : asukey s’ouvre sur une page qui rassemble tes champs épinglés, tes favoris et ce que tu utilises le plus.
  - Épingle un mot de passe, un code 2FA ou un numéro de carte depuis la fiche. Range les champs et les favoris en les faisant glisser.
  - Chaque section se replie, se masque ou change de place. Pour ouvrir asukey ailleurs : Réglages › Général.
- **Recherche rapide** : appelle-la depuis toutes les apps avec ⌥Espace, ou d’un clic sur l’icône d’asukey dans la barre des menus.
  - « code nébula », « ajoute une carte », « un mot de passe solide » : elle propose, Entrée copie. ⌥↩ copie le nom d’utilisateur, ⌃↩ le code 2FA, ⌘↩ ouvre la fiche.
  - Changer un mot de passe : l’ancien et le nouveau restent au-dessus du site jusqu’à « C’est changé ».
  - Le raccourci se change ou se retire dans Réglages › Général. Fermer la fenêtre laisse asukey ouverte, ⌘Q la quitte.
- **Spotlight, Raccourcis et Siri** : ouvre une fiche, demande à asukey, génère un mot de passe ou verrouille asukey.
  - Réglages › Confidentialité › Mes fiches dans Spotlight et Siri (coupé au départ) : macOS garde alors leur titre et leur site, jamais un identifiant, un mot de passe ni une note.
- **Coffres et partage** : crée des coffres, partage-les avec tes proches et invite-les avec leur code de partage. Le Mac et Windows lisent et modifient les mêmes fichiers partagés.
  - Chaque coffre a une pilule de couleur avec sa première lettre, ou une icône à choisir parmi 60, les mêmes que sous Windows et sur iPhone. Clic droit sur le coffre › Icône….
  - Rôles Éditeur et Lecteur, empreinte de chaque membre à vérifier, arrêt du partage.
  - Un nouveau coffre partagé n’écrase pas un fichier existant, et arrêter un partage enregistre d’abord ton coffre.
  - Si un coffre partagé ne peut pas être écrit, asukey te le dit et annule la modification. Ses pièces jointes restent à côté du fichier partagé.
- **Fiches complètes** : identifiants, codes 2FA, clés d’accès, cartes, identités, notes et pièces jointes. Un clic sur une valeur la copie.
  - Un problème sur un compte s’affiche en tête de sa fiche, avec ce qu’il faut faire.
  - Après une copie, un anneau se vide jusqu’à l’effacement du presse-papiers.
  - 2FA : asukey lit le QR code affiché à l’écran (macOS 14 et plus) ou dans une image copiée.
  - Dupliquer, archiver, mettre à la corbeille avec « Annuler », et retrouver une version précédente dans l’historique.
  - La copie temporaire d’une pièce jointe ouverte est effacée au verrouillage et quand tu quittes asukey.
  - Plusieurs éléments à la fois : déplacer, taguer, mettre en favoris, archiver ou mettre à la corbeille.
  - Liste triée par titre, date de création, dernière modification ou usage, et filtrée par clé d’accès, 2FA ou mot de passe à changer.
  - Recherche sans accents ni majuscules, avec les filtres `tag:`, `cat:` et `coffre:`.
- **Sentinelle** : tes comptes en ordre, ce qu’il faut changer d’abord, et une vérification facultative des fuites de mots de passe.
  - Changer un mot de passe en trois étapes. Le nouveau est enregistré dans le coffre avant d’être copié, la fiche garde l’ancien jusqu’à ta confirmation, et « Reprendre » retrouve un changement commencé.
- **Tes données** : import depuis un navigateur ou un autre gestionnaire, export, sauvegardes automatiques, Mode voyage, kit d’urgence et envoi sécurisé.
  - « Mot de passe oublié ? » rouvre le coffre avec la clé de récupération du kit d’urgence.
  - Touch ID ou ton mot de passe maître est demandé avant un export en clair, le Mode voyage ou un nouveau kit d’urgence.
  - Chaque restauration garde une copie du coffre d’avant, sans écraser la précédente.
  - Les sauvegardes et les archives du Mode voyage sont compatibles avec la version Windows.
- **Interface** : menus en liste sous leur bouton, Réglages en couleur, thème clair ou sombre, densité Compact, et une seule colonne dans une fenêtre étroite.
  - Les logos des sites se coupent dans Réglages › Confidentialité.
  - Réglages › À propos : politique de confidentialité et licence de la liste des pages de changement de mot de passe.

## Installer sous Windows avec l’installateur

1. Télécharge `asukey-1.0.1-setup.exe` depuis la [page de téléchargement](https://sierrda-dev.github.io/asukey), ou depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Double-clic sur ce fichier.
3. Windows demande d’approuver l’éditeur d’asukey. Réponds **Oui**. Tu ne le fais qu’une fois par ordinateur.
4. asukey s’ouvre. Crée ton coffre, puis imprime le kit d’urgence.

Si Windows affiche « Windows a protégé votre ordinateur » : **Informations complémentaires › Exécuter quand même**.

Si asukey **0.4.2** est déjà installé hors du Microsoft Store, cette copie ne sait lire que l’ancien fichier zip. Elle ne pourra plus se mettre à jour toute seule. Ton coffre n’est pas effacé. Télécharge `asukey-1.0.1-setup.exe`, double-clique dessus, et réponds **Oui** si Windows le demande.

Le plus simple reste le Microsoft Store, quand le bouton est proposé plus haut : pas d’avertissement, mises à jour automatiques.



## Installer sur Mac

1. Télécharge `asukey-1.0.1-mac.dmg` depuis la [page de téléchargement](https://sierrda-dev.github.io/asukey), ou depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Ouvre ce fichier et glisse asukey dans Applications.
3. Crée ton coffre, ou ouvre celui de ton PC.

Il faut macOS 13 ou plus récent, sur Apple Silicon ou Intel. asukey te propose ensuite chaque nouvelle version.

## Et sur iPhone ?

La version iPhone est en test et n’est pas encore publiée.

## Sécurité

Les paquets Windows sont signés par le certificat [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer). Un **certificat** est une signature numérique : Windows s’en sert pour vérifier que la mise à jour vient bien du même éditeur. Windows refuse une mise à jour signée par un autre certificat.

La version Mac est signée et notarisée par Apple.

Le site ne reçoit rien de ton coffre. L’application y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json), un petit fichier qui indique s’il existe une version plus récente.

Politique de confidentialité : [confidentialite.html](confidentialite.html) · Conditions : [CONDITIONS.md](CONDITIONS.md).

Cette branche (`site`) contient le site de téléchargement et des mises à jour. Il est publié par `tools/release.ps1 -Publish`.

**Code source** (licence GPLv3) : [sierrda-dev/asukey-app](https://github.com/sierrda-dev/asukey-app). Signaler une faille : [politique de sécurité](https://github.com/sierrda-dev/asukey-app/security/policy).
