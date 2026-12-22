---
id: network-stormshield-snmp
title: Stormshield SNMP
description: "Supervisez les pare-feux Stormshield via SNMP : CPU, mémoire, disque, charge, matériel, QoS, VPN et trafic des interfaces."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Dépendances du connecteur de supervision

Les connecteurs de supervision suivants sont automatiquement installés lors de l'installation du connecteur **Stormshield SNMP** 
depuis la page **Configuration > Connecteurs > Connecteurs de supervision** :
* [Base Pack](./base-generic.md)

## Contenu du pack

### Modèles

Le connecteur de supervision **Stormshield SNMP** apporte un modèle d'hôte :

* **Net-Stormshield-SNMP-custom**

Le connecteur apporte les modèles de service suivants
(classés selon le modèle d'hôte auquel ils sont rattachés) :

<Tabs groupId="sync" queryString>
<TabItem value="Net-Stormshield-SNMP-custom" label="Net-Stormshield-SNMP-custom">

| Alias           | Modèle de service                           | Description                                                                                                                                                                        |
|:----------------|:--------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Auto-Update     | Net-Stormshield-Auto-Update-SNMP-custom     | Contrôle l'état des mises à jour automatiques et web services. Vérifie si les mises à jour sont en état failed, broken ou partially failed, et remonte leurs statuts             |
| Connections     | Net-Stormshield-Connections-SNMP-custom     | Contrôle le nombre de connexions TCP/UDP                                                                                                                                           |
| Cpu-Detailed    | Net-Stormshield-Cpu-Detailed-SNMP-custom    | Contrôle du taux d'utilisation détaillé CPU de la machine. Ce contrôle pourra remonter la moyenne du taux d'utilisation des CPU ainsi que le taux par CPU pour les CPU multi-coeur |
| Disk-Global     | Net-Stormshield-Disk-Global-SNMP-custom     | Contrôle du taux d'espace libre disponible des disques. Pour chaque contrôle apparaîtra le point de montage des disques                                                      |
| Ha-cluster      | Net-Stormshield-Ha-Cluster-SNMP-custom      | Contrôle le statut global du cluster haute disponibilité                                                                                                                              |
| Hardware        | Net-Stormshield-Hardware-SNMP-custom        | Contrôle le matériel                                                                                                                                                               |
| Health          | Net-Stormshield-Health-SNMP-custom          | Contrôle l'état de santé                                                                                                                                                           |
| Licenses        | Net-Stormshield-Licenses-SNMP-custom        | Contrôle la licence Stormshield et sa date d'expiration. Supporte les clusters hautement disponibles en détectant les nœuds présents dans le cluster                                |
| Load            | Net-Stormshield-Load-SNMP-custom            | Contrôle de la charge serveur                                                                                                                                                      |
| Memory          | Net-Stormshield-Memory-SNMP-custom          | Contrôle du taux d'utilisation de la mémoire vive (RAM)                                                                                                                            |
| Memory-Detailed | Net-Stormshield-Memory-Detailed-SNMP-custom | Contrôle du taux d'utilisation détaillé de la mémoire                                                                                                                              |
| Swap            | Net-Stormshield-Swap-SNMP-custom            | Contrôle du taux d'utilisation de la mémoire virtuelle (SWAP)                                                                                                                      |
| Uptime          | Net-Stormshield-Uptime-SNMP-custom          | Contrôle le temps depuis le dernier redémarrage et affiche des informations générales sur le matériel (nom système, modèle, version, serial number, date)                            |

> Les services listés ci-dessus sont créés automatiquement lorsque le modèle d'hôte **Net-Stormshield-SNMP-custom** est utilisé.

</TabItem>
<TabItem value="Non rattachés à un modèle d'hôte" label="Non rattachés à un modèle d'hôte">

| Alias                 | Modèle de service                                 | Description                                                                                                                                                                  | Découverte |
|:----------------------|:--------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:----------:|
| Cpu                   | Net-Stormshield-Cpu-SNMP-custom                   | Contrôle du taux d'utilisation du CPU de la machine. Ce contrôle pourra remonter la moyenne du taux d'utilisation des CPU ainsi que le taux par CPU pour les CPU multi-coeur |            |
| Ha-Status             | Net-Stormshield-Ha-Status-SNMP-custom             | Contrôle le statut de la HA                                                                                                                                                  |            |
| Network-Stats-Global  | Net-Stormshield-Network-Stats-Global-SNMP-custom  | Contrôle les statistiques réseau spécifiques à Stormshield                                                                                                                   | X          |
| Qos                   | Net-Stormshield-Qos-SNMP-custom                   | Contrôle l'utilisation QoS                                                                                                                                                   |            |
| Router-Objects-Global | Net-Stormshield-Router-Objects-Global-SNMP-custom | Contrôle les objets "routeurs" configurés sur la passerelle                                                                                                                  | X          |
| Traffic-Generic-Id    | Net-Stormshield-Traffic-Generic-Id-SNMP-custom    | Contrôle le trafic réseau d'une interface réseau                                                                                                                             |            |
| Traffic-Generic-Name  | Net-Stormshield-Traffic-Generic-Name-SNMP-custom  | Contrôle le trafic réseau d'une interface réseau                                                                                                                             |            |
| Traffic-Global        | Net-Stormshield-Traffic-Global-SNMP-custom        | Contrôle le trafic réseau de plusieurs interfaces réseau                                                                                                                     | X          |
| Vpn-Status            | Net-Stormshield-Vpn-Status-SNMP-custom            | Contrôle l'état des VPNs                                                                                                                                                     |            |

> Les services listés ci-dessus ne sont pas créés automatiquement lorsqu'un modèle d'hôte est appliqué. Pour les utiliser, [créez un service manuellement](/docs/monitoring/basic-objects/services) et appliquez le modèle de service souhaité.

> Si la case **Découverte** est cochée, cela signifie qu'une règle de découverte de service existe pour ce service.

</TabItem>
</Tabs>

### Règles de découverte

#### Découverte d'hôtes

| Nom de la règle | Description                                                                                                                                                                                                                                  |
|:----------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| SNMP Agents     | Découvre les ressources via un scan réseau SNMP. Installez le connecteur [Generic SNMP](./applications-protocol-snmp.md) pour obtenir la règle de découverte et créez un modificateur pour le modèle d'hôte **Net-Stormshield-SNMP-custom**. |

Rendez-vous sur la [documentation dédiée](/docs/monitoring/discovery/hosts-discovery) pour en savoir plus sur la découverte automatique d'hôtes.

#### Découverte de services

| Nom de la règle                         | Description                                                                                       |
|:----------------------------------------|:--------------------------------------------------------------------------------------------------|
| Net-Stormshield-SNMP-Network-Stats-Name | Découvre les interfaces réseau en utilisant leur nom et supervise leur statut et leur utilisation |
| Net-Stormshield-SNMP-Router-Object-Name | Découvre les routeurs et supervise leur statut et leur utilisation |
| Net-Stormshield-SNMP-Traffic-Name       | Découvre les interfaces réseau en utilisant leur nom et supervise leur statut et leur utilisation au travers de métriques exclusivement disponibles via les OIDs Stormshield |

Rendez-vous sur la [documentation dédiée](/docs/monitoring/discovery/services-discovery)
pour en savoir plus sur la découverte automatique de services et sa [planification](/docs/monitoring/discovery/services-discovery/#règles-de-découverte).

### Métriques & statuts collectés

Voici le tableau des services pour ce connecteur, détaillant les métriques et statuts rattachés à chaque service.

<Tabs groupId="sync" queryString>
<TabItem value="Auto-Update" label="Auto-Update">

| Nom    | Unité |
|:-------|:------|
| status | N/A   |

> Pour obtenir ce nouveau format de métrique, incluez la valeur **--use-new-perfdata** dans la macro de service **EXTRAOPTIONS**.

</TabItem>
<TabItem value="Connections" label="Connections">

| Nom                   | Unité |
|:----------------------|:------|
| connections.udp.count | count |
| connections.tcp.count | count |
| alarms.major.count    | count |
| alarms.minor.count    | count |

</TabItem>
<TabItem value="Cpu" label="Cpu">

| Nom                                        | Unité |
|:-------------------------------------------|:------|
| cpu.utilization.percentage                 | %     |
| *cpu_core*#core.cpu.utilization.percentage | %     |

> Pour obtenir ce nouveau format de métrique, incluez la valeur **--use-new-perfdata** dans la macro de service **EXTRAOPTIONS**.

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
<TabItem value="Disk-Global" label="Disk-Global">

| Nom                                   | Unité |
|:--------------------------------------|:------|
| storage.partitions.count              | count |
| *disk_name*#storage.space.usage.bytes | B     |
| *disk_name*#storage.access.count      | count |

> Pour obtenir ce nouveau format de métrique, incluez la valeur **--use-new-perfdata** dans la macro de service **EXTRAOPTIONS**.

</TabItem>
<TabItem value="Ha-Status" label="Ha-Status">

| Nom                               | Unité |
|:----------------------------------|:------|
| ha.dead_nodes.count               | count |
| state                             | N/A   |
| *nodes*#ha.node.health.percentage | %     |

</TabItem>
<TabItem value="Ha-cluster" label="Ha-cluster">

| Nom                       | Unité |
|:--------------------------|:------|
| ha.dead_nodes.count       | count |
| ha.faulty_links.count     | count |
| ha.active_firewalls.count | count |
| sync-status               | N/A   |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Nom                        | Unité |
|:---------------------------|:------|
| hardware.temperature.count | count |
| temperature status         | N/A   |
| hardware.fan.count         | count |
| fan status                 | N/A   |
| hardware.psu.count         | count |
| psu status                 | N/A   |
| hardware.disk.count        | count |
| disk status                | N/A   |

</TabItem>
<TabItem value="Health" label="Health">

| Nom            | Unité |
|:---------------|:------|
| service-status | N/A   |

</TabItem>
<TabItem value="Licenses" label="Licenses">

| Nom                     | Unité |
|:------------------------|:------|
| license.expiration.days | d     |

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

| Nom                 | Unité |
|:--------------------|:------|
| memory.cached.bytes | B     |
| memory.usage.bytes  | B     |
| swap.usage.bytes    | B     |

</TabItem>
<TabItem value="Memory-Detailed" label="Memory-Detailed">

| Nom                              | Unité |
|:---------------------------------|:------|
| memory.protected_host.percentage | %     |
| memory.fragmented.percentage     | %     |
| memory.connections.percentage    | %     |
| memory.icmp.percentage           | %     |
| memory.data_tracking.percentage  | %     |
| memory.dynamic.percentage        | %     |
| memory.ether_state.percentage    | %     |
| memory.socket.percentage         | %     |
| memory.user.percentage           | %     |

</TabItem>
<TabItem value="Network-Stats-Global" label="Network-Stats-Global">

| Nom                                                  | Unité |
|:-----------------------------------------------------|:------|
| textual-info                                         | N/A   |
| *interfaces*#interface.throughput.in.bytespersecond  | B/s   |
| *interfaces*#interface.throughput.out.bytespersecond | B/s   |
| *interfaces*#interface.connections.tcp.count         | count |
| *interfaces*#interface.connections.udp.count         | count |
| *interfaces*#interface.traffic.tcp.in.bytes          | B     |
| *interfaces*#interface.traffic.tcp.out.bytes         | B     |
| *interfaces*#interface.traffic.udp.in.bytes          | B     |
| *interfaces*#interface.traffic.udp.out.bytes         | B     |
| *interfaces*#interface.packets.accepted.count        | count |
| *interfaces*#interface.packets.blocked.count         | count |

</TabItem>
<TabItem value="Qos" label="Qos">

| Nom                                      | Unité |
|:-----------------------------------------|:------|
| *qos*#qos.traffic.in.bitspersecond       | b/s   |
| *qos*#qos.traffic.in.percentage          | %     |
| *qos*#qos.traffic.in.peak.bitspersecond  | b/s   |
| *qos*#qos.traffic.out.bitspersecond      | b/s   |
| *qos*#qos.traffic.out.percentage         | %     |
| *qos*#qos.traffic.out.peak.bitspersecond | b/s   |

</TabItem>
<TabItem value="Router-Objects-Global" label="Router-Objects-Global">

| Nom                                           | Unité |
|:----------------------------------------------|:------|
| router-status                                 | N/A   |
| *router*#router.gateway.packetloss.percentage | %     |
| *router*#router.gateway.latency.milliseconds  | ms    |
| *router*#router.gateway.jitter.milliseconds   | ms    |
| *router*#router.gateway.principal.down.count  | count |
| *router*#router.gateway.backup.down.count     | count |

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
<TabItem value="Uptime" label="Uptime">

| Nom                   | Unité |
|:----------------------|:------|
| system.uptime.seconds | s     |

</TabItem>
<TabItem value="Vpn-Status" label="Vpn-Status">

| Nom                                 | Unité |
|:------------------------------------|:------|
| vpn.detected.count                  | count |
| status                              | N/A   |
| *vpn*#vpn.traffic.bitspersecond     | b/s   |
| *vpn*#vpn.traffic.in.bitspersecond  | b/s   |
| *vpn*#vpn.traffic.out.bitspersecond | b/s   |

</TabItem>
</Tabs>

## Prérequis

### Configuration SNMP

L'agent SNMP doit être activé et configuré sur l'équipement. 
Veuillez vous référer à la documentation officielle. 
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
dnf install centreon-pack-network-stormshield-snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-network-stormshield-snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```bash
dnf install centreon-pack-network-stormshield-snmp
```

</TabItem>
<TabItem value="Debian 11, 12 & 13" label="Debian 11, 12 & 13">

```bash
apt install centreon-pack-network-stormshield-snmp
```

</TabItem>
</Tabs>

2. Quel que soit le type de la licence (*online* ou *offline*), installez le connecteur **Stormshield SNMP**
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
dnf install centreon-plugin-Network-Stormshield-Snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-Network-Stormshield-Snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```bash
dnf install centreon-plugin-Network-Stormshield-Snmp
```

</TabItem>
<TabItem value="Debian 11, 12 & 13" label="Debian 11, 12 & 13">

```bash
apt install centreon-plugin-network-stormshield-snmp
```

</TabItem>
</Tabs>

## Utiliser le connecteur de supervision

### Utiliser un modèle d'hôte issu du connecteur

1. Ajoutez un hôte à Centreon depuis la page **Configuration > Hôtes**.
2. Complétez les champs **Nom**, **Alias** & **IP Address/DNS** correspondant à votre ressource.
3. Appliquez le modèle d'hôte **Net-Stormshield-SNMP-custom**.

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
<TabItem value="Auto-Update" label="Auto-Update">

| Macro          | Description                                                                                                                                       | Valeur par défaut                   | Obligatoire |
|:---------------|:--------------------------------------------------------------------------------------------------------------------------------------------------|:------------------------------------|:-----------:|
| UNKNOWNSTATUS  | Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\}       |                                     |             |
| WARNINGSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\}       | %\{state\} =~ /Partially Failed/i   |             |
| CRITICALSTATUS | Define the conditions to match for the status to be CRITICAL$/i`). You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\} | %\{state\} =~ /^(Failed\|Broken)$/i |             |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).  | --verbose                           |             |

</TabItem>
<TabItem value="Connections" label="Connections">

| Macro         | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:--------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNINGMAJOR  | Warning threshold for Major Alarms                                                                                                               |                   |             |
| CRITICALMAJOR | Critical threshold for Major Alarms                                                                                                              |                   |             |
| WARNINGMINOR  | Warning threshold for Minor Alarms                                                                                                               |                   |             |
| CRITICALMINOR | Critical threshold for Minor Alarms                                                                                                              |                   |             |
| WARNINGTCP    | Warning threshold for TCP connections                                                                                                            |                   |             |
| CRITICALTCP   | Critical threshold for TCP connections                                                                                                           |                   |             |
| WARNINGUDP    | Warning threshold for UDP connections                                                                                                            |                   |             |
| CRITICALUDP   | Critical threshold for UDP connections                                                                                                           |                   |             |
| EXTRAOPTIONS  | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Cpu" label="Cpu">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING      | Warning threshold average CPU utilization                                                                                                        | 80                |             |
| CRITICAL     | Critical threshold average CPU utilization                                                                                                       | 90                |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Cpu-Detailed" label="Cpu-Detailed">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNINGIDLE  | Threshold in percentage                                                                                                                          | 20:               |             |
| CRITICALIDLE | Threshold in percentage                                                                                                                          | 10:               |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose         |             |

</TabItem>
<TabItem value="Disk-Global" label="Disk-Global">

| Macro        | Description                                                                                                                                                                                     | Valeur par défaut | Obligatoire |
|:-------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| FILTER       | Set the storage (number expected) example: 1, 2,... (empty means 'check all storage')                                                                                                           | .*                |             |
| TRANSFORMSRC | Modify the storage name displayed by using a regular expression.  Example: adding --display-transform-src='dev' --display-transform-dst='run'  will replace all occurrences of 'dev' with 'run' |                   |             |
| TRANSFORMDST | Modify the storage name displayed by using a regular expression.  Example: adding --display-transform-src='dev' --display-transform-dst='run'  will replace all occurrences of 'dev' with 'run' |                   |             |
| WARNING      | Warning threshold                                                                                                                                                                               | 80                |             |
| CRITICAL     | Critical threshold                                                                                                                                                                              | 90                |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                | --verbose         |             |

</TabItem>
<TabItem value="Ha-Status" label="Ha-Status">

| Macro             | Description                                                                                                                                      | Valeur par défaut        | Obligatoire |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------|:-----------:|
| WARNINGDEADNODES  | Warning threshold on dead nodes (absolute unless --percent is used)                                                                              |                          |             |
| CRITICALDEADNODES | Critical threshold on dead nodes (absolute unless --percent is used)                                                                             |                          |             |
| WARNINGHEALTH     | Warning threshold on health level (example: --warning 90:)                                                                                       |                          |             |
| CRITICALHEALTH    | Critical threshold on health level (example --critical 80:)                                                                                      |                          |             |
| WARNINGSTATE      | Set warning threshold for state. You can use the following variables: %\{state\}, %\{role\}                                                      |                          |             |
| CRITICALSTATE     | Set critical threshold for state.. You can use the following variables: %\{state\}, %\{role\}                                                    | %\{state\} =~ /offline/i |             |
| EXTRAOPTIONS      | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose                |             |

</TabItem>
<TabItem value="Ha-cluster" label="Ha-cluster">

| Macro                      | Description                                                                                                                                      | Valeur par défaut            | Obligatoire |
|:---------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:-----------------------------|:-----------:|
| CRITICAL\_ACTIVE\_FIREWALL | Threshold. Default: `1:1` since there must be only one active firewall per cluster                                                               | 1:1                          |             |
| WARNING\_ACTIVE\_FIREWALL  | Threshold                                                                                                                                        |                              |             |
| WARNING\_DEAD\_NODES       | Threshold in percentage of the total number of nodes. Default: 50                                                                                | 50                           |             |
| CRITICAL\_DEAD\_NODES      | Threshold in percentage of the total number of nodes. Default: 100                                                                               | 100                          |             |
| WARNING\_FAULTY\_LINKS     | Threshold in percentage of the total number of links. Default: 50                                                                                | 50                           |             |
| CRITICAL\_FAULTY\_LINKS    | Threshold in percentage of the total number of links. Default: 100                                                                               | 100                          |             |
| WARNING\_SYNC\_STATUS      | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{sync\_status\}                              | %\{sync\_status\} eq "False" |             |
| CRITICAL\_SYNC\_STATUS     | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{sync\_status\}                             |                              |             |
| EXTRA\_OPTIONS             | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose                    |             |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| COMPONENT    | Which component to check. Can be: 'disk', 'fan', 'psu', 'temperature'                                                                            | .*                |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose         |             |

</TabItem>
<TabItem value="Health" label="Health">

| Macro                 | Description                                                                                                                                      | Valeur par défaut       | Obligatoire |
|:----------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------------|:-----------:|
| UNKNOWNSERVICESTATUS  | Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{health\}, %\{service\}                      |                         |             |
| WARNINGSERVICESTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{health\}, %\{service\}                      | %\{health\} =~ /minor/i |             |
| CRITICALSERVICESTATUS | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{health\}, %\{service\}                     | %\{health\} =~ /major/i |             |
| EXTRAOPTIONS          | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose               |             |

</TabItem>
<TabItem value="Licenses" label="Licenses">

| Macro                   | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING\_EXPIRES\_DAYS  | Threshold in days                                                                                                                                | 60:               |             |
| CRITICAL\_EXPIRES\_DAYS | Threshold in days                                                                                                                                | 0:                |             |
| EXTRA\_OPTIONS          | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose         |             |

</TabItem>
<TabItem value="Load" label="Load">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING      | Warning threshold (1min,5min,15min)                                                                                                              | 4,3,2             |             |
| CRITICAL     | Critical threshold (1min,5min,15min)                                                                                                             | 6,5,4             |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Memory" label="Memory">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING      | Warning threshold in percent                                                                                                                     | 80                |             |
| CRITICAL     | Critical threshold in percent                                                                                                                    | 90                |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Memory-Detailed" label="Memory-Detailed">

| Macro              | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNINGCONN        | Threshold                                                                                                                                        |                   |             |
| CRITICALCONN       | Threshold                                                                                                                                        |                   |             |
| WARNINGDTRACK      | Threshold                                                                                                                                        |                   |             |
| CRITICALDTRACK     | Threshold                                                                                                                                        |                   |             |
| WARNINGDYN         | Threshold                                                                                                                                        |                   |             |
| CRITICALDYN        | Threshold                                                                                                                                        |                   |             |
| WARNINGETHERSTATE  | Threshold                                                                                                                                        |                   |             |
| CRITICALETHERSTATE | Threshold                                                                                                                                        |                   |             |
| WARNINGFRAG        | Threshold                                                                                                                                        |                   |             |
| CRITICALFRAG       | Threshold                                                                                                                                        |                   |             |
| WARNINGHOST        | Threshold                                                                                                                                        |                   |             |
| CRITICALHOST       | Threshold                                                                                                                                        |                   |             |
| WARNINGICMP        | Threshold                                                                                                                                        |                   |             |
| CRITICALICMP       | Threshold                                                                                                                                        |                   |             |
| WARNINGTOTAL       | Deprecated, not used anymore: each memory pool is independent and ranges from 0 to 100%, so their sum is meaningless                             |                   |             |
| CRITICALTOTAL      | Deprecated, not used anymore (see `--warning-total`)                                                                                             |                   |             |
| EXTRAOPTIONS       | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Network-Stats-Global" label="Network-Stats-Global">

| Macro                       | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:----------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| INCLUDE\_NAME               | Filter interfaces by name (can be a regexp)                                                                                                      |                   |             |
| EXCLUDE\_NAME               | Exclude interfaces by name (can be a regexp)                                                                                                     | ^mgmt             |             |
| WARNING\_CURRENT\_TCP       | Set the warning threshold for current TCP connections                                                                                            |                   |             |
| CRITICAL\_CURRENT\_TCP      | Set the critical threshold for current TCP connections                                                                                           |                   |             |
| WARNING\_CURRENT\_UDP       | Set the warning threshold for current UDP connections                                                                                            |                   |             |
| CRITICAL\_CURRENT\_UDP      | Set the critical threshold for current UDP connections                                                                                           |                   |             |
| WARNING\_PACKETS\_ACCEPTED  | Set the warning threshold for packets accepted                                                                                                   |                   |             |
| CRITICAL\_PACKETS\_ACCEPTED | Set the critical threshold for packets accepted                                                                                                  |                   |             |
| WARNING\_PACKETS\_BLOCKED   | Set the warning threshold for packets blocked                                                                                                    |                   |             |
| CRITICAL\_PACKETS\_BLOCKED  | Set the critical threshold for packets blocked                                                                                                   |                   |             |
| WARNING\_TCP\_IN            | Set the warning threshold for TCP in traffic (bytes)                                                                                             |                   |             |
| CRITICAL\_TCP\_IN           | Set the critical threshold for TCP in traffic (bytes)                                                                                            |                   |             |
| WARNING\_TCP\_OUT           | Set the warning threshold for TCP out traffic (bytes)                                                                                            |                   |             |
| CRITICAL\_TCP\_OUT          | Set the critical threshold for TCP out traffic (bytes)                                                                                           |                   |             |
| WARNING\_THROUGHPUT\_IN     | Set the warning threshold for throughput in (bytes per second)                                                                                   |                   |             |
| CRITICAL\_THROUGHPUT\_IN    | Set the critical threshold for throughput in (bytes per second)                                                                                  |                   |             |
| WARNING\_THROUGHPUT\_OUT    | Set the warning threshold for throughput out (bytes per second)                                                                                  |                   |             |
| CRITICAL\_THROUGHPUT\_OUT   | Set the critical threshold for throughput out (bytes per second)                                                                                 |                   |             |
| WARNING\_UDP\_IN            | Set the warning threshold for UDP in traffic (bytes)                                                                                             |                   |             |
| CRITICAL\_UDP\_IN           | Set the critical threshold for UDP in traffic (bytes)                                                                                            |                   |             |
| WARNING\_UDP\_OUT           | Set the warning threshold for UDP out traffic (bytes)                                                                                            |                   |             |
| CRITICAL\_UDP\_OUT          | Set the critical threshold for UDP out traffic (bytes)                                                                                           |                   |             |
| EXTRA\_OPTIONS              | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Qos" label="Qos">

| Macro                  | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-----------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| FILTERNAME             |                                                                                                                                                  |                   |             |
| SPEEDIN                | Set interface speed for incoming traffic (in Mb)                                                                                                 |                   |             |
| SPEEDOUT               | Set interface speed for outgoing traffic (in Mb)                                                                                                 |                   |             |
| WARNINGTRAFFICIN       | Threshold in b/s                                                                                                                                 |                   |             |
| CRITICALTRAFFICIN      | Threshold in b/s                                                                                                                                 |                   |             |
| WARNINGTRAFFICINPEAK   | Threshold in b/s                                                                                                                                 |                   |             |
| CRITICALTRAFFICINPEAK  | Threshold in b/s                                                                                                                                 |                   |             |
| WARNINGTRAFFICINPRCT   | Threshold in percentage of the incoming speed                                                                                                    |                   |             |
| CRITICALTRAFFICINPRCT  | Threshold in percentage of the incoming speed                                                                                                    |                   |             |
| WARNINGTRAFFICOUT      | Threshold in b/s                                                                                                                                 |                   |             |
| CRITICALTRAFFICOUT     | Threshold in b/s                                                                                                                                 |                   |             |
| WARNINGTRAFFICOUTPEAK  | Threshold in b/s                                                                                                                                 |                   |             |
| CRITICALTRAFFICOUTPEAK | Threshold in b/s                                                                                                                                 |                   |             |
| WARNINGTRAFFICOUTPRCT  | Threshold in percentage of the outgoing speed                                                                                                    |                   |             |
| CRITICALTRAFFICOUTPRCT | Threshold in percentage of the outgoing speed                                                                                                    |                   |             |
| EXTRAOPTIONS           | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose         |             |

</TabItem>
<TabItem value="Router-Objects-Global" label="Router-Objects-Global">

| Macro                      | Description                                                                                                                                                                                                                                   | Valeur par défaut | Obligatoire |
|:---------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| INCLUDE\_NAME              | Filter router objects by name (can be a regexp)                                                                                                                                                                                               |                   |             |
| EXCLUDE\_NAME              | Exclude router objects by name (can be a regexp)                                                                                                                                                                                              |                   |             |
| WARNING\_BACKUP\_COUNT     | Warning threshold on the number of Backup gateways currently DOWN for the router                                                                                                                                                              |                   |             |
| CRITICAL\_BACKUP\_COUNT    | Critical threshold on the number of Backup gateways currently DOWN for the router                                                                                                                                                             |                   |             |
| WARNING\_JITTER            | Warning threshold on jitter (in milliseconds), applied to `snsRouteJitter` for each gateway of the router                                                                                                                                     |                   |             |
| CRITICAL\_JITTER           | Critical threshold on jitter (in milliseconds), applied to `snsRouteJitter` for each gateway of the router                                                                                                                                    |                   |             |
| WARNING\_LATENCY           | Warning threshold on latency (in milliseconds), applied to `snsRouteLatency` for each gateway of the router. Gateways with a latency of 0 (unreachable) are excluded from this check, since they are already covered by the down logic above  |                   |             |
| CRITICAL\_LATENCY          | Critical threshold on latency (in milliseconds), applied to `snsRouteLatency` for each gateway of the router. Gateways with a latency of 0 (unreachable) are excluded from this check, since they are already covered by the down logic above |                   |             |
| WARNING\_PACKET\_LOSS      | Warning threshold on packet loss (in percent), applied to `snsRoutePacketLossPrctRaw` / `snsRoutePacketLossPrctOld` for each gateway of the router                                                                                            |                   |             |
| CRITICAL\_PACKET\_LOSS     | Critical threshold on packet loss (in percent), applied to `snsRoutePacketLossPrctRaw` / `snsRoutePacketLossPrctOld` for each gateway of the router                                                                                           |                   |             |
| WARNING\_PRINCIPAL\_COUNT  | Warning threshold on the number of Principal gateways currently DOWN for the router                                                                                                                                                           |                   |             |
| CRITICAL\_PRINCIPAL\_COUNT | Critical threshold on the number of Principal gateways currently DOWN for the router                                                                                                                                                          |                   |             |
| EXTRA\_OPTIONS             | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                                              |                   |             |

</TabItem>
<TabItem value="Swap" label="Swap">

| Macro        | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING      | Threshold in percentage                                                                                                                          | 10                |             |
| CRITICAL     | Threshold in percentage                                                                                                                          | 30                |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Traffic-Generic-Id" label="Traffic-Generic-Id">

| Macro        | Description                                                                                                                                                         | Valeur par défaut | Obligatoire |
|:-------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| INTERFACEID  | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name |                   |             |
| WARNINGIN    | Thresholds                                                                                                                                                          | 80                |             |
| CRITICALIN   | Thresholds                                                                                                                                                          | 90                |             |
| WARNINGOUT   | Thresholds                                                                                                                                                          | 80                |             |
| CRITICALOUT  | Thresholds                                                                                                                                                          | 90                |             |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                    |                   |             |

</TabItem>
<TabItem value="Traffic-Generic-Name" label="Traffic-Generic-Name">

| Macro         | Description                                                                                                                                                         | Valeur par défaut | Obligatoire |
|:--------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| INTERFACENAME | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name |                   |             |
| WARNINGIN     | Thresholds                                                                                                                                                          | 80                |             |
| CRITICALIN    | Thresholds                                                                                                                                                          | 90                |             |
| WARNINGOUT    | Thresholds                                                                                                                                                          | 80                |             |
| CRITICALOUT   | Thresholds                                                                                                                                                          | 90                |             |
| EXTRAOPTIONS  | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                    |                   |             |

</TabItem>
<TabItem value="Traffic-Global" label="Traffic-Global">

| Macro          | Description                                                                                                                                                         | Valeur par défaut                                | Obligatoire |
|:---------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------------------------------|:-----------:|
| FILTER         | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name | .*                                               |             |
| WARNINGIN      | Thresholds                                                                                                                                                          | 80                                               |             |
| CRITICALIN     | Thresholds                                                                                                                                                          | 90                                               |             |
| WARNINGOUT     | Thresholds                                                                                                                                                          | 80                                               |             |
| CRITICALOUT    | Thresholds                                                                                                                                                          | 90                                               |             |
| CRITICALSTATUS | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{admstatus\}, %\{opstatus\}, %\{duplexstatus\}, %\{display\}   | %\{admstatus\} eq "up" and %\{opstatus\} ne "up" |             |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                    | --verbose                                        |             |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Macro            | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-----------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING\_UPTIME  | Threshold (in seconds)                                                                                                                           |                   |             |
| CRITICAL\_UPTIME | Threshold (in seconds)                                                                                                                           |                   |             |
| EXTRA\_OPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose         |             |

</TabItem>
<TabItem value="Vpn-Status" label="Vpn-Status">

| Macro               | Description                                                                                                                                      | Valeur par défaut    | Obligatoire |
|:--------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------|:-----------:|
| FILTERID            |                                                                                                                                                  |                      |             |
| FILTERSRCIP         |                                                                                                                                                  |                      |             |
| FILTERDSTIP         |                                                                                                                                                  |                      |             |
| WARNINGSTATUS       | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{state\}, %\{ipSrc\}, %\{ipDst\}             | %\{state\} eq "dead" |             |
| CRITICALSTATUS      | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{state\}, %\{ipSrc\}, %\{ipDst\}            |                      |             |
| WARNINGTRAFFIC      | Threshold in b/s (firmware older than 4.2.1)                                                                                                     |                      |             |
| CRITICALTRAFFIC     | Threshold in b/s (firmware older than 4.2.1)                                                                                                     |                      |             |
| WARNINGTRAFFICIN    | Threshold in b/s                                                                                                                                 |                      |             |
| CRITICALTRAFFICIN   | Threshold in b/s                                                                                                                                 |                      |             |
| WARNINGTRAFFICOUT   | Threshold in b/s                                                                                                                                 |                      |             |
| CRITICALTRAFFICOUT  | Threshold in b/s                                                                                                                                 |                      |             |
| WARNINGVPNDETECTED  | Threshold on the number of detected VPN                                                                                                          |                      |             |
| CRITICALVPNDETECTED | Threshold on the number of detected VPN                                                                                                          |                      |             |
| EXTRAOPTIONS        | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose            |             |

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
/usr/lib/centreon/plugins/centreon_stormshield_snmp.pl \
	--plugin=network::stormshield::snmp::plugin \
	--mode=vpn-status \
	--hostname='10.0.0.1' \
	--snmp-version='2c' \
	--snmp-community='my-snmp-community' \
	--snmp-username='username' \
	--authpassphrase='' \
	--authprotocol='' \
	--privpassphrase='' \
	--privprotocol=''  \
	--filter-id='' \
	--filter-src-ip='' \
	--filter-dst-ip='' \
	--warning-status='%\{state\} eq "dead"' \
	--critical-status='' \
	--warning-traffic='' \
	--critical-traffic='' \
	--warning-traffic-in='' \
	--critical-traffic-in='' \
	--warning-traffic-out='' \
	--critical-traffic-out='' \
	--warning-vpn-detected='' \
	--critical-vpn-detected='' \
	--verbose
```

