---
id: hardware-storage-emc-vplex-restapi
title: EMC Vplex Rest API
description: "Supervisez Dell EMC VPLEX via l'API REST : communication et devices des clusters, directors, distributed devices, ventilateurs, alimentations, volumes."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Dépendances du connecteur de supervision

Les connecteurs de supervision suivants sont automatiquement installés lors de l'installation du connecteur **EMC Vplex Rest API** 
depuis la page **Configuration > Gestionnaire de connecteurs de supervision** :
* [Base Pack](./base-generic.md)

## Contenu du pack

### Modèles

Le connecteur de supervision **EMC Vplex Rest API** apporte un modèle d'hôte :

* **HW-Storage-EMC-Vplex-Restapi-custom**

Le connecteur apporte les modèles de service suivants
(classés selon le modèle d'hôte auquel ils sont rattachés) :

<Tabs groupId="sync" queryString>
<TabItem value="HW-Storage-EMC-Vplex-Restapi-custom" label="HW-Storage-EMC-Vplex-Restapi-custom">

| Alias                 | Modèle de service                                         | Description                                        |
|:----------------------|:----------------------------------------------------------|:---------------------------------------------------|
| Cluster-Communication | HW-Storage-EMC-Vplex-Cluster-Communication-Restapi-custom | Contrôle l'état de la communication des 'clusters' |
| Cluster-Devices       | HW-Storage-EMC-Vplex-Cluster-Devices-Restapi-custom       | Contrôle l'état de santé des 'cluster devices'     |
| Directors             | HW-Storage-EMC-Vplex-Directors-Restapi-custom             | Contrôle l'état des 'directors'                    |
| Distributed-Devices   | HW-Storage-EMC-Vplex-Distributed-Devices-Restapi-custom   | Contrôle les 'distributed devices'                 |
| Fans                  | HW-Storage-EMC-Vplex-Fans-Restapi-custom                  | Contrôle l'état des ventilateurs                   |
| Psus                  | HW-Storage-EMC-Vplex-Psus-Restapi-custom                  | Contrôle l'état des alimentations                  |
| Storage-Volumes       | HW-Storage-EMC-Vplex-Storage-Volumes-Restapi-custom       | Contrôle l'état de santé des volumes de stockage   |

> Les services listés ci-dessus sont créés automatiquement lorsque le modèle d'hôte **HW-Storage-EMC-Vplex-Restapi-custom** est utilisé.

</TabItem>
</Tabs>

### Métriques & statuts collectés

Voici le tableau des services pour ce connecteur, détaillant les métriques et statuts rattachés à chaque service.

<Tabs groupId="sync" queryString>
<TabItem value="Cluster-Communication" label="Cluster-Communication">

| Nom                | Unité |
|:-------------------|:------|
| operational-status | N/A   |

</TabItem>
<TabItem value="Cluster-Devices" label="Cluster-Devices">

| Nom           | Unité |
|:--------------|:------|
| health-status | N/A   |

</TabItem>
<TabItem value="Directors" label="Directors">

| Nom                  | Unité |
|:---------------------|:------|
| health-status        | N/A   |
| communication-status | N/A   |
| temperature-status   | N/A   |
| voltage-status       | N/A   |
| vplex-kdriver-status | N/A   |

</TabItem>
<TabItem value="Distributed-Devices" label="Distributed-Devices">

| Nom                | Unité |
|:-------------------|:------|
| health-status      | N/A   |
| operational-status | N/A   |
| service-status     | N/A   |

</TabItem>
<TabItem value="Fans" label="Fans">

| Nom                | Unité |
|:-------------------|:------|
| operational-status | N/A   |
| speed-status       | N/A   |

</TabItem>
<TabItem value="Psus" label="Psus">

| Nom                | Unité |
|:-------------------|:------|
| operational-status | N/A   |
| temperature-status | N/A   |

</TabItem>
<TabItem value="Storage-Volumes" label="Storage-Volumes">

| Nom           | Unité |
|:--------------|:------|
| health-status | N/A   |
| health-status | N/A   |

</TabItem>
</Tabs>

## Prérequis

Afin de contrôler votre équipement **EMC VPLEX**, l'API Rest doit être configurée.

Le connecteur supporte l'APIv1 et l'APIv2. Les services **Fans** et **Psus** ne sont pas fonctionnels avec l'APIv2 (non supportés par l'APIv2).

