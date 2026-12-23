---
id: stm-zones
title: Superviser des parcours utilisateur non publics
description: "Supervisez des parcours utilisateur sur des sites internes en créant une zone STM privée et en déployant une sonde dans votre infrastructure."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Une Zone de Monitoring Synthétique (zone STM) privée vous permet de superviser des parcours utilisateur sur des domaines internes ou des réseaux propres à votre organisation.
Pour ce faire, une sonde est déployée dans votre infrastructure. Vous pouvez également utiliser une sonde pour obtenir des recommandations personnalisées afin d'optimiser votre site.
Les sondes peuvent stocker leurs données en cache pour couvrir d'éventuelles coupures de réseau temporaires.

## Prérequis

- Une machine pouvant accéder à l'application à superviser pour héberger la sonde. Cette machine devrait avoir au moins deux coeurs logiques de 3 GHz dédiés et 4Go de RAM (8Go dans l'idéal). Ces valeurs sont le standard pour un seul parcours utilisateur mais peuvent être affinées pour répondre à vos besoins.
- Un parcours utilisateur doit être configuré sur l'application interne à superviser.

## Étape 1 : Créer une nouvelle zone STM

1. Depuis la **Vue Globale**, ouvrez le sélecteur de site en haut à gauche et ouvrez la page de votre organisation.

![image](../../assets/configuration/user-journey/organization-page.png)

2. Dans la page de configuration de votre organisation, cliquez sur l'onglet **Zones de Monitoring Synthétique**.

3. Cliquez sur **+ Nouvelle Zone de Monitoring Synthétique**. Donnez un nom significatif (ex. : Paris Office) à la zone puis cliquez sur **+ Créer**.

Votre nouvelle zone apparaît désormais dans la liste.

## Étape 2 : Obtenir un jeton de sonde

Toujours dans la page de l'organisation, ouvrez l'onglet **Jetons**. Cliquez sur **Créer un jeton** et suivez les étapes pour créer un jeton de sonde.

Gardez votre jeton. Vous en aurez besoin pour créer la sonde lors de la prochaine étape.

## Étape 3 : Associer une sonde à la zone STM

Cliquez sur **Associer une sonde** à droite de votre zone. Une fenêtre s'ouvre et affiche les commandes `docker run` dont vous aurez besoin à l'[étape 4](#étape-4--créer-et-démarrer-la-sonde).

## Étape 4 : Créer et démarrer la sonde

<Tabs groupId="cxmProbes" queryString>
<TabItem value="Sonde STM">

Les sondes STM collectent les métriques de performance habituelles utilisées par Experience Monitoring.

1. Pour créer et démarrer une sonde STM, exécutez la commande de sonde STM obtenue à [l'étape 3](#étape-3--associer-une-sonde-à-la-zone-stm) avec le jeton de sonde.

2. Rafraîchissez la page : une fois démarrée, la sonde s'enregistre automatiquement et apparaît à droite de la zone associée dans la liste des **Zones de Monitoring Synthétique**.

</TabItem>
<TabItem value="Sonde de recommandations">

Les sondes de recommandations tournent une fois par jour pour vous faire des recommandations personnalisées sur la façon d'optimiser votre site.

1. Pour créer et démarrer une sonde de recommandations, exécutez la commande de sonde de recommandations obtenue à [l'étape 3](#étape-3--associer-une-sonde-à-la-zone-stm) avec le jeton de sonde.

2. Rafraîchissez la page : une fois démarrée, la sonde s'enregistre automatiquement et apparaît à droite de la zone associée dans la liste des **Zones de Monitoring Synthétique**. Les sondes de recommandations se différencient des sondes STM grâce à leur icône de jumelles.

Notez qu'il faut attendre jusqu'à 24 heures pour que la sonde ait assez de données pour commencer à faire des recommandations.

</TabItem>
</Tabs>

## Étape 5 : Associer la zone à un parcours utilisateur

1. Allez dans **Configuration** et sélectionnez le **Parcours Utilisateur** de votre site. 

2. Sur le parcours que vous souhaitez exécuter depuis votre zone privée, cliquez sur les trois points à droite puis sur **Avancé**.

3. Dans la fenêtre **Configuration avancée**, faites défiler jusqu'à la section **Zones de Monitoring Synthétique**. Votre zone privée apparaît sous **Zones Privées**. Sélectionnez-la et cliquez sur **Sauvegarder**.

> Si le parcours se connecte avec un code MFA, consultez [Se connecter avec un code MFA (TOTP)](create-a-scenario.md#se-connecter-avec-un-code-mfa-totp). L'horloge de la machine qui héberge la sonde doit être synchronisée (NTP).

Après un bref délai, la sonde aura réalisé son premier contrôle et votre supervision de parcours interne sera alors opérationnelle. Vous pouvez étudier ce parcours de la même manière qu'un [parcours utilisateur](../../how-to-articles/user-journey-screen.md) normal.

Si vous rencontrez des soucis, essayez notre [guide de dépannage pour parcours utilisateurs](../../performance-analysis/errors-and-unavailability-front-end.md).

## Mettre à jour une sonde

Les sondes internes ne sont pas mises à jour automatiquement, et seule la dernière version est prise en charge. Consultez les [notes de release de la sonde interne](../../stm-zones-release-notes.md) pour connaître les changements de chaque version, en particulier les changements de comportement qui peuvent faire échouer un parcours existant.

Pour savoir dans quelle version sont vos sondes, consultez [Versions de la sonde interne](stm-zones-versions.md).

Pour mettre à jour une sonde :

1. Sur la page de votre organisation, dans l'onglet **Zones de Monitoring Synthétique**, cliquez sur **Associer une sonde** à droite de votre zone. La fenêtre qui s'ouvre affiche la commande `docker run` de la sonde.
2. Sur la machine qui héberge la sonde, téléchargez la dernière version de l'image. Utilisez le nom de l'image qui figure dans la commande `docker run` :

   ```shell
   docker pull <image de la sonde>
   ```

   Si vous ne précisez pas de tag, Docker télécharge `latest`, qui correspond à la dernière version publiée. Pour cibler une version précise, ajoutez son numéro comme tag (ex. : `<image de la sonde>:1.0.6`) et utilisez le même tag dans la commande `docker run`.

3. Arrêtez et supprimez le conteneur de la sonde actuelle.
4. Recréez la sonde : exécutez la commande `docker run` avec votre jeton de sonde, comme à l'[étape 4](#étape-4--créer-et-démarrer-la-sonde). La sonde démarre avec la version téléchargée.
5. Vérifiez que la sonde utilise bien la nouvelle version : consultez [Comment connaître la version de ma sonde ?](stm-zones-versions.md#comment-connaître-la-version-de-ma-sonde-)

