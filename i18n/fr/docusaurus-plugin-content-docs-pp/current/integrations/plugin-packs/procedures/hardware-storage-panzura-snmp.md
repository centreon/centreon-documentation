---
id: hardware-storage-panzura-snmp
title: Panzura SNMP
description: "Supervisez les systèmes de stockage Panzura via SNMP : CPU, mémoire, espace disque, charge, swap, ratios de déduplication/compression et trafic réseau."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Dépendances du connecteur de supervision

Les connecteurs de supervision suivants sont automatiquement installés lors de l'installation du connecteur **Panzura SNMP** 
depuis la page **Configuration > Connecteurs > Connecteurs de supervision** :
* [Base Pack](./base-generic.md)

## Contenu du pack

### Modèles

Le connecteur de supervision **Panzura SNMP** apporte un modèle d'hôte :

* **HW-Storage-Panzura-SNMP-custom**

Le connecteur apporte les modèles de service suivants
(classés selon le modèle d'hôte auquel ils sont rattachés) :

<Tabs groupId="sync" queryString>
<TabItem value="HW-Storage-Panzura-SNMP-custom" label="HW-Storage-Panzura-SNMP-custom">

| Alias                   | Modèle de service                                      | Description                                                     | Découverte |
|:------------------------|:-------------------------------------------------------|:----------------------------------------------------------------|:----------:|
| Cpu-Cloud               | HW-Storage-Panzura-Cpu-Cloud-SNMP-custom               | Contrôle du taux d'utilisation CPU du contrôleur cloud          |            |
| Cpu-Detailed            | HW-Storage-Panzura-Cpu-Detailed-SNMP-custom            | Contrôle du taux d'utilisation détaillé CPU de la machine       |            |
| Disk-Usage-Cloud-Global | HW-Storage-Panzura-Disk-Usage-Cloud-Global-SNMP-custom | Contrôle du taux d'espace libre disponible des disques cloud    |            |
| Disk-Usage-Local        | HW-Storage-Panzura-Disk-Usage-Local-SNMP-custom        | Contrôle du taux d'espace libre disponible du disque local      |            |
| Load                    | HW-Storage-Panzura-Load-SNMP-custom                    | Contrôle de la charge serveur                                   |            |
| Memory                  | HW-Storage-Panzura-Memory-SNMP-custom                  | Contrôle du taux d'utilisation de la mémoire vive (RAM)         |            |
| Ratios                  | HW-Storage-Panzura-Ratios-SNMP-custom                  | Contrôle les ratios de sauvegarde, déduplication et compression |            |
| Swap                    | HW-Storage-Panzura-Swap-SNMP-custom                    | Contrôle du taux d'utilisation de la mémoire virtuelle (SWAP)   |            |
| Traffic-Global          | HW-Storage-Panzura-Traffic-Global-SNMP-custom          | Contrôle le trafic réseau de plusieurs interfaces réseau        | X          |

> Les services listés ci-dessus sont créés automatiquement lorsque le modèle d'hôte **HW-Storage-Panzura-SNMP-custom** est utilisé.

> Si la case **Découverte** est cochée, cela signifie qu'une règle de découverte de service existe pour ce service.

</TabItem>
<TabItem value="Non rattachés à un modèle d'hôte" label="Non rattachés à un modèle d'hôte">

| Alias                         | Modèle de service                                            | Description                                                                               | Découverte |
|:------------------------------|:-------------------------------------------------------------|:------------------------------------------------------------------------------------------|:----------:|
| Disk-Io-Generic-Name          | HW-Storage-Panzura-Disk-Io-Generic-Name-SNMP-custom          | Contrôle les accès disque du disque. Pour chaque contrôle apparaîtra le nom du disque (« label ») plutôt que la lettre attribuée |            |
| Disk-Io-Global                | HW-Storage-Panzura-Disk-Io-Global-SNMP-custom                | Contrôle les accès disque des disques                                                     |            |
| Disk-Usage-Cloud-Generic-Name | HW-Storage-Panzura-Disk-Usage-Cloud-Generic-Name-SNMP-custom | Contrôle du taux d'espace libre disponible du disque cloud                                |            |
| Packet-Errors-Generic-Id      | HW-Storage-Panzura-Packet-Errors-Generic-Id-SNMP-custom      | Contrôle le pourcentage de paquets en erreur/écartés de plusieurs interfaces réseau       |            |
| Packet-Errors-Generic-Name    | HW-Storage-Panzura-Packet-Errors-Generic-Name-SNMP-custom    | Contrôle le pourcentage de paquets en erreur/écartés d'une interface réseau               |            |
| Packet-Errors-Global          | HW-Storage-Panzura-Packet-Errors-Global-SNMP-custom          | Contrôle le pourcentage de paquets en erreur/écartés de plusieurs interfaces réseau       | X          |
| Traffic-Generic-Id            | HW-Storage-Panzura-Traffic-Generic-Id-SNMP-custom            | Contrôle le trafic réseau d'une interface réseau                                          |            |
| Traffic-Generic-Name          | HW-Storage-Panzura-Traffic-Generic-Name-SNMP-custom          | Contrôle le trafic réseau d'une interface réseau                                          |            |

> Les services listés ci-dessus ne sont pas créés automatiquement lorsqu'un modèle d'hôte est appliqué. Pour les utiliser, [créez un service manuellement](/docs/monitoring/basic-objects/services) et appliquez le modèle de service souhaité.

> Si la case **Découverte** est cochée, cela signifie qu'une règle de découverte de service existe pour ce service.

</TabItem>
</Tabs>

### Règles de découverte

#### Découverte d'hôtes

| Nom de la règle | Description                                                                                                                                                                                                                                     |
|:----------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| SNMP Agents     | Découvre les ressources via un scan réseau SNMP. Installez le connecteur [Generic SNMP](./applications-protocol-snmp.md) pour obtenir la règle de découverte et créez un modificateur pour le modèle d'hôte **HW-Storage-Panzura-SNMP-custom**. |

Rendez-vous sur la [documentation dédiée](/docs/monitoring/discovery/hosts-discovery) pour en savoir plus sur la découverte automatique d'hôtes.

#### Découverte de services

| Nom de la règle                            | Description                                                                         |
|:-------------------------------------------|:------------------------------------------------------------------------------------|
| HW-Storage-Panzura-SNMP-Packet-Errors-Name | Découvre les interfaces réseau en utilisant leur nom et supervise les paquets erronés et rejetés |
| HW-Storage-Panzura-SNMP-Traffic-Name       | Découvre les interfaces réseau en utilisant leur nom et supervise leur statut et leur utilisation |

Rendez-vous sur la [documentation dédiée](/docs/monitoring/discovery/services-discovery)
pour en savoir plus sur la découverte automatique de services et sa [planification](/docs/monitoring/discovery/services-discovery/#règles-de-découverte).

### Métriques & statuts collectés

Voici le tableau des services pour ce connecteur, détaillant les métriques et statuts rattachés à chaque service.

<Tabs groupId="sync" queryString>
<TabItem value="Cpu-Cloud" label="Cpu-Cloud">

| Nom | Unité |
|:----|:------|
| cpu | %     |

</TabItem>
<TabItem value="Cpu-Detailed" label="Cpu-Detailed">

| Nom                                  | Unité |
|:-------------------------------------|:------|
| cpu.user.utilization.percentage      | %     |
| cpu.nice.utilization.percentage      | %     |
| cpu.system.utilization.percentage    | %     |
| cpu.idle.utilization.percentage      | %     |
| cpu.wait.utilization.percentage      | %     |
| cpu.kernel.utilization.percentage    | %     |
| cpu.interrupt.utilization.percentage | %     |
| cpu.softirq.utilization.percentage   | %     |
| cpu.steal.utilization.percentage     | %     |
| cpu.guest.utilization.percentage     | %     |
| cpu.guestnice.utilization.percentage | %     |

> Pour obtenir ce nouveau format de métrique, incluez la valeur **--use-new-perfdata** dans la macro de service **EXTRAOPTIONS**.

</TabItem>
<TabItem value="Disk-Io-*" label="Disk-Io-*">

| Nom                    | Unité |
|:-----------------------|:------|
| total-read             | B/s   |
| total-write            | B/s   |
| total-read-iops        | iops  |
| total-write-iops       | iops  |
| sum-read-write         | B/s   |
| sum-read-write-iops    | iops  |
| *disk_name*#read       | B/s   |
| *disk_name*#write      | B/s   |
| *disk_name*#read-iops  | iops  |
| *disk_name*#write-iops | iops  |

> Concerne les modèles de service suivants : Disk-Io-Generic-Name, Disk-Io-Global

> Pour obtenir ce nouveau format de métrique, incluez la valeur **--use-new-perfdata** dans la macro de service **EXTRAOPTIONS**.

</TabItem>
<TabItem value="Disk-Usage-Cloud-*" label="Disk-Usage-Cloud-*">

| Nom                                         | Unité |
|:--------------------------------------------|:------|
| storage.partitions.count                    | count |
| *disk_name*#storage.space.usage.bytes       | B     |
| *disk_name*#storage.space.free.bytes        | B     |
| *disk_name*#storage.space.usage.percentage  | %     |
| *disk_name*#storage.inodes.usage.percentage | %     |

> Concerne les modèles de service suivants : Disk-Usage-Cloud-Generic-Name, Disk-Usage-Cloud-Global

> Pour obtenir ce nouveau format de métrique, incluez la valeur **--use-new-perfdata** dans la macro de service **EXTRAOPTIONS**.

</TabItem>
<TabItem value="Disk-Usage-Local" label="Disk-Usage-Local">

| Nom  | Unité |
|:-----|:------|
| used | B     |

</TabItem>
<TabItem value="Load" label="Load">

| Nom                    | Unité |
|:-----------------------|:------|
| load.1m.average.count  | count |
| load.5m.average.count  | count |
| load.15m.average.count | count |
| load.1m.count          | count |
| load.5m.count          | count |
| load.15m.count         | count |

</TabItem>
<TabItem value="Memory" label="Memory">

| Nom  | Unité |
|:-----|:------|
| used | B     |

</TabItem>
<TabItem value="Packet-Errors-*" label="Packet-Errors-*">

| Nom                                                       | Unité |
|:----------------------------------------------------------|:------|
| status                                                    | N/A   |
| *interface_name*#interface.packets.in.discard.percentage  | %     |
| *interface_name*#interface.packets.in.error.percentage    | %     |
| *interface_name*#interface.packets.out.discard.percentage | %     |
| *interface_name*#interface.packets.out.error.percentage   | %     |

> Concerne les modèles de service suivants : Packet-Errors-Generic-Id, Packet-Errors-Generic-Name, Packet-Errors-Global

</TabItem>
<TabItem value="Ratios" label="Ratios">

| Nom                              | Unité |
|:---------------------------------|:------|
| system.deduplication.ratio.count | count |
| system.compression.ratio.count   | count |
| system.save.ratio.count          | count |

> Pour obtenir ce nouveau format de métrique, incluez la valeur **--use-new-perfdata** dans la macro de service **EXTRAOPTIONS**.

</TabItem>
<TabItem value="Swap" label="Swap">

| Nom                   | Unité |
|:----------------------|:------|
| swap.usage.bytes      | B     |
| swap.free.bytes       | B     |
| swap.usage.percentage | %     |

> Pour obtenir ce nouveau format de métrique, incluez la valeur **--use-new-perfdata** dans la macro de service **EXTRAOPTIONS**.

</TabItem>
<TabItem value="Traffic-*" label="Traffic-*">

| Nom                                                  | Unité |
|:-----------------------------------------------------|:------|
| status                                               | N/A   |
| *interface_name*#interface.traffic.in.bitspersecond  | b/s   |
| *interface_name*#interface.traffic.out.bitspersecond | b/s   |

> Concerne les modèles de service suivants : Traffic-Generic-Id, Traffic-Generic-Name, Traffic-Global

</TabItem>
</Tabs>

## Prérequis

### Configuration SNMP

L'agent SNMP doit être activé et configuré sur l'équipement. Veuillez vous référer à la documentation officielle du constructeur/éditeur. 
Il se peut que votre équipement nécessite qu'une liste d'adresses autorisées à l'interroger soit paramétrée. 
Veillez à ce que les adresses des collecteurs Centreon y figurent bien.

### Flux réseau

La communication doit être possible sur le port UDP 161 depuis le collecteur
Centreon vers la ressource supervisée.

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
dnf install centreon-pack-hardware-storage-panzura-snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-hardware-storage-panzura-snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```bash
dnf install centreon-pack-hardware-storage-panzura-snmp
```

</TabItem>
<TabItem value="Debian 11, 12 & 13" label="Debian 11, 12 & 13">

```bash
apt install centreon-pack-hardware-storage-panzura-snmp
```

</TabItem>
</Tabs>

2. Quel que soit le type de la licence (*online* ou *offline*), installez le connecteur **Panzura SNMP**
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
dnf install centreon-plugin-Hardware-Storage-Panzura-Snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-Hardware-Storage-Panzura-Snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```bash
dnf install centreon-plugin-Hardware-Storage-Panzura-Snmp
```

</TabItem>
<TabItem value="Debian 11, 12 & 13" label="Debian 11, 12 & 13">

```bash
apt install centreon-plugin-hardware-storage-panzura-snmp
```

</TabItem>
</Tabs>

## Utiliser le connecteur de supervision

### Utiliser un modèle d'hôte issu du connecteur

1. Ajoutez un hôte à Centreon depuis la page **Configuration > Hôtes**.
2. Complétez les champs **Nom**, **Alias** & **IP Address/DNS** correspondant à votre ressource.
3. Appliquez le modèle d'hôte **HW-Storage-Panzura-SNMP-custom**.

| Macro                      | Description                                                                                                                                                            | Valeur par défaut | Obligatoire |
|:---------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| SNMP\_V3\_USERNAME         | SNMP v3 only: User name (`securityName`)                                                                                                                               |                   |             |
| SNMP\_V3\_AUTH\_PROTOCOL   | SNMP v3 only: Authentication protocol: MD5\|SHA. Since net-snmp 5.9.1: SHA224\|SHA256\|SHA384\|SHA512                                                                  |                   |             |
| SNMP\_V3\_PRIV\_PROTOCOL   | SNMP v3 only: Privacy protocol (`privProtocol`) used to encrypt messages. Supported protocols are: DES\|AES and since net-snmp 5.9.1: AES192\|AES192C\|AES256\|AES256C |                   |             |
| SNMP\_V3\_AUTH\_PASSPHRASE | SNMP v3 only: Pass phrase hashed using the authentication protocol defined in the  --authprotocol option                                                               |                   |             |
| SNMP\_V3\_PRIV\_PASSPHRASE | SNMP v3 only: Privacy pass phrase (`privPassword`) to encrypt messages using the protocol defined in the --privprotocol option                                         |                   |             |
| SNMPEXTRAOPTIONS           | Any extra option you may want to add to every command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                     |                   |             |

4. [Déployez la configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). L'hôte apparaît dans la liste des hôtes supervisés, et dans la page **Statut des ressources**. La commande envoyée par le connecteur est indiquée dans le panneau de détails de l'hôte : celle-ci montre les valeurs des macros.

### Utiliser un modèle de service issu du connecteur

1. Si vous avez utilisé un modèle d'hôte et coché la case **Créer aussi les services liés aux modèles**, les services associés au modèle ont été créés automatiquement, avec les modèles de services correspondants. Sinon, [créez les services désirés manuellement](/docs/monitoring/basic-objects/services) et appliquez-leur un modèle de service.
2. Renseignez les macros désirées (par exemple, ajustez les seuils d'alerte). Les macros indiquées ci-dessous comme requises (**Obligatoire**) doivent être renseignées.

<Tabs groupId="sync" queryString>
<TabItem value="Cpu-Cloud" label="Cpu-Cloud">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| CRITICAL     | Critical threshold in percent                                                                                                                    |                   |             |
| WARNING      | Warning threshold in percent                                                                                                                     |                   |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Cpu-Detailed" label="Cpu-Detailed">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| CRITICALIDLE | Threshold in percentage                                                                                                                          |                   |             |
| WARNINGIDLE  | Threshold in percentage                                                                                                                          |                   |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Disk-Io-Generic-Name" label="Disk-Io-Generic-Name">

| Macro         | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:--------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| DISKNAME      | Specify the device to be checked (number expected) example: 1, 2,... (empty means 'check all devices')                                           |                   |             |
| CRITICALREAD  | Threshold                                                                                                                                        |                   |             |
| WARNINGREAD   | Threshold                                                                                                                                        |                   |             |
| CRITICALWRITE | Threshold                                                                                                                                        |                   |             |
| WARNINGWRITE  | Threshold                                                                                                                                        |                   |             |
| EXTRAOPTIONS  | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Disk-Io-Global" label="Disk-Io-Global">

| Macro         | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:--------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| FILTER        | Specify the device to be checked (number expected) example: 1, 2,... (empty means 'check all devices')                                           | .*                |             |
| CRITICALREAD  | Threshold                                                                                                                                        |                   |             |
| WARNINGREAD   | Threshold                                                                                                                                        |                   |             |
| CRITICALWRITE | Threshold                                                                                                                                        |                   |             |
| WARNINGWRITE  | Threshold                                                                                                                                        |                   |             |
| EXTRAOPTIONS  | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose         |             |

</TabItem>
<TabItem value="Disk-Usage-Cloud-Generic-Name" label="Disk-Usage-Cloud-Generic-Name">

| Macro              | Description                                                                                                                                                                                                                                                                                                                   | Valeur par défaut | Obligatoire |
|:-------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| SPACE\_RESERVATION | Some filesystems reserve space (like ext4 for root). The value is a percentage of the total size, as reported by the 'df' command. Use 'auto' to compute the actual reservation of each partition from the values returned by the agent (`dskTotal - dskUsed - dskAvail`), instead of applying the same fixed percentage to every partition | auto              |             |
| DISKPATH           |                                                                                                                                                                                                                                                                                                                               |                   |             |
| WARNING            | Threshold in bytes                                                                                                                                                                                                                                                                                                            |                   |             |
| CRITICAL           | Threshold in bytes                                                                                                                                                                                                                                                                                                            |                   |             |
| EXTRAOPTIONS       | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                                                                                                              |                   |             |

</TabItem>
<TabItem value="Disk-Usage-Cloud-Global" label="Disk-Usage-Cloud-Global">

| Macro              | Description                                                                                                                                                                                                                                                                                                                   | Valeur par défaut | Obligatoire |
|:-------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| FILTER             | DEPRECATED: use `--include-disk-path` instead                                                                                                                                                                                                                                                                                 | .*                |             |
| SPACE\_RESERVATION | Some filesystems reserve space (like ext4 for root). The value is a percentage of the total size, as reported by the 'df' command. Use 'auto' to compute the actual reservation of each partition from the values returned by the agent (`dskTotal - dskUsed - dskAvail`), instead of applying the same fixed percentage to every partition | auto              |             |
| WARNING            | Threshold in bytes                                                                                                                                                                                                                                                                                                            |                   |             |
| CRITICAL           | Threshold in bytes                                                                                                                                                                                                                                                                                                            |                   |             |
| EXTRAOPTIONS       | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                                                                                                              | --verbose         |             |

</TabItem>
<TabItem value="Disk-Usage-Local" label="Disk-Usage-Local">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| CRITICAL     | Critical threshold in percent                                                                                                                    | 95                |             |
| WARNING      | Warning threshold in percent                                                                                                                     | 90                |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Load" label="Load">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| CRITICAL     | Critical threshold (1min,5min,15min)                                                                                                             |                   |             |
| WARNING      | Warning threshold (1min,5min,15min)                                                                                                              |                   |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Memory" label="Memory">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| CRITICAL     | Critical threshold in percent                                                                                                                    | 90                |             |
| WARNING      | Warning threshold in percent                                                                                                                     | 80                |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Packet-Errors-Generic-Id" label="Packet-Errors-Generic-Id">

| Macro              | Description                                                                                                                                                         | Valeur par défaut | Obligatoire |
|:-------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| INTERFACEID        | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name |                   |             |
| WARNINGINDISCARD   | Threshold                                                                                                                                                           |                   |             |
| CRITICALINDISCARD  | Threshold                                                                                                                                                           |                   |             |
| WARNINGINERROR     | Threshold                                                                                                                                                           |                   |             |
| CRITICALINERROR    | Threshold                                                                                                                                                           |                   |             |
| WARNINGOUTDISCARD  | Threshold                                                                                                                                                           |                   |             |
| CRITICALOUTDISCARD | Threshold                                                                                                                                                           |                   |             |
| WARNINGOUTERROR    | Threshold                                                                                                                                                           |                   |             |
| CRITICALOUTERROR   | Threshold                                                                                                                                                           |                   |             |
| EXTRAOPTIONS       | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                    |                   |             |

</TabItem>
<TabItem value="Packet-Errors-Generic-Name" label="Packet-Errors-Generic-Name">

| Macro              | Description                                                                                                                                                         | Valeur par défaut | Obligatoire |
|:-------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| INTERFACENAME      | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name |                   |             |
| WARNINGINDISCARD   | Threshold                                                                                                                                                           |                   |             |
| CRITICALINDISCARD  | Threshold                                                                                                                                                           |                   |             |
| WARNINGINERROR     | Threshold                                                                                                                                                           |                   |             |
| CRITICALINERROR    | Threshold                                                                                                                                                           |                   |             |
| WARNINGOUTDISCARD  | Threshold                                                                                                                                                           |                   |             |
| CRITICALOUTDISCARD | Threshold                                                                                                                                                           |                   |             |
| WARNINGOUTERROR    | Threshold                                                                                                                                                           |                   |             |
| CRITICALOUTERROR   | Threshold                                                                                                                                                           |                   |             |
| EXTRAOPTIONS       | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                    |                   |             |

</TabItem>
<TabItem value="Packet-Errors-Global" label="Packet-Errors-Global">

| Macro              | Description                                                                                                                                                         | Valeur par défaut                                | Obligatoire |
|:-------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| FILTER             | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name | .*                                               |             |
| WARNINGINDISCARD   | Threshold                                                                                                                                                                                                                       |                   |             |
| CRITICALINDISCARD  | Threshold                                                                                                                                                                                                                       |                   |             |
| WARNINGINERROR     | Threshold                                                                                                                                                                                                                       |                   |             |
| CRITICALINERROR    | Threshold                                                                                                                                                                                                                       |                   |             |
| WARNINGOUTDISCARD  | Threshold                                                                                                                                                                                                                       |                   |             |
| CRITICALOUTDISCARD | Threshold                                                                                                                                                                                                                       |                   |             |
| WARNINGOUTERROR    | Threshold                                                                                                                                                                                                                       |                   |             |
| CRITICALOUTERROR   | Threshold                                                                                                                                                                                                                       |                   |             |
| CRITICALSTATUS     | Define the conditions to match for the status to be CRITICAL (default: '%\{admstatus\} eq "up" and %\{opstatus\} ne "up"'). You can use the following variables: %\{admstatus\}, %\{opstatus\}, %\{duplexstatus\}, %\{display\} |                   |             |
| EXTRAOPTIONS       | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                    | --verbose                                        |             |

</TabItem>
<TabItem value="Ratios" label="Ratios">

| Macro         | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:--------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| CRITICALCOMP  | Threshold                                                                                                                                        |                   |             |
| WARNINGCOMP   | Threshold                                                                                                                                        |                   |             |
| CRITICALDEDUP | Threshold                                                                                                                                        |                   |             |
| WARNINGDEDUP  | Threshold                                                                                                                                        |                   |             |
| WARNINGDESAVE | Threshold                                                                                                                                        |                   |             |
| CRITICALSAVE  | Threshold                                                                                                                                        |                   |             |
| EXTRAOPTIONS  | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose         |             |

</TabItem>
<TabItem value="Swap" label="Swap">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| CRITICAL     | Threshold in percentage                                                                                                                          | 10                |             |
| WARNING      | Threshold in percentage                                                                                                                          | 5                 |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Traffic-Generic-Id" label="Traffic-Generic-Id">

| Macro        | Description                                                                                                                                                         | Valeur par défaut | Obligatoire |
|:-------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| INTERFACEID  | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name |                   |             |
| CRITICALIN   | Threshold                                                                                                                                                           | 90                |             |
| WARNINGIN    | Threshold                                                                                                                                                           | 80                |             |
| CRITICALOUT  | Threshold                                                                                                                                                           | 90                |             |
| WARNINGOUT   | Threshold                                                                                                                                                           | 80                |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                    |                   |             |

</TabItem>
<TabItem value="Traffic-Generic-Name" label="Traffic-Generic-Name">

| Macro         | Description                                                                                                                                                         | Valeur par défaut | Obligatoire |
|:--------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| INTERFACENAME | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name |                   |             |
| CRITICALIN    | Threshold                                                                                                                                                           | 90                |             |
| WARNINGIN     | Threshold                                                                                                                                                           | 80                |             |
| CRITICALOUT   | Threshold                                                                                                                                                           | 90                |             |
| WARNINGOUT    | Threshold                                                                                                                                                           | 80                |             |
| EXTRAOPTIONS  | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                    |                   |             |

</TabItem>
<TabItem value="Traffic-Global" label="Traffic-Global">

| Macro          | Description                                                                                                                                                         | Valeur par défaut                                | Obligatoire |
|:---------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| FILTER         | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name | .*                                               |             |
| CRITICALIN     | Threshold                                                                                                                                                                                                                       | 90                |             |
| WARNINGIN      | Threshold                                                                                                                                                                                                                       | 80                |             |
| CRITICALOUT    | Threshold                                                                                                                                                                                                                       | 90                |             |
| WARNINGOUT     | Threshold                                                                                                                                                                                                                       | 80                |             |
| CRITICALSTATUS | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{admstatus\}, %\{opstatus\}, %\{duplexstatus\}, %\{display\}   | %\{admstatus\} eq "up" and %\{opstatus\} ne "up" |             |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                    | --verbose                                        |             |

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
/usr/lib/centreon/plugins/centreon_panzura.pl \
	--plugin=storage::panzura::snmp::plugin \
	--mode=interfaces \
	--hostname=10.0.0.1 \
	--snmp-version='2c' \
	--snmp-community='my-snmp-community' \
	--snmp-username='username' \
	--authpassphrase='' \
	--authprotocol='' \
	--privpassphrase='' \
	--privprotocol=''  \
	--interface='.*' \
	--name \
	--add-status \
	--add-traffic \
	--critical-status='%\{admstatus\} eq "up" and %\{opstatus\} ne "up"' \
	--warning-in-traffic='80' \
	--critical-in-traffic='90' \
	--warning-out-traffic='80' \
	--critical-out-traffic='90' \
	--verbose
```

La commande devrait retourner un message de sortie similaire à :

```bash
OK: All interfaces are ok | 'interface_name1#interface.traffic.in.bitspersecond'=70363b/s;80;90;; 'interface_name2#interface.traffic.in.bitspersecond'=25311b/s;80;90;; 'interface_name1#interface.traffic.out.bitspersecond'=28815b/s;80;90;; 'interface_name2#interface.traffic.out.bitspersecond'=39368b/s;80;90;; 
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
/usr/lib/centreon/plugins/centreon_panzura.pl \
	--plugin=storage::panzura::snmp::plugin \
	--list-mode
```

Le plugin apporte les modes suivants :

| Mode                                                                                                                                 | Modèle de service associé                                                                                                                                                                                                                                                                                                                          |
|:-------------------------------------------------------------------------------------------------------------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| cpu-cloud [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/panzura/snmp/mode/cpucloud.pm)]              | HW-Storage-Panzura-Cpu-Cloud-SNMP-custom                                                                                                                                                                                                                                                                                                           |
| cpu-detailed [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/cpudetailed.pm)]               | HW-Storage-Panzura-Cpu-Detailed-SNMP-custom                                                                                                                                                                                                                                                                                                        |
| disk-usage-cloud [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/diskusage.pm)]             | HW-Storage-Panzura-Disk-Usage-Cloud-Generic-Name-SNMP-custom<br />HW-Storage-Panzura-Disk-Usage-Cloud-Global-SNMP-custom                                                                                                                                                                                                                           |
| disk-usage-local [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/panzura/snmp/mode/diskusagelocal.pm)] | HW-Storage-Panzura-Disk-Usage-Local-SNMP-custom                                                                                                                                                                                                                                                                                                    |
| diskio [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/diskio.pm)]                          | HW-Storage-Panzura-Disk-Io-Generic-Name-SNMP-custom<br />HW-Storage-Panzura-Disk-Io-Global-SNMP-custom                                                                                                                                                                                                                                             |
| interfaces [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/interfaces.pm)]                  | HW-Storage-Panzura-Packet-Errors-Generic-Id-SNMP-custom<br />HW-Storage-Panzura-Packet-Errors-Generic-Name-SNMP-custom<br />HW-Storage-Panzura-Packet-Errors-Global-SNMP-custom<br />HW-Storage-Panzura-Traffic-Generic-Id-SNMP-custom<br />HW-Storage-Panzura-Traffic-Generic-Name-SNMP-custom<br />HW-Storage-Panzura-Traffic-Global-SNMP-custom |
| list-diskspath [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/listdiskspath.pm)]           | Non utilisé dans ce connecteur de supervision                                                                                                                                                                                                                                                                                                      |
| list-interfaces [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/listinterfaces.pm)]         | Utilisé pour la découverte de services                                                                                                                                                                                                                                                                                                             |
| list-storages [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/liststorages.pm)]             | Non utilisé dans ce connecteur de supervision                                                                                                                                                                                                                                                                                                      |
| load [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/loadaverage.pm)]                       | HW-Storage-Panzura-Load-SNMP-custom                                                                                                                                                                                                                                                                                                                |
| memory [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/panzura/snmp/mode/memory.pm)]                   | HW-Storage-Panzura-Memory-SNMP-custom                                                                                                                                                                                                                                                                                                              |
| ratios [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/panzura/snmp/mode/ratios.pm)]                   | HW-Storage-Panzura-Ratios-SNMP-custom                                                                                                                                                                                                                                                                                                              |
| swap [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/swap.pm)]                              | HW-Storage-Panzura-Swap-SNMP-custom                                                                                                                                                                                                                                                                                                                |

### Options disponibles

#### Options génériques

Les options génériques sont listées ci-dessous :

| Option                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|:-------------------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --mode                                     | Define the mode in which you want the plugin to be executed (see --list-mode).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --dyn-mode                                 | Specify a mode with the module's path (advanced).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --list-mode                                | List all available modes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --mode-version                             | Check minimal version of mode. If not, unknown error.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --version                                  | Return the version of the plugin.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --pass-manager                             | Define the password manager you want to use. Supported managers are: environment, file, keepass, hashicorpvault and teampass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --hostname                                 | Name or address of the host to monitor (mandatory).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --snmp-community                           | SNMP community (default value: public). It is recommended to use a read-only community.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --snmp-version                             | Version of the SNMP protocol. 1 for SNMP v1 (default), 2 for SNMP v2c, 3 for SNMP v3.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --snmp-port                                | UDP port to send the SNMP request to (default: 161).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --snmp-timeout                             | Time to wait before sending the request again if no reply has been received, in seconds (default: 1). See also --snmp-retries.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --snmp-retries                             | Maximum number of retries (default: 5).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --maxrepetitions                           | Max repetitions value (default: 50) (only for SNMP v2 and v3).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --subsetleef                               | How many OID values per SNMP request (default: 50) (for get\_leef method. Be cautious when you set it. Prefer to let the default value).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --snmp-autoreduce                          | Progressively reduce the number of requested OIDs in bulk mode. Use it in case of SNMP errors (by default, the number is divided by 2).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --snmp-force-getnext                       | Use SNMP get-next function in SNMP v2c and v3. This will request one OID at a time.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --snmp-cache-file                          | Use SNMP cache file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --snmp-username                            | SNMP v3 only: User name (`securityName`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --authpassphrase                           | SNMP v3 only: Pass phrase hashed using the authentication protocol defined in the  --authprotocol option.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --authprotocol                             | SNMP v3 only: Authentication protocol: MD5\|SHA. Since net-snmp 5.9.1: SHA224\|SHA256\|SHA384\|SHA512.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --privpassphrase                           | SNMP v3 only: Privacy pass phrase (`privPassword`) to encrypt messages using the protocol defined in the --privprotocol option.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --privprotocol                             | SNMP v3 only: Privacy protocol (`privProtocol`) used to encrypt messages. Supported protocols are: DES\|AES and since net-snmp 5.9.1: AES192\|AES192C\|AES256\|AES256C.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --contextname                              | SNMP v3 only: Context name (`contextName`), if relevant for the monitored host.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --contextengineid                          | SNMP v3 only: Context engine ID (`contextEngineID`), if relevant for the monitored host, given as a hexadecimal string.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --securityengineid                         | SNMP v3 only: Security engine ID, given as a hexadecimal string.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --snmp-errors-exit                         | Expected status in case of SNMP error or timeout. Possible values are ok, warning, critical and unknown (default).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --snmp-tls-transport                       | Transport protocol for TLS communication (can be: `dtlsudp`, `tlstcp`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --snmp-tls-our-identity                    | X.509 certificate to identify ourselves. Can be the path to the certificate file or its contents.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --snmp-tls-their-identity                  | X.509 certificate to identify the remote host. Can be the path to the  certificate file or its contents. This option is unnecessary if the certificate is already trusted by your system.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --snmp-tls-their-hostname                  | Common Name (`CN`) expected in the certificate sent by the host if it differs from the value of the --hostname parameter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --snmp-tls-trust-cert                      | A trusted CA certificate used to verify a remote host's certificate.  If you use this option, you must also define --snmp-tls-their-hostname.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --verbose                                  | Display extended status information (long output).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --debug                                    | Display debug messages.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --show-password                            | By default, sensitive information in command lines is hidden in debug output and replaced with `***` (however, debug logs may still display sensitive information). Using the `--show-password` option will display the passwords in plain text.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --filter-perfdata                          | Filter perfdata that match the regexp. Example: adding --filter-perfdata='avg' will remove all metrics that do not contain 'avg' from performance data.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --filter-perfdata-adv                      | Filter perfdata based on a "if" condition using the following variables: label, value, unit, warning, critical, min, max. Variables must be written either %\{variable\} or %(variable). Example: adding --filter-perfdata-adv='not (%(value) == 0 and %(max) eq "")' will remove all metrics whose value equals 0 and that don't have a maximum value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --explode-perfdata-max                     | Create a new metric for each metric that comes with a maximum limit. The new metric will be named identically with a '\_max' suffix. Example: it will split 'used\_prct'=26.93%;0:80;0:90;0;100 into 'used\_prct'=26.93%;0:80;0:90;0;100 'used\_prct\_max'=100%;;;;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --change-perfdata --extend-perfdata        | Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\]  Common examples:    Convert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-perfdata                          | Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\]  Common examples:    Convert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'                                                                                                                                                                                                                                                                                                                                                                                                         |
| --extend-perfdata                          | Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\]  Common examples:    Convert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'                                                                                                                                                                                                                                                                                                                                                                                                         |
| --extend-perfdata-group                    | Add new aggregated metrics (min, max, average or sum) for groups of metrics defined by a regex match on the metrics' names. Syntax: --extend-perfdata-group=regex,\<names-of-new-metrics\>,calculation\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\] regex: regular expression \<names-of-new-metrics\>: how the new metrics' names are composed (can use $1, $2... for groups defined by () in regex). calculation: how the values of the new metrics should be calculated \<new-unit-of-mesure\> (optional): unit of measure for the new metrics min (optional): lowest value the metrics can reach max (optional): highest value the metrics can reach  Common examples:    Sum wrong packets from all interfaces (with interface need  --units-errors=absolute): --extend-perfdata-group=',packets\_wrong,sum(packets\_(discard\|error)\_(in\|out))'  Sum traffic by interface: --extend-perfdata-group='traffic\_in\_(.*),traffic\_$1,sum(traffic\_(in\|out)\_$1)'   |
| --change-short-output --change-long-output | Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK~Up~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-short-output                      | Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK~Up~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-long-output                       | Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK~Up~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-exit                              | Replace an exit code with one of your choice. Example: adding --change-exit=unknown=critical will result in a CRITICAL state instead of an UNKNOWN state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --change-output-adv                        | Replace short output and exit code based on a "if" condition using the following variables: short\_output, exit\_code. Variables must be written either %\{variable\} or %(variable). Example: adding --change-output-adv='%(short\_ouput) =~ /UNKNOWN: No daemon/,OK: No daemon,OK' will change the following specific UNKNOWN result to an OK result.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --range-perfdata                           | Rewrite the ranges displayed in the perfdata. Accepted values: 0: nothing is changed. 1: if the lower value of the range is equal to 0, it is removed. 2: remove the thresholds from the perfdata.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --filter-uom                               | Mask the units when they don't match the given regular expression.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --opt-exit                                 | Replace the exit code in case of an execution error (i.e. wrong option provided, SSH connection refused, timeout, etc). Default: unknown.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --output-ignore-perfdata                   | Remove all the metrics from the service. The service will still have a status and an output.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --output-ignore-label                      | Remove the status label ("OK:", "WARNING:", "UNKNOWN:", CRITICAL:") from the beginning of the output. Example: 'OK: Ram Total:...' will become 'Ram Total:...'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --output-xml                               | Return the output in XML format (to send to an XML API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --output-json                              | Return the output in JSON format (to send to a JSON API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --output-openmetrics                       | Return the output in OpenMetrics format (to send to a tool expecting this format).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --output-file                              | Write output in file (can be combined with JSON, XML and OpenMetrics options). Example: --output-file=/tmp/output.txt will write the output in /tmp/output.txt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --disco-format                             | Applies only to modes beginning with 'list-'. Returns the list of available macros to configure a service discovery rule (formatted in XML).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --disco-show                               | Applies only to modes beginning with 'list-'. Returns the list of discovered objects (formatted in XML) for service discovery.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --float-precision                          | Define the float precision for thresholds (default: 8).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --source-encoding                          | Define the character encoding of the response sent by the monitored resource Default: 'UTF-8'.    B\<output\>.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

#### Options des modes

Les options disponibles pour chaque modèle de services sont listées ci-dessous :

<Tabs groupId="sync" queryString>
<TabItem value="Cpu-Cloud" label="Cpu-Cloud">

| Option     | Description                    |
|:-----------|:-------------------------------|
| --warning  | Warning threshold in percent.  |
| --critical | Critical threshold in percent. |

</TabItem>
<TabItem value="Cpu-Detailed" label="Cpu-Detailed">

| Option               | Description              |
|:---------------------|:-------------------------|
| --warning-guest      | Threshold in percentage. |
| --critical-guest     | Threshold in percentage. |
| --warning-guestnice  | Threshold in percentage. |
| --critical-guestnice | Threshold in percentage. |
| --warning-idle       | Threshold in percentage. |
| --critical-idle      | Threshold in percentage. |
| --warning-interrupt  | Threshold in percentage. |
| --critical-interrupt | Threshold in percentage. |
| --warning-kernel     | Threshold in percentage. |
| --critical-kernel    | Threshold in percentage. |
| --warning-nice       | Threshold in percentage. |
| --critical-nice      | Threshold in percentage. |
| --warning-softirq    | Threshold in percentage. |
| --critical-softirq   | Threshold in percentage. |
| --warning-steal      | Threshold in percentage. |
| --critical-steal     | Threshold in percentage. |
| --warning-system     | Threshold in percentage. |
| --critical-system    | Threshold in percentage. |
| --warning-user       | Threshold in percentage. |
| --critical-user      | Threshold in percentage. |
| --warning-wait       | Threshold in percentage. |
| --critical-wait      | Threshold in percentage. |

</TabItem>
<TabItem value="Disk-Io-*" label="Disk-Io-*">

| Option               | Description                                                                                                                                                                          |
|:---------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --warning-*          | Warning threshold. Can be: 'read', 'write', 'read-iops', 'write-iops', 'total-read', 'total-write', 'total-read-iops', 'total-write-iops', 'sum-read-write', 'sum-read-write-iops'.  |
| --critical-*         | Critical threshold. Can be: 'read', 'write', 'read-iops', 'write-iops', 'total-read', 'total-write', 'total-read-iops', 'total-write-iops', 'sum-read-write', 'sum-read-write-iops'. |
| --device             | Specify the device to be checked (number expected) example: 1, 2,... (empty means 'check all devices').                                                                              |
| --name               | Allows to use device name with option --device instead of device OID index.                                                                                                          |
| --regexp             | Allows to use regexp to filter devices (with option --name).                                                                                                                         |
| --regexp-insensitive | Allows to use regexp non case-sensitive (with --regexp).                                                                                                                             |

</TabItem>
<TabItem value="Disk-Usage-Cloud-*" label="Disk-Usage-Cloud-*">

| Option                                          | Description                                                                                                                                                                                                                                                                                                                                    |
|:------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --memcached                                     | Memcached server to use (only one server).                                                                                                                                                                                                                                                                                                     |
| --redis-server                                  | Redis server to use (only one server). Syntax: address\[:port\]                                                                                                                                                                                                                                                                                |
| --redis-attribute                               | Set Redis Options (--redis-attribute="cnx\_timeout=5").                                                                                                                                                                                                                                                                                        |
| --redis-db                                      | Set Redis database index.                                                                                                                                                                                                                                                                                                                      |
| --failback-file                                 | Fall back on a local file if Redis connection fails.                                                                                                                                                                                                                                                                                           |
| --memexpiration                                 | Time to keep data in seconds (default: 86400).                                                                                                                                                                                                                                                                                                 |
| --statefile-dir                                 | Define the cache directory (default: '/var/lib/centreon/centplugins').                                                                                                                                                                                                                                                                         |
| --statefile-suffix                              | Define a suffix to customize the statefile name (default: '').                                                                                                                                                                                                                                                                                 |
| --statefile-concat-cwd                          | If used with the '--statefile-dir' option, the latter's value will be used as a sub-directory of the current working directory. Useful on Windows when the plugin is compiled, as the file system and permissions are different from Linux.                                                                                                    |
| --statefile-format                              | Define the format used to store the cache. Available formats: 'dumper', 'storable', 'json' (default).                                                                                                                                                                                                                                          |
| --statefile-key                                 | Define the key to encrypt/decrypt the cache.                                                                                                                                                                                                                                                                                                   |
| --statefile-cipher                              | Define the cipher algorithm to encrypt the cache (default: 'AES').                                                                                                                                                                                                                                                                             |
| --disk-index                                    | Choose disk according to the index.                                                                                                                                                                                                                                                                                                            |
| --include-disk-path                             | Filter disks to include according to their path (can be a regexp).                                                                                                                                                                                                                                                                             |
| --exclude-disk-path                             | Filter disks to exclude according to their path (can be a regexp).                                                                                                                                                                                                                                                                             |
| --include-disk-device                           | Filter disks to include according to their device name (can be a regexp).                                                                                                                                                                                                                                                                      |
| --exclude-disk-device                           | Filter disks to exclude according to their device name (can be a regexp).                                                                                                                                                                                                                                                                      |
| --filter-disk-path                              | DEPRECATED: use `--include-disk-path` instead.                                                                                                                                                                                                                                                                                                 |
| --filter-disk-device                            | DEPRECATED: use `--include-disk-device` instead.                                                                                                                                                                                                                                                                                               |
| --reload-cache-time                             | Time in minutes before reloading cache file (default: 180).                                                                                                                                                                                                                                                                                    |
| --display-transform-src --display-transform-dst | Modify the disk name displayed by using a regular expression.  Example: adding --display-transform-src='dev' --display-transform-dst='run'  will replace all occurrences of 'dev' with 'run'                                                                                                                                                   |
| --show-cache                                    | Display cache disk path data.                                                                                                                                                                                                                                                                                                                  |
| --space-reservation                             | Some filesystems reserve space (like ext4 for root). The value is a percentage of the total size (default: none), as reported by the 'df' command. Use 'auto' to compute the actual reservation of each partition from the values returned by the agent (`dskTotal - dskUsed - dskAvail`), instead of applying the same fixed percentage to every partition. |
| --force-use-mib-percent                         | Can be used if you have counters overload by big disks.                                                                                                                                                                                                                                                                                        |
| --force-counters32                              | Force to use 32 bits counters. Should be used when 64 bits high/low components are not available.                                                                                                                                                                                                                                              |
| --warning-usage                                 | Threshold in bytes.                                                                                                                                                                                                                                                                                                                            |
| --critical-usage                                | Threshold in bytes.                                                                                                                                                                                                                                                                                                                            |
| --warning-usage-free                            | Threshold in bytes.                                                                                                                                                                                                                                                                                                                            |
| --critical-usage-free                           | Threshold in bytes.                                                                                                                                                                                                                                                                                                                            |
| --warning-usage-prct                            | Threshold in percentage.                                                                                                                                                                                                                                                                                                                       |
| --critical-usage-prct                           | Threshold in percentage.                                                                                                                                                                                                                                                                                                                       |
| --warning-inodes                                | Threshold in percentage.                                                                                                                                                                                                                                                                                                                       |
| --critical-inodes                               | Threshold in percentage.                                                                                                                                                                                                                                                                                                                       |
| --warning-count                                 | Threshold.                                                                                                                                                                                                                                                                                                                                     |
| --critical-count                                | Threshold.                                                                                                                                                                                                                                                                                                                                     |

</TabItem>
<TabItem value="Disk-Usage-Local" label="Disk-Usage-Local">

| Option     | Description                    |
|:-----------|:-------------------------------|
| --warning  | Warning threshold in percent.  |
| --critical | Critical threshold in percent. |

</TabItem>
<TabItem value="Load" label="Load">

| Option     | Description                           |
|:-----------|:--------------------------------------|
| --warning  | Warning threshold (1min,5min,15min).  |
| --critical | Critical threshold (1min,5min,15min). |
| --average  | Load average for the number of CPUs.  |

</TabItem>
<TabItem value="Memory" label="Memory">

| Option     | Description                    |
|:-----------|:-------------------------------|
| --warning  | Warning threshold in percent.  |
| --critical | Critical threshold in percent. |

</TabItem>
<TabItem value="Packet-Errors-*" label="Packet-Errors-*">

| Option                                          | Description                                                                                                                                                                                                                                 |
|:------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --memcached                                     | Memcached server to use (only one server).                                                                                                                                                                                                  |
| --redis-server                                  | Redis server to use (only one server). Syntax: address\[:port\]                                                                                                                                                                             |
| --redis-attribute                               | Set Redis Options (--redis-attribute="cnx\_timeout=5").                                                                                                                                                                                     |
| --redis-db                                      | Set Redis database index.                                                                                                                                                                                                                   |
| --failback-file                                 | Fall back on a local file if Redis connection fails.                                                                                                                                                                                        |
| --memexpiration                                 | Time to keep data in seconds (default: 86400).                                                                                                                                                                                              |
| --statefile-dir                                 | Define the cache directory (default: '/var/lib/centreon/centplugins').                                                                                                                                                                      |
| --statefile-suffix                              | Define a suffix to customize the statefile name (default: '').                                                                                                                                                                              |
| --statefile-concat-cwd                          | If used with the '--statefile-dir' option, the latter's value will be used as a sub-directory of the current working directory. Useful on Windows when the plugin is compiled, as the file system and permissions are different from Linux. |
| --statefile-format                              | Define the format used to store the cache. Available formats: 'dumper', 'storable', 'json' (default).                                                                                                                                       |
| --statefile-key                                 | Define the key to encrypt/decrypt the cache.                                                                                                                                                                                                |
| --statefile-cipher                              | Define the cipher algorithm to encrypt the cache (default: 'AES').                                                                                                                                                                          |
| --add-global                                    | Check global port statistics (by default if no --add-* option is set).                                                                                                                                                                      |
| --add-status                                    | Check interface status.                                                                                                                                                                                                                     |
| --add-duplex-status                             | Check duplex status (with --warning-status and --critical-status).                                                                                                                                                                          |
| --add-traffic                                   | Check interface traffic.                                                                                                                                                                                                                    |
| --add-errors                                    | Check interface errors.                                                                                                                                                                                                                     |
| --add-cast                                      | Check interface cast.                                                                                                                                                                                                                       |
| --add-speed                                     | Check interface speed.                                                                                                                                                                                                                      |
| --add-volume                                    | Check interface data volume between two checks (not supposed to be graphed, useful for BI reporting).                                                                                                                                       |
| --check-metrics                                 | If the expression is true, metrics are checked (default: '%\{opstatus\} eq "up"').                                                                                                                                                          |
| --warning-status                                | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{admstatus\}, %\{opstatus\}, %\{duplexstatus\}, %\{display\}                                                                            |
| --critical-status                               | Define the conditions to match for the status to be CRITICAL (default: '%\{admstatus\} eq "up" and %\{opstatus\} ne "up"'). You can use the following variables: %\{admstatus\}, %\{opstatus\}, %\{duplexstatus\}, %\{display\}             |
| --warning-total-port                            | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-port                           | Thresholds.                                                                                                                                                                                                                                 |
| --warning-total-admin-up                        | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-admin-up                       | Thresholds.                                                                                                                                                                                                                                 |
| --warning-total-admin-down                      | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-admin-down                     | Thresholds.                                                                                                                                                                                                                                 |
| --warning-total-oper-up                         | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-oper-up                        | Thresholds.                                                                                                                                                                                                                                 |
| --warning-total-oper-down                       | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-oper-down                      | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-traffic                            | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-traffic                           | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-traffic                           | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-traffic                          | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-error                              | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-error                             | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-discard                            | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-discard                           | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-error                             | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-error                            | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-discard                           | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-discard                          | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-ucast                              | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-ucast                             | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-bcast                              | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-bcast                             | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-mcast                              | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-mcast                             | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-ucast                             | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-ucast                            | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-bcast                             | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-bcast                            | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-mcast                             | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-mcast                            | Thresholds.                                                                                                                                                                                                                                 |
| --warning-speed                                 | Thresholds in b/s.                                                                                                                                                                                                                          |
| --critical-speed                                | Thresholds in b/s.                                                                                                                                                                                                                          |
| --units-traffic                                 | Units of thresholds for the traffic (default: 'percent\_delta') ('percent\_delta', 'bps', 'counter').                                                                                                                                       |
| --units-errors                                  | Units of thresholds for errors/discards (default: 'percent\_delta') ('percent\_delta', 'delta', 'deltaps', 'counter').                                                                                                                      |
| --units-cast                                    | Units of thresholds for communication types (default: 'percent\_delta') ('percent\_delta', 'percent', 'delta', 'deltaps', 'counter').                                                                                                       |
| --nagvis-perfdata                               | Display traffic perfdata to be compatible with NagVis widget.                                                                                                                                                                               |
| --interface                                     | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name.                                                                        |
| --name                                          | With this option, the interfaces will be filtered by name (given in option --interface) instead of OID index. The name matching mode supports regular expressions.                                                                          |
| --regex-id                                      | With this option, interface IDs will be filtered using the --interface parameter as a regular expression instead of a list of IDs.                                                                                                          |
| --speed                                         | Set interface speed for incoming/outgoing traffic (in Mb).                                                                                                                                                                                  |
| --speed-in                                      | Set interface speed for incoming traffic (in Mb).                                                                                                                                                                                           |
| --speed-out                                     | Set interface speed for outgoing traffic (in Mb).                                                                                                                                                                                           |
| --map-speed-dsl                                 | Get interface speed configuration for interfaces of type 'ADSL' and 'VDSL2'.  Syntax: --map-speed-dsl=interface-src-name,interface-dsl-name E.g: --map-speed-dsl=Et0.835,Et0-vdsl2                                                          |
| --force-counters64                              | Force to use 64 bits counters only. Can be used to improve performance.                                                                                                                                                                     |
| --force-counters32                              | Force to use 32-bit counters (even with SNMP versions 2c and 3). To use when 64 bits counters are buggy.                                                                                                                                    |
| --reload-cache-time                             | Time in minutes before reloading cache file (default: 180).                                                                                                                                                                                 |
| --oid-filter                                    | Define the OID to be used to filter interfaces (default: ifName) (values: ifDesc, ifAlias, ifName, IpAddr).                                                                                                                                 |
| --oid-display                                   | Define the OID that will be used to name the interfaces (default: ifName) (values: ifDesc, ifAlias, ifName, IpAddr).                                                                                                                        |
| --oid-extra-display                             | Add an OID to display.                                                                                                                                                                                                                      |
| --display-transform-src --display-transform-dst | Modify the interface name displayed by using a regular expression.  Example: adding --display-transform-src='eth' --display-transform-dst='ens'  will replace all occurrences of 'eth' with 'ens'                                           |
| --show-cache                                    | Display cache interface data.                                                                                                                                                                                                               |
| --no-cache-lock                                 | Set to disable locking when accessing cache.                                                                                                                                                                                                |

</TabItem>
<TabItem value="Ratios" label="Ratios">

| Option       | Description                                          |
|:-------------|:-----------------------------------------------------|
| --warning-*  | Warning threshold. Can be: 'dedup', 'comp', 'save'.  |
| --critical-* | Critical threshold. Can be: 'dedup', 'comp', 'save'. |

</TabItem>
<TabItem value="Swap" label="Swap">

| Option                | Description                                        |
|:----------------------|:---------------------------------------------------|
| --no-swap             | Threshold if no active swap (default: 'critical'). |
| --warning-usage       | Threshold in bytes.                                |
| --critical-usage      | Threshold in bytes.                                |
| --warning-usage-free  | Threshold in bytes.                                |
| --critical-usage-free | Threshold in bytes.                                |
| --warning-usage-prct  | Threshold in percentage.                           |
| --critical-usage-prct | Threshold in percentage.                           |

</TabItem>
<TabItem value="Traffic-*" label="Traffic-*">

| Option                                          | Description                                                                                                                                                                                                                                 |
|:------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --memcached                                     | Memcached server to use (only one server).                                                                                                                                                                                                  |
| --redis-server                                  | Redis server to use (only one server). Syntax: address\[:port\]                                                                                                                                                                             |
| --redis-attribute                               | Set Redis Options (--redis-attribute="cnx\_timeout=5").                                                                                                                                                                                     |
| --redis-db                                      | Set Redis database index.                                                                                                                                                                                                                   |
| --failback-file                                 | Fall back on a local file if Redis connection fails.                                                                                                                                                                                        |
| --memexpiration                                 | Time to keep data in seconds (default: 86400).                                                                                                                                                                                              |
| --statefile-dir                                 | Define the cache directory (default: '/var/lib/centreon/centplugins').                                                                                                                                                                      |
| --statefile-suffix                              | Define a suffix to customize the statefile name (default: '').                                                                                                                                                                              |
| --statefile-concat-cwd                          | If used with the '--statefile-dir' option, the latter's value will be used as a sub-directory of the current working directory. Useful on Windows when the plugin is compiled, as the file system and permissions are different from Linux. |
| --statefile-format                              | Define the format used to store the cache. Available formats: 'dumper', 'storable', 'json' (default).                                                                                                                                       |
| --statefile-key                                 | Define the key to encrypt/decrypt the cache.                                                                                                                                                                                                |
| --statefile-cipher                              | Define the cipher algorithm to encrypt the cache (default: 'AES').                                                                                                                                                                          |
| --add-global                                    | Check global port statistics (by default if no --add-* option is set).                                                                                                                                                                      |
| --add-status                                    | Check interface status.                                                                                                                                                                                                                     |
| --add-duplex-status                             | Check duplex status (with --warning-status and --critical-status).                                                                                                                                                                          |
| --add-traffic                                   | Check interface traffic.                                                                                                                                                                                                                    |
| --add-errors                                    | Check interface errors.                                                                                                                                                                                                                     |
| --add-cast                                      | Check interface cast.                                                                                                                                                                                                                       |
| --add-speed                                     | Check interface speed.                                                                                                                                                                                                                      |
| --add-volume                                    | Check interface data volume between two checks (not supposed to be graphed, useful for BI reporting).                                                                                                                                       |
| --check-metrics                                 | If the expression is true, metrics are checked (default: '%\{opstatus\} eq "up"').                                                                                                                                                          |
| --warning-status                                | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{admstatus\}, %\{opstatus\}, %\{duplexstatus\}, %\{display\}                                                                            |
| --critical-status                               | Define the conditions to match for the status to be CRITICAL (default: '%\{admstatus\} eq "up" and %\{opstatus\} ne "up"'). You can use the following variables: %\{admstatus\}, %\{opstatus\}, %\{duplexstatus\}, %\{display\}             |
| --warning-total-port                            | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-port                           | Thresholds.                                                                                                                                                                                                                                 |
| --warning-total-admin-up                        | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-admin-up                       | Thresholds.                                                                                                                                                                                                                                 |
| --warning-total-admin-down                      | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-admin-down                     | Thresholds.                                                                                                                                                                                                                                 |
| --warning-total-oper-up                         | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-oper-up                        | Thresholds.                                                                                                                                                                                                                                 |
| --warning-total-oper-down                       | Thresholds.                                                                                                                                                                                                                                 |
| --critical-total-oper-down                      | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-traffic                            | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-traffic                           | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-traffic                           | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-traffic                          | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-error                              | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-error                             | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-discard                            | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-discard                           | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-error                             | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-error                            | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-discard                           | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-discard                          | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-ucast                              | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-ucast                             | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-bcast                              | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-bcast                             | Thresholds.                                                                                                                                                                                                                                 |
| --warning-in-mcast                              | Thresholds.                                                                                                                                                                                                                                 |
| --critical-in-mcast                             | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-ucast                             | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-ucast                            | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-bcast                             | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-bcast                            | Thresholds.                                                                                                                                                                                                                                 |
| --warning-out-mcast                             | Thresholds.                                                                                                                                                                                                                                 |
| --critical-out-mcast                            | Thresholds.                                                                                                                                                                                                                                 |
| --warning-speed                                 | Thresholds in b/s.                                                                                                                                                                                                                          |
| --critical-speed                                | Thresholds in b/s.                                                                                                                                                                                                                          |
| --units-traffic                                 | Units of thresholds for the traffic (default: 'percent\_delta') ('percent\_delta', 'bps', 'counter').                                                                                                                                       |
| --units-errors                                  | Units of thresholds for errors/discards (default: 'percent\_delta') ('percent\_delta', 'delta', 'deltaps', 'counter').                                                                                                                      |
| --units-cast                                    | Units of thresholds for communication types (default: 'percent\_delta') ('percent\_delta', 'percent', 'delta', 'deltaps', 'counter').                                                                                                       |
| --nagvis-perfdata                               | Display traffic perfdata to be compatible with NagVis widget.                                                                                                                                                                               |
| --interface                                     | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name.                                                                        |
| --name                                          | With this option, the interfaces will be filtered by name (given in option --interface) instead of OID index. The name matching mode supports regular expressions.                                                                          |
| --regex-id                                      | With this option, interface IDs will be filtered using the --interface parameter as a regular expression instead of a list of IDs.                                                                                                          |
| --speed                                         | Set interface speed for incoming/outgoing traffic (in Mb).                                                                                                                                                                                  |
| --speed-in                                      | Set interface speed for incoming traffic (in Mb).                                                                                                                                                                                           |
| --speed-out                                     | Set interface speed for outgoing traffic (in Mb).                                                                                                                                                                                           |
| --map-speed-dsl                                 | Get interface speed configuration for interfaces of type 'ADSL' and 'VDSL2'.  Syntax: --map-speed-dsl=interface-src-name,interface-dsl-name E.g: --map-speed-dsl=Et0.835,Et0-vdsl2                                                          |
| --force-counters64                              | Force to use 64 bits counters only. Can be used to improve performance.                                                                                                                                                                     |
| --force-counters32                              | Force to use 32-bit counters (even with SNMP versions 2c and 3). To use when 64 bits counters are buggy.                                                                                                                                    |
| --reload-cache-time                             | Time in minutes before reloading cache file (default: 180).                                                                                                                                                                                 |
| --oid-filter                                    | Define the OID to be used to filter interfaces (default: ifName) (values: ifDesc, ifAlias, ifName, IpAddr).                                                                                                                                 |
| --oid-display                                   | Define the OID that will be used to name the interfaces (default: ifName) (values: ifDesc, ifAlias, ifName, IpAddr).                                                                                                                        |
| --oid-extra-display                             | Add an OID to display.                                                                                                                                                                                                                      |
| --display-transform-src --display-transform-dst | Modify the interface name displayed by using a regular expression.  Example: adding --display-transform-src='eth' --display-transform-dst='ens'  will replace all occurrences of 'eth' with 'ens'                                           |
| --show-cache                                    | Display cache interface data.                                                                                                                                                                                                               |
| --no-cache-lock                                 | Set to disable locking when accessing cache.                                                                                                                                                                                                |

</TabItem>
</Tabs>

Pour un mode, la liste de toutes les options disponibles et leur signification peut être
affichée en ajoutant le paramètre `--help` à la commande :

```bash
/usr/lib/centreon/plugins/centreon_panzura.pl \
	--plugin=storage::panzura::snmp::plugin \
	--mode=interfaces \
	--help
```

## Historique des modifications

- [26.11](../releases/release-notes.md#2026-11) - Enhancement: Added native SNMP v3 host macros. Added the `auto` value to the `--space-reservation` option of the **disk-usage** mode, to compute the real reserved space of each partition. Based on community contribution [PR 6352](https://github.com/centreon/centreon-plugins/pull/6352).
- [26.11](../releases/release-notes.md#2026-11) - Bug fix: Fixed the `--snmp-tls-trust-cert` option, which was silently ignored: SNMPv3 over TLS/DTLS checks relying on a trusted CA failed with `unable to get local issuer certificate`.
- [25.11](../releases/release-notes.md#2025-11) - Bug fix: Fixed **Disk-Usage-Cloud-Global** command.
- [25.01](../releases/release-notes.md#2025-01) - Bug fix: Removed unrelated service templates.
