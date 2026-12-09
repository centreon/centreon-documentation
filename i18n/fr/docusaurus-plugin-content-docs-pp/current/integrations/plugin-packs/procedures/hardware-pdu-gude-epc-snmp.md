---
id: hardware-pdu-gude-epc-snmp
title: Gude EPC PDU SNMP
description: "Supervisez les PDU Gude EPC via SNMP : canaux d'alimentation, canaux à port unique, tension, courant et énergie, avec découverte des hôtes et services."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Dépendances du connecteur de supervision

Les connecteurs de supervision suivants sont automatiquement installés lors de l'installation du connecteur **Gude EPC SNMP** 
depuis la page **Configuration > Connecteurs > Connecteurs de supervision** :
* [Base Pack](./base-generic.md)

## Contenu du pack

### Modèles

Le connecteur de supervision **Gude EPC SNMP** apporte un modèle d'hôte :

* **HW-Pdu-Gude-Epc-SNMP-custom**

Le connecteur apporte les modèles de service suivants
(classés selon le modèle d'hôte auquel ils sont rattachés) :

<Tabs groupId="sync" queryString>
<TabItem value="HW-Pdu-Gude-Epc-SNMP-custom" label="HW-Pdu-Gude-Epc-SNMP-custom">

| Alias             | Modèle de service                             | Description                                 | Découverte |
|:------------------|:----------------------------------------------|:--------------------------------------------|:----------:|
| Power-Channels    | HW-Pdu-Gude-Epc-Power-Channels-SNMP-custom    | Contrôle les power channels                 |            |
| Sp-Power-Channels | HW-Pdu-Gude-Epc-Sp-Power-Channels-SNMP-custom | Contrôle les ports unitaires power channels |     X      |

> Les services listés ci-dessus sont créés automatiquement lorsque le modèle d'hôte **HW-Pdu-Gude-Epc-SNMP-custom** est utilisé.

> Si la case **Découverte** est cochée, cela signifie qu'une règle de découverte de service existe pour ce service.

</TabItem>
</Tabs>

### Règles de découverte

#### Découverte d'hôtes

| Nom de la règle | Description                                                                                                                                                                                                                                  |
|:----------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| SNMP Agents     | Découvre les ressources via un scan réseau SNMP. Installez le connecteur [Generic SNMP](./applications-protocol-snmp.md) pour obtenir la règle de découverte et créez un modificateur pour le modèle d'hôte **HW-Pdu-Gude-Epc-SNMP-custom**. |

Rendez-vous sur la [documentation dédiée](/docs/monitoring/discovery/hosts-discovery) pour en savoir plus sur la découverte automatique d'hôtes.

#### Découverte de services

| Nom de la règle                            | Description                                                  |
|:-------------------------------------------|:-------------------------------------------------------------|
| HW-Pdu-Gude-Epc-SNMP-Sp-Power-Channel-Name | Découvre les ports unitaires power channels et les supervise |

Rendez-vous sur la [documentation dédiée](/docs/monitoring/discovery/services-discovery)
pour en savoir plus sur la découverte automatique de services et sa [planification](/docs/monitoring/discovery/services-discovery/#règles-de-découverte).

### Métriques & statuts collectés

Voici le tableau des services pour ce connecteur, détaillant les métriques et statuts rattachés à chaque service.

<Tabs groupId="sync" queryString>
<TabItem value="Power-Channels" label="Power-Channels">

| Nom                                                               | Unité |
|:------------------------------------------------------------------|:------|
| pdu.power_channels.active.count                                   | count |
| status                                                            | N/A   |
| ovp-status                                                        | N/A   |
| ps-status                                                         | N/A   |
| *channels*#pdu.interface.power_channel.current.ampere             | A     |
| *channels*#pdu.interface.power_channel.energy.active.kilowatthour | kWh   |
| *channels*#pdu.interface.power_channel.frequency.hertz            | Hz    |
| phase-angle                                                       | N/A   |
| *channels*#pdu.interface.power_channel.active.watt                | W     |
| *channels*#pdu.interface.power_channel.power.apparent.voltampere  | VA    |
| *channels*#pdu.interface.power_channel.power.factor.count         | count |
| *channels*#pdu.interface.power_channel.power.reactive.voltampere  | Var   |
| *channels*#pdu.interface.power_channel.voltage.volt               | V     |

</TabItem>
<TabItem value="Sp-Power-Channels" label="Sp-Power-Channels">

| Nom                                                                     | Unité |
|:------------------------------------------------------------------------|:------|
| pdu.singleport_power_channels.total.count                               | count |
| state                                                                   | N/A   |
| state                                                                   | N/A   |
| status                                                                  | N/A   |
| status                                                                  | N/A   |
| *sp1*#pdu.interface.singleport_power_channel.current.ampere             | A     |
| *sp2*#pdu.interface.singleport_power_channel.current.ampere             | A     |
| *sp1*#pdu.interface.singleport_power_channel.energy.active.kilowatthour | kWh   |
| *sp2*#pdu.interface.singleport_power_channel.energy.active.kilowatthour | kWh   |
| *sp1*#pdu.interface.singleport_power_channel.frequency.hertz            | Hz    |
| *sp2*#pdu.interface.singleport_power_channel.frequency.hertz            | Hz    |
| phase-angle                                                             | N/A   |
| phase-angle                                                             | N/A   |
| *sp1*#pdu.power_channel.active.watt                                     | W     |
| *sp2*#pdu.power_channel.active.watt                                     | W     |
| *sp1*#pdu.interface.singleport_power_channel.power.apparent.voltampere  | VA    |
| *sp2*#pdu.interface.singleport_power_channel.power.apparent.voltampere  | VA    |
| *sp1*#pdu.interface.singleport_power_channel.power.factor.count         | count |
| *sp2*#pdu.interface.singleport_power_channel.power.factor.count         | count |
| *sp1*#pdu.interface.singleport_power_channel.power.reactive.voltampere  | Var   |
| *sp2*#pdu.interface.singleport_power_channel.power.reactive.voltampere  | Var   |
| *sp1*#pdu.interface.singleport_power_channel.voltage.volt               | V     |
| *sp2*#pdu.interface.singleport_power_channel.voltage.volt               | V     |

</TabItem>
</Tabs>

## Prérequis

### Configuration SNMP

L'agent SNMP doit être activé et configuré sur l'équipement. Référez vous à la documentation officielle. 
Il se peut que votre équipement nécessite qu'une liste d'adresses autorisées à l'interroger soit paramétrée. 
Veillez à ce que les adresses des collecteurs Centreon y figurent bien.

### Flux réseau

La communication doit être possible sur le port UDP 161 depuis le collecteur
Centreon vers la ressource supervisée.

## Installer le connecteur de supervision

### Pack

1. Si la plateforme est configurée avec une licence *online*, l'installation d'un paquet
n'est pas requise pour voir apparaître le connecteur dans le menu **Configuration > Connecteurs > Connecteurs de supervision**.
Au contraire, si la plateforme utilise une licence *offline*, installez le paquet
sur le **serveur central** via la commande correspondant au gestionnaire de paquets
associé à sa distribution :

<Tabs groupId="sync" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```bash
dnf install centreon-pack-hardware-pdu-gude-epc-snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-hardware-pdu-gude-epc-snmp
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-pack-hardware-pdu-gude-epc-snmp
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-pack-hardware-pdu-gude-epc-snmp
```

</TabItem>
</Tabs>

2. Quel que soit le type de la licence (*online* ou *offline*), installez le connecteur **Gude EPC SNMP**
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
dnf install centreon-plugin-Hardware-Pdu-Gude-Epc-Snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-Hardware-Pdu-Gude-Epc-Snmp
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-plugin-hardware-pdu-gude-epc-snmp
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-plugin-Hardware-Pdu-Gude-Epc-Snmp
```

</TabItem>
</Tabs>

## Utiliser le connecteur de supervision

### Utiliser un modèle d'hôte issu du connecteur

1. Ajoutez un hôte à Centreon depuis la page **Configuration > Hôtes**.
2. Complétez les champs **Nom**, **Alias** & **IP Address/DNS** correspondant à votre ressource.
3. Appliquez le modèle d'hôte **HW-Pdu-Gude-Epc-SNMP-custom**.

> Si vous utilisez SNMP en version 3, vous devez configurer les paramètres spécifiques associés via la macro **SNMPEXTRAOPTIONS**.
> Plus d'informations dans la section [Troubleshooting SNMP](../getting-started/how-to-guides/troubleshooting-plugins.md#mapping-des-options-snmpv3).

| Macro            | Description                                                                                                                                        | Valeur par défaut | Obligatoire |
|:-----------------|:---------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| SNMPEXTRAOPTIONS | Any extra option you may want to add to every command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). |                   |             |

4. [Déployez la configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). L'hôte apparaît dans la liste des hôtes supervisés, et dans la page **Statut des ressources**. La commande envoyée par le connecteur est indiquée dans le panneau de détails de l'hôte : celle-ci montre les valeurs des macros.

### Utiliser un modèle de service issu du connecteur

1. Si vous avez utilisé un modèle d'hôte et coché la case **Créer aussi les services liés aux modèles**, les services associés au modèle ont été créés automatiquement, avec les modèles de services correspondants. Sinon, [créez les services désirés manuellement](/docs/monitoring/basic-objects/services) et appliquez-leur un modèle de service.
2. Renseignez les macros désirées (par exemple, ajustez les seuils d'alerte). Les macros indiquées ci-dessous comme requises (**Obligatoire**) doivent être renseignées.

<Tabs groupId="sync" queryString>
<TabItem value="Power-Channels" label="Power-Channels">

| Macro                  | Description                                                                                                                                      | Valeur par défaut         | Obligatoire |
|:-----------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------------------|:-----------:|
| FILTERNAME             | Filter power channel interfaces by name (can be a regexp)                                                                                        |                           |             |
| WARNINGACTIVECHANNELS  | Threshold                                                                                                                                        |                           |             |
| CRITICALACTIVECHANNELS | Threshold                                                                                                                                        |                           |             |
| WARNINGCURRENT         | Threshold                                                                                                                                        |                           |             |
| CRITICALCURRENT        | Threshold                                                                                                                                        |                           |             |
| WARNINGENERGY          | Threshold                                                                                                                                        |                           |             |
| CRITICALENERGY         | Threshold                                                                                                                                        |                           |             |
| WARNINGFREQUENCY       | Threshold                                                                                                                                        |                           |             |
| CRITICALFREQUENCY      | Threshold                                                                                                                                        |                           |             |
| CRITICALOVPSTATUS      | Critical threshold for OVP (OverVoltage Protection) status                                                                                       | %\{ovp\_status\} !~ /ok/i |             |
| WARNINGOVPSTATUS       | Warning threshold for OVP (OverVoltage Protection) status                                                                                        |                           |             |
| WARNINGPHASEANGLE      | Threshold                                                                                                                                        |                           |             |
| CRITICALPHASEANGLE     | Threshold                                                                                                                                        |                           |             |
| WARNINGPOWERACTIVE     | Threshold                                                                                                                                        |                           |             |
| CRITICALPOWERACTIVE    | Threshold                                                                                                                                        |                           |             |
| WARNINGPOWERAPPARENT   | Threshold                                                                                                                                        |                           |             |
| CRITICALPOWERAPPARENT  | Threshold                                                                                                                                        |                           |             |
| WARNINGPOWERFACTOR     | Threshold                                                                                                                                        |                           |             |
| CRITICALPOWERFACTOR    | Threshold                                                                                                                                        |                           |             |
| WARNINGPOWERREACTIVE   | Threshold                                                                                                                                        |                           |             |
| CRITICALPOWERREACTIVE  | Threshold                                                                                                                                        |                           |             |
| CRITICALPSSTATUS       | Critical threshold for power supply status                                                                                                       | %\{ps\_status\} !~ /up/i  |             |
| WARNINGPSSTATUS        | Warning threshold for power supply status                                                                                                        |                           |             |
| CRITICALSTATUS         | Critical threshold for channel status                                                                                                            | %\{status\} !~ /valid/i   |             |
| WARNINGSTATUS          | Warning threshold for channel status                                                                                                             |                           |             |
| WARNINGVOLTAGE         | Threshold                                                                                                                                        |                           |             |
| CRITICALVOLTAGE        | Threshold                                                                                                                                        |                           |             |
| EXTRAOPTIONS           | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose                 |             |

</TabItem>
<TabItem value="Sp-Power-Channels" label="Sp-Power-Channels">

| Macro                    | Description                                                                                                                                      | Valeur par défaut | Obligatoire |
|:-------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| FILTERNAME               | Filter single port power channels by name (can be a regexp)                                                                                      |                   |             |
| WARNINGCURRENT           | Threshold                                                                                                                                        |                   |             |
| CRITICALCURRENT          | Threshold                                                                                                                                        |                   |             |
| WARNINGENERGY            | Threshold                                                                                                                                        |                   |             |
| CRITICALENERGY           | Threshold                                                                                                                                        |                   |             |
| WARNINGFREQUENCY         | Threshold                                                                                                                                        |                   |             |
| CRITICALFREQUENCY        | Threshold                                                                                                                                        |                   |             |
| WARNINGPHASEANGLE        | Threshold                                                                                                                                        |                   |             |
| CRITICALPHASEANGLE       | Threshold                                                                                                                                        |                   |             |
| WARNINGPOWERACTIVE       | Threshold                                                                                                                                        |                   |             |
| CRITICALPOWERACTIVE      | Threshold                                                                                                                                        |                   |             |
| WARNINGPOWERAPPARENT     | Threshold                                                                                                                                        |                   |             |
| CRITICALPOWERAPPARENT    | Threshold                                                                                                                                        |                   |             |
| WARNINGPOWERFACTOR       | Threshold                                                                                                                                        |                   |             |
| CRITICALPOWERFACTOR      | Threshold                                                                                                                                        |                   |             |
| WARNINGPOWERREACTIVE     | Threshold                                                                                                                                        |                   |             |
| CRITICALPOWERREACTIVE    | Threshold                                                                                                                                        |                   |             |
| WARNINGSTATE             | Warning threshold for single port state                                                                                                          |                   |             |
| CRITICALSTATE            | Critical threshold for single port state                                                                                                         |                   |             |
| WARNINGSTATUS            | Warning threshold for for single port status                                                                                                     |                   |             |
| CRITICALSTATUS           | Critical threshold for for single port status                                                                                                    |                   |             |
| WARNINGTOTALSINGLEPORTS  | Threshold                                                                                                                                        |                   |             |
| CRITICALTOTALSINGLEPORTS | Threshold                                                                                                                                        |                   |             |
| WARNINGVOLTAGE           | Threshold                                                                                                                                        |                   |             |
| CRITICALVOLTAGE          | Threshold                                                                                                                                        |                   |             |
| EXTRAOPTIONS             | Any extra option you may want to add to the command (a --verbose flag for example). Toutes les options sont listées [ici](#options-disponibles). | --verbose         |             |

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
/usr/lib/centreon/plugins/centreon_pdu_gude_epc_snmp.pl  \
	--plugin=hardware::pdu::gude::epc::snmp::plugin \
	--mode=sp-power-channels \
	--hostname='10.0.0.1' \
	--snmp-version='2c' \
	--snmp-community='my-snmp-community'  \
	--filter-name='' \
	--warning-state='' \
	--critical-state='' \
	--warning-status='' \
	--critical-status='' \
	--warning-current='' \
	--critical-current='' \
	--warning-energy='' \
	--critical-energy='' \
	--warning-frequency='' \
	--critical-frequency='' \
	--warning-phase-angle='' \
	--critical-phase-angle='' \
	--warning-power-active='' \
	--critical-power-active='' \
	--warning-power-apparent='' \
	--critical-power-apparent='' \
	--warning-power-factor='' \
	--critical-power-factor='' \
	--warning-power-reactive='' \
	--critical-power-reactive='' \
	--warning-voltage='' \
	--critical-voltage='' \
	--warning-total-singleports='' \
	--critical-total-singleports='' \
	--verbose
```

La commande devrait retourner un message de sortie similaire à :

```bash
OK: 24395 single port(s) All single port power channel interfaces are ok | 'pdu.singleport_power_channels.total.count'=24395;;;0; 'sp1#pdu.interface.singleport_power_channel.current.ampere'=70611A;;;0; 'sp2#pdu.interface.singleport_power_channel.current.ampere'=3284A;;;0; 'sp1#pdu.interface.singleport_power_channel.energy.active.kilowatthour'=21254kWh;;;0; 'sp2#pdu.interface.singleport_power_channel.energy.active.kilowatthour'=70640kWh;;;0; 'sp1#pdu.interface.singleport_power_channel.frequency.hertz'=22842Hz;;;0; 'sp2#pdu.interface.singleport_power_channel.frequency.hertz'=13504Hz;;;0; 'sp1#pdu.interface.singleport_power_channel.phase.angle.degree'=95850;;;0; 'sp2#pdu.interface.singleport_power_channel.phase.angle.degree'=80038;;;0; 'sp1#pdu.power_channel.active.watt'=36789W;;;; 'sp2#pdu.power_channel.active.watt'=68356W;;;; 'sp1#pdu.interface.singleport_power_channel.power.apparent.voltampere'=53443VA;;;; 'sp2#pdu.interface.singleport_power_channel.power.apparent.voltampere'=43459VA;;;; 'sp1#pdu.interface.singleport_power_channel.power.factor.count'=38564;;;0; 'sp2#pdu.interface.singleport_power_channel.power.factor.count'=93150;;;0; 'sp1#pdu.interface.singleport_power_channel.power.reactive.voltampere'=79853Var;;;; 'sp2#pdu.interface.singleport_power_channel.power.reactive.voltampere'=32397Var;;;; 'sp1#pdu.interface.singleport_power_channel.voltage.volt'=44717V;;;0; 'sp2#pdu.interface.singleport_power_channel.voltage.volt'=33693V;;;0; 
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
/usr/lib/centreon/plugins/centreon_pdu_gude_epc_snmp.pl  \
	--plugin=hardware::pdu::gude::epc::snmp::plugin \
	--list-mode
```

Le plugin apporte les modes suivants :

| Mode                                                                                                                                                  | Modèle de service associé                     |
|:------------------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------------------------|
| list-sp-power-channels [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/hardware/pdu/gude/epc/snmp/mode/listsppowerchannels.pm)] | Used for service discovery                    |
| power-channels [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/hardware/pdu/gude/epc/snmp/mode/powerchannels.pm)]               | HW-Pdu-Gude-Epc-Power-Channels-SNMP-custom    |
| sp-power-channels [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/hardware/pdu/gude/epc/snmp/mode/sppowerchannels.pm)]          | HW-Pdu-Gude-Epc-Sp-Power-Channels-SNMP-custom |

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
| --pass-manager                             |   Define the password manager you want to use. Supported managers are: environment, file, keepass, hashicorpvault and teampass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --hostname                                 |   Name or address of the host to monitor (mandatory).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --snmp-community                           |   SNMP community (default value: public). It is recommended to use a read-only community.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --snmp-version                             |   Version of the SNMP protocol. 1 for SNMP v1 (default), 2 for SNMP v2c, 3 for SNMP v3.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --snmp-port                                |   UDP port to send the SNMP request to (default: 161).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --snmp-timeout                             |   Time to wait before sending the request again if no reply has been received, in seconds (default: 1). See also --snmp-retries.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --snmp-retries                             |   Maximum number of retries (default: 5).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --maxrepetitions                           |   Max repetitions value (default: 50) (only for SNMP v2 and v3).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --subsetleef                               |   How many OID values per SNMP request (default: 50) (for get\_leef method. Be cautious when you set it. Prefer to let the default value).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --snmp-autoreduce                          |    Progressively reduce the number of requested OIDs in bulk mode. Use it in case of SNMP errors (by default, the number is divided by 2).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --snmp-force-getnext                       |   Use SNMP getnext function in SNMP v2c and v3. This will request one OID at a time.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --snmp-cache-file                          |   Use SNMP cache file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --snmp-username                            |   SNMP v3 only: User name (securityName).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --authpassphrase                           |   SNMP v3 only: Pass phrase hashed using the authentication protocol defined in the  --authprotocol option.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --authprotocol                             |   SNMP v3 only: Authentication protocol: MD5\|SHA. Since net-snmp 5.9.1: SHA224\|SHA256\|SHA384\|SHA512.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --privpassphrase                           |   SNMP v3 only: Privacy pass phrase (privPassword) to encrypt messages using the protocol defined in the --privprotocol option.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --privprotocol                             |   SNMP v3 only: Privacy protocol (privProtocol) used to encrypt messages. Supported protocols are: DES\|AES and since net-snmp 5.9.1: AES192\|AES192C\|AES256\|AES256C.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --contextname                              |   SNMP v3 only: Context name (contextName), if relevant for the monitored host.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --contextengineid                          |   SNMP v3 only: Context engine ID (contextEngineID), if relevant for the monitored host, given  as a hexadecimal string.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --securityengineid                         |   SNMP v3 only: Security engine ID, given as a hexadecimal string.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --snmp-errors-exit                         |   Expected status in case of SNMP error or timeout. Possible values are ok, warning, critical and unknown (default).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --snmp-tls-transport                       |   Transport protocol for TLS communication (can be: 'dtlsudp', 'tlstcp').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --snmp-tls-our-identity                    |   X.509 certificate to identify ourselves. Can be the path to the certificate file or its contents.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --snmp-tls-their-identity                  |   X.509 certificate to identify the remote host. Can be the path to the  certificate file or its contents. This option is unnecessary if the certificate is already trusted by your system.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --snmp-tls-their-hostname                  |   Common Name (CN) expected in the certificate sent by the host if it differs from the value of the --hostname parameter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --snmp-tls-trust-cert                      |   A trusted CA certificate used to verify a remote host's certificate.  If you use this option, you must also  define --snmp-tls-their-hostname.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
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

