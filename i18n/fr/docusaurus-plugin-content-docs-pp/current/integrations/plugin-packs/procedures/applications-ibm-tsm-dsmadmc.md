---
id: applications-ibm-tsm-dsmadmc
title: IBM Tivoli Storage Manager CLI
description: "Supervisez IBM Tivoli Storage Manager (TSM) via la CLI dsmadmc : journaux d'activité, lecteurs, nœuds, sessions et volumes."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Dépendances du connecteur de supervision

Les connecteurs de supervision suivants sont automatiquement installés lors de l'installation du connecteur **IBM Tivoli Storage M**
depuis la page **Configuration > Connecteurs > Connecteurs de supervision** :
* [Base Pack](./base-generic.md)

## Contenu du pack

### Modèles

Le connecteur de supervision **IBM Tivoli Storage M** apporte un modèle d'hôte :

* **App-IBM-Tsm-DSMADMC-custom**

Le connecteur apporte les modèles de service suivants
(classés selon le modèle d'hôte auquel ils sont rattachés) :

<Tabs groupId="sync" queryString>
<TabItem value="App-IBM-Tsm-DSMADMC-custom" label="App-IBM-Tsm-DSMADMC-custom">

| Alias    | Modèle de service                   | Description                                          |
|:---------|:------------------------------------|:-----------------------------------------------------|
| Actlog   | App-IBM-Tsm-Actlog-DSMADMC-custom   | Contrôle permettant de vérifier les logs d'activités |
| Drives   | App-IBM-Tsm-Drives-DSMADMC-custom   | Contrôle permettant de vérifier l'état des disques   |
| Nodes    | App-IBM-Tsm-Nodes-DSMADMC-custom    | Contrôle permettant de vérifier l'état des noeuds         |
| Sessions | App-IBM-Tsm-Sessions-DSMADMC-custom | Contrôle permettant de vérifier les sessions         |
| Volumes  | App-IBM-Tsm-Volumes-DSMADMC-custom  | Contrôle permettant de vérifier les volumes          |

> Les services listés ci-dessus sont créés automatiquement lorsque le modèle d'hôte **App-IBM-Tsm-DSMADMC-custom** est utilisé.

</TabItem>
</Tabs>

### Métriques & statuts collectés

Voici le tableau des services pour ce connecteur, détaillant les métriques et statuts rattachés à chaque service.

<Tabs groupId="sync" queryString>
<TabItem value="Actlog" label="Actlog">

| Nom    | Unité |
|:-------|:------|
| status | N/A   |

</TabItem>
<TabItem value="Drives" label="Drives">

| Nom                      | Unité |
|:-------------------------|:------|
| drives.online.count      | count |
| drives.offline.count     | count |
| drives.unavailable.count | count |
| drives.empty.count       | count |
| drives.loaded.count      | count |
| drives.unloaded.count    | count |
| drives.reserved.count    | count |
| drives.unknown.count     | count |

</TabItem>
<TabItem value="Nodes" label="Nodes">

| Nom                       | Unité |
|:--------------------------|:------|
| nodes.associated.count    | count |
| nodes.nonassociated.count | count |
| nodes.locked.count        | count |

</TabItem>
<TabItem value="Sessions" label="Sessions">

| Nom            | Unité |
|:---------------|:------|
| sessions.count | count |
| status         | N/A   |

</TabItem>
<TabItem value="Volumes" label="Volumes">

| Nom                                      | Unité |
|:-----------------------------------------|:------|
| volumes.count                            | count |
| volumes.online.count                     | count |
| volumes.offline.count                    | count |
| volumes.empty.count                      | count |
| volumes.pending.count                    | count |
| volumes.filling.count                    | count |
| volumes.full.count                       | count |
| *volumes1*#volume.space.usage.percentage | %     |
| *volumes2*#volume.space.usage.percentage | %     |

</TabItem>
</Tabs>

## Prérequis

Pour superviser IBM TSM, merci de suivre la [documentation officielle](https://www.ibm.com/docs/en/tsmfsm/7.1.4?topic=client-general-installation-prerequisites-considerations) et de vous assurer que vos droits sont correctement configurés.

## Installer le connecteur de supervision

### Pack

La procédure d'installation des connecteurs de supervision diffère légèrement [suivant que votre licence est offline ou online](../getting-started/how-to-guides/connectors-licenses.md).

1. Si la plateforme est configurée avec une licence *online*, l'installation d'un paquet
n'est pas requise pour voir apparaître le connecteur dans le menu **Configuration > Connecteurs > Connecteurs de supervision**.
Au contraire, si la plateforme utilise une licence *offline*, installez le paquet
sur le **serveur central** via la commande correspondant au gestionnaire de paquets
associé à sa distribution :

<Tabs groupId="sync" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```bash
dnf install centreon-pack-applications-ibm-tsm-dsmadmc
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-applications-ibm-tsm-dsmadmc
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-pack-applications-ibm-tsm-dsmadmc
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-pack-applications-ibm-tsm-dsmadmc
```

</TabItem>
</Tabs>

2. Quel que soit le type de la licence (*online* ou *offline*), installez le connecteur **IBM Tivoli Storage M**
depuis l'interface web et le menu **Configuration > Connecteurs > Connecteurs de supervision**.

### Plugin

À partir de Centreon 22.04, il est possible de demander le déploiement automatique
du plugin lors de l'utilisation d'un connecteur. Si cette fonctionnalité est activée, et
que vous ne souhaitez pas découvrir des éléments pour la première fois, alors cette
étape n'est pas requise.

> Plus d'informations dans la section [Installer le plugin](/docs/monitoring/pluginpacks/#installer-le-plugin).

Utilisez les commandes ci-dessous en fonction du gestionnaire de paquets de votre système d'exploitation :

<Tabs groupId="sync" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```bash
dnf install centreon-plugin-Applications-IBM-Tsm
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-Applications-IBM-Tsm
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-plugin-applications-ibm-tsm
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-plugin-Applications-IBM-Tsm
```

</TabItem>
</Tabs>

## Utiliser le connecteur de supervision

### Utiliser un modèle d'hôte issu du connecteur

1. Ajoutez un hôte à Centreon depuis la page **Configuration > Hôtes**.
2. Complétez les champs **Nom**, **Alias** & **IP Address/DNS** correspondant à votre ressource.
3. Appliquez le modèle d'hôte **App-IBM-Tsm-DSMADMC-custom**. Une liste de macros apparaît. Les macros vous permettent de définir comment le connecteur se connectera à la ressource, ainsi que de personnaliser le comportement du connecteur.
4. Renseignez les macros désirées. Attention, certaines macros sont obligatoires.

| Macro           | Description                                                                                          | Valeur par défaut | Obligatoire |
|:----------------|:-----------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| TSMUSERNAME     | TSM username (required)                                                                              |                   | X            |
| TSMPASSWORD     | TSM password (required)                                                                              |                   | X            |
| TSMEXTRAOPTIONS | Any extra option you may want to add to every command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

5. [Déployez la configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). L'hôte apparaît dans la liste des hôtes supervisés, et dans la page **Statut des ressources**. La commande envoyée par le connecteur est indiquée dans le panneau de détails de l'hôte : celle-ci montre les valeurs des macros.

### Utiliser un modèle de service issu du connecteur

1. Si vous avez utilisé un modèle d'hôte et coché la case **Créer aussi les services liés aux modèles**, les services associés au modèle ont été créés automatiquement, avec les modèles de services correspondants. Sinon, [créez les services désirés manuellement](/docs/monitoring/basic-objects/services) et appliquez-leur un modèle de service.
2. Renseignez les macros désirées (par exemple, ajustez les seuils d'alerte). Les macros indiquées ci-dessous comme requises (**Obligatoire**) doivent être renseignées.

<Tabs groupId="sync" queryString>
<TabItem value="Actlog" label="Actlog">

| Macro          | Description                                                                                                                                                                              | Valeur par défaut                | Obligatoire |
|:---------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------------------|:-----------:|
| FILTERTIME     | Get activity log more recent than X hour(s) (default: '1')                                                                                                                               | 1                                |             |
| WARNINGSTATUS  | Define the conditions to match for the status to be WARNING (default: '%\{severity\} =~ /warning/') You can use the following variables: %\{message\}, %\{severity\}, %\{since\}         | %\{severity\} =~ /warning/       |             |
| CRITICALSTATUS | Define the conditions to match for the status to be CRITICAL (default: '%\{severity\} =~ /error\|severe/'). You can use the following variables: %\{message\}, %\{severity\}, %\{since\} | %\{severity\} =~ /error\|severe/ |             |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                       | --verbose                        |             |

</TabItem>
<TabItem value="Drives" label="Drives">

| Macro               | Description                                                                                        | Valeur par défaut | Obligatoire |
|:--------------------|:---------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNINGEMPTY        | Threshold                                                                                          |                   |             |
| CRITICALEMPTY       | Threshold                                                                                          |                   |             |
| WARNINGLOADED       | Threshold                                                                                          |                   |             |
| CRITICALLOADED      | Threshold                                                                                          |                   |             |
| WARNINGOFFLINE      | Threshold                                                                                          |                   |             |
| CRITICALOFFLINE     | Threshold                                                                                          |                   |             |
| WARNINGONLINE       | Threshold                                                                                          |                   |             |
| CRITICALONLINE      | Threshold                                                                                          |                   |             |
| CRITICALRESERVED    | Threshold                                                                                          |                   |             |
| WARNINGRSERVED      | Threshold                                                                                          |                   |             |
| WARNINGUNAVAILABLE  | Threshold                                                                                          |                   |             |
| CRITICALUNAVAILABLE | Threshold                                                                                          |                   |             |
| WARNINGUNKNOWN      | Threshold                                                                                          |                   |             |
| CRITICALUNKNOWN     | Threshold                                                                                          |                   |             |
| WARNINGUNLOADED     | Threshold                                                                                          |                   |             |
| CRITICALUNLOADED    | Threshold                                                                                          |                   |             |
| EXTRAOPTIONS        | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Nodes" label="Nodes">

| Macro                 | Description                                                                                        | Valeur par défaut | Obligatoire |
|:----------------------|:---------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNINGASSOCIATED     | Threshold                                                                                          |                   |             |
| CRITICALASSOCIATED    | Threshold                                                                                          |                   |             |
| WARNINGLOCKED         | Threshold                                                                                          |                   |             |
| CRITICALLOCKED        | Threshold                                                                                          |                   |             |
| WARNINGNONASSOCIATED  | Threshold                                                                                          |                   |             |
| CRITICALNONASSOCIATED | Threshold                                                                                          |                   |             |
| EXTRAOPTIONS          | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Sessions" label="Sessions">

| Macro             | Description                                                                                                                                                                    | Valeur par défaut | Obligatoire |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| FILTERCLIENTNAME  | Filter by client name                                                                                                                                                          |                   |             |
| FILTERSTATE       | Filter by state                                                                                                                                                                |                   |             |
| FILTERSESSIONTYPE | Filter by session type                                                                                                                                                         |                   |             |
| WARNINGSTATUS     | Define the conditions to match for the status to be WARNING (default: '') You can use the following variables: %\{client\_name\}, %\{state\}, %\{session\_type\}, %\{since\}   |                   |             |
| CRITICALSTATUS    | Define the conditions to match for the status to be CRITICAL (default: ''). You can use the following variables: %\{client\_name\}, %\{state\}, %\{session\_type\}, %\{since\} |                   |             |
| WARNINGTOTAL      | Threshold                                                                                                                                                                      |                   |             |
| CRITICALTOTAL     | Threshold                                                                                                                                                                      |                   |             |
| EXTRAOPTIONS      | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                             |                   |             |

</TabItem>
<TabItem value="Volumes" label="Volumes">

| Macro           | Description                                                                                        | Valeur par défaut | Obligatoire |
|:----------------|:---------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| FILTERVOLUME    | Filter by volume name                                                                              |                   |             |
| FILTERSTGPOOL   | Filter by storage pool name                                                                        |                   |             |
| WARNINGEMPTY    | Threshold                                                                                          |                   |             |
| CRITICALEMPTY   | Threshold                                                                                          |                   |             |
| WARNINGFILLING  | Threshold                                                                                          |                   |             |
| CRITICALFILLING | Threshold                                                                                          |                   |             |
| WARNINGFULL     | Threshold                                                                                          |                   |             |
| CRITICALFULL    | Threshold                                                                                          |                   |             |
| WARNINGOFFLINE  | Threshold                                                                                          |                   |             |
| CRITICALOFFLINE | Threshold                                                                                          |                   |             |
| WARNINGONLINE   | Threshold                                                                                          |                   |             |
| CRITICALONLINE  | Threshold                                                                                          |                   |             |
| WARNINGPENDING  | Threshold                                                                                          |                   |             |
| CRITICALPENDING | Threshold                                                                                          |                   |             |
| WARNINGTOTAL    | Threshold                                                                                          |                   |             |
| CRITICALTOTAL   | Threshold                                                                                          |                   |             |
| WARNINGUSED     | Threshold                                                                                          |                   |             |
| CRITICALUSED    | Threshold                                                                                          |                   |             |
| EXTRAOPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose         |             |

</TabItem>
</Tabs>

3. [Déployez la configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). Le service apparaît dans la liste des services supervisés, et dans la page **Statut des ressources**. La commande envoyée par le connecteur est indiquée dans le panneau de détails du service : celle-ci montre les valeurs des macros.

## Comment puis-je tester le plugin et que signifient les options des commandes ?

Une fois le plugin installé, vous pouvez tester celui-ci directement en ligne
de commande depuis votre collecteur Centreon en vous connectant avec
l'utilisateur **centreon-engine** (`su - centreon-engine`). Vous pouvez tester
que le connecteur arrive bien à superviser une ressource en utilisant une commande
telle que celle-ci (remplacez les valeurs d'exemple par les vôtres) :

```bash
/usr/lib/centreon/plugins/centreon_ibm_tsm.pl \
	--plugin=apps::backup::tsm::local::plugin \
	--mode=volumes \
	--tsm-hostname=10.0.0.1 \
	--tsm-username='xxxxxxx' \
	--tsm-password='xxxxxxx'  \
	--filter-volume='' \
	--filter-stgpool='' \
	--warning-total='' \
	--critical-total='' \
	--warning-used='' \
	--critical-used='' \
	--warning-online='' \
	--critical-online='' \
	--warning-offline='' \
	--critical-offline='' \
	--warning-empty='' \
	--critical-empty='' \
	--warning-pending='' \
	--critical-pending='' \
	--warning-filling='' \
	--critical-filling='' \
	--warning-full='' \
	--critical-full='' \
	--verbose
```

La commande devrait retourner un message de sortie similaire à :

```bash
OK: volumes total : 9727 online : 17348 offline : 26716 empty : 67869 pending : 44378 filling : 12351 full : 72926 All volumes are ok | 'volumes.count'=9727;;;0; 'volumes.online.count'=17348;;;0; 'volumes.offline.count'=26716;;;0; 'volumes.empty.count'=67869;;;0; 'volumes.pending.count'=44378;;;0; 'volumes.filling.count'=12351;;;0; 'volumes.full.count'=72926;;;0; 'volumes1#volume.space.usage.percentage'=41148%;;;0;100 'volumes2#volume.space.usage.percentage'=59261%;;;0;100
```

### Diagnostic des erreurs communes

Rendez-vous sur la [documentation dédiée](../getting-started/how-to-guides/troubleshooting-plugins.md)
pour le diagnostic des erreurs communes des plugins Centreon.

### Modes disponibles

Dans la plupart des cas, un mode correspond à un modèle de service. Le mode est renseigné dans la commande d'exécution
du connecteur. Dans l'interface de Centreon, il n'est pas nécessaire de les spécifier explicitement, leur utilisation est
implicite dès lors que vous utilisez un modèle de service. En revanche, vous devrez spécifier le mode correspondant à ce
modèle si vous voulez tester la commande d'exécution du connecteur dans votre terminal.

Tous les modes disponibles peuvent être affichés en ajoutant le paramètre
`--list-mode` à la commande :

```bash
/usr/lib/centreon/plugins/centreon_ibm_tsm.pl \
	--plugin=apps::backup::tsm::local::plugin \
	--list-mode
```

Le plugin apporte les modes suivants :

| Mode                                                                                                                    | Modèle de service associé           |
|:------------------------------------------------------------------------------------------------------------------------|:------------------------------------|
| actlog [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/backup/tsm/local/mode/actlog.pm)]     | App-IBM-Tsm-Actlog-DSMADMC-custom   |
| drives [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/backup/tsm/local/mode/drives.pm)]     | App-IBM-Tsm-Drives-DSMADMC-custom   |
| nodes [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/backup/tsm/local/mode/nodes.pm)]       | App-IBM-Tsm-Nodes-DSMADMC-custom    |
| sessions [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/backup/tsm/local/mode/sessions.pm)] | App-IBM-Tsm-Sessions-DSMADMC-custom |
| volumes [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/backup/tsm/local/mode/volumes.pm)]   | App-IBM-Tsm-Volumes-DSMADMC-custom  |

