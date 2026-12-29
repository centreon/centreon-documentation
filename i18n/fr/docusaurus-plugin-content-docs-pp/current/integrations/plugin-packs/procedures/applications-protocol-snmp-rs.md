---
id: applications-protocol-snmp-rs
title: Generic SNMP (Rust)
description: "Supervisez tout équipement compatible SNMP avec le plugin Rust SNMP, en bêta : durée de fonctionnement (uptime) et toute valeur numérique lue sur un OID."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> Expérimental : le plugin Rust centreon-plugin-rust-snmp est actuellement en phase beta.

## Dépendances du connecteur de supervision

Les connecteurs de supervision suivants sont automatiquement installés lors de l'installation du connecteur **Generic SNMP (Rust)** 
depuis la page **Configuration > Connecteurs > Connecteurs de supervision** :
* [Base Pack](./base-generic.md)

## Contenu du pack

### Modèles

Le connecteur de supervision **Generic SNMP (Rust)** apporte un modèle d'hôte :

* **App-Protocol-SNMP-Rs-custom**

Le connecteur apporte les modèles de service suivants
(classés selon le modèle d'hôte auquel ils sont rattachés) :

<Tabs groupId="sync" queryString>
<TabItem value="App-Protocol-SNMP-Rs-custom" label="App-Protocol-SNMP-Rs-custom">

| Alias  | Modèle de service                  | Description                                               |
|:-------|:-----------------------------------|:----------------------------------------------------------|
| Uptime | App-Protocol-SNMP-Uptime-Rs-custom | Durée depuis laquelle l'hôte fonctionne sans interruption |

> Les services listés ci-dessus sont créés automatiquement lorsque le modèle d'hôte **App-Protocol-SNMP-Rs-custom** est utilisé.

</TabItem>
<TabItem value="Non rattachés à un modèle d'hôte" label="Non rattachés à un modèle d'hôte">

| Alias         | Modèle de service                         | Description                               |
|:--------------|:------------------------------------------|:------------------------------------------|
| Numeric-Value | App-Protocol-SNMP-Numeric-Value-Rs-custom | Supervise une métrique sur un OID feuille |

> Les services listés ci-dessus ne sont pas créés automatiquement lorsqu'un modèle d'hôte est appliqué. Pour les utiliser, [créez un service manuellement](/docs/monitoring/basic-objects/services) et appliquez le modèle de service souhaité.

</TabItem>
</Tabs>

### Métriques & statuts collectés

Voici le tableau des services pour ce connecteur, détaillant les métriques et statuts rattachés à chaque service.

<Tabs groupId="sync">
<TabItem value="Numeric-Value" label="Numeric-Value">

| Nom                                                           | Unité                              |
|:--------------------------------------------------------------|:-----------------------------------|
| Valeur de la macro `PERFDATA_NAME` (par défaut : `my_metric`) | Valeur de la macro `PERFDATA_UNIT` |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Nom                   | Unité |
|:----------------------|:------|
| system.uptime.seconds | s     |

</TabItem>
</Tabs>

## Prérequis

### Configuration SNMP

L'agent SNMP doit être activé et configuré sur l'équipement. 
Veuillez vous référer à la documentation officielle du constructeur/éditeur. 
Il se peut que votre équipement nécessite qu'une liste d'adresses autorisées à l'interroger soit paramétrée. 
Veillez à ce que les adresses des collecteurs Centreon y figurent bien.

### SNMP v3

Pour utiliser SNMP v3, sélectionnez la version **3** dans le champ **Version SNMP** de l'hôte, puis renseignez la macro **SNMP\_V3\_USERNAME** et, selon le niveau de sécurité configuré sur l'agent, **SNMP\_V3\_AUTH\_PROTOCOL** et **SNMP\_V3\_AUTH\_PASSPHRASE** (authentification), **SNMP\_V3\_PRIV\_PROTOCOL** et **SNMP\_V3\_PRIV\_PASSPHRASE** (chiffrement). Les passphrases doivent comporter au moins 8 caractères.

### Flux réseau

La communication doit être possible sur le port UDP 161 depuis le collecteur
Centreon vers le serveur supervisé.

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
dnf install centreon-pack-applications-protocol-snmp-rs
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-applications-protocol-snmp-rs
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```bash
dnf install centreon-pack-applications-protocol-snmp-rs
```

</TabItem>
<TabItem value="Debian 11, 12 & 13" label="Debian 11, 12 & 13">

```bash
apt install centreon-pack-applications-protocol-snmp-rs
```

</TabItem>
</Tabs>

2. Quel que soit le type de la licence (*online* ou *offline*), installez le connecteur **Generic SNMP (Rust)**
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
dnf install centreon-plugin-applications-protocol-snmp-rs
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-applications-protocol-snmp-rs
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```bash
dnf install centreon-plugin-applications-protocol-snmp-rs
```

</TabItem>
<TabItem value="Debian 11, 12 & 13" label="Debian 11, 12 & 13">

```bash
apt install centreon-plugin-applications-protocol-snmp-rs
```

</TabItem>
</Tabs>

## Utiliser le connecteur de supervision

### Utiliser un modèle d'hôte issu du connecteur

1. Ajoutez un hôte à Centreon depuis la page **Configuration > Hôtes**.
2. Complétez les champs **Nom**, **Alias** & **IP Address/DNS** correspondant à votre ressource.
3. Appliquez le modèle d'hôte **App-Protocol-SNMP-Rs-custom**. Une liste de macros apparaît. Les macros vous permettent de définir comment le connecteur se connectera à la ressource, ainsi que de personnaliser le comportement du connecteur.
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

<Tabs groupId="sync">
<TabItem value="Numeric-Value" label="Numeric-Value">

| Macro             | Description                                                                                                                                                                                                       | Valeur par défaut                            | Obligatoire |
|:------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------------------------------|:-----------:|
| OID               | OID of the value to monitor, a single leaf OID (e.g. .1.3.6.1.4.1.2021.10.1.5.1). The result of the GET is available through the `{query}` macro. If empty, the collection queries sysUpTime (.1.3.6.1.2.1.1.3.0) |                                              |             |
| VALUE\_EXPRESSION | Expression computing the value from the raw one, `{query}` (e.g. `{query} / 10`)                                                                                                                                  | \{query\}                                    |             |
| PERFDATA\_NAME    | Name of the metric in the performance data                                                                                                                                                                        | my\_metric                                   |             |
| PERFDATA\_UNIT    | Unit of the metric (e.g. %, B, s)                                                                                                                                                                                 |                                              |             |
| WARNING           | Warning threshold for the metric                                                                                                                                                                                  |                                              |             |
| CRITICAL          | Critical threshold for the metric                                                                                                                                                                                 |                                              |             |
| OUTPUT\_OK        | Output message when the status is OK. `{metrics.value}` is replaced by the computed value                                                                                                                         | OK: current value is \{metrics.value\}       |             |
| OUTPUT\_WARNING   | Output message when the status is WARNING. `{metrics.value}` is replaced by the computed value                                                                                                                    | WARNING: current value is \{metrics.value\}  |             |
| OUTPUT\_CRITICAL  | Output message when the status is CRITICAL. `{metrics.value}` is replaced by the computed value                                                                                                                   | CRITICAL: current value is \{metrics.value\} |             |
| OUTPUT\_UNKNOWN   | Output message when the status is UNKNOWN. `{metrics.value}` is replaced by the computed value                                                                                                                    | UNKNOWN: current value is \{metrics.value\}  |             |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles).                                                                  |                                              |             |

