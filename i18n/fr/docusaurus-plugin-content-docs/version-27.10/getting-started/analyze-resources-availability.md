---
id: analyze-resources-availability
title: Analyser la disponibilité des ressources
description: "Générez votre premier rapport de disponibilité avec Centreon MBI : définissez votre besoin, choisissez un modèle de rapport et configurez une tâche."
---

Vous débutez avec Centreon MBI et souhaitez extraire vos premières
statistiques ? Ce tutoriel est fait pour vous.

Grâce à lui, apprenez à utiliser le produit et générez votre premier
rapport.

Le principe est simple :

-   Vous déterminez votre besoin
-   Vous sélectionnez parmi les modèles de rapports disponibles, celui
    qui répond à votre besoin d'analyse
-   Vous configurez votre rapport via l'ajout d'une "tâche planifiée"
-   Vous récupérer votre rapport via l'interface

> Centreon MBI est une **extension** Centreon qui requiert une license valide. Pour plus d'information,
> contactez [Centreon](mailto:sales@centreon.com).

## Définition du besoin

Partons d'un besoin assez simple qui est souvent le point de départ de
l'exploitation de Centreon MBI : nous souhaitons suivre la disponibilité
de nos ressources. Dans notre cas, le responsable du réseau Europe nous
remonte que les routeurs semblent parfois injoignables. Pour répondre à
son besoin d'analyse, nous allons récupérer la disponibilité de nos
routeurs qui se situent en Europe. Le besoin est établi, passons à
l'étape suivante.

## Sélection du modèle de rapport

Chaque modèle de rapport répond à un besoin précis. Dans notre exemple,
nous souhaitons analyser la disponibilité de nos routeurs en Europe.
Pour cela, parcourons la page listant
les [modèles de rapports disponibles](../reporting/report-development.md) et sélectionnons le modèle de rapport
Hostgroup-Host-Availability-List. Ce modèle affiche sous forme de liste,
la disponibilité des hôtes d'un groupe. Dans notre exemple, les hôtes
sont nos routeurs.

## Configuration du rapport via l'ajout d'une "tâche planifiée"

Dans Centreon MBI, la configuration d'un rapport correspond à la
création d'une tâche planifiée. Allez à la page **Rapports > Monitoring Business Intelligence > Tâches**
et cliquez sur **Ajouter**. Le formulaire de création d'une tâche planifiée s'ouvre sur l'onglet **Paramètres de la tâche**.

Dans la section **Informations générales**, renseignez d'abord le champ **Nom de la tâche**.
Ce nom correspond au nom du rapport qui sera généré.

N.B. : Vous pourrez avoir rapidement plusieurs dizaines de tâches
planifiées configurées, il est donc très important de définir des règles
de nommage.

Rattachez aussi la tâche à un groupe de tâches, dans le champ **Groupe de tâches lié**. C'est une obligation liée aux
droits et profils utilisateurs.

Puis, dans la section **Options du rapport**, renseignez :

-   Modèle de rapport : **Hostgroup-Host-Availability-List**
-   Langue : **fr_FR**
-   Formats de sortie : **PDF**

Dans la section **Planification**, choisissez le mode d'exécution. Vous avez le choix entre
**Immédiat**, **Planifiée** et **Récurrent**. Sélectionnez **Immédiat**, puis
sélectionnez **Le dernier mois** dans la liste **Période**. Dans cette configuration,
le rapport sera généré immédiatement, en français, au format PDF, sur les
données du mois dernier :

![image](../assets/getting-started/3_FR_createJob_FirstTab_Filled.png)

Une fois l'onglet **Paramètres de la tâche** renseigné, passez à
l'onglet **Contenu du rapport**. Cet onglet permet de choisir le
contexte sur lequel le rapport sera généré. Dans cet exemple, nous
listons la disponibilité des hôtes du groupe "Routers" qui
se situent en "Europe" (catégorie d'hôtes).

![image](../assets/getting-started/4_FR_createJob_Parameter.png)

N.B. : Pour la plupart des modèles de rapports, il est possible de
choisir la plage horaire dans laquelle vous souhaitez générer le
rapport.

Nous choisissons d'analyser la disponibilité sur la plage 24×7. Pour
être visible dans la liste, elle doit obligatoirement et préalablement
être définie dans Centreon et configurée dans les options générales de
Centreon MBI, dans l'onglet "Options de l'ETL". Enfin, sélectionnez votre logo
pour personnaliser votre rapport (vous pouvez en ajouter via le menu "Logos").

Cliquez sur **Sauvegarder** : le rapport est planifié selon le mode
choisi, dans notre cas immédiatement.

![image](../assets/getting-started/5_FR_generateJob.png)

Si vous ne voyez pas la tâche planifiée dans la liste, sélectionnez **Toutes** (ou **Terminée**) dans le filtre
**État de la tâche**, puis cliquez sur **Appliquer**.

## Récupération du rapport généré

Une fois la tâche terminée, allez à la page **Rapports > Monitoring Business Intelligence > Visualisation des rapports**.
Cette page contient la liste de tous les rapports générés.

Pour visualiser votre rapport, il vous suffit de le télécharger en
cliquant sur l'icône du format de sortie disponible, dans notre cas,
PDF.

![image](../assets/getting-started/7_FR_reportView.png)

S'ouvre alors le rapport de disponibilité des routeurs sur le périmètre
Europe :

![image](../assets/getting-started/8_FR_availabilityReport.png)

Bravo ! Vous savez maintenant comment extraire les statistiques de la
base de reporting.

Vous voulez générez d'autres rapports ? Parcourez la liste des rapports
disponibles, déterminer ceux qui seront utiles pour suivre et analyser
la disponibilité et la performance de votre SI, et lancez-vous !