### Options disponibles

#### Options génériques

Les options génériques sont listées ci-dessous :

| Option                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|:-------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --mode                                     |   Define the mode in which you want the plugin to be executed (see --list-mode).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --dyn-mode                                 |   Specify a mode with the module's path (advanced).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --list-mode                                |   List all available modes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --mode-version                             |   Check minimal version of mode. If not, unknown error.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --version                                  |   Return the version of the plugin.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --custommode                               |   When a plugin offers several ways (CLI, library, etc.) to get information the desired one must be defined with this option.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --list-custommode                          |   List all available custom modes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --multiple                                 |   Multiple custom mode objects. This may be required by some specific modes (advanced).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --pass-manager                             |   Define the password manager you want to use. Supported managers are: environment, file, keepass, hashicorpvault and teampass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --verbose                                  |   Display extended status information (long output).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --debug                                    |   Display debug messages.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --filter-perfdata                          |   Filter perfdata that match the regexp. Example: adding --filter-perfdata='avg' will remove all metrics that do not contain 'avg' from performance data.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --filter-perfdata-adv                      |   Filter perfdata based on a "if" condition using the following variables: label, value, unit, warning, critical, min, max. Variables must be written either %\{variable\} or %(variable). Example: adding --filter-perfdata-adv='not (%(value) == 0 and %(max) eq "")' will remove all metrics whose value equals 0 and that don't have a maximum value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --explode-perfdata-max                     |   Create a new metric for each metric that comes with a maximum limit. The new metric will be named identically with a '\_max' suffix. Example: it will split 'used\_prct'=26.93%;0:80;0:90;0;100 into 'used\_prct'=26.93%;0:80;0:90;0;100 'used\_prct\_max'=100%;;;;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --change-perfdata --extend-perfdata        |   Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\]  Common examples:  =over 4  Convert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'  =back                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-perfdata                          |   Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\]  Common examples:  =over 4  Convert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'  =back                                                                                                                                                                                                                                                                                                                                                                                                         |
| --extend-perfdata                          |   Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\]  Common examples:  =over 4  Convert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'  =back                                                                                                                                                                                                                                                                                                                                                                                                         |
| --extend-perfdata-group                    |   Add new aggregated metrics (min, max, average or sum) for groups of metrics defined by a regex match on the metrics' names. Syntax: --extend-perfdata-group=regex,\<names-of-new-metrics\>,calculation\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\] regex: regular expression \<names-of-new-metrics\>: how the new metrics' names are composed (can use $1, $2... for groups defined by () in regex). calculation: how the values of the new metrics should be calculated \<new-unit-of-mesure\> (optional): unit of measure for the new metrics min (optional): lowest value the metrics can reach max (optional): highest value the metrics can reach  Common examples:  =over 4  Sum wrong packets from all interfaces (with interface need  --units-errors=absolute): --extend-perfdata-group=',packets\_wrong,sum(packets\_(discard\|error)\_(in\|out))'  Sum traffic by interface: --extend-perfdata-group='traffic\_in\_(.*),traffic\_$1,sum(traffic\_(in\|out)\_$1)'  =back   |
| --change-short-output --change-long-output |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-short-output                      |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-long-output                       |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-exit                              |   Replace an exit code with one of your choice. Example: adding --change-exit=unknown=critical will result in a CRITICAL state instead of an UNKNOWN state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --change-output-adv                        |   Replace short output and exit code based on a "if" condition using the following variables: short\_output, exit\_code. Variables must be written either %\{variable\} or %(variable). Example: adding --change-output-adv='%(short\_ouput) =~ /UNKNOWN: No daemon/,OK: No daemon,OK' will  change the following specific UNKNOWN result to an OK result.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --range-perfdata                           |   Rewrite the ranges displayed in the perfdata. Accepted values: 0: nothing is changed. 1: if the lower value of the range is equal to 0, it is removed. 2: remove the thresholds from the perfdata.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --filter-uom                               |   Mask the units when they don't match the given regular expression.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --opt-exit                                 |   Replace the exit code in case of an execution error (i.e. wrong option provided, SSH connection refused, timeout, etc). Default: unknown.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --output-ignore-perfdata                   |   Remove all the metrics from the service. The service will still have a status and an output.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --output-ignore-label                      |   Remove the status label ("OK:", "WARNING:", "UNKNOWN:", CRITICAL:") from the beginning of the output. Example: 'OK: Ram Total:...' will become 'Ram Total:...'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --output-xml                               |   Return the output in XML format (to send to an XML API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --output-json                              |   Return the output in JSON format (to send to a JSON API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --output-openmetrics                       |   Return the output in OpenMetrics format (to send to a tool expecting this format).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --output-file                              |   Write output in file (can be combined with JSON, XML and OpenMetrics options). Example: --output-file=/tmp/output.txt will write the output in /tmp/output.txt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --disco-format                             |   Applies only to modes beginning with 'list-'. Returns the list of available macros to configure a service discovery rule (formatted in XML).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --disco-show                               |   Applies only to modes beginning with 'list-'. Returns the list of discovered objects (formatted in XML) for service discovery.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --float-precision                          |   Define the float precision for thresholds (default: 8).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --source-encoding                          |   Define the character encoding of the response sent by the monitored resource Default: 'UTF-8'.  =head1 DESCRIPTION  B\<output\>.  =cut                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --filter-counters                          |   Only display some counters (regexp can be used). Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --hostname                                 |   Hostname to query in ssh.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --timeout                                  |   Timeout in seconds for the command (default: 45). Default value can be override by the mode.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --command                                  |   Command to get information. Used it you have output in a file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --command-path                             |   Command path.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --command-options                          |   Command options.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --sudo                                     |   sudo command.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --ssh-backend                              |   Define the backend you want to use. It can be: sshcli (default), plink and libssh.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --ssh-username                             |   Define the user name to log in to the host.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --ssh-password                             |   Define the password associated with the user name. Cannot be used with the sshcli backend. Warning: using a password is not recommended. Use --ssh-priv-key instead.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --ssh-port                                 |   Define the TCP port on which SSH is listening.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --ssh-priv-key                             |   Define the private key file to use for user authentication.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --tsm-hostname                             |   TSM hostname to query (required).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --tsm-username                             |   TSM username (required).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --tsm-password                             |   TSM password (required).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