La commande devrait retourner un message de sortie similaire à :

```bash
OK: detected: 93888 All vpn are ok | 'vpn.detected.count'=93888;;;0; 'vpn1#vpn.traffic.bitspersecond'=78044b/s;;;; 'vpn2#vpn.traffic.bitspersecond'=58612b/s;;;; 'vpn1#vpn.traffic.in.bitspersecond'=1877b/s;;;; 'vpn2#vpn.traffic.in.bitspersecond'=40638b/s;;;; 'vpn1#vpn.traffic.out.bitspersecond'=33389b/s;;;; 'vpn2#vpn.traffic.out.bitspersecond'=80358b/s;;;; 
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
/usr/lib/centreon/plugins/centreon_stormshield_snmp.pl \
	--plugin=network::stormshield::snmp::plugin \
	--list-mode
```

Le plugin apporte les modes suivants :

| Mode                                                                                                                                    | Modèle de service associé                                                                                                                            |
|:----------------------------------------------------------------------------------------------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------|
| auto-update [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/autoupdate.pm)]         | Net-Stormshield-Auto-Update-SNMP-custom                                                                                                              |
| connections [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/connections.pm)]        | Net-Stormshield-Connections-SNMP-custom                                                                                                              |
| cpu [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/cpu.pm)]                                   | Net-Stormshield-Cpu-SNMP-custom                                                                                                                      |
| cpu-detailed [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/cpudetailed.pm)]                  | Net-Stormshield-Cpu-Detailed-SNMP-custom                                                                                                             |
| ha-cluster [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/hacluster.pm)]           | Net-Stormshield-Ha-Cluster-SNMP-custom                                                                                                               |
| ha-nodes [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/hanodes.pm)]               | Net-Stormshield-Ha-Status-SNMP-custom                                                                                                                |
| hardware [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/hardware.pm)]              | Net-Stormshield-Hardware-SNMP-custom                                                                                                                 |
| health [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/health.pm)]                  | Net-Stormshield-Health-SNMP-custom                                                                                                                   |
| interfaces [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/interfaces.pm)]                     | Net-Stormshield-Traffic-Generic-Id-SNMP-custom<br />Net-Stormshield-Traffic-Generic-Name-SNMP-custom<br />Net-Stormshield-Traffic-Global-SNMP-custom |
| licenses [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/licenses.pm)]              | Net-Stormshield-Licenses-SNMP-custom                                                                                                                 |
| list-interfaces [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/listinterfaces.pm)]            | Utilisé pour la découverte de services                                                                                                               |
| load [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/loadaverage.pm)]                          | Net-Stormshield-Load-SNMP-custom                                                                                                                     |
| memory [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/os/freebsd/snmp/mode/memory.pm)]                           | Net-Stormshield-Memory-SNMP-custom                                                                                                                   |
| memory-detailed [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/memorydetailed.pm)] | Net-Stormshield-Memory-Detailed-SNMP-custom                                                                                                          |
| network-stats [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/networkstats.pm)]     | Net-Stormshield-Network-Stats-Global-SNMP-custom                                                                                                     |
| qos [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/qos.pm)]                        | Net-Stormshield-Qos-SNMP-custom                                                                                                                      |
| router-objects [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/routerobjects.pm)]   | Net-Stormshield-Router-Objects-Global-SNMP-custom                                                                                                    |
| storage [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/storage.pm)]                           | Net-Stormshield-Disk-Global-SNMP-custom                                                                                                              |
| swap [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/swap.pm)]                                 | Net-Stormshield-Swap-SNMP-custom                                                                                                                     |
| uptime [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/uptime.pm)]                  | Net-Stormshield-Uptime-SNMP-custom                                                                                                                   |
| vpn-status [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/snmp/mode/vpnstatus.pm)]           | Net-Stormshield-Vpn-Status-SNMP-custom                                                                                                               |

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
<TabItem value="Auto-Update" label="Auto-Update">

