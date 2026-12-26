# asukey

Gestionnaire de mots de passe **local** pour Windows 11. Tes mots de passe restent sur ton ordinateur, dans un fichier chiffré. Tu n’as pas de compte en ligne à créer.

**Dernière version : 1.0.0** (26 décembre 2026)

- **Installer** : [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63) (conseillé : mises à jour automatiques)

- **Télécharger l’installateur** : [https://sierrda-dev.github.io/asukey](https://sierrda-dev.github.io/asukey) — double-clic sur `asukey-1.0.0-setup.exe`
- **Déjà installé** (version qui lit l’installateur) : asukey propose les mises à jour tout seul.
- **asukey 0.4.2 déjà installé hors du Microsoft Store** : cette copie ne pourra plus se mettre à jour toute seule. Télécharge l’installateur ci-dessous et double-clique dessus. Ton coffre est conservé.
- **Toutes les versions** : [Releases](https://github.com/sierrda-dev/asukey/releases) · [Journal des versions](CHANGELOG.md)

## Nouveautés de la 1.0.0

- **Nouveau style, partout** : boutons, champs et rubriques deviennent des capsules, et les menus deviennent des pilules, noires en clair et blanches en sombre. Le bleu est réservé à « Nouvel élément », à l’élément ouvert et aux liens.
  - « Filtrer » et « Nouvel élément » ouvrent une pilule. « Autre » donne toutes les catégories, la recherche d’un site et l’import. Dans « Filtrer », « Autres » affiche les catégories restantes dans la même pilule.
  - Fiche vide : plus de logo, seulement les raccourcis et les éléments ouverts récemment.
  - Compte : une pilule pleine en bas de la barre latérale, avec ta photo, ton nom et l’état de la synchronisation. Elle est violette, comme le logo.
  - Sécurité de connexion : mot de passe, 2FA et clé d’accès tiennent dans une pilule de la même couleur que le compte.
  - Synchronisation : les logos de Google Drive et de Dropbox, et l’icône de OneDrive quand l’application est installée sur ce PC.
  - **Plusieurs éléments** : clique sur l’icône d’un élément pour le cocher. Une pilule en bas propose de déplacer, ajouter un tag, mettre en favoris, archiver ou mettre à la corbeille. La fiche ouverte reste affichée. Ctrl+clic, Maj+clic et Ctrl+A marchent toujours.
  - **Changer un mot de passe** : une pilule montre les trois étapes, et la page n’affiche que celle en cours.
  - Réglages › Apparence : tous les choix de thème et de densité sont visibles d’un coup d’œil.
- **Voici Suki**, la mascotte d’asukey : une petite pilule avec un visage, en bas à droite. Clique sur elle et elle te donne le conseil du moment, pour l’élément ouvert ou pour tout ton coffre.
  - Elle ne parle d’elle-même que pour un mot de passe trouvé dans une fuite. « Plus tard » la fait patienter jusqu’au prochain verrouillage.
  - Elle ouvre la Sentinelle, te guide pendant les trois étapes d’un changement, et porte les messages courts comme « Mot de passe copié ». Quand tu copies ou tapes un mot de passe, elle regarde ailleurs.
  - Quand asukey est verrouillé, elle dort derrière ta photo de profil (ou derrière le logo). Une vague entoure la photo quand tu tapes ton mot de passe. Au déverrouillage, Suki se réveille et rejoint sa place en bas à droite. La vague est la même quelle que soit la longueur du mot de passe.
  - Ses conseils sont calculés sur ton ordinateur, rien n’est envoyé. Réglages › Apparence › Suki : toujours, seulement si tu cliques, ou jamais.
- **Premier démarrage avec Suki** : elle se réveille et te pose ses questions, une par écran. Ton prénom, ton mot de passe maître (elle regarde ailleurs quand tu le tapes), le kit d’urgence, Windows Hello, l’import, l’extension, les logos des sites et les clés d’accès.
  - Un bilan montre ce qui est prêt, puis Suki part se ranger en bas à droite du coffre. Ce que tu as passé reste dans les Réglages.
  - Les logos des sites ne sont téléchargés que si tu réponds oui.
  - Tu as déjà un coffre ? Elle le cherche sur ce PC, sinon dans ton service de synchronisation.
- **Extension du navigateur, même style** : la fenêtre, la liste sous les champs et les bulles deviennent des pilules, noires en clair et blanches en sombre.
  - Fenêtre : « Ce site », « Tous » et « Favoris » sont visibles d’un coup d’œil. Clique sur un champ pour le copier. Le menu « ⋯ » est retiré, il répétait ces copies.
  - Suki y est aussi. Un clic, et elle te dit si le mot de passe a fuité, s’il sert ailleurs ou s’il est facile à deviner. « Le changer » ouvre asukey au bon endroit. Elle suit ton choix dans Réglages › Apparence › Suki.
- **Sentinelle, changer un mot de passe pas à pas** : asukey t’accompagne en trois étapes. Copie le nouveau mot de passe, change-le sur le site, puis confirme ici. Ta fiche garde l’ancien jusqu’à ta confirmation : tu ne peux plus te retrouver avec un mot de passe que le site ne connaît pas.
- **Reprendre plus tard** : dès que tu copies le nouveau mot de passe, il est gardé à côté de l’ancien. Tu peux fermer asukey et cliquer sur « Reprendre », dans la fiche ou dans la Sentinelle, même sur un autre appareil. « Je ne l’ai pas changé » annule.
- **Depuis une alerte ou une fiche** : « Changer » ouvre directement ce mot de passe, avec la raison de l’alerte et le nom des autres comptes qui utilisent le même.
- **Correction** : les mots de passe trouvés dans des fuites restent signalés quand tu quittes la Sentinelle, et comptent dans la pastille de la barre latérale. Le résultat est effacé au verrouillage.
- **Interface épurée** : moins de cadres, moins de couleurs, les mêmes fonctions.
  - Barre latérale : Tous les éléments, Favoris, Sentinelle, tes coffres (partagés compris, avec une petite icône) et tes tags. Archives et Corbeille sont en bas, au-dessus de ton profil.
  - Menu du profil : une pilule du même style (compte, remplissage, partage, changer de compte, réglages, aide, verrouiller, quitter). Chaque action n’est plus qu’à un seul endroit : le thème est dans Réglages › Apparence, l’extension dans Réglages › Navigateur, les mises à jour et le guide dans À propos, ton code de partage dans Coffres partagés.
  - Liste : le titre de la vue est toujours affiché. Le bouton « Filtrer » réunit catégories et tri. Les catégories ne s’épinglent plus dans la barre latérale.
  - Fiche : plus de cartes. Clique sur un champ pour le copier, sur l’œil pour afficher un mot de passe, sur l’étoile pour les favoris. Le menu « ⋯ » est remplacé par « Options » : un clic fait sortir une pilule, noire en clair et blanche en sombre, sous la barre (changer, envoyer, partager, fichier, dupliquer, archiver, corbeille), un deuxième clic la referme. Archiver peut s’annuler, comme la corbeille.
  - Partout ailleurs aussi : premier démarrage, écran de verrouillage, Réglages, À propos, Profil, Partage, éditeur, « Nouvel élément » et fenêtres. Des lignes séparées par des traits fins remplacent les cartes, les icônes de rubriques sont grises.
- **Recherche** : la barre du haut a toujours un contour et elle est plus longue. Dans les résultats, deux boutons copient directement l’identifiant ou le mot de passe, sans ouvrir la fiche. Au clavier : ↓ pour choisir, puis Maj+Entrée pour l’identifiant ou Ctrl+Maj+C pour le mot de passe.
- **Mode présentation retiré**. Pour montrer asukey dans un partage d’écran, désactive « Masquer asukey des captures d’écran » dans Réglages › Sécurité : tes mots de passe restent masqués tant que tu ne cliques pas sur l’œil.
- **Gestionnaire de passkeys de Windows** : l’option n’est plus proposée quand asukey est lancé sans installation. Windows la refusait avec l’erreur 0x80073D54.
- **Sentinelle, comptes en ordre** : le score sur 100 disparaît. Un bloc par compte montre combien sont en ordre, une liste dit quoi changer d’abord, et le reste attend dans « Quand tu auras le temps ». Les éléments qui expirent bientôt y sont aussi.

## Installer avec l’installateur

1. Télécharge `asukey-1.0.0-setup.exe` depuis la [page de téléchargement](https://sierrda-dev.github.io/asukey), ou depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Double-clic sur ce fichier.
3. Windows demande d’approuver l’éditeur d’asukey. Réponds **Oui**. Tu ne le fais qu’une fois par ordinateur.
4. asukey s’ouvre. Crée ton coffre, puis imprime le kit d’urgence.

Si Windows affiche « Windows a protégé votre ordinateur » : **Informations complémentaires › Exécuter quand même**.

Si asukey **0.4.2** est déjà installé hors du Microsoft Store, cette copie ne sait lire que l’ancien fichier zip. Elle ne pourra plus se mettre à jour toute seule. Ton coffre n’est pas effacé. Télécharge `asukey-1.0.0-setup.exe`, double-clique dessus, et réponds **Oui** si Windows le demande.

Le plus simple reste le Microsoft Store, quand le bouton est proposé plus haut : pas d’avertissement, mises à jour automatiques.

## Sécurité

Les paquets sont signés par le certificat [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer). Un **certificat** est une signature numérique : Windows s’en sert pour vérifier que la mise à jour vient bien du même éditeur. Windows refuse une mise à jour signée par un autre certificat.

Le site ne reçoit rien de ton coffre. L’application y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json), un petit fichier qui indique s’il existe une version plus récente.

Politique de confidentialité : [confidentialite.html](confidentialite.html) · Conditions : [CONDITIONS.md](CONDITIONS.md).

Ce dépôt contient le site de téléchargement et des mises à jour. Il est publié par `tools/release.ps1 -Publish`.

**Code source** (licence GPLv3) : [sierrda-dev/asukey-app](https://github.com/sierrda-dev/asukey-app). Signaler une faille : [politique de sécurité](https://github.com/sierrda-dev/asukey-app/security/policy).