#### Options des modes

Les options disponibles pour chaque modèle de services sont listées ci-dessous :

<Tabs groupId="sync" queryString>
<TabItem value="Power-Channels" label="Power-Channels">

| Option                | Description                                                                                                                                                                      |
|:----------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-name         |   Filter power channel interfaces by name (can be a regexp).                                                                                                                     |
| --warning-status      |   Warning threshold for channel status.                                                                                                                                          |
| --critical-status     |   Critical threshold for channel status (default: '%\{status\} !~ /valid/i')                                                                                                     |
| --warning-ovp-status  |   Warning threshold for OVP (OverVoltage Protection) status.                                                                                                                     |
| --critical-ovp-status |   Critical threshold for OVP (OverVoltage Protection) status (default: '%\{ovp\_status\} !~ /ok/i')                                                                              |
| --warning-ps-status   |   Warning threshold for power supply status.                                                                                                                                     |
| --critical-ps-status  |   Critical threshold for power supply status (default: '%\{ps\_status\} !~ /up/i')                                                                                               |
| --warning-*           |   Warning threshold. Can be: 'active-channels', 'current', 'energy', 'frequency', 'phase-angle', 'power-active', 'power-apparent', 'power-factor', 'power-reactive', 'voltage'   |
| --critical-*          |   Can be: 'active-channels', 'current', 'energy', 'frequency', 'phase-angle', 'power-active', 'power-apparent', 'power-factor', 'power-reactive', 'voltage'                      |