| Option            | Description                                                                                                                                                                                 |
|:------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --unknown-status  | Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\}                                                 |
| --warning-status  | Define the conditions to match for the status to be WARNING (default: `%{state} =~ /Partially Failed/i`). You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\}    |
| --critical-status | Define the conditions to match for the status to be CRITICAL (default: `%{state} =~ /^(Failed\|Broken)$/i`). You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\} |

</TabItem>
<TabItem value="Connections" label="Connections">

| Option           | Description                             |
|:-----------------|:----------------------------------------|
| --warning-tcp    | Warning threshold for TCP connections.  |
| --warning-udp    | Warning threshold for UDP connections.  |
| --warning-major  | Warning threshold for Major Alarms.     |
| --warning-minor  | Warning threshold for Minor Alarms.     |
| --critical-tcp   | Critical threshold for TCP connections. |
| --critical-udp   | Critical threshold for UDP connections. |
| --critical-major | Critical threshold for Major Alarms.    |
| --critical-minor | Critical threshold for Minor Alarms.    |

</TabItem>
<TabItem value="Cpu" label="Cpu">

| Option             | Description                                 |
|:-------------------|:--------------------------------------------|
| --use-ucd          | Use UCD MIB for CPU average.                |
| --warning-average  | Warning threshold average CPU utilization.  |
| --critical-average | Critical threshold average CPU utilization. |
| --warning-core     | Warning thresholds for each CPU core        |
| --critical-core    | Critical thresholds for each CPU core       |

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
<TabItem value="Disk-Global" label="Disk-Global">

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
| --warning-usage                                 | Warning threshold.                                                                                                                                                                                                                          |
| --critical-usage                                | Critical threshold.                                                                                                                                                                                                                         |
| --warning-access                                | Warning threshold.                                                                                                                                                                                                                          |
| --critical-access                               | Critical threshold. Check if storage is readOnly: --critical-access=readOnly                                                                                                                                                                |
| --add-access                                    | Check storage access (readOnly, readWrite).                                                                                                                                                                                                 |
| --units                                         | Units of thresholds (default: '%') ('%', 'B').                                                                                                                                                                                              |
| --free                                          | Thresholds are on free space left.                                                                                                                                                                                                          |
| --storage                                       | Set the storage (number expected) example: 1, 2,... (empty means 'check all storage').                                                                                                                                                      |
| --name                                          | Allows to use storage name with option --storage instead of storage oid index.                                                                                                                                                              |
| --regexp                                        | Allows to use regexp to filter storage (with option --name).                                                                                                                                                                                |
| --regexp-insensitive                            | Allows to use regexp non case-sensitive (with --regexp).                                                                                                                                                                                    |
| --path-best-match                               | Allows to select best path mount point (with --name).                                                                                                                                                                                       |
| --reload-cache-time                             | Time in minutes before reloading cache file (default: 180).                                                                                                                                                                                 |
| --oid-filter                                    | Choose OID used to filter storage (default: hrStorageDescr) (values: hrStorageDescr, hrFSMountPoint).                                                                                                                                       |
| --oid-display                                   | Choose OID used to display storage (default: hrStorageDescr) (values: hrStorageDescr, hrFSMountPoint).                                                                                                                                      |
| --display-transform-src --display-transform-dst | Modify the storage name displayed by using a regular expression.  Example: adding --display-transform-src='dev' --display-transform-dst='run'  will replace all occurrences of 'dev' with 'run'                                             |
| --show-cache                                    | Display cache storage data.                                                                                                                                                                                                                 |
| --space-reservation                             | Some filesystem has space reserved (like ext4 for root). The value is in percent of total (default: none) (results like 'df' command).                                                                                                      |
| --filter-duplicate                              | Filter duplicate storages (in used size and total size).                                                                                                                                                                                    |
| --filter-storage-type                           | Filter storage types with a regexp (default: '^(hrStorageFixedDisk\|hrStorageNetworkDisk\|hrFSBerkeleyFFS)$').                                                                                                                              |

