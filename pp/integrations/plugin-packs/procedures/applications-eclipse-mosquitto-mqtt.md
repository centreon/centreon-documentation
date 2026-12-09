---
id: applications-eclipse-mosquitto-mqtt
title: Eclipse Mosquitto MQTT
description: "Monitor Eclipse Mosquitto brokers via MQTT: connected clients, message statistics, and uptime, plus numeric or string values read from any topic."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Pack assets

### Templates

The Monitoring Connector **Eclipse Mosquitto MQTT** brings a host template:

* **App-Eclipse-Mosquitto-Mqtt-custom**

The connector brings the following service templates (sorted by the host template they are attached to):

<Tabs groupId="sync" queryString>
<TabItem value="App-Eclipse-Mosquitto-Mqtt-custom" label="App-Eclipse-Mosquitto-Mqtt-custom">

| Service Alias | Service Template                           | Service Description                                  |
|:--------------|:-------------------------------------------|:-----------------------------------------------------|
| Clients       | App-Eclipse-Mosquitto-Mqtt-Clients-custom  | Check the number of connected clients |
| Messages      | App-Eclipse-Mosquitto-Mqtt-Messages-custom | Check messages statistics                           |
| Uptime        | App-Eclipse-Mosquitto-Mqtt-Uptime-custom   | Time since the server has been working and available |

> The services listed above are created automatically when the **App-Eclipse-Mosquitto-Mqtt-custom** host template is used.

</TabItem>
<TabItem value="Not attached to a host template" label="Not attached to a host template">

| Service Alias | Service Template                                | Service Description                                     |
|:--------------|:------------------------------------------------|:--------------------------------------------------------|
| Numeric-Value | App-Eclipse-Mosquitto-Mqtt-Numeric-Value-custom | Check that retrieves a digital value from a topic |
| String-Value  | App-Eclipse-Mosquitto-Mqtt-String-Value-custom  | Check that retrieves a string value from a topic  |

> The services listed above are not created automatically when a host template is applied. To use them, [create a service manually](/docs/monitoring/basic-objects/services), then apply the service template you want.

</TabItem>
</Tabs>

### Collected metrics & status

Here is the list of services for this connector, detailing all metrics linked to each service.

<Tabs groupId="sync" queryString>
<TabItem value="Clients" label="Clients">

| Metric name           | Unit  |
|:----------------------|:------|
| client.connected | count     |
| client.maximum | count     |
| client.active | count     |
| client.inactive | count     |

</TabItem>
<TabItem value="Messages" label="Messages">

| Metric name           | Unit  |
|:----------------------|:------|
| messages.stored | count     |
| messages.received | count     |
| messages.sent | count     |

</TabItem>
<TabItem value="Numeric-Value" label="Numeric-Value">

The obtained metrics depend fully on the configuration.

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="String-Value" label="String-Value">

No metrics for this service.

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Metric name           | Unit  |
|:----------------------|:------|
| system.uptime.seconds | s     |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
</Tabs>

## Prerequisites

The **Eclipse Mosquitto MQTT** monitoring connector needs network access to the **Eclipse Mosquitto MQTT** instance.
If the **Eclipse Mosquitto MQTT** server is configured to use SSL, make sure the server's certificate is recognized by the poller, or that the certification authority's certificate is present on it. Otherwise, the host will have to monitor without controlling the certificate's legitimacy.
If the **Eclipse Mosquitto MQTT** server is configured to use authentication, make your have a read-only account.

## Installing the monitoring connector

### Pack

 The installation procedures for monitoring connectors are slightly different depending on [whether your license is offline or online](../getting-started/how-to-guides/connectors-licenses.md).


1. If the platform uses an *online* license, you can skip the package installation
instruction below as it is not required to have the connector displayed within the
**Configuration > Connectors > Monitoring Connectors** menu.
If the platform uses an *offline* license, install the package on the **central server**
with the command corresponding to the operating system's package manager:

<Tabs groupId="sync" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```bash
dnf install centreon-pack-applications-eclipse-mosquitto-mqtt
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-applications-eclipse-mosquitto-mqtt
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-pack-applications-eclipse-mosquitto-mqtt
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-pack-applications-eclipse-mosquitto-mqtt
```

</TabItem>
</Tabs>