## Installer le connecteur de supervision

### Pack

1. Si la plateforme est configurée avec une licence *online*, l'installation d'un paquet
n'est pas requise pour voir apparaître le connecteur dans le menu **Configuration > Gestionnaire de connecteurs de supervision**.
Au contraire, si la plateforme utilise une licence *offline*, installez le paquet
sur le **serveur central** via la commande correspondant au gestionnaire de paquets
associé à sa distribution :

<Tabs groupId="sync" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```bash
dnf install centreon-pack-hardware-storage-emc-vplex-restapi
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-hardware-storage-emc-vplex-restapi
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-pack-hardware-storage-emc-vplex-restapi
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-pack-hardware-storage-emc-vplex-restapi
```

</TabItem>
</Tabs>

2. Quel que soit le type de la licence (*online* ou *offline*), installez le connecteur **EMC Vplex Rest API**
depuis l'interface web et le menu **Configuration > Gestionnaire de connecteurs de supervision**.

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
dnf install centreon-plugin-Hardware-Storage-Emc-Vplex-Restapi
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-Hardware-Storage-Emc-Vplex-Restapi
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-plugin-hardware-storage-emc-vplex-restapi
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-plugin-Hardware-Storage-Emc-Vplex-Restapi
```

</TabItem>
</Tabs>

## Utiliser le connecteur de supervision

### Utiliser un modèle d'hôte issu du connecteur

1. Ajoutez un hôte à Centreon depuis la page **Configuration > Hôtes**.
2. Complétez les champs **Nom**, **Alias** & **IP Address/DNS** correspondant à votre ressource.
3. Appliquez le modèle d'hôte **HW-Storage-EMC-Vplex-Restapi-custom**. Une liste de macros apparaît. Les macros vous permettent de définir comment le connecteur se connectera à la ressource, ainsi que de personnaliser le comportement du connecteur.
4. Renseignez les macros désirées. Attention, certaines macros sont obligatoires.

| Macro             | Description                                                                                                                | Valeur par défaut | Obligatoire |
|:------------------|:---------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| VPLEXUSERNAME     | API Username                                                                                                               |                   | X           |
| VPLEXPASSWORD     | API Password                                                                                                               |                   | X           |
| APIPROTO          | Specify https if needed (default: 'https')                                                                                 | https             |             |
| APIPORT           | API port (default: 443)                                                                                                    | 443               |             |
| VPLEXCUSTOMMODE   | When a plugin offers several ways (CLI, library, etc.) to get information the desired one must be defined with this option | apiv1             |             |
| VPLEXEXTRAOPTIONS | Any extra option you may want to add to every command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                       |                   |             |

5. [Déployez la configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). L'hôte apparaît dans la liste des hôtes supervisés, et dans la page **Statut des ressources**. La commande envoyée par le connecteur est indiquée dans le panneau de détails de l'hôte : celle-ci montre les valeurs des macros.

### Utiliser un modèle de service issu du connecteur

1. Si vous avez utilisé un modèle d'hôte et coché la case **Créer aussi les services liés aux modèles**, les services associés au modèle ont été créés automatiquement, avec les modèles de services correspondants. Sinon, [créez les services désirés manuellement](/docs/monitoring/basic-objects/services) et appliquez-leur un modèle de service.
2. Renseignez les macros désirées (par exemple, ajustez les seuils d'alerte). Les macros indiquées ci-dessous comme requises (**Obligatoire**) doivent être renseignées.

<Tabs groupId="sync" queryString>
<TabItem value="Cluster-Communication" label="Cluster-Communication">

| Macro                     | Description                                                                                                                                                                                                                                                           | Valeur par défaut                                                                               | Obligatoire |
|:--------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------------------------------------------------------------------------------------|:-----------:|
| FILTERCOMPONENTNAME       | Filter components by name (can be a regexp)                                                                                                                                                                                                                           |                                                                                                 |             |
| CRITICALOPERATIONALSTATUS | Define the conditions to match for the status to be CRITICAL (default: '%\{admin\_state\} eq "enabled" and %\{operational\_state\} !~ /cluster-in-contact\|in-contact/i'). You can use the following variables: %\{operational\_state\}, %\{admin\_state\}, %\{name\} | %\{admin\_state\} eq "enabled" and %\{operational\_state\} !~ /cluster-in-contact\|in-contact/i |             |
| WARNINGOPERATIONALSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_state\}, %\{admin\_state\}, %\{name\}                                                                                                               |                                                                                                 |             |
| EXTRAOPTIONS              | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                                                                                                    | --verbose                                                                                       |             |

</TabItem>
<TabItem value="Cluster-Devices" label="Cluster-Devices">

| Macro                | Description                                                                                                                                                                                          | Valeur par défaut          | Obligatoire |
|:---------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------------|:-----------:|
| FILTERCLUSTERNAME    | Filter devices by cluster name (can be a regexp)                                                                                                                                                     |                            |             |
| FILTERDEVICENAME     | Filter devices by device name (can be a regexp)                                                                                                                                                      |                            |             |
| CRITICALHEALTHSTATUS | Define the conditions to match for the status to be CRITICAL (default: '%\{health\_state\} ne "ok"'). You can use the following variables: %\{health\_state\}, %\{cluster\_name\}, %\{device\_name\} | %\{health\_state\} ne "ok" |             |
| WARNINGHEALTHSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{health\_state\}, %\{cluster\_name\}, %\{device\_name\}                                          |                            |             |
| EXTRAOPTIONS         | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                                   | --verbose                  |             |

</TabItem>
<TabItem value="Directors" label="Directors">

| Macro                       | Description                                                                                                                                                                                                                                  | Valeur par défaut                                | Obligatoire |
|:----------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------------------------------|:-----------:|
| FILTERENGINEID              | Filter directors by engine ID (can be a regexp)                                                                                                                                                                                              |                                                  |             |
| FILTERDIRECTORNAME          | Filter directors by director name (can be a regexp)                                                                                                                                                                                          |                                                  |             |
| CRITICALCOMMUNICATIONSTATUS | Define the conditions to match for the status to be CRITICAL (default: '%\{communication\_status\} ne "ok"'). You can use the following variables: %\{communication\_status\}, %\{engine\_id\}, %\{director\_name\}                          | %\{communication\_status\} ne "ok"               |             |
| WARNINGCOMMUNICATIONSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{communication\_status\}, %\{engine\_id\}, %\{director\_name\}                                                                           |                                                  |             |
| CRITICALHEALTHSTATUS        | Define the conditions to match for the status to be CRITICAL (default: '%\{health\_state\} ne "ok"'). You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{director\_name\}                                    | %\{health\_state\} ne "ok"                       |             |
| WARNINGHEALTHSTATUS         | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{director\_name\}                                                                             |                                                  |             |
| CRITICALTEMPERATURESTATUS   | Define the conditions to match for the status to be CRITICAL (default: '%\{temperature\_threshold\_exceeded\} ne "false"'). You can use the following variables: %\{temperature\_threshold\_exceeded\}, %\{engine\_id\}, %\{director\_name\} | %\{temperature\_threshold\_exceeded\} ne "false" |             |
| WARNINGTEMPERATURESTATUS    | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{temperature\_threshold\_exceeded\}, %\{engine\_id\}, %\{director\_name\}                                                                |                                                  |             |
| CRITICALVOLTAGESTATUS       | Define the conditions to match for the status to be CRITICAL (default: '%\{voltage\_threshold\_exceeded\} ne "false"'). You can use the following variables: %\{voltage\_threshold\_exceeded\}, %\{engine\_id\}, %\{director\_name\}         | %\{voltage\_threshold\_exceeded\} ne "false"     |             |
| WARNINGVOLTAGESTATUS        | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{voltage\_threshold\_exceeded\}, %\{engine\_id\}, %\{director\_name\}                                                                    |                                                  |             |
| CRITICALVPLEXKDRIVERSTATUS  | Define the conditions to match for the status to be CRITICAL (default: '%\{vplex\_kdriver\_status\} ne "ok"'). You can use the following variables: %\{vplex\_kdriver\_status\}, %\{engine\_id\}, %\{director\_name\}                        | %\{vplex\_kdriver\_status\} ne "ok"              |             |
| WARNINGVPLEXKDRIVERSTATUS   | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{vplex\_kdriver\_status\}, %\{engine\_id\}, %\{director\_name\}                                                                          |                                                  |             |
| EXTRAOPTIONS                | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                                                                           | --verbose                                        |             |

</TabItem>
<TabItem value="Distributed-Devices" label="Distributed-Devices">

| Macro                     | Description                                                                                                                                                                                  | Valeur par défaut                 | Obligatoire |
|:--------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------------|:-----------:|
| FILTERDEVICENAME          | Filter devices by device name (can be a regexp)                                                                                                                                              |                                   |             |
| CRITICALHEALTHSTATUS      | Define the conditions to match for the status to be CRITICAL (default: '%\{health\_state\} ne "ok"'). You can use the following variables: %\{health\_state\}, %\{device\_name\}             | %\{health\_state\} ne "ok"        |             |
| WARNINGHEALTHSTATUS       | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{health\_state\}, %\{device\_name\}                                                      |                                   |             |
| CRITICALOPERATIONALSTATUS | Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "ok"'). You can use the following variables: %\{operational\_status\}, %\{device\_name\} | %\{operational\_status\} ne "ok"  |             |
| WARNINGOPERATIONALSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_status\}, %\{device\_name\}                                                |                                   |             |
| CRITICALSERVICESTATUS     | Define the conditions to match for the status to be CRITICAL (default: '%\{service\_status\} ne "running"'). You can use the following variables: %\{service\_status\}, %\{device\_name\}    | %\{service\_status\} ne "running" |             |
| WARNINGSERVICESTATUS      | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{service\_status\}, %\{device\_name\}                                                    |                                   |             |
| EXTRAOPTIONS              | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                           | --verbose                         |             |

</TabItem>
<TabItem value="Fans" label="Fans">

| Macro                     | Description                                                                                                                                                                                                           | Valeur par défaut                          | Obligatoire |
|:--------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------------------------|:-----------:|
| FILTERENGINEID            | Filter fans by engine ID (can be a regexp)                                                                                                                                                                            |                                            |             |
| FILTERFANNAME             | Filter fans by fan name (can be a regexp)                                                                                                                                                                             |                                            |             |
| CRITICALOPERATIONALSTATUS | Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "online"'). You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{fan\_name\}        | %\{operational\_status\} ne "online"       |             |
| WARNINGOPERATIONALSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{fan\_name\}                                                           |                                            |             |
| CRITICALSPEEDSTATUS       | Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "online"'). You can use the following variables: %\{speed\_threshold\_exceeded\}, %\{engine\_id\}, %\{fan\_name\} | %\{speed\_threshold\_exceeded\} ne "false" |             |
| WARNINGSPEEDSTATUS        | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{speed\_threshold\_exceeded\}, %\{engine\_id\}, %\{fan\_name\}                                                    |                                            |             |
| EXTRAOPTIONS              | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                                                    | --verbose                                  |             |

</TabItem>
<TabItem value="Psus" label="Psus">

| Macro                     | Description                                                                                                                                                                                                                 | Valeur par défaut                                | Obligatoire |
|:--------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------------------------------|:-----------:|
| FILTERENGINEID            | Filter power supplies by engine ID (can be a regexp)                                                                                                                                                                        |                                                  |             |
| FILTERPSUNAME             | Filter power supplies by power supply name (can be a regexp)                                                                                                                                                                |                                                  |             |
| CRITICALOPERATIONALSTATUS | Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "online"'). You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{psu\_name\}              | %\{operational\_status\} ne "online"             |             |
| WARNINGOPERATIONALSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{psu\_name\}                                                                 |                                                  |             |
| CRITICALTEMPERATURESTATUS | Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "online"'). You can use the following variables: %\{temperature\_threshold\_exceeded\}, %\{engine\_id\}, %\{psu\_name\} | %\{temperature\_threshold\_exceeded\} ne "false" |             |
| WARNINGTEMPERATURESTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{temperature\_threshold\_exceeded\}, %\{engine\_id\}, %\{psu\_name\}                                                    |                                                  |             |
| EXTRAOPTIONS              | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                                                          | --verbose                                        |             |

</TabItem>
<TabItem value="Storage-Volumes" label="Storage-Volumes">

| Macro                | Description                                                                                                                                                                                          | Valeur par défaut          | Obligatoire |
|:---------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------------|:-----------:|
| FILTERCLUSTERNAME    | Filter volumes by cluster name (can be a regexp)                                                                                                                                                     |                            |             |
| FILTERVOLUMENAME     | Filter volumes by volume name (can be a regexp)                                                                                                                                                      |                            |             |
| CRITICALHEALTHSTATUS | Define the conditions to match for the status to be CRITICAL (default: '%\{health\_state\} ne "ok"'). You can use the following variables: %\{health\_state\}, %\{cluster\_name\}, %\{volume\_name\} | %\{health\_state\} ne "ok" |             |
| WARNINGHEALTHSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{health\_state\}, %\{cluster\_name\}, %\{volume\_name\}                                          |                            |             |
| EXTRAOPTIONS         | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                                   | --verbose                  |             |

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
/usr/lib/centreon/plugins/centreon_emc_vplex.pl \
	--plugin=storage::emc::vplex::restapi::plugin \
	--mode=storage-volumes \
	--hostname='10.0.0.1' \
	--custommode='apiv1' \
	--proto='https' \
	--port='443' \
	--vplex-username='XXXX' \
	--vplex-password='XXXX'  \
	--filter-cluster-name='' \
	--filter-volume-name='' \
	--warning-health-status='' \
	--critical-health-status='%\{health\_state\} ne "ok"' \
	--verbose
```

