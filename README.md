# asukey

Gestionnaire de mots de passe **local** pour Windows 11. Tes mots de passe restent sur ton ordinateur, dans un fichier chiffré. Tu n’as pas de compte en ligne à créer.

**Dernière version : 0.4.3** (21 décembre 2026)

- **Installer** : [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63) (conseillé : mises à jour automatiques)

- **Télécharger l’installateur** : [https://sierrda-dev.github.io/asukey](https://sierrda-dev.github.io/asukey) — double-clic sur `asukey-0.4.3-setup.exe`
- **Déjà installé** (version qui lit l’installateur) : asukey propose les mises à jour tout seul.
- **asukey 0.4.2 déjà installé hors du Microsoft Store** : cette copie ne pourra plus se mettre à jour toute seule. Télécharge l’installateur ci-dessous et double-clique dessus. Ton coffre est conservé.
- **Toutes les versions** : [Releases](https://github.com/sierrda-dev/asukey/releases) · [Journal des versions](CHANGELOG.md)

## Nouveautés de la 0.4.3

- **Sentinelle, « Réparer ma sécurité »** : cliquer sur « Arrêter » pendant le parcours guidé ne fait plus planter asukey. Après « Ignorer », la liste ouverte se réaffiche aussitôt sans l’élément ignoré.
- **Transitions plus douces** : les pages, les fiches et les rubriques des réglages apparaissent en fondu court avec une légère montée, au lieu de glisser. Le passage de l’écran de verrouillage au coffre aussi. Les cartes des réglages ne se rejouent plus à chaque clic sur un bouton ou un interrupteur, et une fiche qui se met à jour ne s’anime plus.
- **Boîtes de dialogue** (coffre partagé, envoi sécurisé, invitations, guide, nouveautés, compte) : la barre de défilement fine d’asukey, avec une marge, au lieu de la longue ligne grise de Windows qui passait sur le contenu.
- **Aide › À propos** : nouveau bandeau aux couleurs du logo (bleu et violet), avec « Tes mots de passe restent chez toi. » et trois repères : chiffré sur ce PC, sans compte, logiciel libre.
- **Aide › Guide de démarrage** : deux façons d’installer asukey sur Windows, le Microsoft Store ou l’installateur `asukey-<version>-setup.exe` sur GitHub. Le zip n’y figure plus.
- **Un seul fichier Windows hors Store** : l’installateur `asukey-<version>-setup.exe`. Le fichier zip n’est plus proposé au téléchargement, ni annoncé dans `version.json`. asukey télécharge l’installateur pour se mettre à jour.
- **Si asukey 0.4.2 est déjà installé hors du Microsoft Store** : cette copie ne sait lire que l’ancien fichier zip. Elle ne pourra plus se mettre à jour toute seule. Ton coffre n’est pas effacé. Va sur [la page de téléchargement](https://sierrda-dev.github.io/asukey), télécharge le nouvel installateur, double-clique dessus, et réponds **Oui** si Windows le demande. Ton coffre et tes réglages sont conservés.
- Les fichiers d’installation restent seulement à l’intérieur de l’installateur, pour que Windows et la mise à jour puissent les lire. Ils ne sont plus un téléchargement.
- **Extension** : version 0.4.3 (Chrome, Edge, Firefox), alignée sur l’app (pas de changement dans l’extension).

## Installer avec l’installateur

1. Télécharge `asukey-0.4.3-setup.exe` depuis la [page de téléchargement](https://sierrda-dev.github.io/asukey), ou depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Double-clic sur ce fichier.
3. Windows demande d’approuver l’éditeur d’asukey. Réponds **Oui**. Tu ne le fais qu’une fois par ordinateur.
4. asukey s’ouvre. Crée ton coffre, puis imprime le kit d’urgence.

Si Windows affiche « Windows a protégé votre ordinateur » : **Informations complémentaires › Exécuter quand même**.

Si asukey **0.4.2** est déjà installé hors du Microsoft Store, cette copie ne sait lire que l’ancien fichier zip. Elle ne pourra plus se mettre à jour toute seule. Ton coffre n’est pas effacé. Télécharge `asukey-0.4.3-setup.exe`, double-clique dessus, et réponds **Oui** si Windows le demande.

Le plus simple reste le Microsoft Store, quand le bouton est proposé plus haut : pas d’avertissement, mises à jour automatiques.

## Sécurité

Les paquets sont signés par le certificat [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer). Un **certificat** est une signature numérique : Windows s’en sert pour vérifier que la mise à jour vient bien du même éditeur. Windows refuse une mise à jour signée par un autre certificat.

Le site ne reçoit rien de ton coffre. L’application y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json), un petit fichier qui indique s’il existe une version plus récente.

Politique de confidentialité : [confidentialite.html](confidentialite.html) · Conditions : [CONDITIONS.md](CONDITIONS.md).

Ce dépôt contient le site de téléchargement et des mises à jour. Il est publié par `tools/release.ps1 -Publish`.

**Code source** (licence GPLv3) : [sierrda-dev/asukey-app](https://github.com/sierrda-dev/asukey-app). Signaler une faille : [politique de sécurité](https://github.com/sierrda-dev/asukey-app/security/policy).