2. Whatever the license type (*online* or *offline*), install the **Eclipse Mosquitto MQTT** connector through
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
dnf install centreon-plugin-Applications-Eclipse-Mosquitto-MQTT
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-Applications-Eclipse-Mosquitto-MQTT
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-plugin-applications-eclipse-mosquitto-mqtt
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-plugin-Applications-Eclipse-Mosquitto-MQTT
```

</TabItem>
</Tabs>

## Using the monitoring connector

### Using a host template provided by the connector

1. Log into Centreon and add a new host through **Configuration > Hosts**.
2. Fill in the **Name**, **Alias** & **IP Address/DNS** fields according to your resource's settings.
3. Apply the **App-Eclipse-Mosquitto-Mqtt-custom** template to the host. A list of macros appears. Macros allow you to define how the connector will connect to the resource, and to customize the connector's behavior.
4. Fill in the macros you want. Some macros are mandatory.

| Macro              | Description                                                                                          | Default value     | Mandatory   |
|:-------------------|:-----------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| MQTTUSERNAME       | MQTT username                                                                                        |                   |             |
| MQTTPASSWORD       | MQTT password                                                                                        |                   |             |
| MQTTPORT           | Port used by MQTT (default: 8883)                                                                    | 8883              |             |
| MQTTCACERTIFICATE  | CA certificate file                                                                                  |                   |             |
| MQTTSSL            | Use SSL for MQTT connection (default: 1)                                                             | 1                 |             |
| MQTTSSLCERTIFICATE | Client SSL certificate file                                                                          |                   |             |
| MQTTSSLKEY         | Client SSL key file                                                                                  |                   |             |
| MQTTEXTRAOPTIONS   | Any extra option you may want to add to every command (a --verbose flag for example). All options are listed [here](#available-options). |                   |             |

5. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The host appears in the list of hosts, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the host: it shows the values of the macros.

### Using a service template provided by the connector

1. If you have used a host template and checked **Create Services linked to the Template too**, the services linked to the template have been created automatically, using the corresponding service templates. Otherwise, [create manually the services you want](/docs/monitoring/basic-objects/services) and apply a service template to them.
2. Fill in the macros you want (e.g. to change the thresholds for the alerts). Some macros are mandatory (see the table below).

<Tabs groupId="sync" queryString>
<TabItem value="Clients" label="Clients">

| Macro                    | Description                                                                                        | Default value     | Mandatory   |
|:-------------------------|:---------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNINGCLIENTSACTIVE     | Threshold                                                                                          |                   |             |
| CRITICALCLIENTSACTIVE    | Threshold                                                                                          |                   |             |
| WARNINGCLIENTSCONNECTED  | Threshold                                                                                          |                   |             |
| CRITICALCLIENTSCONNECTED | Threshold                                                                                          |                   |             |
| WARNINGCLIENTSINACTIVE   | Threshold                                                                                          |                   |             |
| CRITICALCLIENTSINACTIVE  | Threshold                                                                                          |                   |             |
| WARNINGCLIENTSMAXIMUM    | Threshold                                                                                          |                   |             |
| CRITICALCLIENTSMAXIMUM   | Threshold                                                                                          |                   |             |
| EXTRAOPTIONS             | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |                   |             |

</TabItem>
<TabItem value="Messages" label="Messages">

| Macro                    | Description                                                                                        | Default value     | Mandatory   |
|:-------------------------|:---------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNINGMESSAGESRECEIVED  | Threshold                                                                                          |                   |             |
| CRITICALMESSAGESRECEIVED | Threshold                                                                                          |                   |             |
| WARNINGMESSAGESSENT      | Threshold                                                                                          |                   |             |
| CRITICALMESSAGESSENT     | Threshold                                                                                          |                   |             |
| WARNINGMESSAGESSTORED    | Threshold                                                                                          |                   |             |
| CRITICALMESSAGESSTORED   | Threshold                                                                                          |                   |             |
| EXTRAOPTIONS             | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |                   |             |

</TabItem>
<TabItem value="Numeric-Value" label="Numeric-Value">

| Macro            | Description                                                                                        | Default value     | Mandatory |
|:-----------------|:---------------------------------------------------------------------------------------------------|:------------------|:---------:|
| PERFDATANAME     | Perfdata name in perfdata output (default: 'value')                                                | value             |           |
| TOPIC            | Topic value to check                                                                               |                   |     X     |
| EXTRACTEDPATTERN | Define a pattern to extract a number from the returned string                                      |                   |           |
| FORMAT           | Output format (default: 'current value is %s')                                                     |                   |           |
| FORMATCUSTOM     | Apply a custom change on the value(example to multiply the value: --format-custom='* 8')           |                   |           |
| PERFDATAUNIT     | Perfdata unit in perfdata output (default: '')                                                     |                   |           |
| PERFDATAMIN      | Minimum value to add in perfdata output (default: '')                                              |                   |           |
| PERFDATAMAX      | Maximum value to add in perfdata output (default: '')                                              |                   |           |
| WARNING          | Warning threshold                                                                                  |                   |           |
| CRITICAL         | Critical threshold                                                                                 |                   |           |
| EXTRAOPTIONS     | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |                   |           |

</TabItem>
<TabItem value="String-Value" label="String-Value">

| Macro          | Description                                                                                        | Default value     | Mandatory |
|:---------------|:---------------------------------------------------------------------------------------------------|:------------------|:---------:|
| FORMATOK       | Threshold                                                                                          | value: %\{value\}   |           |
| FORMATUNKNOWN  | Threshold                                                                                          | value: %\{value\}   |           |
| TOPIC          | Topic value to check                                                                               |                   |     X     |
| FORMATCUSTOM   | Apply a custom change on the value                                                                 |                   |           |
| UNKNOWNREGEXP  |                                                                                                    |                   |           |
| FORMATWARNING  | Threshold                                                                                          | value: %\{value\}   |           |
| FORMATCRITICAL | Threshold                                                                                          | value: %\{value\}   |           |
| WARNINGREGEXP  | Return Warning if the topic value match the regexp                                                 |                   |           |
| CRITICALREGEXP | Return Critical if the topic value match the regexp                                                |                   |           |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |                   |           |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Macro          | Description                                                                                        | Default value     | Mandatory   |
|:---------------|:---------------------------------------------------------------------------------------------------|:------------------|:-----------:|
| WARNINGUPTIME  | Warning threshold                                                                                  |                   |             |
| CRITICALUPTIME | Critical threshold                                                                                 |                   |             |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |                   |             |

</TabItem>
</Tabs>

3. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The service appears in the list of services, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the service: it shows the values of the macros.

## How to check in the CLI that the configuration is OK and what are the main options for?

Once the plugin is installed, log into your Centreon poller's CLI using the
**centreon-engine** user account (`su - centreon-engine`). Test that the connector 
is able to monitor a resource using a command like this one (replace the sample values by yours):

```bash
/usr/lib/centreon/plugins/centreon_eclipse_mosquitto_mqtt.pl \
	--plugin=apps::eclipse::mosquitto::mqtt::plugin \
	--mode=messages \
	--hostname='test.mosquitto.org' \
	--mqtt-port='1883' \
	--mqtt-ca-certificate='' \
	--mqtt-ssl-certificate='' \
	--mqtt-ssl-key='' \
	--mqtt-username='' \
	--mqtt-password='' \
	--mqtt-ssl='0'  \
	--warning-messages-stored='' \
	--critical-messages-stored='' \
	--warning-messages-received='' \
	--critical-messages-received='' \
	--warning-messages-sent='' \
	--critical-messages-sent=''
