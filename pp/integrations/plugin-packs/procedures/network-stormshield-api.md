---
id: network-stormshield-api
title: Stormshield API
description: "Monitor Stormshield firewalls via REST API: CPU, memory, hardware, health, uptime, high availability, interfaces, and VPN tunnels, with discovery."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Connector dependencies

The following monitoring connectors will be installed when you install the **Stormshield API** connector through the
**Configuration > Connectors > Monitoring Connectors** menu:
* [Base Pack](./base-generic.md)

## Pack assets

### Templates

The Monitoring Connector **Stormshield API** brings a host template:

* **Net-Stormshield-Api-custom**

The connector brings the following service templates (sorted by the host template they are attached to):

<Tabs groupId="sync" queryString>
<TabItem value="Net-Stormshield-Api-custom" label="Net-Stormshield-Api-custom">

| Service Alias | Service Template                    | Service Description                                  |
|:--------------|:------------------------------------|:-----------------------------------------------------|
| Cpu           | Net-Stormshield-Cpu-Api-custom      | Check the rate of utilization of CPU for the machine |
| Hardware      | Net-Stormshield-Hardware-Api-custom | Check hardware                                       |
| Health        | Net-Stormshield-Health-Api-custom   | Check health                                         |
| Memory        | Net-Stormshield-Memory-Api-custom   | Check memory                                         |
| Uptime        | Net-Stormshield-Uptime-Api-custom   | Check uptime                                         |

> The services listed above are created automatically when the **Net-Stormshield-Api-custom** host template is used.

</TabItem>
<TabItem value="Not attached to a host template" label="Not attached to a host template">

| Service Alias | Service Template                       | Service Description                  | Discovery |
|:--------------|:---------------------------------------|:-------------------------------------|:---------:|
| Ha            | Net-Stormshield-Ha-Api-custom          | Check high availability              |           |
| Interfaces    | Net-Stormshield-Interfaces-Api-custom  | Check interfaces                     |     X     |
| Vpn-Tunnels   | Net-Stormshield-Vpn-Tunnels-Api-custom | Check VPN tunnels status and traffic |     X     |

> The services listed above are not created automatically when a host template is applied. To use them, [create a service manually](/docs/monitoring/basic-objects/services), then apply the service template you want.

> If **Discovery** is checked, it means a service discovery rule exists for this service template.

</TabItem>
</Tabs>

### Discovery rules

#### Service discovery

| Rule name                              | Description                                                   |
|:---------------------------------------|:--------------------------------------------------------------|
| Net-Stormshield-Api-Interface-Username | Discover network interfaces and monitor bandwidth utilization |
| Net-Stormshield-Api-Vpn-Tunnels-Name   | Discover VPN tunnels and monitor status and traffic           |

