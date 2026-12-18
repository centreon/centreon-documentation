---
id: network-cisco-callmanager-snmp
title: Cisco Call Manager SNMP
description: "Monitor Cisco Call Manager via SNMP: registration status of phones, gateways, and voicemail devices, plus CallManager status, with host discovery."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Connector dependencies

The following monitoring connectors will be installed when you install the **Cisco Call Manager SNMP** connector through the
**Configuration > Connectors > Monitoring Connectors** menu:
* [Base Pack](./base-generic.md)

## Pack assets

### Templates

The Monitoring Connector **Cisco Call Manager SNMP** brings a host template:

* **Net-Cisco-Callmanager-SNMP-custom**

The connector brings the following service templates (sorted by the host template they are attached to):

<Tabs groupId="sync" queryString>
<TabItem value="Net-Cisco-Callmanager-SNMP-custom" label="Net-Cisco-Callmanager-SNMP-custom">

| Service Alias     | Service Template                                    | Service Description             |
|:------------------|:----------------------------------------------------|:--------------------------------|
| Gateway-Usage     | Net-Cisco-Callmanager-Gateway-Usage-SNMP-custom     | Check gateways usage by status  |
| Mediadevice-Usage | Net-Cisco-Callmanager-Mediadevice-Usage-SNMP-custom | Check voicemail usage by status |
| Phone-Usage       | Net-Cisco-Callmanager-Phone-Usage-SNMP-custom       | Check phones usage by status    |

> The services listed above are created automatically when the **Net-Cisco-Callmanager-SNMP-custom** host template is used.

</TabItem>
<TabItem value="Not attached to a host template" label="Not attached to a host template">

| Service Alias | Service Template                            | Service Description                  |
|:--------------|:--------------------------------------------|:-------------------------------------|
| Ccm-Usage     | Net-Cisco-Callmanager-Ccm-Usage-SNMP-custom | Check all components usage by status |

> The services listed above are not created automatically when a host template is applied. To use them, [create a service manually](/docs/monitoring/basic-objects/services), then apply the service template you want.

</TabItem>
</Tabs>

### Discovery rules

#### Host discovery

| Rule name   | Description                                                                                                                                                                                                                                                |
|:------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| SNMP Agents | Discover your resources through an SNMP subnet scan. You need to install the [Generic SNMP](./applications-protocol-snmp.md) connector to get the discovery rule and create a template mapper for the **Net-Cisco-Callmanager-SNMP-custom** host template. |

More information about discovering hosts automatically is available on the [dedicated page](/docs/monitoring/discovery/hosts-discovery).

### Collected metrics & status

Here is the list of services for this connector, detailing all metrics and statuses linked to each service.

<Tabs groupId="sync" queryString>
<TabItem value="Ccm-Usage" label="Ccm-Usage">

| Name   | Unit |
|:-------|:-----|
| status | N/A  |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Gateway-Usage" label="Gateway-Usage">

| Name   | Unit |
|:-------|:-----|
| status | N/A  |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Mediadevice-Usage" label="Mediadevice-Usage">

| Name   | Unit |
|:-------|:-----|
| status | N/A  |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Phone-Usage" label="Phone-Usage">

| Name   | Unit |
|:-------|:-----|
| status | N/A  |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
</Tabs>

## Prerequisites

### SNMP Configuration

The SNMP service must be configured and activated on the host. 
Please refer to the official documentation. 
Your resource may require a list of addresses authorized to query it to be set up. 
Please ensure that the addresses of the Centreon pollers are included in this list.

### Network flow

The target resource must be reachable from the Centreon poller on the UDP/161
SNMP port.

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
dnf install centreon-pack-network-cisco-callmanager-snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-network-cisco-callmanager-snmp
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-pack-network-cisco-callmanager-snmp
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-pack-network-cisco-callmanager-snmp
```

</TabItem>
</Tabs>

2. Whatever the license type (*online* or *offline*), install the **Cisco Call Manager SNMP** connector through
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
dnf install centreon-plugin-Network-Cisco-Callmanager-Snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-Network-Cisco-Callmanager-Snmp
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-plugin-network-cisco-callmanager-snmp
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-plugin-Network-Cisco-Callmanager-Snmp
```