La commande devrait retourner un message de sortie similaire à :

```bash
OK: All storage volumes are ok 
```

### Diagnostic des erreurs communes

Rendez-vous sur la [documentation dédiée](../getting-started/how-to-guides/troubleshooting-plugins.md#contrôles-http-et-api)
des plugins basés sur HTTP/API.

### Modes disponibles

Dans la plupart des cas, un mode correspond à un modèle de service. Le mode est renseigné dans la commande d'exécution 
du connecteur. Dans l'interface de Centreon, il n'est pas nécessaire de les spécifier explicitement, leur utilisation est
implicite dès lors que vous utilisez un modèle de service. En revanche, vous devrez spécifier le mode correspondant à ce
modèle si vous voulez tester la commande d'exécution du connecteur dans votre terminal.

Tous les modes disponibles peuvent être affichés en ajoutant le paramètre
`--list-mode` à la commande :

```bash
/usr/lib/centreon/plugins/centreon_emc_vplex.pl \
	--plugin=storage::emc::vplex::restapi::plugin \
	--list-mode
```

Le plugin apporte les modes suivants :

| Mode                                                                                                                                                 | Modèle de service associé                                 |
|:-----------------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------------------------------------|
| cluster-communication [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/emc/vplex/restapi/mode/clustercommunication.pm)] | HW-Storage-EMC-Vplex-Cluster-Communication-Restapi-custom |
| cluster-devices [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/emc/vplex/restapi/mode/clusterdevices.pm)]             | HW-Storage-EMC-Vplex-Cluster-Devices-Restapi-custom       |
| directors [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/emc/vplex/restapi/mode/directors.pm)]                        | HW-Storage-EMC-Vplex-Directors-Restapi-custom             |
| distributed-devices [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/emc/vplex/restapi/mode/distributeddevices.pm)]     | HW-Storage-EMC-Vplex-Distributed-Devices-Restapi-custom   |
| fans [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/emc/vplex/restapi/mode/fans.pm)]                                  | HW-Storage-EMC-Vplex-Fans-Restapi-custom                  |
| psus [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/emc/vplex/restapi/mode/psus.pm)]                                  | HW-Storage-EMC-Vplex-Psus-Restapi-custom                  |
| storage-volumes [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/emc/vplex/restapi/mode/storagevolumes.pm)]             | HW-Storage-EMC-Vplex-Storage-Volumes-Restapi-custom       |