</TabItem>
<TabItem value="Sp-Power-Channels" label="Sp-Power-Channels">

| Option            | Description                                                                                                                                                                      |
|:------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-name     |   Filter single port power channels by name (can be a regexp).                                                                                                                   |
| --skip-poweredoff |   Exclude the single ports that have been powered off.                                                                                                                           |
| --warning-state   |   Warning threshold for single port state.                                                                                                                                       |
| --critical-state  |   Critical threshold for single port state.                                                                                                                                      |
| --warning-status  |   Warning threshold for for single port status.                                                                                                                                  |
| --critical-status |   Critical threshold for for single port status.                                                                                                                                 |
| --warning-*       |   Warning threshold. Can be: 'active-channels', 'current', 'energy', 'frequency', 'phase-angle', 'power-active', 'power-apparent', 'power-factor', 'power-reactive', 'voltage'   |
| --critical-*      |   Can be: 'active-channels', 'current', 'energy', 'frequency', 'phase-angle', 'power-active', 'power-apparent', 'power-factor', 'power-reactive', 'voltage'                      |

</TabItem>
</Tabs>

Pour un mode, la liste de toutes les options disponibles et leur signification peut être
affichée en ajoutant le paramètre `--help` à la commande :

```bash
/usr/lib/centreon/plugins/centreon_pdu_gude_epc_snmp.pl  \
	--plugin=hardware::pdu::gude::epc::snmp::plugin \
	--mode=sp-power-channels \
	--help
```