```

The expected command output is shown below:

```bash
OK: Stored messages: 73830, Received messages: 3281515467, Sent messages: 27697734205 | 'stored_messages'=73830;;;0; 'received_messages'=3281515467;;;0; 'sent_messages'=27697734205;;;0;

```

### Troubleshooting

Please find the [troubleshooting documentation](../getting-started/how-to-guides/troubleshooting-plugins.md)
for Centreon Plugins typical issues.

### Available modes

In most cases, a mode corresponds to a service template. The mode appears in the execution command for the connector.
In the Centreon interface, you don't need to specify a mode explicitly: its use is implied when you apply a service template.
However, you will need to specify the correct mode for the template if you want to test the execution command for the 
connector in your terminal.

All available modes can be displayed by adding the `--list-mode` parameter to
the command:

```bash
/usr/lib/centreon/plugins/centreon_eclipse_mosquitto_mqtt.pl \
	--plugin=apps::eclipse::mosquitto::mqtt::plugin \
	--list-mode
```

The plugin brings the following modes:

| Mode                                                                                                                                   | Linked service template                         |
|:---------------------------------------------------------------------------------------------------------------------------------------|:------------------------------------------------|
| clients [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/eclipse/mosquitto/mqtt/mode/clients.pm)]            | App-Eclipse-Mosquitto-Mqtt-Clients-custom       |
| messages [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/eclipse/mosquitto/mqtt/mode/messages.pm)]          | App-Eclipse-Mosquitto-Mqtt-Messages-custom      |
| numeric-value [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/eclipse/mosquitto/mqtt/mode/numericvalue.pm)] | App-Eclipse-Mosquitto-Mqtt-Numeric-Value-custom |
| string-value [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/eclipse/mosquitto/mqtt/mode/stringvalue.pm)]   | App-Eclipse-Mosquitto-Mqtt-String-Value-custom  |
| uptime [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/apps/eclipse/mosquitto/mqtt/mode/uptime.pm)]              | App-Eclipse-Mosquitto-Mqtt-Uptime-custom        |

### Available options

#### Generic options

All generic options are listed here:

| Option                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|:-------------------------------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --mode                                     | Define the mode in which you want the plugin to be executed (see --list-mode).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --dyn-mode                                 | Specify a mode with the module's path (advanced).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --list-mode                                | List all available modes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --mode-version                             | Check minimal version of mode. If not, unknown error.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --version                                  | Return the version of the plugin.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --pass-manager                             | Define the password manager you want to use.Supported managers are: environment, file, keepass, hashicorpvault and teampass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --verbose                                  | Display extended status information (long output).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --debug                                    | Display debug messages.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --filter-perfdata                          | Filter perfdata that match the regexp.Example: adding --filter-perfdata='avg' will remove all metrics that do not contain'avg' from performance data.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --filter-perfdata-adv                      | Filter perfdata based on a "if" condition using the following variables:label, value, unit, warning, critical, min, max.Variables must be written either %\{variable\} or %(variable).Example: adding --filter-perfdata-adv='not (%(value) == 0 and %(max) eq "")' willremove all metrics whose value equals 0 and that don't have a maximum value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --explode-perfdata-max                     | Create a new metric for each metric that comes with a maximum limit. The newmetric will be named identically with a '\_max' suffix).Example: it will split 'used\_prct'=26.93%;0:80;0:90;0;100into 'used\_prct'=26.93%;0:80;0:90;0;100 'used\_prct\_max'=100%;;;;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-perfdata --extend-perfdata        | Change or extend perfdata.Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[newuom\],\[min\],\[max\]\]Common examples:=over 4Convert storage free perfdata into used: --change-perfdata='free,used,invert()'Convert storage free perfdata into used: --change-perfdata='used,free,invert()'Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'=back                                                                                                                                                                                                                                                                                                                                                                         |
| --change-perfdata                          | Change or extend perfdata.Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[newuom\],\[min\],\[max\]\]Common examples:=over 4Convert storage free perfdata into used: --change-perfdata='free,used,invert()'Convert storage free perfdata into used: --change-perfdata='used,free,invert()'Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'=back                                                                                                                                                                                                                                                                                                                                                                         |
| --extend-perfdata                          | Change or extend perfdata.Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[newuom\],\[min\],\[max\]\]Common examples:=over 4Convert storage free perfdata into used: --change-perfdata='free,used,invert()'Convert storage free perfdata into used: --change-perfdata='used,free,invert()'Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'=back                                                                                                                                                                                                                                                                                                                                                                         |
| --extend-perfdata-group                    | Add new aggregated metrics (min, max, average or sum) for groups of metrics defined by a regex match on the metrics' names.Syntax: --extend-perfdata-group=regex,namesofnewmetrics,calculation\[,\[newuom\],\[min\],\[max\]\]regex: regular expressionnamesofnewmetrics: how the new metrics' names are composed (can use $1, $2... for groups defined by () in regex).calculation: how the values of the new metrics should be calculatednewuom (optional): unit of measure for the new metricsmin (optional): lowest value the metrics can reachmax (optional): highest value the metrics can reachCommon examples:=over 4Sum wrong packets from all interfaces (with interface need  --units-errors=absolute): --extend-perfdata-group=',packets\_wrong,sum(packets\_(discard\|error)\_(in\|out))'Sum traffic by interface: --extend-perfdata-group='traffic\_in\_(.*),traffic\_$1,sum(traffic\_(in\|out)\_$1)'=back |
| --change-short-output --change-long-output | Modify the short/long output that is returned by the plugin.Syntax: --change-short-output=pattern~replacement~modifierMost commonly used modifiers are i (case insensitive) and g (replace all occurrences).Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-short-output                      | Modify the short/long output that is returned by the plugin.Syntax: --change-short-output=pattern~replacement~modifierMost commonly used modifiers are i (case insensitive) and g (replace all occurrences).Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-long-output                       | Modify the short/long output that is returned by the plugin.Syntax: --change-short-output=pattern~replacement~modifierMost commonly used modifiers are i (case insensitive) and g (replace all occurrences).Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --change-exit                              | Replace an exit code with one of your choice.Example: adding --change-exit=unknown=critical will result in a CRITICAL stateinstead of an UNKNOWN state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --range-perfdata                           | Rewrite the ranges displayed in the perfdata. Accepted values:0: nothing is changed.1: if the lower value of the range is equal to 0, it is removed.2: remove the thresholds from the perfdata.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --filter-uom                               | Mask the units when they don't match the given regular expression.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --opt-exit                                 | Replace the exit code in case of an execution error (i.e. wrong option provided,SSH connection refused, timeout, etc). Default: unknown.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --output-ignore-perfdata                   | Remove all the metrics from the service. The service will still have a statusand an output.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --output-ignore-label                      | Remove the status label ("OK:", "WARNING:", "UNKNOWN:", CRITICAL:") from thebeginning of the output.Example: 'OK: Ram Total:...' will become 'Ram Total:...'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --output-xml                               | Return the output in XML format (to send to an XML API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --output-json                              | Return the output in JSON format (to send to a JSON API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --output-openmetrics                       | Return the output in OpenMetrics format (to send to a tool expecting thisformat).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --output-file                              | Write output in file (can be combined with json, xml and openmetrics options).E.g.: --output-file=/tmp/output.txt will write the output in /tmp/output.txt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --disco-format                             | Applies only to modes beginning with 'list-'.Returns the list of available macros to configure a service discovery rule(formatted in XML).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --disco-show                               | Applies only to modes beginning with 'list-'.Returns the list of discovered objects (formatted in XML) for service discovery.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --float-precision                          | Define the float precision for thresholds (default: 8).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --source-encoding                          | Define the character encoding of the response sent by the monitored resourceDefault: 'UTF-8'.=head1 DESCRIPTIONB\<output\>.=cut                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --hostname                                 | Name or address of the host to monitor (mandatory).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --mqtt-port                                | Port used by MQTT (default: 8883).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --mqtt-ssl                                 | Use SSL for MQTT connection (default: 1).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --mqtt-ca-certificate                      | CA certificate file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --mqtt-ssl-certificate                     | Client SSL certificate file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --mqtt-ssl-key                             | Client SSL key file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --mqtt-username                            | MQTT username.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --mqtt-password                            | MQTT password.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --mqtt-allow-insecure                      | Allow unsecure login (default: 0).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --mqtt-timeout                             | MQTT timeout (default: 5).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --modes-exec                               | Modes to use, separated by commas.Example for linux: --modes-exec=cpu,memory,storage,interfaces                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --option-mode                              | Define options for the modes selected in --modes-exec.The option can be used several times.E.g.: to define two options for the interfaces mode and one for the storage mode:--option-mode='interfaces,--statefile-dir=/tmp' --option-mode='interfaces,--add-traffic' --option-mode='storage,--statefile-dir=/tmp'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --filter-counters                          | Only display some counters (regexp can be used).Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

#### Modes options

All available options for each service template are listed below:

<Tabs groupId="sync" queryString>
<TabItem value="Clients" label="Clients">

| Option                   | Description                                                                                                                                                                                                                               |
|:-------------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --memcached              | Memcached server to use (only one server).                                                                                                                                                                                                |
| --redis-server           | Redis server to use (only one server). Syntax: address\[:port\]                                                                                                                                                                           |
| --redis-attribute        | Set Redis Options (--redis-attribute="cnx\_timeout=5").                                                                                                                                                                                   |
| --redis-db               | Set Redis database index.                                                                                                                                                                                                                 |
| --failback-file          | Failback on a local file if Redis connection fails.                                                                                                                                                                                       |
| --memexpiration          | Time to keep data in seconds (default: 86400).                                                                                                                                                                                            |
| --statefile-dir          | Define the cache directory (default: '/var/lib/centreon/centplugins').                                                                                                                                                                    |
| --statefile-suffix       | Define a suffix to customize the statefile name (default: '').                                                                                                                                                                            |
| --statefile-concat-cwd   | If used with the '--statefile-dir' option, the latter's value will be used asa sub-directory of the current working directory.Useful on Windows when the plugin is compiled, as the file system and permissions are different from Linux. |
| --statefile-format       | Define the format used to store the cache. Available formats: 'dumper', 'storable', 'json' (default).                                                                                                                                     |
| --statefile-key          | Define the key to encrypt/decrypt the cache.                                                                                                                                                                                              |
| --statefile-cipher       | Define the cipher algorithm to encrypt the cache (default: 'AES').                                                                                                                                                                        |
| --warning-* --critical-* | Thresholds.Can be: 'clients-connected', 'clients-maximum', 'clients-active', 'clients-inactive'.                                                                                                                                          |

</TabItem>
<TabItem value="Messages" label="Messages">

| Option                   | Description                                                                 |
|:-------------------------|:----------------------------------------------------------------------------|
| --warning-* --critical-* | Thresholds.Can be: 'messages-stored', 'messages-received', 'messages-sent'. |

</TabItem>
<TabItem value="Numeric-Value" label="Numeric-Value">

| Option              | Description                                                                               |
|:--------------------|:------------------------------------------------------------------------------------------|
| --topic             | Topic value to check.                                                                     |
| --warning           | Warning threshold.                                                                        |
| --critical          | Critical threshold.                                                                       |
| --extracted-pattern | Define a pattern to extract a number from the returned string.                            |
| --format            | Output format (default: 'current value is %s')                                            |
| --format-custom     | Apply a custom change on the value(example to multiply the value: --format-custom='* 8'). |
| --perfdata-unit     | Perfdata unit in perfdata output (default: '')                                            |
| --perfdata-name     | Perfdata name in perfdata output (default: 'value')                                       |
| --perfdata-min      | Minimum value to add in perfdata output (default: '')                                     |
| --perfdata-max      | Maximum value to add in perfdata output (default: '')                                     |

</TabItem>
<TabItem value="String-Value" label="String-Value">

| Option               | Description                                                                                                                                                                                              |
|:---------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --topic              | Topic value to check.                                                                                                                                                                                    |
| --format-custom      | Apply a custom change on the value.                                                                                                                                                                      |
| --warning-regexp     | Return Warning if the topic value match the regexp.                                                                                                                                                      |
| --critical-regexp    | Return Critical if the topic value match the regexp.                                                                                                                                                     |
| --regexp-insensitive | Allows to use case-insensitive regexp.                                                                                                                                                                   |
| --format-*           | Output format according to the threshold.Can be:'ok' (default: 'value: %\{value\}'),'warning' (default: 'value: %\{value\}'),'critical' (default: 'value: %\{value\}'),'unknown' (default: 'value: %\{value\}'). |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Option            | Description                                                                                                                                   |
|:------------------|:----------------------------------------------------------------------------------------------------------------------------------------------|
| --warning-uptime  | Warning threshold.                                                                                                                            |
| --critical-uptime | Critical threshold.                                                                                                                           |
| --unit            | Select the time unit for thresholds. May be 's' for seconds, 'm' for minutes, 'h' for hours, 'd' for days, 'w' for weeks. Default is seconds. |

</TabItem>
</Tabs>

All available options for a given mode can be displayed by adding the
`--help` parameter to the command:

```bash
/usr/lib/centreon/plugins/centreon_eclipse_mosquitto_mqtt.pl \
	--plugin=apps::eclipse::mosquitto::mqtt::plugin \
	--mode=uptime \
	--help
```

## Changelog

- [25.11](../releases/release-notes.md#2025-11) - Bug fix: Fixed `format-custom` option.
- [25.08](../releases/release-notes.md#2025-08) - Bug fix: Fixed a syntax error and an issue with encoding occurring when topic names contained accents.
- [25.04](../releases/release-notes.md#2025-04) - Bug fix: Fixed perfdata options in **numeric-value** mode, from community contribution [PR 5462](https://github.com/centreon/centreon-plugins/pull/5462).
- [24.11](../releases/release-notes.md#2024-11) - Bug fix: Fixed `warning-regexp` and `critical-regexp` options.
- [24.06](../releases/release-notes.md#2024-06) - New connector: Initial release of Eclipse Mosquitto MQTT.