</TabItem>
<TabItem value="Ha-Status" label="Ha-Status">

| Option                | Description                                                                                                                          |
|:----------------------|:-------------------------------------------------------------------------------------------------------------------------------------|
| --include-node        | Filter nodes by serial (regexp can be used). Option `--filter-node` is a deprecated alias.                                           |
| --exclude-node        | Exclude nodes by serial (regexp can be used).                                                                                        |
| --warning-health      | Warning threshold on health level (example: --warning 90:).                                                                          |
| --critical-health     | Critical threshold on health level (example --critical 80:).                                                                         |
| --warning-dead-nodes  | Warning threshold on dead nodes (absolute unless --percent is used).                                                                 |
| --critical-dead-nodes | Critical threshold on dead nodes (absolute unless --percent is used).                                                                |
| --warning-state       | Set warning threshold for state. You can use the following variables: %\{state\}, %\{role\}.                                         |
| --critical-state      | Set critical threshold for state. (default: '%\{state\} =~ /offline/i'). You can use the following variables: %\{state\}, %\{role\}. |
| --percent             | Set this option if you want to warn on percent .                                                                                     |

</TabItem>
<TabItem value="Ha-cluster" label="Ha-cluster">

| Option                     | Description                                                                                                                                                 |
|:---------------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --warning-active-firewall  | Threshold.                                                                                                                                                  |
| --critical-active-firewall | Threshold. Default: `1:1` since there must be only one active firewall per cluster.                                                                         |
| --warning-dead-nodes       | Threshold in percentage of the total number of nodes. Default: 50.                                                                                          |
| --critical-dead-nodes      | Threshold in percentage of the total number of nodes. Default: 100.                                                                                         |
| --warning-faulty-links     | Threshold in percentage of the total number of links. Default: 50.                                                                                          |
| --critical-faulty-links    | Threshold in percentage of the total number of links. Default: 100.                                                                                         |
| --warning-sync-status      | Define the conditions to match for the status to be WARNING (default: `%{sync_status} eq "False"`). You can use the following variables: %\{sync\_status\}. |
| --critical-sync-status     | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{sync\_status\}.                                       |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Option               | Description                                                                                                                                                                                      |
|:---------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --component          | Which component to check (default: '.*'). Can be: 'disk', 'fan', 'psu', 'temperature'.                                                                                                           |
| --filter             | Exclude items given as a comma-separated list (example: --filter=fan). You can also exclude specific instances: --filter=fan,1                                                                   |
| --absent-problem     | Return an error if a component is not present (default: skip). Can be set globally or per instance: --absent-problem='component\_name' or --absent-problem='component\_name,instance\_value'.    |
| --no-component       | Define the expected status if no components are found (default: critical).                                                                                                                       |
| --threshold-overload | Override the status returned by the plugin when the status label matches a regular expression (syntax: section,\[instance,\]status,regexp). Example: --threshold-overload='disk,WARNING,missing' |
| --warning            | Set warning threshold for 'temperature' or 'fan' (syntax: type,regexp,threshold). Example: --warning='temperature,.*,60'                                                                         |
| --critical           | Set critical threshold for 'temperature' or 'fan' (syntax: type,regexp,threshold). Example: --critical='temperature,.*,70'                                                                       |
| --warning-count-*    | Define the warning threshold for the number of components of one type (replace '*' with the component type).                                                                                     |
| --critical-count-*   | Define the critical threshold for the number of components of one type (replace '*' with the component type).                                                                                    |

