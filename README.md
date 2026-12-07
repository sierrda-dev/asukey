# asukey

Gestionnaire de mots de passe **local** pour Windows 11, chiffré de bout en bout, sans compte en ligne.

**Dernière version : 0.3.0** (7 décembre 2026)

- **Installer** : [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63) (conseillé : mises à jour automatiques)
- **Télécharger** : [https://sierrda-dev.github.io/asukey](https://sierrda-dev.github.io/asukey) (kit d'installation)
- **Déjà installé** (0.1.2 ou plus récent) : asukey propose les mises à jour tout seul.
- **Toutes les versions** : [Releases](https://github.com/sierrda-dev/asukey/releases) · [Journal des versions](CHANGELOG.md)

## Nouveautés de la 0.3.0

- **Écran de verrouillage et accueil** : les anneaux animés n'occupent plus l'interface en continu (pendant Windows Hello, l'anneau tournait sur le fil de l'interface et pouvait la ralentir, voire bloquer le lancement de contrôle).
- **Thème de Windows suivi en direct** : avec « Comme Windows », asukey passe au clair ou au sombre en même temps que Windows, sans redémarrer (sur l'écran de verrouillage, au déverrouillage).
- **Fond Mica** : la fenêtre principale prend le fond Mica des applications de Windows 11 (teinte du fond d'écran), à la place d'Acrylique.
- **Typographie** : police de l'interface déclarée pour toute l'app (Segoe UI Variable), styles de texte de Fluent 2 ; liste, barre latérale, bandeaux et notification sur l'échelle 12 / 14 px au lieu de tailles intermédiaires.
- **Formes** : quelques coins remis sur les rayons de Windows 11 (4 px pour les contrôles, 8 px pour les cartes, pastilles rondes).
- **Tous les écrans sur l'échelle de Windows 11** : éditeur, fiche, accueil, écran de verrouillage, Sentinelle, profil, partage, réglages et dialogues utilisent les tailles de texte de Fluent (12, 14, 18, 20, 28, 40 px) ; les mots de passe et codes affichés passent en 16 px.
- **Bandeaux natifs** : les bandeaux d'information (brouillon non enregistré, synchronisation, passkeys, partage…) sont des InfoBar de Windows, avec leurs icônes et couleurs ; « Aucun problème détecté » s'affiche en vert.
- **Pastille d'alertes** de la barre latérale : InfoBadge de Windows.
- **Copie confirmée sur place** : dans la fiche, « Copier » devient « Copié » en vert pendant 1,5 s, seulement si la copie a réussi.
- **Mouvement** : le passage verrouillé ↔ ouvert et le changement de page (Sentinelle, Profil, Partage, Réglages) se font en fondu avec un léger glissement ; la notification du bas entre et sort en douceur. Rien ne bouge si les animations sont coupées dans Windows.
- **Fenêtres de dialogue** : deux largeurs au lieu de quatre (640 et 820 px).
- **Recherche** : le raccourci « Ctrl+F » s'affiche comme une touche de clavier.

## Installer

1. Télécharge `asukey-0.3.0-kit.zip` depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest).
2. Clic droit › **Extraire tout**, puis double-clic sur **Installer asukey**.
3. Windows demande d'approuver l'éditeur d'asukey une seule fois par ordinateur.

## Sécurité

Les paquets sont signés par le certificat [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer) ; Windows refuse une mise à jour signée par un autre. Le site ne reçoit rien de ton coffre : l'application y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json).

Ce dépôt contient le site de téléchargement et des mises à jour. Il est publié par `tools/release.ps1 -Publish`.
