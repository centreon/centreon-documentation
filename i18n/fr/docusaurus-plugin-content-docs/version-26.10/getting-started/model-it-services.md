---
id: model-it-services
title: Modéliser un service IT
description: "Modélisez vos services IT avec Centreon BAM : agrégez des indicateurs en activités métier, suivez leur statut en temps réel et mesurez vos SLA."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

L'extension Centreon BAM est utilisée pour modéliser des services IT et applications
mis à disposition des utilisateurs finaux. Il permet de connaître en
temps réel l'état du service fourni et d'en suivre l'évolution afin
de comparer les résultats à des engagements (SLA) pris auprès des
métier, utilisateurs internes ou externes.

> Centreon BAM est une **extension** Centreon qui requiert une license valide. Pour plus d'information,
> contactez [Centreon](mailto:sales@centreon.com).

## Concepts

Un service IT ou une application, dans Centreon BAM, correspond à un
nouvel indicateur de supervision orienté "métier", appelé "Activité
métier" (Business Activity - BA), à partir d'une agrégation
d'indicateurs unitaires collectés par la supervision appelé indicateurs
ou KPI (KPI: Key Performance Indicators).

Les indicateurs sont soit des services au sens Centreon soit une règle logique
entre plusieurs services soit une autre activité métier. Le
nouvel objet créé à partir des KPis est appelé une Business Activity
(BA).

Il est possible d'utiliser des BA en tant qu'indicateurs d'autre BA afin de
créer des arbre d'impact et modéliser finement les services IT ou
applications que vous souhaitez analyser.

L'évolution du statut de la BA déterminera une qualité de service (Qos)
correspondant à la qualité rendu par l'application aux utilisateurs de
cette dernière. En s'appuyant sur cette mesure de Qos, on peut définir
les niveaux de fonctionnement la BA et ainsi des indicateurs de niveau
de service (SLA).

En cas de défaillance de la BA, il est possible d'analyser les
dysfonctionnements qui ont conduit à la baisse de la Qos et par
extension la diminution de la SLA.

Ci-dessous un exemple de ce qu'il est possible de modéliser dans
Centreon BAM.

![image](../assets/service-mapping/example.png)

## Introduction

La construction d'une BA et de ses KPI associés doit être réalisée de
manière *simple* et par étape. L'idéal est de commencer par intégrer les
indicateurs les plus évidents, ceux directement liés au fonctionnement général
de la BA puis d'ajouter au fur et à mesure celles qui ont un impact
potentiel sur le fonctionnement global.

Tous les indicateurs ajoutés aux BA doivent être initialement supervisés
par le système de supervision pour connaître leurs états de fonctionnement.

Une des notions importantes à comprendre lorsqu'on manipule des BA est la méthode de calcul appliquée. Il
y a quatre méthodes de calcul disponible afin de rendre compte de l'état d'une BA:

- **Best Status**: Lorsque vous souhaitez suivre le dysfonctionnement de TOUS les indicateurs au même moment
- **Worst Status**: Lorsque vous souhaitez savoir dès qu'un indicateur ne fonctionne plus
- **Ratio**: Lorsque vous souhaitez modéliser des concepts de **Cluster** en spécifiant un pourcentage ou un nombre
 de resources maximum en statut Critique que vous ne voulez pas dépassez
- **Impact**: Lorsque vous souhaitez définir finement l'impact de chaque indicateur en fonction de leurs poids (\<=\> sévérité)

Pour plus d'information sur les méthodes de calcul, consulter [ce chapitre](../service-mapping/ba-management.md#méthodes-de-calcul)

## Méthode d'implémentation

La première chose à faire avant de démarrer la création d'une activité métier dans Centreon est d'avoir parfaitement
en tête / sur papier, la composition de l'application ou du service métier cible que vous allez modéliser et de s'assurer
que les indicateurs sont tous disponibles, c'est à dire supervisés, dans Centreon.

Vous construisez une activité métier de la même manière que vous la visualisez : **de haut en bas**. Prenons une
application "A", dont le fonctionnement repose sur des composants Réseau, Backend & Frontaux, qui eux-mêmes reposent
sur des serveurs et équipements réseau dont le fonctionnement est déterminé par leurs *services* (au sens Centreon).

Dans l'[éditeur de configuration des activités métier](../service-mapping/introduction.md#configuration-dune-activité-métier),
l'arbre complet est affiché sur un seul écran :

1. Créez l'activité métier de plus haut niveau, qui représente l'application "A".
2. Ajoutez ses composants (Réseau, Backend, Frontaux) directement dans l'arbre : cliquez sur le bouton **+** à côté d'un nœud,
   puis sur **Create new BA** pour créer une activité métier enfant, ou sur **Add indicator(s)** pour rattacher des indicateurs existants.
3. Sélectionnez chaque nœud de l'arbre pour définir sa méthode de calcul et ses seuils, puis descendez jusqu'aux
   indicateurs les plus fins : les *services* supervisés par Centreon.