</TabItem>
<TabItem value="Health" label="Health">

| Option                    | Description                                                                                                                                                       |
|:--------------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --include-serial          | Filter by firewall serial (can be a regexp). Option `--filter-serial` is a deprecated alias.                                                                      |
| --exclude-serial          | Exclude firewalls by serial (can be a regexp).                                                                                                                    |
| --unknown-service-status  | Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{health\}, %\{service\}                                       |
| --warning-service-status  | Define the conditions to match for the status to be WARNING (default: '%\{health\} =~ /minor/i'). You can use the following variables: %\{health\}, %\{service\}  |
| --critical-service-status | Define the conditions to match for the status to be CRITICAL (default: '%\{health\} =~ /major/i'). You can use the following variables: %\{health\}, %\{service\} |

</TabItem>
<TabItem value="Licenses" label="Licenses">

| Option                  | Description                         |
|:------------------------|:------------------------------------|
| --warning-expires-days  | Threshold in days (default: 60).    |
| --critical-expires-days | Threshold in days (default: 0).     |
| --timezone              | Timezone options. Default is `CET`. |

</TabItem>
<TabItem value="Load" label="Load">

| Option     | Description                           |
|:-----------|:--------------------------------------|
| --warning  | Warning threshold (1min,5min,15min).  |
| --critical | Critical threshold (1min,5min,15min). |
| --average  | Load average for the number of CPUs.  |