</TabItem>
</Tabs>

## Using the monitoring connector

### Using a host template provided by the connector

1. Log into Centreon and add a new host through **Configuration > Hosts**.
2. Fill in the **Name**, **Alias** & **IP Address/DNS** fields according to your resource's settings.
3. Apply the **Net-Cisco-Callmanager-SNMP-custom** template to the host.

| Macro                   | Description                                                                                                                                                            | Default value | Mandatory |
|:------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| SNMP_V3_USERNAME        | SNMP v3 only: User name (`securityName`)                                                                                                                               |               |           |
| SNMP_V3_AUTH_PROTOCOL   | SNMP v3 only: Authentication protocol: MD5\|SHA. Since net-snmp 5.9.1: SHA224\|SHA256\|SHA384\|SHA512                                                                  |               |           |
| SNMP_V3_PRIV_PROTOCOL   | SNMP v3 only: Privacy protocol (`privProtocol`) used to encrypt messages. Supported protocols are: DES\|AES and since net-snmp 5.9.1: AES192\|AES192C\|AES256\|AES256C |               |           |
| SNMP_V3_AUTH_PASSPHRASE | SNMP v3 only: Pass phrase hashed using the authentication protocol defined in the  --authprotocol option                                                               |               |           |
| SNMP_V3_PRIV_PASSPHRASE | SNMP v3 only: Privacy pass phrase (`privPassword`) to encrypt messages using the protocol defined in the --privprotocol option                                         |               |           |
| SNMPEXTRAOPTIONS        | Any extra option you may want to add to every command (a --verbose flag for example). All options are listed [here](#available-options).                               |               |           |

4. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The host appears in the list of hosts, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the host: it shows the values of the macros.

### Using a service template provided by the connector

1. If you have used a host template and checked **Create Services linked to the Template too**, the services linked to the template have been created automatically, using the corresponding service templates. Otherwise, [create manually the services you want](/docs/monitoring/basic-objects/services) and apply a service template to them.
2. Fill in the macros you want (e.g. to change the thresholds for the alerts). Some macros are mandatory (see the table below).

<Tabs groupId="sync" queryString>
<TabItem value="Ccm-Usage" label="Ccm-Usage">

| Macro                            | Description                                                                                                                                      | Default value       | Mandatory |
|:---------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------------|:---------:|
| WARNINGGATEWAYSREGISTERED        | Threshold                                                                                                                                        |                     |           |
| CRITICALGATEWAYSREGISTERED       | Threshold                                                                                                                                        |                     |           |
| WARNINGGATEWAYSREJECTED          | Threshold                                                                                                                                        |                     |           |
| CRITICALGATEWAYSREJECTED         | Threshold                                                                                                                                        |                     |           |
| WARNINGGATEWAYSUNREGISTERED      | Threshold                                                                                                                                        |                     |           |
| CRITICALGATEWAYSUNREGISTERED     | Threshold                                                                                                                                        |                     |           |
| WARNINGMEDIADEVICESREGISTERED    | Threshold                                                                                                                                        |                     |           |
| CRITICALMEDIADEVICESREGISTERED   | Threshold                                                                                                                                        |                     |           |
| WARNINGMEDIADEVICESREJECTED      | Threshold                                                                                                                                        |                     |           |
| CRITICALMEDIADEVICESREJECTED     | Threshold                                                                                                                                        |                     |           |
| WARNINGMEDIADEVICESUNREGISTERED  | Threshold                                                                                                                                        |                     |           |
| CRITICALMEDIADEVICESUNREGISTERED | Threshold                                                                                                                                        |                     |           |
| WARNINGPHONESREGISTERED          | Threshold                                                                                                                                        |                     |           |
| CRITICALPHONESREGISTERED         | Threshold                                                                                                                                        |                     |           |
| WARNINGPHONESREJECTED            | Threshold                                                                                                                                        |                     |           |
| CRITICALPHONESREJECTED           | Threshold                                                                                                                                        |                     |           |
| WARNINGPHONESUNREGISTERED        | Threshold                                                                                                                                        |                     |           |
| CRITICALPHONESUNREGISTERED       | Threshold                                                                                                                                        |                     |           |
| CRITICALSTATUS                   | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{status\}, %\{display\}                     | %\{status\} !~ /up/ |           |
| WARNINGSTATUS                    | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{status\}, %\{display\}                      |                     |           |
| EXTRAOPTIONS                     | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |                     |           |

</TabItem>
<TabItem value="Gateway-Usage" label="Gateway-Usage">

| Macro                            | Description                                                                                                                            | Default value                | Mandatory |
|:---------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------|:-----------------------------|:---------:|
| CRITICALSTATUS                   | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{status\}, %\{display\}           | %\{status\} !~ /^registered/ |           |
| WARNINGSTATUS                    | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{status\}, %\{display\}            |                              |           |
| WARNINGTOTALPARTIALLYREGISTERED  | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALPARTIALLYREGISTERED | Threshold                                                                                                                              |                              |           |
| WARNINGTOTALREGISTERED           | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALREGISTERED          | Threshold                                                                                                                              |                              |           |
| WARNINGTOTALREJECTED             | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALREJECTED            | Threshold                                                                                                                              |                              |           |
| WARNINGTOTALUNKNOWN              | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALUNKNOWN             | Threshold                                                                                                                              |                              |           |
| WARNINGTOTALUNREGISTERED         | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALUNREGISTERED        | Threshold                                                                                                                              |                              |           |
| EXTRAOPTIONS                     | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |                              |           |

</TabItem>
<TabItem value="Mediadevice-Usage" label="Mediadevice-Usage">

| Macro                            | Description                                                                                                                            | Default value                | Mandatory |
|:---------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------|:-----------------------------|:---------:|
| CRITICALSTATUS                   | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{status\}, %\{display\}           | %\{status\} !~ /^registered/ |           |
| WARNINGSTATUS                    | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{status\}, %\{display\}            |                              |           |
| WARNINGTOTALPARTIALLYREGISTERED  | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALPARTIALLYREGISTERED | Threshold                                                                                                                              |                              |           |
| WARNINGTOTALREGISTERED           | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALREGISTERED          | Threshold                                                                                                                              |                              |           |
| WARNINGTOTALREJECTED             | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALREJECTED            | Threshold                                                                                                                              |                              |           |
| WARNINGTOTALUNKNOWN              | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALUNKNOWN             | Threshold                                                                                                                              |                              |           |
| WARNINGTOTALUNREGISTERED         | Threshold                                                                                                                              |                              |           |
| CRITICALTOTALUNREGISTERED        | Threshold                                                                                                                              |                              |           |
| EXTRAOPTIONS                     | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |                              |           |

</TabItem>
<TabItem value="Phone-Usage" label="Phone-Usage">

| Macro                            | Description                                                                                                                                      | Default value                | Mandatory |
|:---------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:-----------------------------|:---------:|
| CRITICALSTATUS                   | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{status\}, %\{name\}, %\{description\}      | %\{status\} !~ /^registered/ |           |
| WARNINGSTATUS                    | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{status\}, %\{name\}, %\{description\}       |                              |           |
| WARNINGTOTALPARTIALLYREGISTERED  | Threshold                                                                                                                                        |                              |           |
| CRITICALTOTALPARTIALLYREGISTERED | Threshold                                                                                                                                        |                              |           |
| WARNINGTOTALREGISTERED           | Threshold                                                                                                                                        |                              |           |
| CRITICALTOTALREGISTERED          | Threshold                                                                                                                                        |                              |           |
| WARNINGTOTALREJECTED             | Threshold                                                                                                                                        |                              |           |
| CRITICALTOTALREJECTED            | Threshold                                                                                                                                        |                              |           |
| WARNINGTOTALUNKNOWN              | Threshold                                                                                                                                        |                              |           |
| CRITICALTOTALUNKNOWN             | Threshold                                                                                                                                        |                              |           |
| WARNINGTOTALUNREGISTERED         | Threshold                                                                                                                                        |                              |           |
| CRITICALTOTALUNREGISTERED        | Threshold                                                                                                                                        |                              |           |
| EXTRAOPTIONS                     | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |                              |           |

</TabItem>
</Tabs>

3. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The service appears in the list of services, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the service: it shows the values of the macros.

## How to check in the CLI that the configuration is OK and what are the main options for?

Once the plugin is installed, log into your Centreon poller's CLI using the
**centreon-engine** user account (`su - centreon-engine`). Test that the connector 
is able to monitor a resource using a command like this one (replace the sample values by yours):

```bash
/usr/lib/centreon/plugins/centreon_cisco_callmanager_snmp.pl \
	--plugin=network::cisco::callmanager::snmp::plugin \
	--mode=phone-usage \
	--hostname=10.0.0.1 \
	--snmp-version='2c' \
	--snmp-community='my-snmp-community' \
	--snmp-username='username' \
	--authpassphrase='' \
	--authprotocol='' \
	--privpassphrase='' \
	--privprotocol=''  \
	--warning-status='' \
	--critical-status='%\{status\} !~ /^registered/' \
	--warning-total-registered='' \
	--critical-total-registered='' \
	--warning-total-unregistered='' \
	--critical-total-unregistered='' \
	--warning-total-rejected='' \
	--critical-total-rejected='' \
	--warning-total-unknown='' \
	--critical-total-unknown='' \
	--warning-total-partiallyregistered='' \
	--critical-total-partiallyregistered='' 
```

The expected command output is shown below:

```bash
OK: Total registered: 1, unregistered: 0, rejected: 0, unknown: 0, partially registered: 0 - Phone 'Phone A' status: registered [description: In the office] | 'total_registered'=1;;;0; 'total_unregistered'=0;;;0; 'total_rejected'=0;;;0; 'total_unknown'=0;;;0; 'total_partiallyregistered'=0;;;0;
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
/usr/lib/centreon/plugins/centreon_cisco_callmanager_snmp.pl \
	--plugin=network::cisco::callmanager::snmp::plugin \
	--list-mode
```

The plugin brings the following modes:

| Mode                                                                                                                                              | Linked service template                             |
|:--------------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------------------------------|
| ccm-usage [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/cisco/callmanager/snmp/mode/ccmusage.pm)]                 | Net-Cisco-Callmanager-Ccm-Usage-SNMP-custom         |
| cti-usage [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/cisco/callmanager/snmp/mode/ctiusage.pm)]                 | Not used in this Monitoring Connector               |
| gateway-usage [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/cisco/callmanager/snmp/mode/gatewayusage.pm)]         | Net-Cisco-Callmanager-Gateway-Usage-SNMP-custom     |
| mediadevice-usage [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/cisco/callmanager/snmp/mode/mediadeviceusage.pm)] | Net-Cisco-Callmanager-Mediadevice-Usage-SNMP-custom |
| phone-usage [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/cisco/callmanager/snmp/mode/phoneusage.pm)]             | Net-Cisco-Callmanager-Phone-Usage-SNMP-custom       |
| voicemail-usage [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/cisco/callmanager/snmp/mode/voicemailusage.pm)]     | Not used in this Monitoring Connector               |