4. Enregistrez toutes vos modifications en une seule fois.

Maintenant que vous avez déterminé les indicateurs qui entrent dans
la composition de la BA, vous pouvez les catégoriser en deux catégories :

-   Les indicateurs clés dont on sait qu'ils ont un impact bloquant
-   Les indicateurs clés dont on ne sait pas mesurer l'impact

> Dans un premier temps il est plus simple d'utiliser uniquement les indicateurs
> ayant des impacts "*Bloquants*".

## Exemple

Prenons un exemple assez simple : la modélisation d'un cluster de serveurs frontaux. Nous voulons nous assurer que
20% au moins des serveurs sont fonctionnels.

Cela se fera de haut en bas, dans le même arbre :

- Premièrement, définir la règle de clustering en créant la BA parent "Frontend Cluster".
- Ensuite, définir ce qu'est un serveur frontal qui fonctionne en ajoutant sous le cluster une BA par serveur frontal.

Commençons par créer notre BA principale : le cluster des serveurs frontaux. Nous allons pour cela utiliser la règle
"Ratio" et définir que ce cluster passera en Critique lorsque plus de 80% des serveurs frontaux seront non-ok.

<Tabs groupId="sync" queryString>
<TabItem value="Concept" label="Concept">

![image](../assets/service-mapping/ratio.png)

</TabItem>
<TabItem value="Configuration" label="Configuration">

![image](../assets/service-mapping/conf-ratio.png)

</TabItem>
</Tabs>

Pour rajouter de la pro-activité dans notre gestion et éviter que le cluster compte 80% de frontaux non fonctionnels,
nous pouvons également ajouter la règle suivante : à partir de 50% de serveurs frontaux non disponibles, nous voulons être
avertis. Il suffit de définir un seuil Warning à 50.

Ajoutons ensuite dans l'arbre une BA "frontend-x" pour chaque serveur frontal : cliquez sur le bouton **+** à côté du cluster,
puis sur **Create new BA**. Définissons simplement
ce qu'est un serveur frontend-x qui est ok :

- un serveur qui n'est pas surchargé (load qui n'est pas critique)
- de la mémoire physique qui n'est pas proche de la saturation (statut critique dans Centreon)
- un espace disque qui n'est pas proche de la saturation (statut critique dans Centreon)

Partant de ces règles, l'état d'un serveur frontal le plus approprié va être déterminé par la
règle de calcul "Worst status". Créez frontend-1 avec la méthode de calcul **Worst status**, puis cliquez sur le bouton **+**
à côté de son nœud et sur **Add indicator(s)** pour rattacher les trois services :

<Tabs groupId="sync" queryString>
<TabItem value="Concept" label="Concept">

![image](../assets/service-mapping/frontend-1-concept.png)

</TabItem>
<TabItem value="Configuration" label="Configuration">

![image](../assets/service-mapping/frontend-1-conf.png)

</TabItem>
</Tabs>

Répétez l'opération pour les 10 serveurs frontaux, puis enregistrez vos modifications.

Au final nous obtenons cette activité métier "Frontend Cluster" nous permettant de suivre l'état de fonctionnement
général des serveurs frontaux. Il est également possible de ré-utiliser cette BA dans une autre, notamment une BA représentant le fonctionnement d'une application reposant sur ces serveurs.

 ![image](../assets/service-mapping/final-frontend.png)

En suivant au quotidien l'état de la BA, il sera possible de faire des ajustements afin de rendre compte de plus 
en plus précisemment de l'état du service ou de l'application représenté par la BA ou ses composants.

La valeur finale de la SLA est liée au temps passé dans les états
opérationnels, dégradés/critiques (indisponibilité/disponibilité),
visible dans les écrans de "reporting".

## Reporting 

Maintenant que vous êtes pro-actif sur la gestion de vos services IT et applications grâce à un suivi temps réel
de leur état, il est temps d'analyser la disponibilité par rapport aux SLA.
Cela est possible grâce à l'extension Centreon MBI et la configuration de la section "Reporting" de la BA.

**Comment la disponibilité est elle calculée ?**

La disponibilité est calculée par rapport au temps passé dans les status OK, Warning et Critical.

Exemples : 

-   Supervision 24x7 
-   Sur une période de 1 jour, le temps passé dans chaque seuil pour la BA: 
      - BA en statut OK = 23hours & 30min
      - BA en statut WARNING = 10 minutes
      - BA en statut CRITICAL = 20 minutes

Dans le cas présent, la disponibilité se calcul comme suit: 

-   % de disponibilité & performance optimale ~ 97.91% (Opérationnel)
-   % de disponibilité mais en dégradé ~ 98.61% (Opérationnel+Dégradé)
-   % d'indisponibilité ~ 1.38% (Critique)

Vous pouvez utiliser l'extension **Centreon MBI** pour accéder à des fonctionnalités avancées de reporting sur les données relatives aux activités métier.