### Options disponibles

#### Options génériques

Les options génériques sont listées ci-dessous :

| Option                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|:-------------------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --mode                                     |   Define the mode in which you want the plugin to be executed (see --list-mode).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --dyn-mode                                 |   Specify a mode with the module's path (advanced).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --list-mode                                |   List all available modes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --mode-version                             |   Check minimal version of mode. If not, unknown error.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --version                                  |   Return the version of the plugin.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --custommode                               |   When a plugin offers several ways (CLI, library, etc.) to get information the desired one must be defined with this option.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --list-custommode                          |   List all available custom modes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --multiple                                 |   Multiple custom mode objects. This may be required by some specific modes (advanced).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --pass-manager                             |   Define the password manager you want to use. Supported managers are: environment, file, keepass, hashicorpvault and teampass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --verbose                                  |   Display extended status information (long output).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --debug                                    |   Display debug messages.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --filter-perfdata                          |   Filter perfdata that match the regexp. Example: adding --filter-perfdata='avg' will remove all metrics that do not contain 'avg' from performance data.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --filter-perfdata-adv                      |   Filter perfdata based on a "if" condition using the following variables: label, value, unit, warning, critical, min, max. Variables must be written either %\{variable\} or %(variable). Example: adding --filter-perfdata-adv='not (%(value) == 0 and %(max) eq "")' will remove all metrics whose value equals 0 and that don't have a maximum value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --explode-perfdata-max                     |   Create a new metric for each metric that comes with a maximum limit. The new metric will be named identically with a '\_max' suffix). Example: it will split 'used\_prct'=26.93%;0:80;0:90;0;100 into 'used\_prct'=26.93%;0:80;0:90;0;100 'used\_prct\_max'=100%;;;;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-perfdata --extend-perfdata        |   Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[newuom\],\[min\],\[max\]\]  Common examples:  =over 4  Convert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'  =back                                                                                                                                                                                                                                                                                                                                                                           |
| --change-perfdata                          |   Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[newuom\],\[min\],\[max\]\]  Common examples:  =over 4  Convert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'  =back                                                                                                                                                                                                                                                                                                                                                                           |
| --extend-perfdata                          |   Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[newuom\],\[min\],\[max\]\]  Common examples:  =over 4  Convert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'  =back                                                                                                                                                                                                                                                                                                                                                                           |
| --extend-perfdata-group                    |   Add new aggregated metrics (min, max, average or sum) for groups of metrics defined by a regex match on the metrics' names. Syntax: --extend-perfdata-group=regex,namesofnewmetrics,calculation\[,\[newuom\],\[min\],\[max\]\] regex: regular expression namesofnewmetrics: how the new metrics' names are composed (can use $1, $2... for groups defined by () in regex). calculation: how the values of the new metrics should be calculated newuom (optional): unit of measure for the new metrics min (optional): lowest value the metrics can reach max (optional): highest value the metrics can reach  Common examples:  =over 4  Sum wrong packets from all interfaces (with interface need  --units-errors=absolute): --extend-perfdata-group=',packets\_wrong,sum(packets\_(discard\|error)\_(in\|out))'  Sum traffic by interface: --extend-perfdata-group='traffic\_in\_(.*),traffic\_$1,sum(traffic\_(in\|out)\_$1)'  =back   |
| --change-short-output --change-long-output |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-short-output                      |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-long-output                       |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-exit                              |   Replace an exit code with one of your choice. Example: adding --change-exit=unknown=critical will result in a CRITICAL state instead of an UNKNOWN state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --range-perfdata                           |   Rewrite the ranges displayed in the perfdata. Accepted values: 0: nothing is changed. 1: if the lower value of the range is equal to 0, it is removed. 2: remove the thresholds from the perfdata.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --filter-uom                               |   Mask the units when they don't match the given regular expression.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --opt-exit                                 |   Replace the exit code in case of an execution error (i.e. wrong option provided, SSH connection refused, timeout, etc). Default: unknown.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --output-ignore-perfdata                   |   Remove all the metrics from the service. The service will still have a status and an output.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --output-ignore-label                      |   Remove the status label ("OK:", "WARNING:", "UNKNOWN:", CRITICAL:") from the beginning of the output. Example: 'OK: Ram Total:...' will become 'Ram Total:...'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --output-xml                               |   Return the output in XML format (to send to an XML API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --output-json                              |   Return the output in JSON format (to send to a JSON API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --output-openmetrics                       |   Return the output in OpenMetrics format (to send to a tool expecting this format).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --output-file                              |   Write output in file (can be combined with json, xml and openmetrics options). E.g.: --output-file=/tmp/output.txt will write the output in /tmp/output.txt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --disco-format                             |   Applies only to modes beginning with 'list-'. Returns the list of available macros to configure a service discovery rule (formatted in XML).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --disco-show                               |   Applies only to modes beginning with 'list-'. Returns the list of discovered objects (formatted in XML) for service discovery.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --float-precision                          |   Define the float precision for thresholds (default: 8).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --source-encoding                          |   Define the character encoding of the response sent by the monitored resource Default: 'UTF-8'.  =head1 DESCRIPTION  B\<output\>.  =cut                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --filter-counters                          |   Only display some counters (regexp can be used). Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --hostname                                 |   API hostname.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --port                                     |   API port (default: 443)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --proto                                    |   Specify https if needed (default: 'https')                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --vplex-username                           |   API Username.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --vplex-password                           |   API Password.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --timeout                                  |   Set HTTP timeout                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --memcached                                |   Memcached server to use (only one server).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --redis-server                             |   Redis server to use (only one server). Syntax: address\[:port\]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --redis-attribute                          |   Set Redis Options (--redis-attribute="cnx\_timeout=5").                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --redis-db                                 |   Set Redis database index.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --failback-file                            |   Fall back on a local file if Redis connection fails.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --memexpiration                            |   Time to keep data in seconds (default: 86400).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --statefile-dir                            |   Define the cache directory (default: '/var/lib/centreon/centplugins').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --statefile-suffix                         |   Define a suffix to customize the statefile name (default: '').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --statefile-concat-cwd                     |   If used with the '--statefile-dir' option, the latter's value will be used as a sub-directory of the current working directory. Useful on Windows when the plugin is compiled, as the file system and permissions are different from Linux.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --statefile-format                         |   Define the format used to store the cache. Available formats: 'dumper', 'storable', 'json' (default).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --statefile-key                            |   Define the key to encrypt/decrypt the cache.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --statefile-cipher                         |   Define the cipher algorithm to encrypt the cache (default: 'AES').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

