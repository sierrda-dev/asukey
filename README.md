# asukey

Gestionnaire de mots de passe **local** pour Windows 11, chiffré de bout en bout, sans compte en ligne.

**Dernière version : 0.4.2** (17 décembre 2026)

- **Installer** : [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63) (conseillé : mises à jour automatiques)
- **Télécharger** : [https://sierrda-dev.github.io/asukey](https://sierrda-dev.github.io/asukey) (kit d'installation)
- **Déjà installé** (0.1.2 ou plus récent) : asukey propose les mises à jour tout seul.
- **Toutes les versions** : [Releases](https://github.com/sierrda-dev/asukey/releases) · [Journal des versions](CHANGELOG.md)

## Nouveautés de la 0.4.2

- **Sentinelle — Réparer ma sécurité** : le bouton « Réparer les alertes » ouvre un parcours guidé dans la Sentinelle (inspiré de Google Password Checkup). File d'attente ordonnée : mots de passe **compromis**, puis **réutilisés**, puis **faibles**. Pour chaque élément : générateur intégré (règles du site si connues), copie, « Changer sur le site », enregistrement et passage au suivant, ou Passer / Ignorer. Progression visible et résumé à la fin. Plus besoin d'enchaîner l'éditeur complet avec une confirmation entre chaque élément.
- **Extension** : version 0.4.2 (Chrome, Edge, Firefox), alignée sur l'app (pas de changement fonctionnel dans l'extension).

## Installer

1. Télécharge `asukey-0.4.2-kit.zip` depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Clic droit › **Extraire tout**, puis double-clic sur **Installer asukey**.
3. Windows demande d'approuver l'éditeur d'asukey une seule fois par ordinateur.

## Sécurité

Les paquets sont signés par le certificat [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer) ; Windows refuse une mise à jour signée par un autre. Le site ne reçoit rien de ton coffre : l'application y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json).

Ce dépôt contient le site de téléchargement et des mises à jour. Il est publié par `tools/release.ps1 -Publish`.

**Code source** (licence GPLv3) : [sierrda-dev/asukey-app](https://github.com/sierrda-dev/asukey-app). Signaler une faille : [politique de sécurité](https://github.com/sierrda-dev/asukey-app/security/policy).