#### Options des modes

Les options disponibles pour chaque modèle de services sont listées ci-dessous :

<Tabs groupId="sync" queryString>
<TabItem value="Actlog" label="Actlog">

| Option                 | Description                                                                                                                                                                                                                                     |
|:-----------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --memcached            |   Memcached server to use (only one server).                                                                                                                                                                                                    |
| --redis-server         |   Redis server to use (only one server). Syntax: address\[:port\]                                                                                                                                                                               |
| --redis-attribute      |   Set Redis Options (--redis-attribute="cnx\_timeout=5").                                                                                                                                                                                       |
| --redis-db             |   Set Redis database index.                                                                                                                                                                                                                     |
| --failback-file        |   Fall back on a local file if Redis connection fails.                                                                                                                                                                                          |
| --memexpiration        |   Time to keep data in seconds (default: 86400).                                                                                                                                                                                                |
| --statefile-dir        |   Define the cache directory (default: '/var/lib/centreon/centplugins').                                                                                                                                                                        |
| --statefile-suffix     |   Define a suffix to customize the statefile name (default: '').                                                                                                                                                                                |
| --statefile-concat-cwd |   If used with the '--statefile-dir' option, the latter's value will be used as a sub-directory of the current working directory. Useful on Windows when the plugin is compiled, as the file system and permissions are different from Linux.   |
| --statefile-format     |   Define the format used to store the cache. Available formats: 'dumper', 'storable', 'json' (default).                                                                                                                                         |
| --statefile-key        |   Define the key to encrypt/decrypt the cache.                                                                                                                                                                                                  |
| --statefile-cipher     |   Define the cipher algorithm to encrypt the cache (default: 'AES').                                                                                                                                                                            |
| --filter-time          |   Get activity log more recent than X hour(s) (default: '1').                                                                                                                                                                                   |
| --warning-status       |   Define the conditions to match for the status to be WARNING (default: '%\{severity\} =~ /warning/') You can use the following variables: %\{message\}, %\{severity\}, %\{since\}                                                              |
| --critical-status      |   Define the conditions to match for the status to be CRITICAL (default: '%\{severity\} =~ /error\|severe/'). You can use the following variables: %\{message\}, %\{severity\}, %\{since\}                                                      |
| --timezone             |   Timezone of time options. Default is 'GMT'.                                                                                                                                                                                                   |
| --memory               |   Only check new alarms.                                                                                                                                                                                                                        |