#### Options des modes

Les options disponibles pour chaque modèle de services sont listées ci-dessous :

<Tabs groupId="sync" queryString>
<TabItem value="Cluster-Communication" label="Cluster-Communication">

| Option                        | Description                                                                                                                                                                                                                                                                |
|:------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-component-name       |   Filter components by name (can be a regexp).                                                                                                                                                                                                                             |
| --warning-operational-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_state\}, %\{admin\_state\}, %\{name\}                                                                                                                  |
| --critical-operational-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{admin\_state\} eq "enabled" and %\{operational\_state\} !~ /cluster-in-contact\|in-contact/i'). You can use the following variables: %\{operational\_state\}, %\{admin\_state\}, %\{name\}    |

</TabItem>
<TabItem value="Cluster-Devices" label="Cluster-Devices">

| Option                   | Description                                                                                                                                                                                               |
|:-------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-cluster-name    |   Filter devices by cluster name (can be a regexp).                                                                                                                                                       |
| --filter-device-name     |   Filter devices by device name (can be a regexp).                                                                                                                                                        |
| --warning-health-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{health\_state\}, %\{cluster\_name\}, %\{device\_name\}                                             |
| --critical-health-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{health\_state\} ne "ok"'). You can use the following variables: %\{health\_state\}, %\{cluster\_name\}, %\{device\_name\}    |

