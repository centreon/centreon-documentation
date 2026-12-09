---
id: hardware-storage-nimble-restapi
title: Nimble Storage Rest API
description: "Monitor HPE Nimble Storage arrays via REST API: array space usage, hardware health (disks, RAID, fans, PSUs), and volume space, throughput, and IOPS."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Connector dependencies

The following monitoring connectors will be installed when you install the **Nimble Storage Rest API** connector through the
**Configuration > Connectors > Monitoring Connectors** menu:
* [Base Pack](./base-generic.md)

## Pack assets

### Templates

The Monitoring Connector **Nimble Storage Rest API** brings a host template:

* **HW-Storage-Nimble-Restapi-custom**

The connector brings the following service templates (sorted by the host template they are attached to):

<Tabs groupId="sync" queryString>
<TabItem value="HW-Storage-Nimble-Restapi-custom" label="HW-Storage-Nimble-Restapi-custom">

| Service Alias | Service Template                          | Service Description |
|:--------------|:------------------------------------------|:--------------------|
| Arrays        | HW-Storage-Nimble-Arrays-Restapi-custom   | Check arrays        |
| Hardware      | HW-Storage-Nimble-Hardware-Restapi-custom | Check hardware      |
| Volumes       | HW-Storage-Nimble-Volumes-Restapi-custom  | Check volumes       |

> The services listed above are created automatically when the **HW-Storage-Nimble-Restapi-custom** host template is used.

</TabItem>
</Tabs>

### Collected metrics & status

Here is the list of services for this connector, detailing all metrics and statuses linked to each service.

<Tabs groupId="sync" queryString>
<TabItem value="Arrays" label="Arrays">

| Name                                                | Unit  |
|:----------------------------------------------------|:------|
| status                                              | N/A   |
| *arrays*#array.space.usage.bytes                    | B     |
| *arrays*#array.space.free.bytes                     | B     |
| *arrays*#array.space.usage.percentage               | %     |
| *arrays*#array.snapshots.compression.rate.count     | count |
| *arrays*#array.snapshots.space.reduction.rate.count | count |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Name                                | Unit  |
|:------------------------------------|:------|
| hardware.disk.state                 | N/A   |
| hardware.raid.state                 | N/A   |
| hardware.fan.state                  | N/A   |
| hardware.psu.state                  | N/A   |
| hardware.temperature.state          | N/A   |
| hardware.disk.count                 | count |
| hardware.fan.count                  | count |
| hardware.psu.count                  | count |
| hardware.temperature.count          | count |
| hardware.sensor.fan.speed.rpm       | rpm   |
| hardware.sensor.temperature.celsius | C     |

</TabItem>
<TabItem value="Volumes" label="Volumes">

| Name                                            | Unit  |
|:------------------------------------------------|:------|
| status                                          | N/A   |
| *volumes1*#volume.space.usage.bytes             | B     |
| *volumes2*#volume.space.usage.bytes             | B     |
| *volumes1*#volume.io.read.usage.bytespersecond  | B/s   |
| *volumes2*#volume.io.read.usage.bytespersecond  | B/s   |
| *volumes1*#volume.io.write.usage.bytespersecond | B/s   |
| *volumes2*#volume.io.write.usage.bytespersecond | B/s   |
| *volumes1*#volume.io.read.usage.iops            | iops  |
| *volumes2*#volume.io.read.usage.iops            | iops  |
| *volumes1*#volume.io.write.usage.iops           | iops  |
| *volumes2*#volume.io.write.usage.iops           | iops  |
| *volumes1*#volume.io.read.latency.milliseconds  | ms    |
| *volumes2*#volume.io.read.latency.milliseconds  | ms    |
| *volumes1*#volume.io.write.latency.milliseconds | ms    |
| *volumes2*#volume.io.write.latency.milliseconds | ms    |

</TabItem>
</Tabs>

## Prerequisites

### Nimble Rest API configuration

