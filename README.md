# asukey

asukey est un gestionnaire de mots de passe pour Windows 11. Il garde tes mots de passe dans un **coffre** : un fichier rangé sur ton ordinateur, et non sur un compte en ligne.

Le coffre est **chiffré**. Cela veut dire que son contenu est brouillé : sans ton mot de passe, personne ne peut le lire.

**Dernière version : 0.4.2** (17 décembre 2026)

## Par où commencer

Choisis la ligne qui te correspond.

1. **Tu n'as pas encore asukey, et tu veux le plus simple.** Installe-le depuis le [Microsoft Store](https://apps.microsoft.com/detail/9PNJ014KZP63). Windows n'affiche pas d'avertissement, et les mises à jour arrivent toutes seules.
2. **Tu n'as pas encore asukey, et tu préfères le fichier d'installation.** Télécharge le kit depuis la [page de téléchargement](https://sierrda-dev.github.io/asukey), puis suis la section « Installer avec le kit » plus bas.
3. **asukey est déjà installé, en version 0.1.6.1 ou plus récente.** Tu n'as rien à télécharger à la main. Ouvre asukey : il te propose la nouvelle version, au déverrouillage, une fois par jour. Tu peux aussi aller dans Réglages › À propos › **Rechercher une mise à jour**. asukey télécharge alors le kit, vérifie que le fichier n'a pas été modifié, puis s'installe. Ton coffre et tes réglages restent en place.
4. **asukey est installé, mais en version plus ancienne que 0.1.6.1.** Cette ancienne version ne trouve plus les mises à jour toute seule. Installe le kit de la 0.4.2, comme pour une première installation. Ton coffre et tes réglages sont conservés.

Pour voir toutes les versions publiées : [Releases](https://github.com/sierrda-dev/asukey/releases).  
Pour le détail de chaque version : [Journal des versions](CHANGELOG.md).

## Installer avec le kit

Le **kit** est le fichier `asukey-0.4.2-kit.zip`. Un fichier `.zip` est une archive : plusieurs fichiers rangés dans un seul.

1. Télécharge `asukey-0.4.2-kit.zip` depuis la [dernière version](https://github.com/sierrda-dev/asukey/releases/latest). Tu peux aussi le prendre sur la [page de téléchargement](https://sierrda-dev.github.io/asukey).
2. Fais un clic droit sur le fichier, puis choisis **Extraire tout**. Windows crée un dossier avec le contenu du kit.
3. Ouvre ce dossier, puis fais un double-clic sur **Installer asukey**.
4. Windows te demande d'approuver l'éditeur d'asukey. Accepte. Cette demande n'arrive qu'une seule fois par ordinateur.
5. Quand l'installation est terminée, ouvre asukey. Si tu l'installes pour la première fois, suis les étapes à l'écran. Si tu mets à jour une version déjà installée, ton coffre et tes réglages sont toujours là.

Ensuite, asukey te propose lui-même les versions suivantes.

Sur la page de la version, tu vois aussi une **empreinte SHA-256**. C'est un long code calculé à partir du fichier. Si quelqu'un modifie le fichier, ce code change. Pour la 0.4.2, l'empreinte de `asukey-0.4.2-kit.zip` est :

`07709f528b38ae87b07dd2c0af55e190a1b230464a3ecf9f57ce09c51af73684`

## Nouveautés de la 0.4.2

- **Réparer ma sécurité.** Dans la Sentinelle, l'écran qui signale les mots de passe à risque, le bouton « Réparer les alertes » ouvre un parcours guidé. asukey traite d'abord les mots de passe compromis, puis ceux qui sont réutilisés, puis ceux qui sont faibles. Pour chaque mot de passe, tu peux en créer un nouveau, le copier, ouvrir la page du site pour le changer, l'enregistrer, ou passer. Tu n'as plus besoin d'ouvrir l'éditeur complet à chaque fois.
- **Envoi sécurisé.** Sur la fiche d'un élément, le bouton « Partager » s'appelle maintenant « Envoi sécurisé ». Il ne se confond plus avec le partage d'un coffre entier, qui se fait depuis Partage, dans la barre latérale.
- **Connecter le navigateur.** Tant qu'aucun navigateur n'est relié à asukey, un bandeau propose « Connecter… ». Tu peux aussi choisir « Plus tard » : le bandeau revient au prochain déverrouillage.
- **Réglages plus faciles à trouver.** Ils sont rangés en quatre groupes : Protection, Données, Application et Avancé.
- **Exporter un coffre.** Dans le menu d'un coffre, un seul sous-menu « Exporter… » propose la copie chiffrée et les autres formats d'export.
- **Alias e-mail.** Un alias e-mail est une adresse différente pour chaque site, qui renvoie vers ta vraie boîte. Le choix du service apparaît bien dans Réglages › Générateur. Réglages › Confidentialité indique si cette fonction est activée.
- **Corrections.** Déplacer un élément vers un autre coffre emporte aussi ses pièces jointes. La recherche rapide se ferme quand asukey se verrouille. D'autres corrections rendent plus sûrs les codes en deux étapes, les clés d'accès et la synchronisation avec un serveur WebDAV. Un serveur WebDAV est un espace de fichiers accessible par une adresse web, par exemple sur un NAS ou chez certains hébergeurs.
- **Extension du navigateur.** L'extension est le petit ajout qui remplit les mots de passe dans Chrome, Edge ou Firefox. Elle passe en version 0.4.2, comme l'application. Son fonctionnement ne change pas dans cette version.

Le détail complet est dans le [journal des versions](CHANGELOG.md).

## Sécurité

Les fichiers d'installation sont **signés**. Une signature est une marque de l'éditeur. Windows s'en sert pour vérifier que le fichier vient bien d'asukey, et il refuse une mise à jour signée par quelqu'un d'autre. Le certificat de cette signature, c'est-à-dire le fichier qui permet de la reconnaître, est [asukey.cer](https://sierrda-dev.github.io/asukey/asukey.cer).

L'annonce de chaque version est aussi signée. À partir de la version 0.1.5, asukey refuse une mise à jour dont cette signature ne correspond pas.

Le site de téléchargement ne reçoit rien de ton coffre. asukey y lit seulement [version.json](https://sierrda-dev.github.io/asukey/version.json) : un petit fichier qui indique le numéro de la dernière version, et l'empreinte du kit.

Pour savoir ce que l'application peut envoyer sur Internet, lis la [politique de confidentialité](confidentialite.html). Les règles d'utilisation sont dans les [conditions](CONDITIONS.md).

## Ce que contient ce dépôt

Ce dépôt GitHub sert à publier le site de téléchargement et les fichiers dont asukey a besoin pour proposer les mises à jour. Il ne contient pas le code de l'application.

Le code source est dans le dépôt [sierrda-dev/asukey-app](https://github.com/sierrda-dev/asukey-app). Il est publié sous licence **GPLv3**. Une licence libre de ce type autorise à utiliser, étudier, modifier et redistribuer le logiciel, en respectant ses règles. Le texte de la licence est ici : [LICENSE](https://github.com/sierrda-dev/asukey-app/blob/main/LICENSE).

Si tu découvres une faille de sécurité, c'est-à-dire un défaut qui pourrait affaiblir la protection des données, ne la publie pas dans une issue ouverte à tous. Suis la [politique de sécurité](https://github.com/sierrda-dev/asukey-app/security/policy) : le signalement se fait en privé, et seul l'éditeur le voit.

Note pour l'éditeur : ce dépôt est mis à jour par la commande `tools/release.ps1 -Publish`, lancée depuis le dépôt du code source. Les visiteurs n'ont pas besoin de cette commande.