### Available options

#### Generic options

All generic options are listed here:

| Option                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|:-------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --mode                                     | Define the mode in which you want the plugin to be executed (see --list-mode).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --dyn-mode                                 | Specify a mode with the module's path (advanced).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --list-mode                                | List all available modes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --mode-version                             | Check minimal version of mode. If not, unknown error.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --version                                  | Return the version of the plugin.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --pass-manager                             | Define the password manager you want to use. Supported managers are: environment, file, keepass, hashicorpvault and teampass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --hostname                                 | Name or address of the host to monitor (mandatory).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --snmp-community                           | SNMP community (default value: public). It is recommended to use a read-only community.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --snmp-version                             | Version of the SNMP protocol. 1 for SNMP v1 (default), 2 for SNMP v2c, 3 for SNMP v3.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --snmp-port                                | UDP port to send the SNMP request to (default: 161).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --snmp-timeout                             | Time to wait before sending the request again if no reply has been received, in seconds (default: 1). See also --snmp-retries.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --snmp-retries                             | Maximum number of retries (default: 5).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --maxrepetitions                           | Max repetitions value (default: 50) (only for SNMP v2 and v3).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --subsetleef                               | How many OID values per SNMP request (default: 50) (for get\_leef method. Be cautious when you set it. Prefer to let the default value).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --snmp-autoreduce                          | Progressively reduce the number of requested OIDs in bulk mode. Use it in case of SNMP errors (by default, the number is divided by 2).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --snmp-force-getnext                       | Use SNMP get-next function in SNMP v2c and v3. This will request one OID at a time.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --snmp-cache-file                          | Use SNMP cache file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --snmp-username                            | SNMP v3 only: User name (`securityName`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --authpassphrase                           | SNMP v3 only: Pass phrase hashed using the authentication protocol defined in the  --authprotocol option.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --authprotocol                             | SNMP v3 only: Authentication protocol: MD5\|SHA. Since net-snmp 5.9.1: SHA224\|SHA256\|SHA384\|SHA512.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --privpassphrase                           | SNMP v3 only: Privacy pass phrase (`privPassword`) to encrypt messages using the protocol defined in the --privprotocol option.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --privprotocol                             | SNMP v3 only: Privacy protocol (`privProtocol`) used to encrypt messages. Supported protocols are: DES\|AES and since net-snmp 5.9.1: AES192\|AES192C\|AES256\|AES256C.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --contextname                              | SNMP v3 only: Context name (`contextName`), if relevant for the monitored host.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --contextengineid                          | SNMP v3 only: Context engine ID (`contextEngineID`), if relevant for the monitored host, given as a hexadecimal string.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --securityengineid                         | SNMP v3 only: Security engine ID, given as a hexadecimal string.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --snmp-errors-exit                         | Expected status in case of SNMP error or timeout. Possible values are ok, warning, critical and unknown (default).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --snmp-tls-transport                       | Transport protocol for TLS communication (can be: `dtlsudp`, `tlstcp`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --snmp-tls-our-identity                    | X.509 certificate to identify ourselves. Can be the path to the certificate file or its contents.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --snmp-tls-their-identity                  | X.509 certificate to identify the remote host. Can be the path to the  certificate file or its contents. This option is unnecessary if the certificate is already trusted by your system.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --snmp-tls-their-hostname                  | Common Name (`CN`) expected in the certificate sent by the host if it differs from the value of the --hostname parameter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --snmp-tls-trust-cert                      | A trusted CA certificate used to verify a remote host's certificate.  If you use this option, you must also define --snmp-tls-their-hostname.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --verbose                                  | Display extended status information (long output).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --debug                                    | Display debug messages.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --show-password                            | By default, sensitive information in command lines is hidden in debug output and replaced with `***` (however, debug logs may still display sensitive information). Using the C option will display the passwords in plain text.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --filter-perfdata                          | Filter perfdata that match the regexp. Example: adding --filter-perfdata='avg' will remove all metrics that do not contain 'avg' from performance data.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --filter-perfdata-adv                      | Filter perfdata based on a "if" condition using the following variables: label, value, unit, warning, critical, min, max. Variables must be written either %\{variable\} or %(variable). Example: adding --filter-perfdata-adv='not (%(value) == 0 and %(max) eq "")' will remove all metrics whose value equals 0 and that don't have a maximum value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --explode-perfdata-max                     | Create a new metric for each metric that comes with a maximum limit. The new metric will be named identically with a '\_max' suffix. Example: it will split 'used\_prct'=26.93%;0:80;0:90;0;100 into 'used\_prct'=26.93%;0:80;0:90;0;100 'used\_prct\_max'=100%;;;;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --change-perfdata --extend-perfdata        | Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\]  Common examples:  onvert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'  =back                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-perfdata                          | Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\]  Common examples:  onvert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'  =back                                                                                                                                                                                                                                                                                                                                                                                                       |
| --extend-perfdata                          | Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\]  Common examples:  onvert storage free perfdata into used: --change-perfdata='free,used,invert()'  Convert storage free perfdata into used: --change-perfdata='used,free,invert()'  Scale traffic values automatically: --change-perfdata='traffic,,scale(auto)'  Scale traffic values in Mbps: --change-perfdata='traffic\_in,,scale(Mbps),mbps'  Change traffic values in percent: --change-perfdata='traffic\_in,,percent()'  =back                                                                                                                                                                                                                                                                                                                                                                                                       |
| --extend-perfdata-group                    | Add new aggregated metrics (min, max, average or sum) for groups of metrics defined by a regex match on the metrics' names. Syntax: --extend-perfdata-group=regex,\<names-of-new-metrics\>,calculation\[,\[\<new-unit-of-mesure\>\],\[min\],\[max\]\] regex: regular expression \<names-of-new-metrics\>: how the new metrics' names are composed (can use $1, $2... for groups defined by () in regex). calculation: how the values of the new metrics should be calculated \<new-unit-of-mesure\> (optional): unit of measure for the new metrics min (optional): lowest value the metrics can reach max (optional): highest value the metrics can reach  Common examples:  um wrong packets from all interfaces (with interface need  --units-errors=absolute): --extend-perfdata-group=',packets\_wrong,sum(packets\_(discard\|error)\_(in\|out))'  Sum traffic by interface: --extend-perfdata-group='traffic\_in\_(.*),traffic\_$1,sum(traffic\_(in\|out)\_$1)'  =back |
| --change-short-output --change-long-output | Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK~Up~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --change-short-output                      | Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK~Up~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --change-long-output                       | Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK~Up~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --change-exit                              | Replace an exit code with one of your choice. Example: adding --change-exit=unknown=critical will result in a CRITICAL state instead of an UNKNOWN state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --change-output-adv                        | Replace short output and exit code based on a "if" condition using the following variables: short\_output, exit\_code. Variables must be written either %\{variable\} or %(variable). Example: adding --change-output-adv='%(short\_ouput) =~ /UNKNOWN: No daemon/,OK: No daemon,OK' will change the following specific UNKNOWN result to an OK result.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --range-perfdata                           | Rewrite the ranges displayed in the perfdata. Accepted values: 0: nothing is changed. 1: if the lower value of the range is equal to 0, it is removed. 2: remove the thresholds from the perfdata.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --filter-uom                               | Mask the units when they don't match the given regular expression.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --opt-exit                                 | Replace the exit code in case of an execution error (i.e. wrong option provided, SSH connection refused, timeout, etc). Default: unknown.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --output-ignore-perfdata                   | Remove all the metrics from the service. The service will still have a status and an output.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --output-ignore-label                      | Remove the status label ("OK:", "WARNING:", "UNKNOWN:", CRITICAL:") from the beginning of the output. Example: 'OK: Ram Total:...' will become 'Ram Total:...'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --output-xml                               | Return the output in XML format (to send to an XML API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --output-json                              | Return the output in JSON format (to send to a JSON API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --output-openmetrics                       | Return the output in OpenMetrics format (to send to a tool expecting this format).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --output-file                              | Write output in file (can be combined with JSON, XML and OpenMetrics options). Example: --output-file=/tmp/output.txt will write the output in /tmp/output.txt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --disco-format                             | Applies only to modes beginning with 'list-'. Returns the list of available macros to configure a service discovery rule (formatted in XML).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --disco-show                               | Applies only to modes beginning with 'list-'. Returns the list of discovered objects (formatted in XML) for service discovery.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --float-precision                          | Define the float precision for thresholds (default: 8).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --source-encoding                          | Define the character encoding of the response sent by the monitored resource Default: 'UTF-8'.  \<output\>.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --filter-counters                          | Only display some counters (regexp can be used). Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --warning-xxx                              | Warning threshold.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --critical-xxx                             | Critical threshold.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

