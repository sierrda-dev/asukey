# asukey

Gestionnaire de mots de passe **local** pour Windows 11, chiffré de bout en bout, sans compte en ligne.

**Dernière version : 0.4.2** (17 décembre 2026)

- **Installer** : [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63) (conseillé : mises à jour automatiques)
- **Télécharger** : [https://sierrda-dev.github.io/asukey](https://sierrda-dev.github.io/asukey) (kit d'installation)
- **Déjà installé** (0.1.2 ou plus récent) : asukey propose les mises à jour tout seul.
- **Toutes les versions** : [Releases](https://github.com/sierrda-dev/asukey/releases) · [Journal des versions](CHANGELOG.md)

## Nouveautés de la 0.4.2

- **Sentinelle — Réparer ma sécurité** : « Réparer les alertes » ouvre un parcours guidé (compromis, puis réutilisés, puis faibles) avec générateur, copie, « Changer sur le site », enregistrement ou Passer / Ignorer — sans enchaîner l'éditeur.
- **« Envoi sécurisé »** : le bouton « Partager » de la fiche s'appelle désormais « Envoi sécurisé », pour ne plus le confondre avec le partage de coffres.
- **Connecter le navigateur** : bandeau « Connecter… » tant qu'aucun navigateur n'est associé.
- **Réglages regroupés** : Protection, Données, Application, Avancé.
- **Exporter un coffre** : un seul sous-menu « Exporter… » (copie chiffrée, KeePass, CXF, CSV).
- **Alias e-mail** : choix du service visible dans Réglages › Générateur et Confidentialité.
- **Corrections** (audit de la 0.4.1) : pièces jointes au déplacement, recherche rapide au verrouillage, 2FA à 10 chiffres, clés d'accès et WebDAV plus sûrs.
- **Extension** : version 0.4.2 (Chrome, Edge, Firefox), alignée sur l'app.

## Installer

1. Télécharge `asukey-0.4.2-kit.zip` depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Clic droit › **Extraire tout**, puis double-clic sur **Installer asukey**.
3. Windows demande d'approuver l'éditeur d'asukey une seule fois par ordinateur.

## Sécurité

Les paquets sont signés par le certificat [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer) ; Windows refuse une mise à jour signée par un autre. Le site ne reçoit rien de ton coffre : l'application y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json).

Politique de confidentialité : [confidentialite.html](confidentialite.html) · Conditions : [CONDITIONS.md](CONDITIONS.md).

Ce dépôt contient le site de téléchargement et des mises à jour. Il est publié par `tools/release.ps1 -Publish`.

**Code source** (licence GPLv3) : [sierrda-dev/asukey-app](https://github.com/sierrda-dev/asukey-app). Signaler une faille : [politique de sécurité](https://github.com/sierrda-dev/asukey-app/security/policy).
