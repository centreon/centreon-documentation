---
id: operatingsystems-linux-snmp-rs
title: Linux SNMP (Rust)
description: "Supervisez vos serveurs Linux via SNMP avec un plugin Rust expérimental en bêta : CPU, mémoire, swap, uptime, espace disque et processus."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> Expérimental : le plugin Rust centreon-plugin-rust-snmp est actuellement en phase beta.

## Dépendances du connecteur de supervision

Les connecteurs de supervision suivants sont automatiquement installés lors de l'installation du connecteur **Linux SNMP (Rust)** 
depuis la page **Configuration > Connecteurs > Connecteurs de supervision** :
* [Generic SNMP (Rust)](./applications-protocol-snmp-rs.md)

## Contenu du pack

### Modèles

Le connecteur de supervision **Linux SNMP (Rust)** apporte un modèle d'hôte :

* **OS-Linux-SNMP-Rs-custom**

Le connecteur apporte les modèles de service suivants
(classés selon le modèle d'hôte auquel ils sont rattachés) :

<Tabs groupId="sync" queryString>
<TabItem value="OS-Linux-SNMP-Rs-custom" label="OS-Linux-SNMP-Rs-custom">

| Alias  | Modèle de service              | Description                                               |
|:-------|:-------------------------------|:----------------------------------------------------------|
| Cpu    | OS-Linux-Cpu-SNMP-Rs-custom    | Contrôle du taux d'utilisation du CPU de la machine       |
| Memory | OS-Linux-Memory-SNMP-Rs-custom | Contrôle l'utilisation de la mémoire vive (RAM)           |
| Swap   | OS-Linux-Swap-SNMP-Rs-custom   | Contrôle du taux d'utilisation de la mémoire virtuelle    |
| Uptime | OS-Linux-Uptime-SNMP-Rs-custom | Durée depuis laquelle l'hôte fonctionne sans interruption |

> Les services listés ci-dessus sont créés automatiquement lorsque le modèle d'hôte **OS-Linux-SNMP-Rs-custom** est utilisé.

</TabItem>
<TabItem value="Non rattachés à un modèle d'hôte" label="Non rattachés à un modèle d'hôte">

| Alias           | Modèle de service                       | Description                                                                                                                    |
|:----------------|:----------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------|
| Disk-Global     | OS-Linux-Disk-Global-SNMP-Rs-custom     | Contrôle du taux d'espace libre disponible des disques                                                                         |
| Memory          | OS-Linux-Memory-64bits-SNMP-Rs-custom   | Contrôle l'utilisation de la mémoire vive (RAM) lorsque la taille dépasse 4TB                                                  |
| Process-Generic | OS-Linux-Process-Generic-SNMP-Rs-custom | Contrôle permettant de vérifier que les processus sont démarrés et de surveiller leur utilisation de la mémoire vive et du CPU |
| Swap            | OS-Linux-Swap-64bits-SNMP-Rs-custom     | Contrôle du taux d'utilisation de la swap lorsque la taille dépasse 4TB                                                        |

> Les services listés ci-dessus ne sont pas créés automatiquement lorsqu'un modèle d'hôte est appliqué. Pour les utiliser, [créez un service manuellement](/docs/monitoring/basic-objects/services) et appliquez le modèle de service souhaité.

</TabItem>
</Tabs>

### Métriques & statuts collectés

Voici le tableau des services pour ce connecteur, détaillant les métriques et statuts rattachés à chaque service.

<Tabs groupId="sync" queryString>
<TabItem value="Cpu" label="Cpu">

| Nom                          | Unité |
|:-----------------------------|:------|
| avg.cpu.usage.percent        | %     |
| *cpu*#core.cpu.usage.percent | %     |

</TabItem>
<TabItem value="Disk-Global" label="Disk-Global">

| Nom                                         | Unité |
|:--------------------------------------------|:------|
| *storage.description*#storage.usage.bytes   | B     |
| *storage.description*#storage.usage.percent | %     |

</TabItem>
<TabItem value="Memory" label="Memory">

| Nom                  | Unité |
|:---------------------|:------|
| memory.free.bytes    | B     |
| memory.usage.bytes   | B     |
| memory.usage.percent | %     |
| memory.total.bytes   | B     |

</TabItem>
<TabItem value="Process-Generic" label="Process-Generic">

| Nom                                   | Unité |
|:--------------------------------------|:------|
| *processes.name*#process.memory.bytes | B     |
| *processes.name*#process.cpu.percent  | %     |

</TabItem>
<TabItem value="Swap" label="Swap">

| Nom                | Unité |
|:-------------------|:------|
| swap.free.bytes    | B     |
| swap.usage.bytes   | B     |
| swap.usage.percent | %     |
| swap.total.bytes   | B     |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Nom                   | Unité |
|:----------------------|:------|
| system.uptime.seconds | s     |

</TabItem>
</Tabs>

## Prérequis

Afin de superviser vos équipements Linux, le serveur SNMP doit être configuré sur ceux-ci. Les versions 2 et 3 sont recommandées. 

## Configuration du serveur SNMP 

### Configuration basique

**Note :** la configuration ci-après peut varier en fonction de la distribution. En cas d'erreur, référez-vous à la documentation disponible sur les sites officiels de votre distribution.

Ci-dessous, un exemple de fichier snmpd.conf (remplacer **my-snmp-community** par la communauté que vous souhaitez utiliser).

```
com2sec notConfigUser  default       my-snmp-community
group   notConfigGroup v1           notConfigUser
group   notConfigGroup v2c           notConfigUser
view centreon included .1.3.6.1
view    systemview    included   .1.3.6.1.2.1.1
view    systemview    included   .1.3.6.1.2.1.25.1.1
access notConfigGroup "" any noauth exact centreon none none
access  notConfigGroup ""      any       noauth    exact  systemview none none
includeAllDisks 10%
```

Il est nécessaire de redémarrer le processus SNMP après avoir modifié le fichier de configuration. 

Assurez-vous que le processus SNMP est configuré pour démarrer automatiquement lors du redémarrage du serveur.

### SNMP v3

Pour utiliser SNMP v3, sélectionnez la version **3** dans le champ **Version SNMP** de l'hôte, puis renseignez la macro **SNMP\_V3\_USERNAME** et, selon le niveau de sécurité configuré sur l'agent, **SNMP\_V3\_AUTH\_PROTOCOL** et **SNMP\_V3\_AUTH\_PASSPHRASE** (authentification), **SNMP\_V3\_PRIV\_PROTOCOL** et **SNMP\_V3\_PRIV\_PASSPHRASE** (chiffrement). Les passphrases doivent comporter au moins 8 caractères.

### Flux réseau

La communication doit être possible sur le port UDP 161 depuis le collecteur Centreon vers le serveur Linux supervisé. 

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
dnf install centreon-pack-operatingsystems-linux-snmp-rs
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-operatingsystems-linux-snmp-rs
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```bash
dnf install centreon-pack-operatingsystems-linux-snmp-rs
```

</TabItem>
<TabItem value="Debian 11, 12 & 13" label="Debian 11, 12 & 13">

```bash
apt install centreon-pack-operatingsystems-linux-snmp-rs
```

</TabItem>
</Tabs>

2. Quel que soit le type de la licence (*online* ou *offline*), installez le connecteur **Linux SNMP (Rust)**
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
dnf install centreon-plugin-operatingsystems-linux-snmp-rs
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-operatingsystems-linux-snmp-rs
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```bash
dnf install centreon-plugin-operatingsystems-linux-snmp-rs
```

</TabItem>
<TabItem value="Debian 11, 12 & 13" label="Debian 11, 12 & 13">

```bash
apt install centreon-plugin-operatingsystems-linux-snmp-rs
```

</TabItem>
</Tabs>

## Utiliser le connecteur de supervision

### Utiliser un modèle d'hôte issu du connecteur

1. Ajoutez un hôte à Centreon depuis la page **Configuration > Hôtes**.
2. Complétez les champs **Nom**, **Alias** & **IP Address/DNS** correspondant à votre ressource.
3. Appliquez le modèle d'hôte **OS-Linux-SNMP-Rs-custom**. Une liste de macros apparaît. Les macros vous permettent de définir comment le connecteur se connectera à la ressource, ainsi que de personnaliser le comportement du connecteur.
4. Renseignez les macros désirées. Attention, certaines macros sont obligatoires.

| Macro                      | Description                                                                                                                                        | Valeur par défaut | Obligatoire |
|:---------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| SNMP\_V3\_USERNAME         | Security name of the user (required with SNMP v3)                                                                                                  |                   |             |
| SNMP\_V3\_AUTH\_PROTOCOL   | Authentication protocol: MD5, SHA, SHA224, SHA256, SHA384 or SHA512. Without it, the requests are neither authenticated nor encrypted              |                   |             |
| SNMP\_V3\_PRIV\_PROTOCOL   | Privacy (encryption) protocol: DES, AES, AES192, AES192C, AES256 or AES256C. Requires the authentication options                                   |                   |             |
| SNMP\_V3\_AUTH\_PASSPHRASE | Authentication passphrase, at least 8 characters                                                                                                   |                   |             |
| SNMP\_V3\_PRIV\_PASSPHRASE | Privacy passphrase, at least 8 characters                                                                                                          |                   |             |
| SNMP\_EXTRA\_OPTIONS       | Any extra option you may want to add to every command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

5. [Déployez la configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). L'hôte apparaît dans la liste des hôtes supervisés, et dans la page **Statut des ressources**. La commande envoyée par le connecteur est indiquée dans le panneau de détails de l'hôte : celle-ci montre les valeurs des macros.

### Utiliser un modèle de service issu du connecteur

1. Si vous avez utilisé un modèle d'hôte et coché la case **Créer aussi les services liés aux modèles**, les services associés au modèle ont été créés automatiquement, avec les modèles de services correspondants. Sinon, [créez les services désirés manuellement](/docs/monitoring/basic-objects/services) et appliquez-leur un modèle de service.
2. Renseignez les macros désirées (par exemple, ajustez les seuils d'alerte). Les macros indiquées ci-dessous comme requises (**Obligatoire**) doivent être renseignées.

<Tabs groupId="sync" queryString>
<TabItem value="Cpu" label="Cpu">

| Macro             | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING\_AVERAGE  | Warning threshold for the metric 'avg.cpu.usage.percent'                                                                                         | 90                |             |
| CRITICAL\_AVERAGE | Critical threshold for the metric 'avg.cpu.usage.percent'                                                                                        | 95                |             |
| WARNING\_CORE     | Warning threshold for the metric 'core.cpu.usage.percent'                                                                                        |                   |             |
| CRITICAL\_CORE    | Critical threshold for the metric 'core.cpu.usage.percent'                                                                                       |                   |             |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Disk-Global" label="Disk-Global">

| Macro             | Description                                                                                                                                      | Valeur par défaut                                       | Obligatoire |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------------------------------------------------|:-----------:|
| INCLUDE\_NAME     | Include filter (can be used multiple times)                                                                                                      | .*                                                      |             |
| EXCLUDE\_NAME     | Exclude filter (can be used multiple times)                                                                                                      | (\[Ss\]wap\|\[Mm\]emory\|/dev.*\|/run.*\|/sys.*\|/boot) |             |
| WARNING\_BYTES    | Warning threshold for the metric 'storage.usage.bytes'                                                                                           |                                                         |             |
| CRITICAL\_BYTES   | Critical threshold for the metric 'storage.usage.bytes'                                                                                          |                                                         |             |
| WARNING\_PERCENT  | Warning threshold for the metric 'storage.usage.percent'                                                                                         | 80                                                      |             |
| CRITICAL\_PERCENT | Critical threshold for the metric 'storage.usage.percent'                                                                                        | 90                                                      |             |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                                                         |             |

</TabItem>
<TabItem value="Memory" label="Memory">

| Macro             | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING\_BYTES    | Warning threshold for the metric 'memory.usage.bytes'                                                                                            |                   |             |
| CRITICAL\_BYTES   | Critical threshold for the metric 'memory.usage.bytes'                                                                                           |                   |             |
| WARNING\_PERCENT  | Warning threshold for the metric 'memory.usage.percent'                                                                                          | 90                |             |
| CRITICAL\_PERCENT | Critical threshold for the metric 'memory.usage.percent'                                                                                         | 95                |             |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Process-Generic" label="Process-Generic">

| Macro            | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-----------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| INCLUDE\_NAME    | Include filter (can be used multiple times)                                                                                                      | .*                |             |
| EXCLUDE\_NAME    | Exclude filter (can be used multiple times)                                                                                                      | ^$                |             |
| NO\_DATA\_STATUS | Status when the filters keep no data: OK, WARNING, CRITICAL or UNKNOWN                                                                           | CRITICAL          |             |
| WARNING\_CPU     | Warning threshold for the metric 'process.cpu.percent'                                                                                           |                   |             |
| CRITICAL\_CPU    | Critical threshold for the metric 'process.cpu.percent'                                                                                          |                   |             |
| WARNING\_MEMORY  | Warning threshold for the metric 'process.memory.bytes'                                                                                          |                   |             |
| CRITICAL\_MEMORY | Critical threshold for the metric 'process.memory.bytes'                                                                                         |                   |             |
| EXTRA\_OPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Swap" label="Swap">

| Macro             | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING\_BYTES    | Warning threshold for the metric 'swap.usage.bytes'                                                                                              |                   |             |
| CRITICAL\_BYTES   | Critical threshold for the metric 'swap.usage.bytes'                                                                                             |                   |             |
| WARNING\_PERCENT  | Warning threshold for the metric 'swap.usage.percent'                                                                                            | 10                |             |
| CRITICAL\_PERCENT | Critical threshold for the metric 'swap.usage.percent'                                                                                           | 30                |             |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Macro             | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNING\_SECONDS  | Warning threshold for the metric 'system.uptime.seconds'                                                                                         | 3600:             |             |
| CRITICAL\_SECONDS | Critical threshold for the metric 'system.uptime.seconds'                                                                                        |                   |             |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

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
/usr/lib/centreon/plugins/centreon-plugin-rust-snmp -H '10.0.0.1' -c 'my-snmp-community' -v '2c' \
	--snmpv3-username='' \
	--snmpv3-auth-protocol='' \
	--snmpv3-auth-passphrase='' \
	--snmpv3-priv-protocol='' \
	--snmpv3-priv-passphrase=''  \
	--json '/usr/lib/centreon/plugins/rs-collections/operatingsystems-linux-snmp/uptime.json' \
	--warning-seconds='3600:' \
	--critical-seconds='' 
```

La commande devrait retourner un message de sortie similaire à :

```bash
OK: Uptime: 64750s | 'system.uptime.seconds'=64750s;3600:;;0;
```

Pour interroger l'équipement en SNMP v3, remplacez `-c 'my-snmp-community' -v '2c'` par `-v '3'` et renseignez les options SNMPv3, par exemple `--snmpv3-username='centreon' --snmpv3-auth-protocol='SHA256' --snmpv3-auth-passphrase='my-auth-passphrase' --snmpv3-priv-protocol='AES' --snmpv3-priv-passphrase='my-priv-passphrase'`.

### Diagnostic des erreurs communes

Rendez-vous sur la [documentation dédiée](../getting-started/how-to-guides/troubleshooting-plugins.md)
pour le diagnostic des erreurs communes des plugins Centreon.

### Modes disponibles

Dans la plupart des cas, un mode correspond à un modèle de service. Le mode est renseigné dans la commande d'exécution 
du connecteur. Dans l'interface de Centreon, il n'est pas nécessaire de les spécifier explicitement, leur utilisation est
implicite dès lors que vous utilisez un modèle de service. En revanche, vous devrez spécifier le mode correspondant à ce
modèle si vous voulez tester la commande d'exécution du connecteur dans votre terminal.

Tous les modes disponibles peuvent être affichés en listant les collections installées avec le plugin :

```bash
ls /usr/lib/centreon/plugins/rs-collections/operatingsystems-linux-snmp/
```

Le plugin apporte les modes suivants :

| Mode                                                                                                                                                                      | Modèle de service associé                     |
|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------------------------|
| cpu [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/cpu.json)]                                   | OS-Linux-Cpu-SNMP-Rs-custom                   |
| inodes [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/inodes.json)]                            | Non utilisé dans ce connecteur de supervision |
| memory [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/memory.json)]                            | OS-Linux-Memory-SNMP-Rs-custom                |
| memory-64 [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/memory-64.json)]                      | OS-Linux-Memory-64bits-SNMP-Rs-custom         |
| processcount [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/processcount.json)]                 | OS-Linux-Process-Generic-SNMP-Rs-custom       |
| storage [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/storage.json)]                           | OS-Linux-Disk-Global-SNMP-Rs-custom           |
| swap [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/swap.json)]                                | OS-Linux-Swap-SNMP-Rs-custom                  |
| swap-64 [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/swap-64.json)]                          | OS-Linux-Swap-64bits-SNMP-Rs-custom           |
| sysdesc [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/sysdesc.json)]                           | Non utilisé dans ce connecteur de supervision |
| uptime [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/uptime.json)]                             | OS-Linux-Uptime-SNMP-Rs-custom                |

### Options disponibles

#### Options génériques

Les options génériques sont listées ci-dessous :

| Option                      | Description                                                                                                                                                                                                                                                                 |
|:----------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --hostname                  | Hostname or IP address (default: localhost)                                                                                                                                                                                                                                 |
| --port                      | SNMP port (default: 161)                                                                                                                                                                                                                                                    |
| --snmp-version              | SNMP version: 1, 2c or 3 (default: 2c)                                                                                                                                                                                                                                      |
| --snmp-community            | SNMP community, SNMP v1 and v2c only (default: public)                                                                                                                                                                                                                      |
| --snmpv3-username           | Security name of the user (required with SNMP v3)                                                                                                                                                                                                                           |
| --snmpv3-auth-protocol      | Authentication protocol: MD5, SHA, SHA224, SHA256, SHA384 or SHA512. Without it, the requests are neither authenticated nor encrypted                                                                                                                                       |
| --snmpv3-auth-passphrase    | Authentication passphrase, at least 8 characters                                                                                                                                                                                                                            |
| --snmpv3-priv-protocol      | Privacy (encryption) protocol: DES, AES, AES192, AES192C, AES256 or AES256C (AES192/AES256: Blumenthal key extension, AES192C/AES256C: Reeder). Requires the authentication options                                                                                         |
| --snmpv3-priv-passphrase    | Privacy passphrase, at least 8 characters                                                                                                                                                                                                                                   |
| --snmpv3-context-name       | Context of the data to read, for an agent that holds several of them (e.g. one per VLAN or per virtual instance). Default: empty, the default context of the agent                                                                                                          |
| --snmpv3-security-engine-id | Engine ID of the agent (its snmpEngineID.0 object, 1.3.6.1.6.3.10.2.1.1.0), in hexadecimal, e.g. 0x80001f8880a1b2c3d4. By default the plugin discovers it with a first, unauthenticated request: giving it saves that request. A wrong value fails with 'unknown engine ID' |
| --snmpv3-context-engine-id  | Engine ID of the SNMP entity that holds the data to read, in hexadecimal. Default: the engine ID of the agent. Only needed through an SNMP proxy                                                                                                                            |
| --json                      | JSON command definition file (required)                                                                                                                                                                                                                                     |
| --filter-in                 | Include filter (can be used multiple times)                                                                                                                                                                                                                                 |
| --filter-out                | Exclude filter (can be used multiple times)                                                                                                                                                                                                                                 |
| --no-data-status            | Status when the filters keep no data: OK, WARNING, CRITICAL or UNKNOWN (default: UNKNOWN)                                                                                                                                                                                   |
| --value-\<SUFFIX\>          | Expression computing the metric (e.g. '\{query\} / 10')                                                                                                                                                                                                                     |
| --uom-\<SUFFIX\>            | Unit of the metric                                                                                                                                                                                                                                                          |
| --name-\<SUFFIX\>           | New name of the metric, in its perfdata                                                                                                                                                                                                                                     |
| --min-\<SUFFIX\>            | Minimum of the metric, in its perfdata                                                                                                                                                                                                                                      |
| --max-\<SUFFIX\>            | Maximum of the metric, in its perfdata                                                                                                                                                                                                                                      |
| --oid-\<NAME\>              | OID of the SNMP query named NAME in the collection                                                                                                                                                                                                                          |
| --output-\<FIELD\>          | Field of the output section (e.g. --output-ok, --output-detail-ok)                                                                                                                                                                                                          |
| --set                       | Override a field of the collection (can be used multiple times)                                                                                                                                                                                                             |
| --check-format              | Check JSON file validity and exit (0: valid, 1: valid with warnings, 2: invalid, 3: unreadable file)                                                                                                                                                                        |
| --check-response            | Display raw SNMP response                                                                                                                                                                                                                                                   |
| --list-counters             | List the SNMP queries, metrics and aggregations of the collection, the options overriding them and the macros each section can read                                                                                                                                         |
| --version                   | Print the plugin version and the collection format it supports                                                                                                                                                                                                              |
| --help                      | Print this help message                                                                                                                                                                                                                                                     |

#### Options des modes

Les options disponibles pour chaque modèle de services sont listées ci-dessous :

<Tabs groupId="sync" queryString>
<TabItem value="Cpu" label="Cpu">

| Option             | Description                                                 |
|:-------------------|:------------------------------------------------------------|
| --warning-core     | Warning threshold for the metric 'core.cpu.usage.percent'.  |
| --critical-core    | Critical threshold for the metric 'core.cpu.usage.percent'. |
| --warning-average  | Warning threshold for the metric 'avg.cpu.usage.percent'.   |
| --critical-average | Critical threshold for the metric 'avg.cpu.usage.percent'.  |

</TabItem>
<TabItem value="Disk-Global" label="Disk-Global">

| Option           | Description                                                |
|:-----------------|:-----------------------------------------------------------|
| --warning-bytes  | Warning threshold for the metric 'storage.usage.bytes'.    |
| --critical-bytes | Critical threshold for the metric 'storage.usage.bytes'.   |
| --warning-prct   | Warning threshold for the metric 'storage.usage.percent'.  |
| --critical-prct  | Critical threshold for the metric 'storage.usage.percent'. |

</TabItem>
<TabItem value="Memory" label="Memory">

| Option                | Description                                               |
|:----------------------|:----------------------------------------------------------|
| --warning-free-bytes  | Warning threshold for the metric 'memory.free.bytes'.     |
| --critical-free-bytes | Critical threshold for the metric 'memory.free.bytes'.    |
| --warning-bytes       | Warning threshold for the metric 'memory.usage.bytes'.    |
| --critical-bytes      | Critical threshold for the metric 'memory.usage.bytes'.   |
| --warning-prct        | Warning threshold for the metric 'memory.usage.percent'.  |
| --critical-prct       | Critical threshold for the metric 'memory.usage.percent'. |

</TabItem>
<TabItem value="Process-Generic" label="Process-Generic">

| Option                    | Description                                               |
|:--------------------------|:----------------------------------------------------------|
| --warning-process-memory  | Warning threshold for the metric 'process.memory.bytes'.  |
| --critical-process-memory | Critical threshold for the metric 'process.memory.bytes'. |
| --warning-process-cpu     | Warning threshold for the metric 'process.cpu.percent'.   |
| --critical-process-cpu    | Critical threshold for the metric 'process.cpu.percent'.  |

</TabItem>
<TabItem value="Swap" label="Swap">

| Option                | Description                                             |
|:----------------------|:--------------------------------------------------------|
| --warning-free-bytes  | Warning threshold for the metric 'swap.free.bytes'.     |
| --critical-free-bytes | Critical threshold for the metric 'swap.free.bytes'.    |
| --warning-bytes       | Warning threshold for the metric 'swap.usage.bytes'.    |
| --critical-bytes      | Critical threshold for the metric 'swap.usage.bytes'.   |
| --warning-prct        | Warning threshold for the metric 'swap.usage.percent'.  |
| --critical-prct       | Critical threshold for the metric 'swap.usage.percent'. |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Option             | Description                                                |
|:-------------------|:-----------------------------------------------------------|
| --warning-seconds  | Warning threshold for the metric 'system.uptime.seconds'.  |
| --critical-seconds | Critical threshold for the metric 'system.uptime.seconds'. |

</TabItem>
</Tabs>

Pour un mode, la liste de toutes les options disponibles et leur signification peut être
affichée en ajoutant le paramètre `--help` à la commande :

```bash
/usr/lib/centreon/plugins/centreon-plugin-rust-snmp -H '10.0.0.1' -c 'my-snmp-community' -v '2c' \
	--json '/usr/lib/centreon/plugins/rs-collections/operatingsystems-linux-snmp/uptime.json' \
	--help
```

## Historique des modifications

- [26.12](../releases/release-notes.md#2026-12) - Enhancement: The Rust SNMP plugin now supports SNMP v1 and SNMP v3, added the SNMP v3 options (`--snmpv3-*`) to the commands.
- [26.09](../releases/release-notes.md#2026-09) - New connector: Initial release (experimental).