#### Modes options

All available options for each service template are listed below:

<Tabs groupId="sync" queryString>
<TabItem value="Ccm-Usage" label="Ccm-Usage">

| Option                   | Description                                                                                                                                                                                                                                 |
|:-------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters        | Only display some counters (regexp can be used). Example: --filter-counters='phone'                                                                                                                                                         |
| --warning-status         | Define the conditions to match for the status to be WARNING (default: ''). You can use the following variables: %\{status\}, %\{display\}                                                                                                   |
| --critical-status        | Define the conditions to match for the status to be CRITICAL (default: '%\{status\} !~ /up/'). You can use the following variables: %\{status\}, %\{display\}                                                                               |
| --warning-* --critical-* | Thresholds.  Can be: 'phones-registered', 'phones-unregistered', 'phones-rejected',  'gateways-registered', 'gateways-unregistered', 'gateways-rejected',  'mediadevices-registered', 'mediadevices-unregistered', 'mediadevices-rejected'. |

</TabItem>
<TabItem value="Gateway-Usage" label="Gateway-Usage">

| Option            | Description                                                                                                                                                            |
|:------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters | Only display some counters (regexp can be used). Example: --filter-counters='status'                                                                                   |
| --warning-status  | Define the conditions to match for the status to be WARNING (default: ''). You can use the following variables: %\{status\}, %\{display\}                              |
| --critical-status | Define the conditions to match for the status to be CRITICAL (default: '%\{status\} !~ /^registered/'). You can use the following variables: %\{status\}, %\{display\} |
| --warning-*       | Warning threshold.                                                                                                                                                     |
| --critical-*      | Critical threshold.  Can be: 'total-registered', 'total-unregistered', 'total-rejected',  'total-unknown', 'total-partiallyregistered'.                                |