> Par exemple, pour superviser la charge moyenne sur 1 minute d'un hôte Linux (UCD-SNMP-MIB), renseignez `.1.3.6.1.4.1.2021.10.1.5.1` dans **OID**, `{query} / 100` dans **VALUE_EXPRESSION**, `load1` dans **PERFDATA_NAME** et `4` dans **WARNING**.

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
	--json '/usr/lib/centreon/plugins/rs-collections/applications-protocol-snmp/uptime.json' \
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
ls /usr/lib/centreon/plugins/rs-collections/applications-protocol-snmp/
```

Le plugin apporte les modes suivants :

| Mode                                                                                                                                                                      | Modèle de service associé                     |
|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------------------------|
| cpu [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/cpu.json)]                                   | Non utilisé dans ce connecteur de supervision |
| processcount [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/processcount.json)]                 | Non utilisé dans ce connecteur de supervision |
| single-numeric-value [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/single-numeric-value.json)] | App-Protocol-SNMP-Numeric-Value-Rs-custom     |
| storage [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/storage.json)]                           | Non utilisé dans ce connecteur de supervision |
| sysdesc [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/sysdesc.json)]                           | Non utilisé dans ce connecteur de supervision |
| uptime [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/uptime.json)]                             | App-Protocol-SNMP-Uptime-Rs-custom            |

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
| --value-\<SUFFIX\>          | Expression computing the metric (e.g. `{query} / 10`)                                                                                                                                                                                                                       |
| --uom-\<SUFFIX\>            | Unit of the metric                                                                                                                                                                                                                                                          |
| --name-\<SUFFIX\>           | New name of the metric, in its perfdata                                                                                                                                                                                                                                     |
| --min-\<SUFFIX\>            | Minimum of the metric, in its perfdata                                                                                                                                                                                                                                      |
| --max-\<SUFFIX\>            | Maximum of the metric, in its perfdata                                                                                                                                                                                                                                      |
| --oid-\<NAME\>              | OID of the SNMP query named NAME in the collection                                                                                                                                                                                                                          |
| --output-\<FIELD\>          | Field of the output section (e.g. `--output-ok`, `--output-detail-ok`)                                                                                                                                                                                                      |
| --set \<PATH\>=\<VALUE\>    | Override a field of the collection (can be used multiple times)                                                                                                                                                                                                             |
| --check-format              | Check JSON file validity and exit (0: valid, 1: valid with warnings, 2: invalid, 3: unreadable file)                                                                                                                                                                        |
| --check-response            | Display raw SNMP response                                                                                                                                                                                                                                                   |
| --list-counters             | List the SNMP queries, metrics and aggregations of the collection, the options overriding them and the macros each section can read                                                                                                                                         |
| --version                   | Print the plugin version and the collection format it supports                                                                                                                                                                                                              |
| --help                      | Print this help message                                                                                                                                                                                                                                                     |

Les options `--<option>-<SUFFIX>` et `--oid-<NAME>` s'appliquent aux métriques et aux requêtes SNMP de la collection indiquée par `--json`. Utilisez `--list-counters` pour afficher les suffixes et noms disponibles pour une collection. Une valeur vide ne change rien.

#### Options des modes

Les options disponibles pour chaque modèle de services sont listées ci-dessous :

<Tabs groupId="sync">
<TabItem value="Numeric-Value" label="Numeric-Value">

| Option            | Description                        |
|:------------------|:-----------------------------------|
| --warning-metric  | Warning threshold for the metric.  |
| --critical-metric | Critical threshold for the metric. |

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
	--json '/usr/lib/centreon/plugins/rs-collections/applications-protocol-snmp/uptime.json' \
	--help
```

## Historique des modifications

- [26.12](../releases/release-notes.md#2026-12) - Enhancement: Added the **Numeric-Value** service template, which reads any SNMP value from service macros (OID, unit, thresholds, computation) without editing a collection file, based on community feedback. The Rust SNMP plugin now supports SNMP v1 and SNMP v3, added the SNMP v3 options (`--snmpv3-*`) to the commands.
- [26.09](../releases/release-notes.md#2026-09) - New connector: Initial release (experimental).