</TabItem>
<TabItem value="Directors" label="Directors">

| Option                          | Description                                                                                                                                                                                                                                      |
|:--------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-engine-id              |   Filter directors by engine ID (can be a regexp).                                                                                                                                                                                               |
| --filter-director-name          |   Filter directors by director name (can be a regexp).                                                                                                                                                                                           |
| --warning-health-status         |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{director\_name\}                                                                               |
| --critical-health-status        |   Define the conditions to match for the status to be CRITICAL (default: '%\{health\_state\} ne "ok"'). You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{director\_name\}                                      |
| --warning-communication-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{communication\_status\}, %\{engine\_id\}, %\{director\_name\}                                                                             |
| --critical-communication-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{communication\_status\} ne "ok"'). You can use the following variables: %\{communication\_status\}, %\{engine\_id\}, %\{director\_name\}                            |
| --warning-temperature-status    |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{temperature\_threshold\_exceeded\}, %\{engine\_id\}, %\{director\_name\}                                                                  |
| --critical-temperature-status   |   Define the conditions to match for the status to be CRITICAL (default: '%\{temperature\_threshold\_exceeded\} ne "false"'). You can use the following variables: %\{temperature\_threshold\_exceeded\}, %\{engine\_id\}, %\{director\_name\}   |
| --warning-voltage-status        |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{voltage\_threshold\_exceeded\}, %\{engine\_id\}, %\{director\_name\}                                                                      |
| --critical-voltage-status       |   Define the conditions to match for the status to be CRITICAL (default: '%\{voltage\_threshold\_exceeded\} ne "false"'). You can use the following variables: %\{voltage\_threshold\_exceeded\}, %\{engine\_id\}, %\{director\_name\}           |
| --warning-vplex-kdriver-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{vplex\_kdriver\_status\}, %\{engine\_id\}, %\{director\_name\}                                                                            |
| --critical-vplex-kdriver-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{vplex\_kdriver\_status\} ne "ok"'). You can use the following variables: %\{vplex\_kdriver\_status\}, %\{engine\_id\}, %\{director\_name\}                          |