</TabItem>
<TabItem value="Memory" label="Memory">

| Option          | Description                                        |
|:----------------|:---------------------------------------------------|
| --warning       | Warning threshold in percent.                      |
| --critical      | Critical threshold in percent.                     |
| --swap          | Check swap also.                                   |
| --warning-swap  | Warning threshold in percent.                      |
| --critical-swap | Critical threshold in percent.                     |
| --no-swap       | Threshold if no active swap (default: 'critical'). |

</TabItem>
<TabItem value="Memory-Detailed" label="Memory-Detailed">

| Option                | Description                                                                                                           |
|:----------------------|:----------------------------------------------------------------------------------------------------------------------|
| --warning-total       | Deprecated, not used anymore: each memory pool is independent and ranges from 0 to 100%, so their sum is meaningless. |
| --warning-host        | Threshold.                                                                                                            |
| --warning-frag        | Threshold.                                                                                                            |
| --warning-conn        | Threshold.                                                                                                            |
| --warning-icmp        | Threshold.                                                                                                            |
| --warning-dtrack      | Threshold.                                                                                                            |
| --warning-dyn         | Threshold.                                                                                                            |
| --warning-etherstate  | Threshold.                                                                                                            |
| --warning-socket      | Threshold.                                                                                                            |
| --warning-user        | Threshold. only for version \>= 4.8.9                                                                                 |
| --critical-total      | Deprecated, not used anymore (see `--warning-total`).                                                                 |
| --critical-host       | Threshold.                                                                                                            |
| --critical-frag       | Threshold.                                                                                                            |
| --critical-conn       | Threshold.                                                                                                            |
| --critical-icmp       | Threshold.                                                                                                            |
| --critical-dtrack     | Threshold.                                                                                                            |
| --critical-dyn        | Threshold.                                                                                                            |
| --critical-etherstate | Threshold.                                                                                                            |
| --critical-socket     | Threshold.                                                                                                            |
| --critical-user       | Threshold. only for version \>= 4.8.9                                                                                 |