</TabItem>
<TabItem value="Drives" label="Drives">

| Option       | Description                                                                                                                               |
|:-------------|:------------------------------------------------------------------------------------------------------------------------------------------|
| --warning-*  |   Set warning threshold. Can be : 'online', 'offline', 'unavailable', 'empty', 'loaded', 'unloaded', 'reserved', 'unknown'.               |
| --critical-* |   Set critical threshold. Can be : Can be : 'online', 'offline', 'unavailable', 'empty', 'loaded', 'unloaded', 'reserved', 'unknown'.     |

</TabItem>
<TabItem value="Nodes" label="Nodes">

| Option       | Description                                                                               |
|:-------------|:------------------------------------------------------------------------------------------|
| --warning-*  |   Set warning threshold. Can be : 'associated', 'non-associated', 'locked'.               |
| --critical-* |   Set critical threshold. Can be : Can be : 'associated', 'non-associated', 'locked'.     |

</TabItem>
<TabItem value="Sessions" label="Sessions">

| Option               | Description                                                                                                                                                                        |
|:---------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-clientname  |   Filter by client name.                                                                                                                                                           |
| --filter-state       |   Filter by state.                                                                                                                                                                 |
| --filter-sessiontype |   Filter by session type.                                                                                                                                                          |
| --warning-status     |   Define the conditions to match for the status to be WARNING (default: '') You can use the following variables: %\{client\_name\}, %\{state\}, %\{session\_type\}, %\{since\}     |
| --critical-status    |   Define the conditions to match for the status to be CRITICAL (default: ''). You can use the following variables: %\{client\_name\}, %\{state\}, %\{session\_type\}, %\{since\}   |
| --warning-*          |   Set warning threshold. Can be : 'total'.                                                                                                                                         |
| --critical-*         |   Set critical threshold. Can be : 'total'.                                                                                                                                        |
| --timezone           |   Timezone of time options. Default is 'GMT'.                                                                                                                                      |

</TabItem>
<TabItem value="Volumes" label="Volumes">

| Option           | Description                                                                                                        |
|:-----------------|:-------------------------------------------------------------------------------------------------------------------|
| --filter-volume  |   Filter by volume name.                                                                                           |
| --filter-stgpool |   Filter by storage pool name.                                                                                     |
| --warning-*      |   Set warning threshold. Can be : 'total', 'used',  'online',' offline', 'empty', 'pending', 'filling', full'.     |
| --critical-*     |   Set critical threshold. Can be : 'total', 'used',  'online', 'offline', empty', 'pending', 'filling', full'.     |

</TabItem>
</Tabs>

Pour un mode, la liste de toutes les options disponibles et leur signification peut être
affichée en ajoutant le paramètre `--help` à la commande :

```bash
/usr/lib/centreon/plugins/centreon_ibm_tsm.pl \
	--plugin=apps::backup::tsm::local::plugin \
	--mode=volumes \
	--help
```