Make sure you can reach Nimble device over its API. Read the Prerequistes section of the [official HPE documentation](https://infosight.hpe.com/InfoSight/media/cms/active/public/pubs_REST_API_Reference_NOS_51x.whz/jun1455055569904).

## Installing the monitoring connector

### Pack

1. If the platform uses an *online* license, you can skip the package installation
instruction below as it is not required to have the connector displayed within the
**Configuration > Connectors > Monitoring Connectors** menu.
If the platform uses an *offline* license, install the package on the **central server**
with the command corresponding to the operating system's package manager:

<Tabs groupId="sync" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```bash
dnf install centreon-pack-hardware-storage-nimble-restapi
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-hardware-storage-nimble-restapi
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-pack-hardware-storage-nimble-restapi
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-pack-hardware-storage-nimble-restapi
```

</TabItem>
</Tabs>

2. Whatever the license type (*online* or *offline*), install the **Nimble Storage Rest API** connector through
the **Configuration > Connectors > Monitoring Connectors** menu.

### Plugin

Since Centreon 22.04, you can benefit from the 'Automatic plugin installation' feature.
When this feature is enabled, you can skip the installation part below.

You still have to manually install the plugin on the poller(s) when:
- Automatic plugin installation is turned off
- You want to run a discovery job from a poller that doesn't monitor any resource of this kind yet

> More information in the [Installing the plugin](/docs/monitoring/pluginpacks/#installing-the-plugin) section.

Use the commands below according to your operating system's package manager:

<Tabs groupId="sync" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```bash
dnf install centreon-plugin-Hardware-Storage-Nimble-Restapi
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-Hardware-Storage-Nimble-Restapi
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-plugin-hardware-storage-nimble-restapi
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-plugin-Hardware-Storage-Nimble-Restapi
```

</TabItem>
</Tabs>

## Using the monitoring connector

### Using a host template provided by the connector

1. Log into Centreon and add a new host through **Configuration > Hosts**.
2. Fill in the **Name**, **Alias** & **IP Address/DNS** fields according to your resource's settings.
3. Apply the **HW-Storage-Nimble-Restapi-custom** template to the host. A list of macros appears. Macros allow you to define how the connector will connect to the resource, and to customize the connector's behavior.
4. Fill in the macros you want. Some macros are mandatory.

| Macro           | Description                                                                                                                              | Default value | Mandatory |
|:----------------|:-----------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| APIUSERNAME     | Set username                                                                                                                             |               |     X     |
| APIPASSWORD     | Set password                                                                                                                             |               |     X     |
| APIPROTO        | Specify https if needed                                                                                                                  | https         |           |
| APIPORT         | Set port                                                                                                                                 | 5392          |           |
| APIEXTRAOPTIONS | Any extra option you may want to add to every command (a --verbose flag for example). All options are listed [here](#available-options). |               |           |

5. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The host appears in the list of hosts, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the host: it shows the values of the macros.

### Using a service template provided by the connector

1. If you have used a host template and checked **Create Services linked to the Template too**, the services linked to the template have been created automatically, using the corresponding service templates. Otherwise, [create manually the services you want](/docs/monitoring/basic-objects/services) and apply a service template to them.
2. Fill in the macros you want (e.g. to change the thresholds for the alerts). Some macros are mandatory (see the table below).

<Tabs groupId="sync" queryString>
<TabItem value="Arrays" label="Arrays">

| Macro                               | Description                                                                                                                            | Default value                 | Mandatory |
|:------------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------|:------------------------------|:---------:|
| FILTERNAME                          | Filter array name (can be a regexp)                                                                                                    |                               |           |
| FILTERCOUNTER                       | Only display some counters (regexp can be used). Example: --filter-counters='status'                                                   |                               |           |
| WARNINGSNAPSHOTSCOMPRESSIONRATE     | Threshold                                                                                                                              |                               |           |
| CRITICALSNAPSHOTSCOMPRESSIONRATE    | Threshold                                                                                                                              |                               |           |
| WARNINGSNAPSHOTSPACEREDUCTIONRATE   | Threshold                                                                                                                              |                               |           |
| CRITICALSNAPSHOTSSPACEREDUCTIONRATE | Threshold                                                                                                                              |                               |           |
| WARNINGSPACEUSAGE                   | Threshold                                                                                                                              |                               |           |
| CRITICALSPACEUSAGE                  | Threshold                                                                                                                              |                               |           |
| WARNINGSPACEUSAGEFREE               | Threshold                                                                                                                              |                               |           |
| CRITICALSPACEUSAGEFREE              | Threshold                                                                                                                              |                               |           |
| WARNINGSPACEUSAGEPRCT               | Threshold                                                                                                                              |                               |           |
| CRITICALSTATUS                      | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{status\}, %\{display\}           | %\{status\} =~ /unreachable/i |           |
| WARNINGSTATUS                       | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{status\}, %\{display\}            |                               |           |
| CRITICALUSAGEPRCT                   | Threshold                                                                                                                              |                               |           |
| EXTRAOPTIONS                        | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). | --verbose                     |           |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Macro        | Description                                                                                                                            | Default value     | Mandatory |
|:-------------|:---------------------------------------------------------------------------------------------------------------------------------------|:------------------|:---------:|
| COMPONENT    | Which component to check. Can be: 'disk', 'fan', 'psu', 'temperature'                                                                  | .*                |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). | --verbose         |           |

</TabItem>
<TabItem value="Volumes" label="Volumes">

| Macro                | Description                                                                                                                                           | Default value                                                       | Mandatory   |
|:---------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------------------------------------------------------------|:-----------:|
| FILTERNAME           | Filter volume name (can be a regexp)                                                                                                                  |                                                                     |             |
| WARNINGREAD          | Threshold                                                                                                                                             |                                                                     |             |
| CRITICALREAD         | Threshold                                                                                                                                             |                                                                     |             |
| WARNINGREADIOPS      | Threshold                                                                                                                                             |                                                                     |             |
| CRITICALREADIOPS     | Threshold                                                                                                                                             |                                                                     |             |
| WARNINGREADLATENCY   | Threshold                                                                                                                                             |                                                                     |             |
| CRITICALREADLATENCY  | Threshold                                                                                                                                             |                                                                     |             |
| WARNINGSPACEUSAGE    | Threshold                                                                                                                                             |                                                                     |             |
| CRITICALSPACEUSAGE   | Threshold                                                                                                                                             |                                                                     |             |
| WARNINGSTATUS        | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{state\}, %\{space\_level\_usage\}, %\{display\}  | %\{space\_usage\_level\} =~ /warning/                               |             |
| CRITICALSTATUS       | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{state\}, %\{space\_level\_usage\}, %\{display\} | %\{state\} !~ /online/i \|\| %\{space\_usage\_level\} =~ /critical/ |             |
| WARNINGWRITE         | Threshold                                                                                                                                             |                                                                     |             |
| CRITICALWRITE        | Threshold                                                                                                                                             |                                                                     |             |
| WARNINGWRITEIOPS     | Threshold                                                                                                                                             |                                                                     |             |
| WARNINGWRITELATENCY  | Threshold                                                                                                                                             |                                                                     |             |
| CRITICALWRITELATENCY | Threshold                                                                                                                                             |                                                                     |             |
| EXTRAOPTIONS         | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).                | --verbose                                                           |             |