</TabItem>
<TabItem value="Network-Stats-Global" label="Network-Stats-Global">

| Option                      | Description                                                       |
|:----------------------------|:------------------------------------------------------------------|
| --include-name              | Filter interfaces by name (can be a regexp).                      |
| --exclude-name              | Exclude interfaces by name (can be a regexp) (default: '^mgmt').  |
| --warning-throughput-in     | Set the warning threshold for throughput in (bytes per second).   |
| --critical-throughput-in    | Set the critical threshold for throughput in (bytes per second).  |
| --warning-throughput-out    | Set the warning threshold for throughput out (bytes per second).  |
| --critical-throughput-out   | Set the critical threshold for throughput out (bytes per second). |
| --warning-current-tcp       | Set the warning threshold for current TCP connections.            |
| --critical-current-tcp      | Set the critical threshold for current TCP connections.           |
| --warning-current-udp       | Set the warning threshold for current UDP connections.            |
| --critical-current-udp      | Set the critical threshold for current UDP connections.           |
| --warning-tcp-in            | Set the warning threshold for TCP in traffic (bytes).             |
| --critical-tcp-in           | Set the critical threshold for TCP in traffic (bytes).            |
| --warning-tcp-out           | Set the warning threshold for TCP out traffic (bytes).            |
| --critical-tcp-out          | Set the critical threshold for TCP out traffic (bytes).           |
| --warning-udp-in            | Set the warning threshold for UDP in traffic (bytes).             |
| --critical-udp-in           | Set the critical threshold for UDP in traffic (bytes).            |
| --warning-udp-out           | Set the warning threshold for UDP out traffic (bytes).            |
| --critical-udp-out          | Set the critical threshold for UDP out traffic (bytes).           |
| --warning-packets-accepted  | Set the warning threshold for packets accepted.                   |
| --critical-packets-accepted | Set the critical threshold for packets accepted.                  |
| --warning-packets-blocked   | Set the warning threshold for packets blocked.                    |
| --critical-packets-blocked  | Set the critical threshold for packets blocked.                   |

</TabItem>
<TabItem value="Qos" label="Qos">

| Option                      | Description                                                                         |
|:----------------------------|:------------------------------------------------------------------------------------|
| --include-name              | Filter by QoS name (can be a regexp). Option `--filter-name` is a deprecated alias. |
| --exclude-name              | Exclude QoS by name (can be a regexp).                                              |
| --speed-in                  | Set interface speed for incoming traffic (in Mb).                                   |
| --speed-out                 | Set interface speed for outgoing traffic (in Mb).                                   |
| --warning-traffic-in        | Threshold in b/s.                                                                   |
| --critical-traffic-in       | Threshold in b/s.                                                                   |
| --warning-traffic-in-prct   | Threshold in percentage of the incoming speed.                                      |
| --critical-traffic-in-prct  | Threshold in percentage of the incoming speed.                                      |
| --warning-traffic-in-peak   | Threshold in b/s.                                                                   |
| --critical-traffic-in-peak  | Threshold in b/s.                                                                   |
| --warning-traffic-out       | Threshold in b/s.                                                                   |
| --critical-traffic-out      | Threshold in b/s.                                                                   |
| --warning-traffic-out-prct  | Threshold in percentage of the outgoing speed.                                      |
| --critical-traffic-out-prct | Threshold in percentage of the outgoing speed.                                      |
| --warning-traffic-out-peak  | Threshold in b/s.                                                                   |
| --critical-traffic-out-peak | Threshold in b/s.                                                                   |