</TabItem>
<TabItem value="Distributed-Devices" label="Distributed-Devices">

| Option                        | Description                                                                                                                                                                                      |
|:------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-device-name          |   Filter devices by device name (can be a regexp).                                                                                                                                               |
| --warning-operational-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_status\}, %\{device\_name\}                                                  |
| --critical-operational-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "ok"'). You can use the following variables: %\{operational\_status\}, %\{device\_name\}   |
| --warning-health-status       |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{health\_state\}, %\{device\_name\}                                                        |
| --critical-health-status      |   Define the conditions to match for the status to be CRITICAL (default: '%\{health\_state\} ne "ok"'). You can use the following variables: %\{health\_state\}, %\{device\_name\}               |
| --warning-service-status      |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{service\_status\}, %\{device\_name\}                                                      |
| --critical-service-status     |   Define the conditions to match for the status to be CRITICAL (default: '%\{service\_status\} ne "running"'). You can use the following variables: %\{service\_status\}, %\{device\_name\}      |

</TabItem>
<TabItem value="Fans" label="Fans">

| Option                        | Description                                                                                                                                                                                                                |
|:------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-engine-id            |   Filter fans by engine ID (can be a regexp).                                                                                                                                                                              |
| --filter-fan-name             |   Filter fans by fan name (can be a regexp).                                                                                                                                                                               |
| --warning-operational-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{fan\_name\}                                                              |
| --critical-operational-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "online"'). You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{fan\_name\}           |
| --warning-speed-status        |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{speed\_threshold\_exceeded\}, %\{engine\_id\}, %\{fan\_name\}                                                       |
| --critical-speed-status       |   Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "online"'). You can use the following variables: %\{speed\_threshold\_exceeded\}, %\{engine\_id\}, %\{fan\_name\}    |