More information about discovering services automatically is available on the [dedicated page](/docs/monitoring/discovery/services-discovery)
and in the [following chapter](/docs/monitoring/discovery/services-discovery/#discovery-rules).

### Collected metrics & status

Here is the list of services for this connector, detailing all metrics and statuses linked to each service.

<Tabs groupId="sync" queryString>
<TabItem value="Cpu" label="Cpu">

| Name                                       | Unit  |
|:-------------------------------------------|:------|
| cpu.utilization.percentage                 | %     |
| *cpu_core*#core.cpu.utilization.percentage | %     |

</TabItem>
<TabItem value="Ha" label="Ha">

| Name                                | Unit  |
|:------------------------------------|:------|
| members.detected.count              | count |
| member-state                        | N/A   |
| member-link-status                  | N/A   |
| member-config                       | N/A   |
| *members*~member.quality.percentage | %     |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Metric Name                              | Unit  |
|:-----------------------------------------|:------|
| disk status                              | N/A   |
| fan status                               | N/A   |
| *fan_num*#hardware.fan.speed.rpm         | rpm   |
| power supply status                      | N/A   |
| *psu_num*#hardware.fan.speed.rpm         | rpm   |
| *component*#hardware.temperature.celsius | C     |

</TabItem>
<TabItem value="Health" label="Health">

| Name           | Unit  |
|:---------------|:------|
| service-status | N/A   |

</TabItem>
<TabItem value="Interfaces" label="Interfaces">

| Metric Name                                                                   | Unit  |
|:------------------------------------------------------------------------------|:------|
| interface status                                                              | N/A   |
| *interface_user_name~interface_real_name*#interface.traffic.in.bitspersecond  | b/s   |
| *interface_user_name~interface_real_name*#interface.traffic.out.bitspersecond | b/s   |
| *interface_user_name~interface_real_name*#interface.packets.accepted.count    | count |
| *interface_user_name~interface_real_name*#interface.packets.blocked.count     | count |

</TabItem>
<TabItem value="Memory" label="Memory">

| Name                             | Unit  |
|:---------------------------------|:------|
| memory.protected_host.percentage | %     |
| memory.fragmented.percentage     | %     |
| memory.connections.percentage    | %     |
| memory.icmp.percentage           | %     |
| memory.data_tracking.percentage  | %     |
| memory.dynamic.percentage        | %     |
| memory.ether_state.percentage    | %     |
| memory.socket.percentage         | %     |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Name                  | Unit  |
|:----------------------|:------|
| system.uptime.seconds | s     |

</TabItem>
<TabItem value="Vpn-Tunnels" label="Vpn-Tunnels">

| Name                                            | Unit  |
|:------------------------------------------------|:------|
| vpn.tunnels.total.count                         | count |
| status                                          | N/A   |
| *tunnels1*#vpn.tunnel.traffic.in.bitspersecond  | b/s   |
| *tunnels2*#vpn.tunnel.traffic.in.bitspersecond  | b/s   |
| *tunnels1*#vpn.tunnel.traffic.out.bitspersecond | b/s   |
| *tunnels2*#vpn.tunnel.traffic.out.bitspersecond | b/s   |
| *tunnels1*#vpn.tunnel.packets.in.count          | count |
| *tunnels2*#vpn.tunnel.packets.in.count          | count |
| *tunnels1*#vpn.tunnel.packets.out.count         | count |
| *tunnels2*#vpn.tunnel.packets.out.count         | count |

</TabItem>
</Tabs>

## Prerequisites

To monitor, a user with read privileges on the API is required.

The `--add-system-info` option of the **Uptime** service requires SNS 4.3.30
or later.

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
dnf install centreon-pack-network-stormshield-api
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-network-stormshield-api
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-pack-network-stormshield-api
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-pack-network-stormshield-api
```

</TabItem>
</Tabs>

2. Whatever the license type (*online* or *offline*), install the **Stormshield API** connector through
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
dnf install centreon-plugin-Network-Stormshield-Api
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-plugin-Network-Stormshield-Api
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-plugin-network-stormshield-api
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

```bash
yum install centreon-plugin-Network-Stormshield-Api
```

</TabItem>
</Tabs>

## Using the monitoring connector

### Using a host template provided by the connector

1. Log into Centreon and add a new host through **Configuration > Hosts**.
2. Fill in the **Name**, **Alias** & **IP Address/DNS** fields according to your resource's settings.
3. Apply the **Net-Stormshield-Api-custom** template to the host. A list of macros appears. Macros allow you to define how the connector will connect to the resource, and to customize the connector's behavior.
4. Fill in the macros you want. Some macros are mandatory.

| Macro                      | Description                                                                                                                              | Default value    | Mandatory |
|:---------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------|:-----------------|:---------:|
| STORMSHIELDAPIUSERNAME     | API username                                                                                                                             |                  |     X     |
| STORMSHIELDAPIPASSWORD     | API password                                                                                                                             |                  |     X     |
| STORMSHIELDAPIPROTO        | Specify https if needed                                                                                                                  | https            |           |
| STORMSHIELDAPIPORT         | Port used                                                                                                                                | 443              |           |
| STORMSHIELDAPIEXTRAOPTIONS | Any extra option you may want to add to every command (a --verbose flag for example). All options are listed [here](#available-options). |                  |           |

5. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The host appears in the list of hosts, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the host: it shows the values of the macros.

### Using a service template provided by the connector

1. If you have used a host template and checked **Create Services linked to the Template too**, the services linked to the template have been created automatically, using the corresponding service templates. Otherwise, [create manually the services you want](/docs/monitoring/basic-objects/services) and apply a service template to them.
2. Fill in the macros you want (e.g. to change the thresholds for the alerts). Some macros are mandatory (see the table below).

<Tabs groupId="sync" queryString>
<TabItem value="Cpu" label="Cpu">

| Macro           | Description                                                                                                                            | Default value | Mandatory |
|:----------------|:---------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| FILTERCORE      | Core CPU to monitor (can be a regexp)                                                                                                  |               |           |
| WARNINGAVERAGE  | Threshold                                                                                                                              |               |           |
| CRITICALAVERAGE | Threshold                                                                                                                              |               |           |
| WARNINGCORE     | Threshold                                                                                                                              |               |           |
| CRITICALCORE    | Threshold                                                                                                                              |               |           |
| EXTRAOPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). | --verbose     |           |

</TabItem>
<TabItem value="Ha" label="Ha">

| Macro                       | Description                                                                                                                            | Default value                         | Mandatory   |
|:----------------------------|:---------------------------------------------------------------------------------------------------------------------------------------|:--------------------------------------|:-----------:|
| UNKNOWNMEMBERLINKSTATUS     | Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{linkStatus\}, %\{name\}           | %\{linkStatus\} =~ /unknown/i         |             |
| WARNINGMEMBERCONFIG         | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{isConfigSync\}, %\{name\}         | %\{isConfigSync\} eq "no"             |             |
| CRITICALMEMBERCONFIG        | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{isConfigSync\}, %\{name\}        |                                       |             |
| CRITICALMEMBERLINKSTATUS    | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{linkStatus\}, %\{name\}          | %\{linkStatus\} =~ /failed\|failing/i |             |
| WARNINGMEMBERLINKSTATUS     | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{linkStatus\}, %\{name\}           |                                       |             |
| WARNINGMEMBERQUALITY        | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERQUALITY       | Threshold                                                                                                                              |                                       |             |
| WARNINGMEMBERSDETECTED      | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERSDETECTED     | Threshold                                                                                                                              |                                       |             |
| WARNINGMEMBERSDOWN          | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERSDOWN         | Threshold                                                                                                                              |                                       |             |
| WARNINGMEMBERSINITIALIZING  | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERSINITIALIZING | Threshold                                                                                                                              |                                       |             |
| WARNINGMEMBERSNONE          | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERSNONE         | Threshold                                                                                                                              |                                       |             |
| WARNINGMEMBERSREADY         | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERSREADY        | Threshold                                                                                                                              |                                       |             |
| WARNINGMEMBERSREBOOT        | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERSREBOOT       | Threshold                                                                                                                              |                                       |             |
| WARNINGMEMBERSRUNNING       | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERSRUNNING      | Threshold                                                                                                                              |                                       |             |
| WARNINGMEMBERSSTARTING      | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERSSTARTING     | Threshold                                                                                                                              |                                       |             |
| WARNINGMEMBERSTATE          | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{state\}, %\{name\}                |                                       |             |
| CRITICALMEMBERSTATE         | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{state\}, %\{name\}               |                                       |             |
| WARNINGMEMBERSWAITINGPEER   | Threshold                                                                                                                              |                                       |             |
| CRITICALMEMBERSWAITINGPEER  | Threshold                                                                                                                              |                                       |             |
| EXTRAOPTIONS                | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). | --verbose                             |             |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Macro        | Description                                                                                                                            | Default value | Mandatory |
|:-------------|:---------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| COMPONENT    | Which component to check (default: '.*'). Can be: 'disk', 'fan', 'psu', 'temperature'                                                  |               |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). | --verbose     |           |

</TabItem>
<TabItem value="Health" label="Health">

| Macro                 | Description                                                                                                                            | Default value           | Mandatory |
|:----------------------|:---------------------------------------------------------------------------------------------------------------------------------------|:------------------------|:---------:|
| FILTERSERIAL          | Filter by firewalls by serial (can be a regexp)                                                                                        |                         |           |
| WARNINGSERVICESTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{health\}, %\{service\}            | %\{health\} =~ /minor/i |           |
| CRITICALSERVICESTATUS | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{health\}, %\{service\}           | %\{health\} =~ /major/i |           |
| EXTRAOPTIONS          | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). | --verbose               |           |

</TabItem>
<TabItem value="Interfaces" label="Interfaces">

| Macro                   | Description                                                                                                                                                   | Default value        | Mandatory |
|:------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------|:---------:|
| FILTERUSERNAME          | Filter interfaces by user name (regexp can be used)                                                                                                           |                      |           |
| FILTERREALNAME          | Filter interfaces by real name (regexp can be used)                                                                                                           |                      |           |
| WARNINGINTRAFFIC        | Threshold                                                                                                                                                     |                      |           |
| CRITICALINTRAFFIC       | Threshold                                                                                                                                                     |                      |           |
| WARNINGOUTTRAFFIC       | Threshold                                                                                                                                                     |                      |           |
| CRITICALOUTTRAFFIC      | Threshold                                                                                                                                                     |                      |           |
| WARNINGPACKETSACCEPTED  | Threshold                                                                                                                                                     |                      |           |
| CRITICALPACKETSACCEPTED | Threshold                                                                                                                                                     |                      |           |
| WARNINGPACKETSBLOCKED   | Threshold                                                                                                                                                     |                      |           |
| CRITICALPACKETSBLOCKED  | Threshold                                                                                                                                                     |                      |           |
| CRITICALSTATUS          | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{state\}, %\{plugged\}, %\{user\_name\}, %\{real\_name\} | %\{state\} eq "down" |           |
| WARNINGSTATUS           | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{state\}, %\{plugged\}, %\{user\_name\}, %\{real\_name\}  |                      |           |
| EXTRAOPTIONS            | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).                        | --verbose            |           |

</TabItem>
<TabItem value="Memory" label="Memory">

| Macro              | Description                                                                                                                            | Default value | Mandatory |
|:-------------------|:---------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNINGCONN        | Threshold                                                                                                                              |               |           |
| CRITICALCONN       | Threshold                                                                                                                              |               |           |
| WARNINGDTRACK      | Threshold                                                                                                                              |               |           |
| CRITICALDTRACK     | Threshold                                                                                                                              |               |           |
| WARNINGDYN         | Threshold                                                                                                                              |               |           |
| CRITICALDYN        | Threshold                                                                                                                              |               |           |
| WARNINGETHERSTATE  | Threshold                                                                                                                              |               |           |
| CRITICALETHERSTATE | Threshold                                                                                                                              |               |           |
| WARNINGFRAG        | Threshold                                                                                                                              |               |           |
| CRITICALFRAG       | Threshold                                                                                                                              |               |           |
| WARNINGHOST        | Threshold                                                                                                                              |               |           |
| CRITICALHOST       | Threshold                                                                                                                              |               |           |
| WARNINGICMP        | Threshold                                                                                                                              |               |           |
| CRITICALICMP       | Threshold                                                                                                                              |               |           |
| WARNINGSOCKET      | Threshold                                                                                                                              |               |           |
| CRITICALSOCKET     | Threshold                                                                                                                              |               |           |
| EXTRAOPTIONS       | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |               |           |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Macro          | Description                                                                                                                               | Default value | Mandatory |
|:---------------|:------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| UNIT           | Select the unit for performance data and thresholds. May be 's' for seconds, 'm' for minutes, 'h' for hours, 'd' for days, 'w' for weeks. | s             |           |
| WARNINGUPTIME  | Threshold                                                                                                                                 |               |           |
| CRITICALUPTIME | Threshold                                                                                                                                 |               |           |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).    |               |           |

</TabItem>
<TabItem value="Vpn-Tunnels" label="Vpn-Tunnels">

| Macro                    | Description                                                                                                                            | Default value                  | Mandatory |
|:-------------------------|:---------------------------------------------------------------------------------------------------------------------------------------|:-------------------------------|:---------:|
| FILTERNAME               | Filter name (can be a regexp)                                                                                                          |                                |           |
| FILTERCOUNTERS           | Only display some counters (regexp can be used). Example: --filter-counters='tunnels-total'                                            |                                |           |
| WARNINGSTATUS            | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{ikeStatus\}, %\{name\}            | %\{ikeStatus\} =~ /connecting/ |           |
| CRITICALSTATUS           | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{ikeStatus\}, %\{name\}           |                                |           |
| WARNINGTUNNELPACKETSIN   | Threshold                                                                                                                              |                                |           |
| CRITICALTUNNELPACKETSIN  | Threshold                                                                                                                              |                                |           |
| WARNINGTUNNELPACKETSOUT  | Threshold                                                                                                                              |                                |           |
| CRITICALTUNNELPACKETSOUT | Threshold                                                                                                                              |                                |           |
| WARNINGTUNNELSTOTAL      | Threshold                                                                                                                              |                                |           |
| CRITICALTUNNELSTOTAL     | Threshold                                                                                                                              |                                |           |
| WARNINGTUNNELTRAFFICIN   | Threshold                                                                                                                              |                                |           |
| CRITICALTUNNELTRAFFICIN  | Threshold                                                                                                                              |                                |           |
| WARNINGTUNNELTRAFFICOUT  | Threshold                                                                                                                              |                                |           |
| CRITICALTUNNELTRAFFICOUT | Threshold                                                                                                                              |                                |           |
| EXTRAOPTIONS             | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |                                |           |

</TabItem>
</Tabs>

3. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The service appears in the list of services, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the service: it shows the values of the macros.

## How to check in the CLI that the configuration is OK and what are the main options for?

Once the plugin is installed, log into your Centreon poller's CLI using the
**centreon-engine** user account (`su - centreon-engine`). Test that the connector 
is able to monitor a resource using a command like this one (replace the sample values by yours):

```bash
/usr/lib/centreon/plugins/centreon_stormshield_api.pl \
	--plugin=network::stormshield::api::plugin \
	--mode=memory \
	--hostname='10.0.0.1' \
	--proto='https' \
	--port='443' \
	--api-username='XXXX' \
	--api-password='XXXX'  \
	--warning-host='' \
	--critical-host='' \
	--warning-frag='' \
	--critical-frag='' \
	--warning-conn='' \
	--critical-conn='' \
	--warning-icmp='' \
	--critical-icmp='' \
	--warning-dtrack='' \
	--critical-dtrack='' \
	--warning-dyn='' \
	--critical-dyn='' \
	--warning-etherstate='' \
	--critical-etherstate='' \
	--warning-socket='' \
	--critical-socket='' 
```

The expected command output is shown below:

```bash
OK: Memory usage protected host: 2.00 %, fragmented: 0.00 %, connections: 0.00 %, icmp: 2.00 %, data tracking: 0.00 %, dynamic: 2.00 %, ether state: 0.00 %, socket: 0.00 % | 'memory.protected_host.percentage'=2.00%;;;0;100 'memory.fragmented.percentage'=0.00%;;;0;100 'memory.connections.percentage'=0.00%;;;0;100 'memory.icmp.percentage'=2.00%;;;0;100 'memory.data_tracking.percentage'=0.00%;;;0;100 'memory.dynamic.percentage'=2.00%;;;0;100 'memory.ether_state.percentage'=0.00%;;;0;100 'memory.socket.percentage'=0.00%;;;0;100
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
/usr/lib/centreon/plugins/centreon_stormshield_api.pl \
	--plugin=network::stormshield::api::plugin \
	--list-mode
```

The plugin brings the following modes:

| Mode                                                                                                                                    | Linked service template                |
|:----------------------------------------------------------------------------------------------------------------------------------------|:---------------------------------------|
| cpu [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/cpu.pm)]                         | Net-Stormshield-Cpu-Api-custom         |
| ha [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/ha.pm)]                           | Net-Stormshield-Ha-Api-custom          |
| hardware [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/hardware.pm)]               | Net-Stormshield-Hardware-Api-custom    |
| health [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/health.pm)]                   | Net-Stormshield-Health-Api-custom      |
| interfaces [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/interfaces.pm)]           | Net-Stormshield-Interfaces-Api-custom  |
| list-interfaces [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/listinterfaces.pm)]  | Used for service discovery             |
| list-vpn-tunnels [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/listvpntunnels.pm)] | Used for service discovery             |
| memory [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/memory.pm)]                   | Net-Stormshield-Memory-Api-custom      |
| uptime [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/uptime.pm)]                   | Net-Stormshield-Uptime-Api-custom      |
| vpn-tunnels [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/network/stormshield/api/mode/vpntunnels.pm)]          | Net-Stormshield-Vpn-Tunnels-Api-custom |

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
| --change-short-output --change-long-output |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-short-output                      |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-long-output                       |   Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Example: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --change-exit                              |   Replace an exit code with one of your choice. Example: adding --change-exit=unknown=critical will result in a CRITICAL state instead of an UNKNOWN state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --change-output-adv                        |   Replace short output and exit code based on an "if" condition using the following variables: short\_output, exit\_code. Variables must be written either %\{variable\} or %(variable). Example: adding --change-output-adv='%(short\_ouput) =~ /UNKNOWN: No daemon/,OK: No daemon,OK' will  change the following specific UNKNOWN result to an OK result.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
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
| --port                                     |   Port used (default: 443)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --proto                                    |   Specify https if needed (default: 'https')                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --api-username                             |   API username.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --api-password                             |   API password.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --timeout                                  |   Set timeout in seconds (default: 30).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

#### Modes options

All available options for each service template are listed below:

<Tabs groupId="sync" queryString>
<TabItem value="Cpu" label="Cpu">

| Option                   | Description                                                                                                                   |
|:-------------------------|:------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters        |   Only display some counters (regexp can be used). Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'   |
| --warning-* --critical-* |   Thresholds. Can be: 'core', 'average'.                                                                                      |
| --filter-core            |   Core CPU to monitor (can be a regexp).                                                                                      |

</TabItem>
<TabItem value="Ha" label="Ha">

| Option                        | Description                                                                                                                                                                                                              |
|:------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters             |   Only display some counters (regexp can be used). Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'                                                                                              |
| --unknown-member-state        |   Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{state\}, %\{name\}                                                                                                |
| --warning-member-state        |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{state\}, %\{name\}                                                                                                |
| --critical-member-state       |   Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{state\}, %\{name\}                                                                                               |
| --unknown-member-link-status  |   Define the conditions to match for the status to be UNKNOWN (default: '%\{linkStatus\} =~ /unknown/i'). You can use the following variables: %\{linkStatus\}, %\{name\}                                                |
| --warning-member-link-status  |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{linkStatus\}, %\{name\}                                                                                           |
| --critical-member-link-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{linkStatus\} =~ /failed\|failing/i'). You can use the following variables: %\{linkStatus\}, %\{name\}                                       |
| --unknown-member-config       |   Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{isConfigSync\}, %\{name\}                                                                                         |
| --warning-member-config       |   Define the conditions to match for the status to be WARNING  (default: '%\{isConfigSync\} eq "no"'). You can use the following variables: %\{isConfigSync\}, %\{name\}                                                 |
| --critical-member-config      |   Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{isConfigSync\}, %\{name\}                                                                                        |
| --warning-* --critical-*      |   Thresholds. Can be: 'member-quality', 'members-detected', 'members-none', 'members-starting', 'members-waiting-peer', 'members-running', 'members-ready', 'members-reboot', 'members-down', 'members-initializing'.    |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Option               | Description                                                                                                                                                                                                              |
|:---------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --component          |   Which component to check (default: '.*'). Can be: 'disk', 'fan', 'psu', 'temperature'.                                                                                                                                 |
| --filter             |   Exclude the items given as a comma-separated list (example: --filter=fan). You can also exclude items from specific instances: --filter=fan,1                                                                          |
| --absent-problem     |   Return an error if a component is not 'present' (default is skipping).  It can be set globally or for a specific instance: --absent-problem='component\_name' or --absent-problem='component\_name,instance\_value'.   |
| --no-component       |   Define the expected status if no components are found (default: critical).                                                                                                                                             |
| --threshold-overload |   Use this option to override the status returned by the plugin when the status label matches a regular expression (syntax: section,\[instance,\]status,regexp). Example: --threshold-overload='disk,WARNING,missing'    |
| --warning            |   Set warning threshold for 'temperature', 'fan' (syntax: type,regexp,threshold) Example: --warning='temperature,.*,40'                                                                                                  |
| --critical           |   Set critical threshold for 'temperature', 'fan' (syntax: type,regexp,threshold) Example: --critical='temperature,.*,50'                                                                                                |
| --warning-count-*    |   Define the warning threshold for the number of components of one type (replace '*' with the component type).                                                                                                           |
| --critical-count-*   |   Define the critical threshold for the number of components of one type (replace '*' with the component type).                                                                                                          |

</TabItem>
<TabItem value="Health" label="Health">

| Option                    | Description                                                                                                                                                            |
|:--------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters         |   Only display some counters (regexp can be used). Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'                                            |
| --filter-serial           |   Filter by firewalls by serial (can be a regexp).                                                                                                                     |
| --unknown-service-status  |   Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{health\}, %\{service\}                                          |
| --warning-service-status  |   Define the conditions to match for the status to be WARNING (default: '%\{health\} =~ /minor/i'). You can use the following variables: %\{health\}, %\{service\}     |
| --critical-service-status |   Define the conditions to match for the status to be CRITICAL (default: '%\{health\} =~ /major/i'). You can use the following variables: %\{health\}, %\{service\}    |

</TabItem>
<TabItem value="Interfaces" label="Interfaces">

| Option                   | Description                                                                                                                                                                                        |
|:-------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters        |   Only display some counters (regexp can be used). Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'                                                                        |
| --filter-real-name       |   Filter interfaces by real name (regexp can be used).                                                                                                                                             |
| --filter-user-name       |   Filter interfaces by user name (regexp can be used).                                                                                                                                             |
| --add-status             |   Check interface status.                                                                                                                                                                          |
| --add-traffic            |   Check interface traffic.                                                                                                                                                                         |
| --add-errors             |   Check interface errors.                                                                                                                                                                          |
| --units-traffic          |   Units of thresholds for the traffic (default: 'percent\_delta') ('percent\_delta', 'bps', 'counter').                                                                                            |
| --unknown-status         |   Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{state\}, %\{plugged\}, %\{user\_name\}, %\{real\_name\}                                     |
| --warning-status         |   Define the conditions to match for the status to be WARNING. You can use the following variables: %\{state\}, %\{plugged\}, %\{user\_name\}, %\{real\_name\}                                     |
| --critical-status        |   Define the conditions to match for the status to be CRITICAL (default: "%\{state\} eq 'down'") You can use the following variables: %\{state\}, %\{plugged\}, %\{user\_name\}, %\{real\_name\}   |
| --warning-* --critical-* |   Thresholds. Can be: 'in-traffic', 'out-traffic', 'packets-accepted', 'packets-blocked',                                                                                                          |
| --speed                  |   Set interface speed (in Mb).                                                                                                                                                                     |

</TabItem>
<TabItem value="Memory" label="Memory">

| Option                   | Description                                                                                                                   |
|:-------------------------|:------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters        |   Only display some counters (regexp can be used). Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'   |
| --warning-host           |   Threshold.                                                                                                                  |
| --warning-frag           |   Threshold.                                                                                                                  |
| --warning-conn           |   Threshold.                                                                                                                  |
| --warning-icmp           |   Threshold.                                                                                                                  |
| --warning-dtrack         |   Threshold.                                                                                                                  |
| --warning-dyn            |   Threshold.                                                                                                                  |
| --warning-etherstate     |   Threshold.                                                                                                                  |
| --warning-socket         |   Threshold.                                                                                                                  |
| --critical-host          |   Threshold.                                                                                                                  |
| --critical-frag          |   Threshold.                                                                                                                  |
| --critical-conn          |   Threshold.                                                                                                                  |
| --critical-icmp          |   Threshold.                                                                                                                  |
| --critical-dtrack        |   Threshold.                                                                                                                  |
| --critical-dyn           |   Threshold.                                                                                                                  |
| --critical-etherstate    |   Threshold.                                                                                                                  |
| --critical-socket        |   Threshold.                                                                                                                  |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Option                   | Description                                                                                                                                                      |
|:-------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters        |   Only display some counters (regexp can be used). Example to check SSL connections only : --filter-counters='^xxxx\|yyyy$'                                      |
| --add-system-info        |   Display product and firmware information.                                                                                                                      |
| --unit                   |   Select the unit for performance data and thresholds. May be 's' for seconds, 'm' for minutes, 'h' for hours, 'd' for days, 'w' for weeks. Default is seconds   |
| --warning-uptime         |   Threshold.                                                                                                                                                     |
| --critical-uptime        |   Threshold.                                                                                                                                                     |

</TabItem>
<TabItem value="Vpn-Tunnels" label="Vpn-Tunnels">

| Option                   | Description                                                                                                                                                                |
|:-------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-counters        |   Only display some counters (regexp can be used). Example: --filter-counters='tunnels-total'                                                                              |
| --filter-name            |   Filter name (can be a regexp).                                                                                                                                           |
| --unknown-status         |   Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{ikeStatus\}, %\{name\}                                              |
| --warning-status         |   Define the conditions to match for the status to be WARNING (default: '%\{ikeStatus\} =~ /connecting/'. You can use the following variables: %\{ikeStatus\}, %\{name\}   |
| --critical-status        |   Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{ikeStatus\}, %\{name\}                                             |
| --warning-* --critical-* |   Thresholds. Can be: 'tunnels-total', 'tunnel-traffic-in', 'tunnel-traffic-out', 'tunnel-packets-in', 'tunnel-packets-out'.                                               |

</TabItem>
</Tabs>

All available options for a given mode can be displayed by adding the
`--help` parameter to the command:

```bash
/usr/lib/centreon/plugins/centreon_stormshield_api.pl \
	--plugin=network::stormshield::api::plugin \
	--mode=vpn-tunnels \
	--help
```

## Changelog

- [26.12](../releases/release-notes.md#2026-12) - Enhancement: Added socket thresholds to the **Memory** service.
- [26.12](../releases/release-notes.md#2026-12) - Bug fix: Fixed authentication on SNS 5 (`Cannot get cookie`, issue [#6562](https://github.com/centreon/centreon-plugins/issues/6562)), from community contribution [PR 6563](https://github.com/centreon/centreon-plugins/pull/6563). Fixed the **memory** mode on SNS 4.7 and later, which returned an empty output or `No data!`. Fixed the `--add-system-info` option of the **uptime** mode on SNS 4.3.30 and later (issue [#5347](https://github.com/centreon/centreon-plugins/issues/5347)); this option no longer supports firmwares older than SNS 4.3.30. Virtual appliances without temperature sensors no longer produce an invalid temperature metric in the **hardware** mode.
- [25.05](../releases/release-notes.md#2025-05) - Enhancement: Added new **vpn-tunnels** mode and **list-vpn-tunnels** discovery rule, based on community contribution [PR 5048](https://github.com/centreon/centreon-plugins/pull/5048).
- [25.01](../releases/release-notes.md#2025-01) - Breaking change: Fixed mapped values for **state** and **plugged in interfaces** modes.
- [23.12](../releases/release-notes.md#2023-12) - Bug fix: Fixed an incorrect option in the HA command.
- [22.12](../releases/release-notes.md#2022-12) - New connector: Initial release.