</TabItem>
</Tabs>

3. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The service appears in the list of services, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the service: it shows the values of the macros.

## How to check in the CLI that the configuration is OK and what are the main options for?

Once the plugin is installed, log into your Centreon poller's CLI using the
**centreon-engine** user account (`su - centreon-engine`). Test that the connector 
is able to monitor a resource using a command like this one (replace the sample values by yours):

```bash
/usr/lib/centreon/plugins/centreon_nimble_restapi.pl \
	--plugin=storage::nimble::restapi::plugin.pm  \
	--mode=volumes \
	--hostname=10.0.0.1 \
	--port='5392' \
	--proto='https' \
	--api-username='' \
	--api-username='XXXX' \
	--api-password='XXXX'  \
	--filter-name='' \
	--warning-status='%\{space\_usage\_level\} =~ /warning/' \
	--critical-status='%\{state\} !~ /online/i || %\{space\_usage\_level\} =~ /critical/' \
	--warning-space-usage='' \
	--critical-space-usage='' \
	--warning-read='' \
	--critical-read='' \
	--warning-read-iops='' \
	--critical-read-iops='' \
	--warning-write='' \
	--critical-write='' \
	--warning-write-iops='' \
	--critical-write-iops='' \
	--warning-read-latency='' \
	--critical-read-latency='' \
	--warning-write-latency='' \
	--critical-write-latency='' \
	--verbose
```

The expected command output is shown below:

```bash
OK: All volumes are ok | 'volumes1#volume.space.usage.bytes'=98387B;;;0; 'volumes2#volume.space.usage.bytes'=39135B;;;0; 'volumes1#volume.io.read.usage.bytespersecond'=46285B/s;;;; 'volumes2#volume.io.read.usage.bytespersecond'=2707B/s;;;; 'volumes1#volume.io.write.usage.bytespersecond'=73065B/s;;;0; 'volumes2#volume.io.write.usage.bytespersecond'=82110B/s;;;0; 'volumes1#volume.io.read.usage.iops'=28429iops;;;0; 'volumes2#volume.io.read.usage.iops'=12947iops;;;0; 'volumes1#volume.io.write.usage.iops'=34406iops;;;0; 'volumes2#volume.io.write.usage.iops'=74962iops;;;0; 'volumes1#volume.io.read.latency.milliseconds'=24190ms;;;0; 'volumes2#volume.io.read.latency.milliseconds'=72704ms;;;0; 'volumes1#volume.io.write.latency.milliseconds'=78133ms;;;0; 'volumes2#volume.io.write.latency.milliseconds'=93135ms;;;0; 
```

### Troubleshooting

Please find the troubleshooting documentation for the API-based plugins in
this [chapter](../getting-started/how-to-guides/troubleshooting-plugins.md#http-and-api-checks).

### Available modes

In most cases, a mode corresponds to a service template. The mode appears in the execution command for the connector.
In the Centreon interface, you don't need to specify a mode explicitly: its use is implied when you apply a service template.
However, you will need to specify the correct mode for the template if you want to test the execution command for the 
connector in your terminal.

All available modes can be displayed by adding the `--list-mode` parameter to
the command:

```bash
/usr/lib/centreon/plugins/centreon_nimble_restapi.pl \
	--plugin=storage::nimble::restapi::plugin.pm  \
	--list-mode
```

The plugin brings the following modes:

| Mode                                                                                                                     | Linked service template                   |
|:-------------------------------------------------------------------------------------------------------------------------|:------------------------------------------|
| arrays [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/nimble/restapi/mode/arrays.pm)]     | HW-Storage-Nimble-Arrays-Restapi-custom   |
| hardware [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/nimble/restapi/mode/hardware.pm)] | HW-Storage-Nimble-Hardware-Restapi-custom |
| volumes [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/storage/nimble/restapi/mode/volumes.pm)]   | HW-Storage-Nimble-Volumes-Restapi-custom  |

### Available options

#### Generic options

All generic options are listed here:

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
| --change-short-output --change-long-output |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK~Up~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-short-output                      |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK~Up~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-long-output                       |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK~Up~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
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
| --http-peer-addr                           |   Set the address you want to connect to. Useful if hostname is only a vhost, to avoid IP resolution.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --proxyurl                                 |   Proxy URL. Example: http://my.proxy:3128                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --proxypac                                 |   Proxy pac file (can be a URL or a local file).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --insecure                                 |   Accept insecure SSL connections.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --http-backend                             |   Perl library to use for HTTP transactions. Possible values are: lwp (default) and curl.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --memcached                                |   Memcached server to use (only one server).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --redis-server                             |   Redis server to use (only one server). Syntax: address\[:port\]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --redis-attribute                          |   Set Redis Options (--redis-attribute="cnx\_timeout=5").                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --redis-db                                 |   Set Redis database index.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --failback-file                            |   Fall back on a local file if Redis connection fails.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --memexpiration                            |   Time to keep data in seconds (default: 86400).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --statefile-dir                            |   Define the cache directory (default: '/var/lib/centreon/centplugins').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --statefile-suffix                         |   Define a suffix to customize the statefile name (default: '').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --statefile-concat-cwd                     |   If used with the '--statefile-dir' option, the latter's value will be used as a sub-directory of the current working directory. Useful on Windows when the plugin is compiled, as the file system and permissions are different from Linux.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --statefile-format                         |   Define the format used to store the cache. Available formats: 'dumper', 'storable', 'json' (default).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --statefile-key                            |   Define the key to encrypt/decrypt the cache.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --statefile-cipher                         |   Define the cipher algorithm to encrypt the cache (default: 'AES').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --hostname                                 |   Set hostname.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --port                                     |   Set port (default: '5392').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --proto                                    |   Specify https if needed (default: 'https').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --api-username                             |   Set username.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --api-password                             |   Set password.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --timeout                                  |   Threshold for HTTP timeout (default: '30').                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

