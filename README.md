# asukey

Gestionnaire de mots de passe **local** pour Windows 11, chiffré de bout en bout, sans compte en ligne.

**Dernière version : 0.4.1** (14 décembre 2026)

- **Installer** : [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63) (conseillé : mises à jour automatiques)
- **Télécharger** : [https://sierrda-dev.github.io/asukey](https://sierrda-dev.github.io/asukey) (kit d'installation)
- **Déjà installé** (0.1.2 ou plus récent) : asukey propose les mises à jour tout seul.
- **Toutes les versions** : [Releases](https://github.com/sierrda-dev/asukey/releases) · [Journal des versions](CHANGELOG.md)

## Nouveautés de la 0.4.1

- **Sécurité de connexion redessinée** : dans la fiche d'un identifiant, le bloc montre trois étapes reliées, mot de passe, 2FA et clé d'accès. Une étape configurée prend sa couleur (orange, jaune, vert) avec une coche, une étape absente reste un cercle gris en pointillé. Quand le site accepte ce qui manque, l'étape à ajouter devient un cercle bleu avec un « + » sur lequel on clique (la clé d'accès d'abord, sinon la 2FA ; clic droit : « Ne plus proposer »). Au niveau maximal, rien n'est proposé. Le titre du bloc ouvre toujours le détail.
- **Déverrouillage par clé de sécurité** : une YubiKey ou une autre clé FIDO2 déverrouille asukey, en plus du mot de passe maître et de Windows Hello. Réglages › Sécurité › Clés de sécurité : « Ajouter une clé… », puis Windows demande d'insérer la clé, de saisir son code PIN et de la toucher. Sur l'écran de verrouillage, « Déverrouiller avec une clé de sécurité ». Plusieurs clés possibles (une de secours conseillée) ; le mot de passe maître reste demandé tous les 14 jours, comme pour Windows Hello. La clé doit gérer l'extension FIDO2 hmac-secret (YubiKey 5, Security Key, la plupart des clés FIDO2 récentes).
- **Alias e-mail** : une adresse différente pour chaque site, créée chez SimpleLogin, addy.io ou Fastmail et transférée vers ta boîte. Réglages › Générateur › Service d'alias e-mail, avec le jeton d'API du service (chiffré par Windows). Dans l'éditeur, « Nouvel alias » dans le générateur de nom d'utilisateur et un bouton à côté du champ e-mail ; dans le navigateur, « Créer un alias e-mail » dans la liste sous le champ d'un formulaire d'inscription. Seul le nom du site est envoyé au service. Serveur auto-hébergé possible (SimpleLogin, addy.io).
- **Confirmation avant d'abandonner une saisie** : fermer l'éditeur (✕, Échap ou ←) après avoir modifié quelque chose demande « Abandonner tes modifications ? » avec Abandonner, Continuer la saisie ou Enregistrer. Rien n'est demandé si rien n'a changé.
- **Fenêtre étroite** : asukey s'utilise maintenant dans une fenêtre de 520 px de large (ancrée sur un côté de l'écran). Sous 1 000 px, la barre latérale se masque d'elle-même ; sous 720 px, la liste et la fiche s'affichent l'une après l'autre, avec « ← Liste » (ou Échap) pour revenir, et la barre du haut se resserre. Les réglages, l'éditeur et les cartes de réglage s'adaptent aussi.
- **Extension** : version 0.4.1 (Chrome, Edge, Firefox), qui ajoute « Créer un alias e-mail ».
- **Connexion avec le navigateur** : si une autre copie d'asukey (par exemple la version installée) occupe déjà la connexion, asukey le signale, puis la reprend dès qu'elle se libère. L'extension n'affiche plus « asukey n'est pas joignable » quand c'est une ancienne version qui répond, mais invite à la quitter ou à utiliser un code.
- **Extension, deux gestionnaires à la fois** : quand un autre gestionnaire de mots de passe (une autre extension) est repéré dans une page, la fenêtre de l'extension l'indique, avec « Ouvrir les extensions » pour le désactiver. Le gestionnaire intégré du navigateur n'est plus annoncé comme actif sans avoir été vérifié : asukey propose seulement de le couper. Phrase incomplète corrigée (« … de  est aussi actif »), ainsi que l'adresse qui manquait dans « Alias créé : … ».

## Installer

1. Télécharge `asukey-0.4.1-kit.zip` depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Clic droit › **Extraire tout**, puis double-clic sur **Installer asukey**.
3. Windows demande d'approuver l'éditeur d'asukey une seule fois par ordinateur.

## Sécurité

Les paquets sont signés par le certificat [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer) ; Windows refuse une mise à jour signée par un autre. Le site ne reçoit rien de ton coffre : l'application y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json).

Ce dépôt contient le site de téléchargement et des mises à jour. Il est publié par `tools/release.ps1 -Publish`.
