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

- Une machine pouvant faire tourner des conteneurs, pour héberger la sonde. Pour la dimensionner, consultez [Ressources matérielles des sondes des zones STM](stm-hardware.md).
- Cette machine doit pouvoir accéder à l'application à superviser.
- Cette machine doit être autorisée à ouvrir des connexions HTTPS sortantes vers la plateforme Experience Monitoring. La sonde n'a besoin d'aucune connexion entrante. Pour la liste complète des flux réseau, consultez la [FAQ de la sonde STM](stm-probe-faq.md).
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

Cliquez sur **Associer une sonde** à droite de votre zone. Une fenêtre contenant les commandes de la sonde s'ouvre.
L'image de la sonde est publique : vous n'avez pas besoin de vous connecter au registre pour la télécharger.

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

Après un bref délai, la sonde aura réalisé son premier contrôle et votre supervision de parcours interne sera alors opérationnelle. Vous pouvez étudier ce parcours de la même manière qu'un [parcours utilisateur](../../how-to-articles/user-journey-screen.md) normal.

Si vous rencontrez des soucis, essayez notre [guide de dépannage pour parcours utilisateurs](../../performance-analysis/errors-and-unavailability-front-end.md).

## Mettre à jour une sonde

Les sondes internes ne sont pas mises à jour automatiquement, et seule la dernière version est prise en charge. Consultez les [notes de release de la sonde interne](../../stm-zones-release-notes.md) pour connaître les changements de chaque version, en particulier les changements de comportement qui peuvent faire échouer un parcours existant.

Pour savoir dans quelle version sont vos sondes, consultez [Versions de la sonde interne](stm-zones-versions.md).

Mettez à jour les conteneurs d'une zone l'un après l'autre. Avec deux conteneurs STM, la zone continue de mesurer pendant la mise à jour de l'un d'eux, sans mesure en double. Avec un seul conteneur STM, la zone ne mesure plus rien pendant la mise à jour.

Pour mettre à jour un conteneur de sonde :

1. Sur la machine qui héberge la sonde, téléchargez la nouvelle version de l'image. Utilisez le nom de l'image qui figure dans la commande de la sonde, avec le bon tag :

   - `latest` pour la dernière version,
   - le nouveau numéro de version (par exemple `1.0.5`) si votre sonde est épinglée sur une version.

   ```shell
   docker pull <image de la sonde>:<tag>
   ```

2. Arrêtez le conteneur en lui laissant le temps de terminer la mesure en cours : au plus l'intervalle de mesure de votre parcours le plus long, en secondes. Par défaut, Docker ne laisse que 10 secondes à un conteneur pour s'arrêter, et la mesure d'un parcours plus long serait perdue.

   ```shell
   docker stop -t <secondes> <conteneur>
   ```

3. Supprimez le conteneur :

   ```shell
   docker rm <conteneur>
   ```

4. Exécutez à nouveau la commande de la sonde avec votre jeton de sonde, comme à l'[étape 4](#étape-4--créer-et-démarrer-la-sonde), avec le tag de la nouvelle version.
5. Répétez ces étapes pour chaque conteneur de la zone, y compris la sonde de recommandations (le conteneur démarré avec `--run-mode recommendations`). Vous pouvez mettre à jour la sonde de recommandations à tout moment : les audits dus sont réalisés à son redémarrage.
6. Vérifiez la mise à jour : dans l'onglet **Zones de Monitoring Synthétique**, la colonne **Version** affiche la nouvelle version, et la sonde apparaît active.

> Si le cache des résultats de la sonde n'est pas stocké sur un volume, supprimer le conteneur supprime aussi les résultats qui n'ont pas encore été envoyés à la plateforme. C'est sans incidence si la plateforme est joignable. Consultez [Dans quels dossiers la sonde écrit-elle ?](stm-probe-faq.md#which-folders-does-the-probe-write-to).

Une fois tous les conteneurs de la zone mis à jour, vous pouvez supprimer l'image précédente de la machine pour libérer de l'espace disque, par exemple :

```shell
docker image rm <image de la sonde>:<version précédente>
```