#### Modes options

All available options for each service template are listed below:

<Tabs groupId="sync" queryString>
<TabItem value="Arrays" label="Arrays">

| Option                   | Description                                                                                                                                                                 |
|:-------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters        |   Only display some counters (regexp can be used). Example: --filter-counters='status'                                                                                      |
| --filter-name            |   Filter array name (can be a regexp).                                                                                                                                      |
| --unknown-status         |   Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{status\}, %\{display\}                                               |
| --warning-status         |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{status\}, %\{display\}                                               |
| --critical-status        |   Define the conditions to match for the status to be CRITICAL (default: '%\{status\} =~ /unreachable/i'). You can use the following variables: %\{status\}, %\{display\}   |
| --warning-* --critical-* |   Thresholds. Can be: 'space-usage' (B), 'space-usage-free' (B), 'space-usage-prct' (%), 'snapshots-compression-rate', 'snapshots-space-reduction-rate'.                    |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Option               | Description                                                                                                                                                                                                               |
|:---------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --component          |   Which component to check (default: '.*'). Can be: 'disk', 'fan', 'psu', 'temperature'.                                                                                                                                  |
| --filter             |   Exclude the items given as a comma-separated list (example: --filter=psu). You can also exclude items from specific instances: --filter=fan,A:fan1                                                                      |
| --absent-problem     |   Return an error if a component is not 'present' (default is skipping).  It can be set globally or for a specific instance: --absent-problem='component\_name' or --absent-problem='component\_name,instance\_value'.    |
| --no-component       |   Define the expected status if no components are found (default: critical).                                                                                                                                              |
| --threshold-overload |   Use this option to override the status returned by the plugin when the status label matches a regular expression (syntax: section,\[instance,\]status,regexp). Example: --threshold-overload='sensor,WARNING,missing'   |
| --warning            |   Set warning threshold for 'fan', 'temperature' (syntax: section,\[instance,\]status,regexp) Example: --warning='temperature,.*,30' --warning='fan,.*,1000'                                                              |
| --critical           |   Set critical threshold for 'fan', 'temperature' (syntax: section,\[instance,\]status,regexp) Example: --critical='temperature,.*,40'                                                                                    |
| --warning-count-*    |   Define the warning threshold for the number of components of one type (replace '*' with the component type).                                                                                                            |
| --critical-count-*   |   Define the critical threshold for the number of components of one type (replace '*' with the component type).                                                                                                           |

</TabItem>
<TabItem value="Volumes" label="Volumes">

| Option                    | Description                                                                                                                                                                                                                                |
|:--------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters         |   Only display some counters (regexp can be used). Example: --filter-counters='status'                                                                                                                                                     |
| --filter-name             |   Filter volume name (can be a regexp).                                                                                                                                                                                                    |
| --filter-replication-role |   Filter volumes by replication role (can be a regexp).                                                                                                                                                                                    |
| --unknown-status          |   Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{state\}, %\{space\_level\_usage\}, %\{display\}                                                                                     |
| --warning-status          |   Define the conditions to match for the status to be WARNING (default: '%\{space\_usage\_level\} =~ /warning/'). You can use the following variables: %\{state\}, %\{space\_level\_usage\}, %\{display\}                                  |
| --critical-status         |   Define the conditions to match for the status to be CRITICAL (default: '%\{state\} !~ /online/i \|\| %\{space\_usage\_level\} =~ /critical/'). You can use the following variables: %\{state\}, %\{space\_level\_usage\}, %\{display\}   |
| --warning-* --critical-*  |   Thresholds. Can be: 'space-usage' (B), 'read' (B/s), 'read-iops', 'write' (B/s), 'write-iops', 'read-latency' (ms), 'write-latency' (ms).                                                                                                |

</TabItem>
</Tabs>

All available options for a given mode can be displayed by adding the
`--help` parameter to the command:

```bash
/usr/lib/centreon/plugins/centreon_nimble_restapi.pl \
	--plugin=storage::nimble::restapi::plugin.pm  \
	--mode=volumes \
	--help
```