</TabItem>
<TabItem value="Router-Objects-Global" label="Router-Objects-Global">

| Option                     | Description                                                                                                                                                                                                                                    |
|:---------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --include-name             | Filter router objects by name (can be a regexp).                                                                                                                                                                                               |
| --exclude-name             | Exclude router objects by name (can be a regexp).                                                                                                                                                                                              |
| --warning-principal-count  | Warning threshold on the number of Principal gateways currently DOWN for the router.                                                                                                                                                           |
| --critical-principal-count | Critical threshold on the number of Principal gateways currently DOWN for the router.                                                                                                                                                          |
| --warning-backup-count     | Warning threshold on the number of Backup gateways currently DOWN for the router.                                                                                                                                                              |
| --critical-backup-count    | Critical threshold on the number of Backup gateways currently DOWN for the router.                                                                                                                                                             |
| --warning-packet-loss      | Warning threshold on packet loss (in percent), applied to `snsRoutePacketLossPrctRaw` / `snsRoutePacketLossPrctOld` for each gateway of the router.                                                                                            |
| --critical-packet-loss     | Critical threshold on packet loss (in percent), applied to `snsRoutePacketLossPrctRaw` / `snsRoutePacketLossPrctOld` for each gateway of the router.                                                                                           |
| --warning-latency          | Warning threshold on latency (in milliseconds), applied to `snsRouteLatency` for each gateway of the router. Gateways with a latency of 0 (unreachable) are excluded from this check, since they are already covered by the down logic above.  |
| --critical-latency         | Critical threshold on latency (in milliseconds), applied to `snsRouteLatency` for each gateway of the router. Gateways with a latency of 0 (unreachable) are excluded from this check, since they are already covered by the down logic above. |
| --warning-jitter           | Warning threshold on jitter (in milliseconds), applied to `snsRouteJitter` for each gateway of the router.                                                                                                                                     |
| --critical-jitter          | Critical threshold on jitter (in milliseconds), applied to `snsRouteJitter` for each gateway of the router.                                                                                                                                    |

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
<TabItem value="Uptime" label="Uptime">

| Option            | Description             |
|:------------------|:------------------------|
| --warning-uptime  | Threshold (in seconds). |
| --critical-uptime | Threshold (in seconds). |

</TabItem>
<TabItem value="Vpn-Status" label="Vpn-Status">

| Option                  | Description                                                                                                                                                            |
|:------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --include-id            | Filter by ID (regexp can be used). Option `--filter-id` is a deprecated alias.                                                                                         |
| --exclude-id            | Exclude VPN by ID (regexp can be used).                                                                                                                                |
| --include-src-ip        | Filter by source IP address (regexp can be used). Option `--filter-src-ip` is a deprecated alias.                                                                      |
| --exclude-src-ip        | Exclude VPN by source IP address (regexp can be used).                                                                                                                 |
| --include-dst-ip        | Filter by destination IP address (regexp can be used). Option `--filter-dst-ip` is a deprecated alias.                                                                 |
| --exclude-dst-ip        | Exclude VPN by destination IP address (regexp can be used).                                                                                                            |
| --unknown-status        | Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{state\}, %\{ipSrc\}, %\{ipDst\}                                   |
| --warning-status        | Define the conditions to match for the status to be WARNING (default: '%\{state\} eq "dead"'). You can use the following variables: %\{state\}, %\{ipSrc\}, %\{ipDst\} |
| --critical-status       | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{state\}, %\{ipSrc\}, %\{ipDst\}                                  |
| --warning-vpn-detected  | Threshold on the number of detected VPN.                                                                                                                               |
| --critical-vpn-detected | Threshold on the number of detected VPN.                                                                                                                               |
| --warning-traffic       | Threshold in b/s (firmware older than 4.2.1).                                                                                                                          |
| --critical-traffic      | Threshold in b/s (firmware older than 4.2.1).                                                                                                                          |
| --warning-traffic-in    | Threshold in b/s.                                                                                                                                                      |
| --critical-traffic-in   | Threshold in b/s.                                                                                                                                                      |
| --warning-traffic-out   | Threshold in b/s.                                                                                                                                                      |
| --critical-traffic-out  | Threshold in b/s.                                                                                                                                                      |

</TabItem>
</Tabs>

Pour un mode, la liste de toutes les options disponibles et leur signification peut être
affichée en ajoutant le paramètre `--help` à la commande :

```bash
/usr/lib/centreon/plugins/centreon_stormshield_snmp.pl \
	--plugin=network::stormshield::snmp::plugin \
	--mode=vpn-status \
	--help
```

## Historique des modifications

- [26.11](../releases/release-notes.md#2026-11) - Enhancement: Added the **Network-Stats** and **Router-Objects** service templates and their service discovery rules. Added `--include-*` and `--exclude-*` filtering options to the **ha-nodes**, **health**, **qos** and **vpn-status** modes (the former `--filter-*` options still work but are deprecated).
- [26.11](../releases/release-notes.md#2026-11) - Breaking change: The **qos** mode now reports actual traffic rates in b/s: values and graphs will drop to their real level after the update. The **ha-nodes** mode metrics are renamed (`dead_nodes` becomes `ha.dead_nodes.count`, `health_<serial>` becomes `<serial>#ha.node.health.percentage`): graphs based on the old names will be split. The **memory-detailed** mode no longer reports the total memory usage metric (`memory.usage.percentage`), which added up independent memory pools and was meaningless: the `--warning-total` and `--critical-total` options are now ignored.
- [26.11](../releases/release-notes.md#2026-11) - Bug fix: Fixed the **hardware** mode that returned `CRITICAL: No components are checked.` on HA clusters running SNS 4.7.x. CPUs reported at 0 °C are now ignored in the average temperature. Fixed the **health** mode, where services with no value are now skipped instead of being evaluated. In **hardware** mode, a disk with no name now uses its instance label instead of an empty name. Fixed the status variables listed in the help of the **vpn-status** mode (`%{ipSrc}` and `%{ipDst}`). Fixed the `--snmp-tls-trust-cert` option, which was silently ignored: SNMPv3 over TLS/DTLS checks relying on a trusted CA failed with `unable to get local issuer certificate`.
- [26.08](../releases/release-notes.md#2026-08) - Enhancement: Added new **uptime**, **licenses**, **ha-cluster** and **auto-update** modes. Enhanced **connections** mode, based on community contributions: [PR 6113](https://github.com/centreon/centreon-plugins/pull/6113), [PR 6179](https://github.com/centreon/centreon-plugins/pull/6179) and [PR 6258](https://github.com/centreon/centreon-plugins/pull/6258).
- [26.07](../releases/release-notes.md#2026-07) - Enhancement: Added native SNMP v3 host macro.
- [24.10](../releases/release-notes.md#2024-10) - Bug fix: The temperature value is now correctly used in the **hardware** mode.
- [22.06](../releases/release-notes.md#2022-06) - Enhancement: Added VPN-Status check for latest firmware and add several thresholds.