</TabItem>
<TabItem value="Mediadevice-Usage" label="Mediadevice-Usage">

| Option            | Description                                                                                                                                                            |
|:------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters | Only display some counters (regexp can be used). Example: --filter-counters='status'                                                                                   |
| --warning-status  | Define the conditions to match for the status to be WARNING (default: ''). You can use the following variables: %\{status\}, %\{display\}                              |
| --critical-status | Define the conditions to match for the status to be CRITICAL (default: '%\{status\} !~ /^registered/'). You can use the following variables: %\{status\}, %\{display\} |
| --warning-*       | Warning threshold.                                                                                                                                                     |
| --critical-*      | Critical threshold.  Can be: 'total-registered', 'total-unregistered', 'total-rejected',  'total-unknown', 'total-partiallyregistered'.                                |

</TabItem>
<TabItem value="Phone-Usage" label="Phone-Usage">

| Option                   | Description                                                                                                                                                                           |
|:-------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters        | Only display some counters (regexp can be used). Example: --filter-counters='status'                                                                                                  |
| --filter-name            | Filter phone by name (can be a regexp).                                                                                                                                               |
| --filter-description     | Filter phone by description (can be a regexp).                                                                                                                                        |
| --warning-status         | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{status\}, %\{name\}, %\{description\}                                            |
| --critical-status        | Define the conditions to match for the status to be CRITICAL (default: '%\{status\} !~ /^registered/'). You can use the following variables: %\{status\}, %\{name\}, %\{description\} |
| --warning-* --critical-* | Thresholds.  Can be: 'total-registered', 'total-unregistered', 'total-rejected',  'total-unknown', 'total-partiallyregistered'.                                                       |

</TabItem>
</Tabs>

All available options for a given mode can be displayed by adding the
`--help` parameter to the command:

```bash
/usr/lib/centreon/plugins/centreon_cisco_callmanager_snmp.pl \
	--plugin=network::cisco::callmanager::snmp::plugin \
	--mode=phone-usage \
	--help
```

## Changelog

- [26.08](../releases/release-notes.md#2026-08) - Enhancement: Added native SNMP v3 host macro.