</TabItem>
<TabItem value="Psus" label="Psus">

| Option                        | Description                                                                                                                                                                                                                      |
|:------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-engine-id            |   Filter power supplies by engine ID (can be a regexp).                                                                                                                                                                          |
| --filter-psu-name             |   Filter power supplies by power supply name (can be a regexp).                                                                                                                                                                  |
| --warning-operational-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{psu\_name\}                                                                    |
| --critical-operational-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "online"'). You can use the following variables: %\{operational\_status\}, %\{engine\_id\}, %\{psu\_name\}                 |
| --warning-temperature-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{temperature\_threshold\_exceeded\}, %\{engine\_id\}, %\{psu\_name\}                                                       |
| --critical-temperature-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{operational\_status\} ne "online"'). You can use the following variables: %\{temperature\_threshold\_exceeded\}, %\{engine\_id\}, %\{psu\_name\}    |

</TabItem>
<TabItem value="Storage-Volumes" label="Storage-Volumes">

| Option                   | Description                                                                                                                                                                                               |
|:-------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-cluster-name    |   Filter volumes by cluster name (can be a regexp).                                                                                                                                                       |
| --filter-volume-name     |   Filter volumes by volume name (can be a regexp).                                                                                                                                                        |
| --warning-health-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{health\_state\}, %\{cluster\_name\}, %\{volume\_name\}                                             |
| --critical-health-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{health\_state\} ne "ok"'). You can use the following variables: %\{health\_state\}, %\{cluster\_name\}, %\{volume\_name\}    |

</TabItem>
</Tabs>

Pour un mode, la liste de toutes les options disponibles et leur signification peut être
affichée en ajoutant le paramètre `--help` à la commande :

```bash
/usr/lib/centreon/plugins/centreon_emc_vplex.pl \
	--plugin=storage::emc::vplex::restapi::plugin \
	--mode=storage-volumes \
	--help
```
