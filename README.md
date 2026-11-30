# asukey

Gestionnaire de mots de passe **local** pour Windows 11, chiffré de bout en bout, sans compte en ligne.

**Dernière version : 0.2.1** (30 novembre 2026)

- **Installer** : [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63) (conseillé : mises à jour automatiques)
- **Télécharger** : [https://sierrda-dev.github.io/asukey](https://sierrda-dev.github.io/asukey) (kit d'installation)
- **Déjà installé** (0.1.2 ou plus récent) : asukey propose les mises à jour tout seul.
- **Toutes les versions** : [Releases](https://github.com/sierrda-dev/asukey/releases) · [Journal des versions](CHANGELOG.md)

## Nouveautés de la 0.2.1

- **Extension dans les boutiques** : « Installer l'extension » ouvre désormais la boutique du navigateur : Chrome Web Store (Chrome, Brave), Edge Add-ons ou Firefox Add-ons, sans mode développeur ni avertissement du navigateur.
- **Textes plus directs** : près de 230 textes de l'application réécrits, plus courts et plus factuels (réglages, Sentinelle, partage, synchronisation, accueil).
- **Nouvel accueil** : la première configuration change de visage. Un grand panneau vivant (aurore de couleurs, anneaux autour du logo, étoiles) présente asukey, puis suit tes étapes ; chaque étape entre en douceur, et la création du coffre se fête d'une coche. Dans une fenêtre étroite, le panneau se replie.
- **Copier au clavier** : Tab arrive sur chaque champ de la fiche, Entrée ou Espace le copie ; Tab suivant va à la flèche des autres actions.
- **Code 2FA et passkeys** au même survol que les autres champs ; la suppression d'une passkey passe dans le menu de sa flèche.
- **Fin du nom « Coffre »** : les données d'asukey sont désormais dans %LOCALAPPDATA%\asukey (journal : asukey.log). L'ancien dossier est recopié une fois, sans rien effacer. Les fichiers de partage, d'accès d'urgence et de voyage gardent leur extension, pour rester compatibles avec les autres appareils.
- **Raccourci clavier Ctrl+Maj+L** (extension) : ouvre la bulle de remplissage sur le champ actif, ou sur le premier champ de connexion de la page.
- **Menu contextuel** (extension) : clic droit dans un champ › Remplir avec asukey, Générer un mot de passe, Générer un nom d'utilisateur.
- **Textes de l'extension** plus courts et plus directs.
- **Code d'association** (Réglages › Navigateur) : affiché dans une pastille qui le copie d'un clic, avec le temps restant et « Nouveau code ».

## Installer

1. Télécharge `asukey-0.2.1-kit.zip` depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Clic droit › **Extraire tout**, puis double-clic sur **Installer asukey**.
3. Windows demande d'approuver l'éditeur d'asukey une seule fois par ordinateur.

## Sécurité

Les paquets sont signés par le certificat [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer) ; Windows refuse une mise à jour signée par un autre. Le site ne reçoit rien de ton coffre : l'application y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json).

Ce dépôt contient le site de téléchargement et des mises à jour. Il est publié par `tools/release.ps1 -Publish`.
