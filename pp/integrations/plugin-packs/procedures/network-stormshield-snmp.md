---
id: network-stormshield-snmp
title: Stormshield SNMP
description: "Monitor Stormshield firewalls via SNMP: CPU, memory, disk, load, hardware, QoS, VPN status, and interface traffic."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Connector dependencies

The following monitoring connectors will be installed when you install the **Stormshield SNMP** connector through the
**Configuration > Connectors > Monitoring Connectors** menu:
* [Base Pack](./base-generic.md)

## Pack assets

### Templates

The Monitoring Connector **Stormshield SNMP** brings a host template:

* **Net-Stormshield-SNMP-custom**

The connector brings the following service templates (sorted by the host template they are attached to):

<Tabs groupId="sync" queryString>
<TabItem value="Net-Stormshield-SNMP-custom" label="Net-Stormshield-SNMP-custom">

| Service Alias   | Service Template                            | Service Description                                                                                                                                                |
|:----------------|:--------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Auto-Update     | Net-Stormshield-Auto-Update-SNMP-custom     | Monitor the status of auto-updates and web services. It checks for failed, broken or partially failed updates, and reports their status                     |
| Connections     | Net-Stormshield-Connections-SNMP-custom     | Check the number of TCP/UDP connections                                                                                                                            |
| Cpu-Detailed    | Net-Stormshield-Cpu-Detailed-SNMP-custom    | Check the detailed rate of utilization of CPU for the machine. This check can give the average CPU utilization rate and the rate per CPU for multi-core CPU        |
| Disk-Global     | Net-Stormshield-Disk-Global-SNMP-custom     | Check the rate of free space on disks. For each check the mount point of disks will appear (" label "). Thresholds can be in percentage or in free space remaining |
| Ha-cluster      | Net-Stormshield-Ha-Cluster-SNMP-custom      | Check HA cluster global status                                                                                                                                     |
| Hardware        | Net-Stormshield-Hardware-SNMP-custom        | Check hardware                                                                                                                                                     |
| Health          | Net-Stormshield-Health-SNMP-custom          | Check health                                                                                                                                                       |
| Licenses        | Net-Stormshield-Licenses-SNMP-custom        | Check the licenses for the Stormshield device, as well as their expiration dates                                                                                   |
| Load            | Net-Stormshield-Load-SNMP-custom            | Check the server load average                                                                                                                                      |
| Memory          | Net-Stormshield-Memory-SNMP-custom          | Check the rate of the utilization of memory (RAM)                                                                                                                  |
| Memory-Detailed | Net-Stormshield-Memory-Detailed-SNMP-custom | Check detailed memory usage                                                                                                                                        |
| Swap            | Net-Stormshield-Swap-SNMP-custom            | Check virtual memory usage (SWAP)                                                                                                                                  |
| Uptime          | Net-Stormshield-Uptime-SNMP-custom          | Check uptime and retrieves and displays basic properties of the Stormshield device such as system name, model, version, serial number, and date                    |

> The services listed above are created automatically when the **Net-Stormshield-SNMP-custom** host template is used.

</TabItem>
<TabItem value="Not attached to a host template" label="Not attached to a host template">

| Service Alias         | Service Template                                  | Service Description                                                                                                                                | Discovery |
|:----------------------|:--------------------------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------|:---------:|
| Cpu                   | Net-Stormshield-Cpu-SNMP-custom                   | Check the rate of utilization of CPU for the machine. This check can give the average CPU utilization rate and the rate per CPU for multi-core CPU |           |
| Ha-Status             | Net-Stormshield-Ha-Status-SNMP-custom             | Check HA status                                                                                                                                    |           |
| Network-Stats-Global  | Net-Stormshield-Network-Stats-Global-SNMP-custom  | Monitors Stormshield-specific network statistics                                                                                                   | X         |
| Qos                   | Net-Stormshield-Qos-SNMP-custom                   | Check QoS usage                                                                                                                                    |           |
| Router-Objects-Global | Net-Stormshield-Router-Objects-Global-SNMP-custom | Monitors the "routers" objects configured on the gateway                                                                                           | X         |
| Traffic-Generic-Id    | Net-Stormshield-Traffic-Generic-Id-SNMP-custom    | Check traffic of an network interface                                                                                                              |           |
| Traffic-Generic-Name  | Net-Stormshield-Traffic-Generic-Name-SNMP-custom  | Check traffic of an network interface                                                                                                              |           |
| Traffic-Global        | Net-Stormshield-Traffic-Global-SNMP-custom        | Check traffic of multiple network interfaces                                                                                                       | X         |
| Vpn-Status            | Net-Stormshield-Vpn-Status-SNMP-custom            | Check VPN states                                                                                                                                   |           |

> The services listed above are not created automatically when a host template is applied. To use them, [create a service manually](/docs/monitoring/basic-objects/services), then apply the service template you want.

> If **Discovery** is checked, it means a service discovery rule exists for this service template.

</TabItem>
</Tabs>

### Discovery rules

#### Host discovery

| Rule name   | Description                                                                                                                                                                                                                                          |
|:------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| SNMP Agents | Discover your resources through an SNMP subnet scan. You need to install the [Generic SNMP](./applications-protocol-snmp.md) connector to get the discovery rule and create a template mapper for the **Net-Stormshield-SNMP-custom** host template. |

More information about discovering hosts automatically is available on the [dedicated page](/docs/monitoring/discovery/hosts-discovery).

#### Service discovery

| Rule name                               | Description                                                   |
|:----------------------------------------|:--------------------------------------------------------------|
| Net-Stormshield-SNMP-Network-Stats-Name | Discover network interfaces and monitor bandwidth utilization |
| Net-Stormshield-SNMP-Router-Object-Name | Discover routers and monitor their utilization |
| Net-Stormshield-SNMP-Traffic-Name       | Discover network interfaces and monitor statistics provided by Stormshield OIDs |

More information about discovering services automatically is available on the [dedicated page](/docs/monitoring/discovery/services-discovery)
and in the [following chapter](/docs/monitoring/discovery/services-discovery/#discovery-rules).

### Collected metrics & status

Here is the list of services for this connector, detailing all metrics and statuses linked to each service.

<Tabs groupId="sync" queryString>
<TabItem value="Auto-Update" label="Auto-Update">

| Name   | Unit |
|:-------|:-----|
| status | N/A  |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Connections" label="Connections">

| Name                  | Unit  |
|:----------------------|:------|
| connections.udp.count | count |
| connections.tcp.count | count |
| alarms.major.count    | count |
| alarms.minor.count    | count |

</TabItem>
<TabItem value="Cpu" label="Cpu">

| Name                                       | Unit |
|:-------------------------------------------|:-----|
| cpu.utilization.percentage                 | %    |
| *cpu_core*#core.cpu.utilization.percentage | %    |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Cpu-Detailed" label="Cpu-Detailed">

| Name                                 | Unit |
|:-------------------------------------|:-----|
| cpu.user.utilization.percentage      | %    |
| cpu.nice.utilization.percentage      | %    |
| cpu.system.utilization.percentage    | %    |
| cpu.idle.utilization.percentage      | %    |
| cpu.wait.utilization.percentage      | %    |
| cpu.kernel.utilization.percentage    | %    |
| cpu.interrupt.utilization.percentage | %    |
| cpu.softirq.utilization.percentage   | %    |
| cpu.steal.utilization.percentage     | %    |
| cpu.guest.utilization.percentage     | %    |
| cpu.guestnice.utilization.percentage | %    |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Disk-Global" label="Disk-Global">

| Name                                  | Unit  |
|:--------------------------------------|:------|
| storage.partitions.count              | count |
| *disk_name*#storage.space.usage.bytes | B     |
| *disk_name*#storage.access.count      | count |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Ha-Status" label="Ha-Status">

| Name                              | Unit  |
|:----------------------------------|:------|
| ha.dead_nodes.count               | count |
| state                             | N/A   |
| *nodes*#ha.node.health.percentage | %     |

</TabItem>
<TabItem value="Ha-cluster" label="Ha-cluster">

| Name                      | Unit  |
|:--------------------------|:------|
| ha.dead_nodes.count       | count |
| ha.faulty_links.count     | count |
| ha.active_firewalls.count | count |
| sync-status               | N/A   |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Name                       | Unit  |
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

| Name           | Unit |
|:---------------|:-----|
| service-status | N/A  |

</TabItem>
<TabItem value="Licenses" label="Licenses">

| Name                    | Unit |
|:------------------------|:-----|
| license.expiration.days | d    |

</TabItem>
<TabItem value="Load" label="Load">

| Name                   | Unit  |
|:-----------------------|:------|
| load.1m.average.count  | count |
| load.5m.average.count  | count |
| load.15m.average.count | count |
| load.1m.count          | count |
| load.5m.count          | count |
| load.15m.count         | count |

</TabItem>
<TabItem value="Memory" label="Memory">

| Name                | Unit |
|:--------------------|:-----|
| memory.cached.bytes | B    |
| memory.usage.bytes  | B    |
| swap.usage.bytes    | B    |

</TabItem>
<TabItem value="Memory-Detailed" label="Memory-Detailed">

| Name                             | Unit |
|:---------------------------------|:-----|
| memory.usage.percentage          | %    |
| memory.protected_host.percentage | %    |
| memory.fragmented.percentage     | %    |
| memory.connections.percentage    | %    |
| memory.icmp.percentage           | %    |
| memory.data_tracking.percentage  | %    |
| memory.dynamic.percentage        | %    |
| memory.ether_state.percentage    | %    |
| memory.socket.percentage         | %    |
| memory.user.percentage           | %    |

</TabItem>
<TabItem value="Network-Stats-Global" label="Network-Stats-Global">

| Name                                                 | Unit  |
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

| Name                                     | Unit |
|:-----------------------------------------|:-----|
| *qos*#qos.traffic.in.bitspersecond       | b/s  |
| *qos*#qos.traffic.in.percentage          | %    |
| *qos*#qos.traffic.in.peak.bitspersecond  | b/s  |
| *qos*#qos.traffic.out.bitspersecond      | b/s  |
| *qos*#qos.traffic.out.percentage         | %    |
| *qos*#qos.traffic.out.peak.bitspersecond | b/s  |

</TabItem>
<TabItem value="Router-Objects-Global" label="Router-Objects-Global">

| Name                                          | Unit  |
|:----------------------------------------------|:------|
| router-status                                 | N/A   |
| *router*#router.gateway.packetloss.percentage | %     |
| *router*#router.gateway.latency.milliseconds  | ms    |
| *router*#router.gateway.jitter.milliseconds   | ms    |
| *router*#router.gateway.principal.down.count  | count |
| *router*#router.gateway.backup.down.count     | count |

</TabItem>
<TabItem value="Swap" label="Swap">

| Name                  | Unit |
|:----------------------|:-----|
| swap.usage.bytes      | B    |
| swap.free.bytes       | B    |
| swap.usage.percentage | %    |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Traffic-*" label="Traffic-*">

| Name                                                 | Unit |
|:-----------------------------------------------------|:-----|
| status                                               | N/A  |
| *interface_name*#interface.traffic.in.bitspersecond  | b/s  |
| *interface_name*#interface.traffic.out.bitspersecond | b/s  |

> Applies to the following service templates: Traffic-Generic-Id, Traffic-Generic-Name, Traffic-Global

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Name                  | Unit |
|:----------------------|:-----|
| system.uptime.seconds | s    |

</TabItem>
<TabItem value="Vpn-Status" label="Vpn-Status">

| Name                                | Unit  |
|:------------------------------------|:------|
| vpn.detected.count                  | count |
| status                              | N/A   |
| *vpn*#vpn.traffic.bitspersecond     | b/s   |
| *vpn*#vpn.traffic.in.bitspersecond  | b/s   |
| *vpn*#vpn.traffic.out.bitspersecond | b/s   |

</TabItem>
</Tabs>

## Prerequisites

### SNMP Configuration

The SNMP agent must be enabled and configured on the resource. 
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

2. Whatever the license type (*online* or *offline*), install the **Stormshield SNMP** connector through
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

## Using the monitoring connector

### Using a host template provided by the connector

1. Log into Centreon and add a new host through **Configuration > Hosts**.
2. Fill in the **Name**, **Alias** & **IP Address/DNS** fields according to your resource's settings.
3. Apply the **Net-Stormshield-SNMP-custom** template to the host.

| Macro                      | Description                                                                                                                                                            | Default value | Mandatory |
|:---------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| SNMP\_V3\_USERNAME         | SNMP v3 only: User name (`securityName`)                                                                                                                               |               |           |
| SNMP\_V3\_AUTH\_PROTOCOL   | SNMP v3 only: Authentication protocol: MD5\|SHA. Since net-snmp 5.9.1: SHA224\|SHA256\|SHA384\|SHA512                                                                  |               |           |
| SNMP\_V3\_PRIV\_PROTOCOL   | SNMP v3 only: Privacy protocol (`privProtocol`) used to encrypt messages. Supported protocols are: DES\|AES and since net-snmp 5.9.1: AES192\|AES192C\|AES256\|AES256C |               |           |
| SNMP\_V3\_AUTH\_PASSPHRASE | SNMP v3 only: Pass phrase hashed using the authentication protocol defined in the  --authprotocol option                                                               |               |           |
| SNMP\_V3\_PRIV\_PASSPHRASE | SNMP v3 only: Privacy pass phrase (`privPassword`) to encrypt messages using the protocol defined in the --privprotocol option                                         |               |           |
| SNMPEXTRAOPTIONS           | Any extra option you may want to add to every command (a --verbose flag for example). All options are listed [here](#available-options).                               |               |           |

4. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The host appears in the list of hosts, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the host: it shows the values of the macros.

### Using a service template provided by the connector

1. If you have used a host template and checked **Create Services linked to the Template too**, the services linked to the template have been created automatically, using the corresponding service templates. Otherwise, [create manually the services you want](/docs/monitoring/basic-objects/services) and apply a service template to them.
2. Fill in the macros you want (e.g. to change the thresholds for the alerts). Some macros are mandatory (see the table below).

<Tabs groupId="sync" queryString>
<TabItem value="Auto-Update" label="Auto-Update">

| Macro          | Description                                                                                                                                       | Default value                       | Mandatory |
|:---------------|:--------------------------------------------------------------------------------------------------------------------------------------------------|:------------------------------------|:---------:|
| UNKNOWNSTATUS  | Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\}       |                                     |           |
| WARNINGSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\}       | %\{state\} =~ /Partially Failed/i   |           |
| CRITICALSTATUS | Define the conditions to match for the status to be CRITICAL$/i`). You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\} | %\{state\} =~ /^(Failed\|Broken)$/i |           |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).            | --verbose                           |           |

</TabItem>
<TabItem value="Connections" label="Connections">

| Macro         | Description                                                                                                                                      | Default value | Mandatory |
|:--------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNINGMAJOR  | Warning threshold for Major Alarms                                                                                                               |               |           |
| CRITICALMAJOR | Critical threshold for Major Alarms                                                                                                              |               |           |
| WARNINGMINOR  | Warning threshold for Minor Alarms                                                                                                               |               |           |
| CRITICALMINOR | Critical threshold for Minor Alarms                                                                                                              |               |           |
| WARNINGTCP    | Warning threshold for TCP connections                                                                                                            |               |           |
| CRITICALTCP   | Critical threshold for TCP connections                                                                                                           |               |           |
| WARNINGUDP    | Warning threshold for UDP connections                                                                                                            |               |           |
| CRITICALUDP   | Critical threshold for UDP connections                                                                                                           |               |           |
| EXTRAOPTIONS  | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Cpu" label="Cpu">

| Macro        | Description                                                                                                                                      | Default value | Mandatory |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING      | Warning threshold average CPU utilization                                                                                                        | 80            |           |
| CRITICAL     | Critical threshold average CPU utilization                                                                                                       | 90            |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Cpu-Detailed" label="Cpu-Detailed">

| Macro        | Description                                                                                                                                      | Default value | Mandatory |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNINGIDLE  | Threshold in percentage                                                                                                                          | 20:           |           |
| CRITICALIDLE | Threshold in percentage                                                                                                                          | 10:           |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           | --verbose     |           |

</TabItem>
<TabItem value="Disk-Global" label="Disk-Global">

| Macro        | Description                                                                                                                                                                                     | Default value | Mandatory |
|:-------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| FILTER       | Set the storage (number expected) example: 1, 2,... (empty means 'check all storage')                                                                                                           | .*            |           |
| TRANSFORMSRC | Modify the storage name displayed by using a regular expression.  Example: adding --display-transform-src='dev' --display-transform-dst='run'  will replace all occurrences of 'dev' with 'run' |               |           |
| TRANSFORMDST | Modify the storage name displayed by using a regular expression.  Example: adding --display-transform-src='dev' --display-transform-dst='run'  will replace all occurrences of 'dev' with 'run' |               |           |
| WARNING      | Warning threshold                                                                                                                                                                               | 80            |           |
| CRITICAL     | Critical threshold                                                                                                                                                                              | 90            |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).                                                          | --verbose     |           |

</TabItem>
<TabItem value="Ha-Status" label="Ha-Status">

| Macro             | Description                                                                                                                                      | Default value            | Mandatory |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------|:---------:|
| WARNINGDEADNODES  | Warning threshold on dead nodes (absolute unless --percent is used)                                                                              |                          |           |
| CRITICALDEADNODES | Critical threshold on dead nodes (absolute unless --percent is used)                                                                             |                          |           |
| WARNINGHEALTH     | Warning threshold on health level (example: --warning 90:)                                                                                       |                          |           |
| CRITICALHEALTH    | Critical threshold on health level (example --critical 80:)                                                                                      |                          |           |
| WARNINGSTATE      | Set warning threshold for state. You can use the following variables: %\{state\}, %\{role\}                                                      |                          |           |
| CRITICALSTATE     | Set critical threshold for state.. You can use the following variables: %\{state\}, %\{role\}                                                    | %\{state\} =~ /offline/i |           |
| EXTRAOPTIONS      | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           | --verbose                |           |

</TabItem>
<TabItem value="Ha-cluster" label="Ha-cluster">

| Macro                      | Description                                                                                                                                      | Default value                | Mandatory |
|:---------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:-----------------------------|:---------:|
| CRITICAL\_ACTIVE\_FIREWALL | Threshold. Default: `1:1` since there must be only one active firewall per cluster                                                               | 1:1                          |           |
| WARNING\_ACTIVE\_FIREWALL  | Threshold                                                                                                                                        |                              |           |
| WARNING\_DEAD\_NODES       | Threshold in percentage of the total number of nodes. Default: 50                                                                                | 50                           |           |
| CRITICAL\_DEAD\_NODES      | Threshold in percentage of the total number of nodes. Default: 100                                                                               | 100                          |           |
| WARNING\_FAULTY\_LINKS     | Threshold in percentage of the total number of links. Default: 50                                                                                | 50                           |           |
| CRITICAL\_FAULTY\_LINKS    | Threshold in percentage of the total number of links. Default: 100                                                                               | 100                          |           |
| WARNING\_SYNC\_STATUS      | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{sync\_status\}                              | %\{sync\_status\} eq "False" |           |
| CRITICAL\_SYNC\_STATUS     | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{sync\_status\}                             |                              |           |
| EXTRA\_OPTIONS             | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           | --verbose                    |           |

</TabItem>
<TabItem value="Hardware" label="Hardware">

| Macro        | Description                                                                                                                                      | Default value | Mandatory |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| COMPONENT    | Which component to check. Can be: 'disk', 'fan', 'psu', 'temperature'                                                                            | .*            |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           | --verbose     |           |

</TabItem>
<TabItem value="Health" label="Health">

| Macro                 | Description                                                                                                                                      | Default value           | Mandatory |
|:----------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:------------------------|:---------:|
| UNKNOWNSERVICESTATUS  | Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{health\}, %\{service\}                      |                         |           |
| WARNINGSERVICESTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{health\}, %\{service\}                      | %\{health\} =~ /minor/i |           |
| CRITICALSERVICESTATUS | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{health\}, %\{service\}                     | %\{health\} =~ /major/i |           |
| EXTRAOPTIONS          | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           | --verbose               |           |

</TabItem>
<TabItem value="Licenses" label="Licenses">

| Macro                   | Description                                                                                                                                      | Default value | Mandatory |
|:------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING\_EXPIRES\_DAYS  | Threshold in days                                                                                                                                | 60:           |           |
| CRITICAL\_EXPIRES\_DAYS | Threshold in days                                                                                                                                | 0:            |           |
| EXTRA\_OPTIONS          | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           | --verbose     |           |

</TabItem>
<TabItem value="Load" label="Load">

| Macro        | Description                                                                                                                                      | Default value | Mandatory |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING      | Warning threshold (1min,5min,15min)                                                                                                              | 4,3,2         |           |
| CRITICAL     | Critical threshold (1min,5min,15min)                                                                                                             | 6,5,4         |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Memory" label="Memory">

| Macro        | Description                                                                                                                                      | Default value | Mandatory |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING      | Warning threshold in percent                                                                                                                     | 80            |           |
| CRITICAL     | Critical threshold in percent                                                                                                                    | 90            |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Memory-Detailed" label="Memory-Detailed">

| Macro              | Description                                                                                                                                      | Default value | Mandatory |
|:-------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNINGCONN        | Threshold                                                                                                                                        |               |           |
| CRITICALCONN       | Threshold                                                                                                                                        |               |           |
| WARNINGDTRACK      | Threshold                                                                                                                                        |               |           |
| CRITICALDTRACK     | Threshold                                                                                                                                        |               |           |
| WARNINGDYN         | Threshold                                                                                                                                        |               |           |
| CRITICALDYN        | Threshold                                                                                                                                        |               |           |
| WARNINGETHERSTATE  | Threshold                                                                                                                                        |               |           |
| CRITICALETHERSTATE | Threshold                                                                                                                                        |               |           |
| WARNINGFRAG        | Threshold                                                                                                                                        |               |           |
| CRITICALFRAG       | Threshold                                                                                                                                        |               |           |
| WARNINGHOST        | Threshold                                                                                                                                        |               |           |
| CRITICALHOST       | Threshold                                                                                                                                        |               |           |
| WARNINGICMP        | Threshold                                                                                                                                        |               |           |
| CRITICALICMP       | Threshold                                                                                                                                        |               |           |
| WARNINGTOTAL       | Deprecated, not used anymore: each memory pool is independent and ranges from 0 to 100%, so their sum is meaningless                             |               |           |
| CRITICALTOTAL      | Deprecated, not used anymore (see `--warning-total`)                                                                                             |               |           |
| EXTRAOPTIONS       | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Network-Stats-Global" label="Network-Stats-Global">

| Macro                       | Description                                                                                                                                      | Default value | Mandatory |
|:----------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| INCLUDE\_NAME               | Filter interfaces by name (can be a regexp)                                                                                                      |               |           |
| EXCLUDE\_NAME               | Exclude interfaces by name (can be a regexp)                                                                                                     | ^mgmt         |           |
| WARNING\_CURRENT\_TCP       | Set the warning threshold for current TCP connections                                                                                            |               |           |
| CRITICAL\_CURRENT\_TCP      | Set the critical threshold for current TCP connections                                                                                           |               |           |
| WARNING\_CURRENT\_UDP       | Set the warning threshold for current UDP connections                                                                                            |               |           |
| CRITICAL\_CURRENT\_UDP      | Set the critical threshold for current UDP connections                                                                                           |               |           |
| WARNING\_PACKETS\_ACCEPTED  | Set the warning threshold for packets accepted                                                                                                   |               |           |
| CRITICAL\_PACKETS\_ACCEPTED | Set the critical threshold for packets accepted                                                                                                  |               |           |
| WARNING\_PACKETS\_BLOCKED   | Set the warning threshold for packets blocked                                                                                                    |               |           |
| CRITICAL\_PACKETS\_BLOCKED  | Set the critical threshold for packets blocked                                                                                                   |               |           |
| WARNING\_TCP\_IN            | Set the warning threshold for TCP in traffic (bytes)                                                                                             |               |           |
| CRITICAL\_TCP\_IN           | Set the critical threshold for TCP in traffic (bytes)                                                                                            |               |           |
| WARNING\_TCP\_OUT           | Set the warning threshold for TCP out traffic (bytes)                                                                                            |               |           |
| CRITICAL\_TCP\_OUT          | Set the critical threshold for TCP out traffic (bytes)                                                                                           |               |           |
| WARNING\_THROUGHPUT\_IN     | Set the warning threshold for throughput in (bytes per second)                                                                                   |               |           |
| CRITICAL\_THROUGHPUT\_IN    | Set the critical threshold for throughput in (bytes per second)                                                                                  |               |           |
| WARNING\_THROUGHPUT\_OUT    | Set the warning threshold for throughput out (bytes per second)                                                                                  |               |           |
| CRITICAL\_THROUGHPUT\_OUT   | Set the critical threshold for throughput out (bytes per second)                                                                                 |               |           |
| WARNING\_UDP\_IN            | Set the warning threshold for UDP in traffic (bytes)                                                                                             |               |           |
| CRITICAL\_UDP\_IN           | Set the critical threshold for UDP in traffic (bytes)                                                                                            |               |           |
| WARNING\_UDP\_OUT           | Set the warning threshold for UDP out traffic (bytes)                                                                                            |               |           |
| CRITICAL\_UDP\_OUT          | Set the critical threshold for UDP out traffic (bytes)                                                                                           |               |           |
| EXTRA\_OPTIONS              | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Qos" label="Qos">

| Macro                  | Description                                                                                                                                      | Default value | Mandatory |
|:-----------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| FILTERNAME             |                                                                                                                                                  |               |           |
| SPEEDIN                | Set interface speed for incoming traffic (in Mb)                                                                                                 |               |           |
| SPEEDOUT               | Set interface speed for outgoing traffic (in Mb)                                                                                                 |               |           |
| WARNINGTRAFFICIN       | Threshold                                                                                                                                        |               |           |
| CRITICALTRAFFICIN      | Threshold                                                                                                                                        |               |           |
| WARNINGTRAFFICINPEAK   | Threshold                                                                                                                                        |               |           |
| CRITICALTRAFFICINPEAK  | Threshold                                                                                                                                        |               |           |
| WARNINGTRAFFICINPRCT   | Threshold                                                                                                                                        |               |           |
| CRITICALTRAFFICINPRCT  | Threshold                                                                                                                                        |               |           |
| WARNINGTRAFFICOUT      | Threshold                                                                                                                                        |               |           |
| CRITICALTRAFFICOUT     | Threshold                                                                                                                                        |               |           |
| WARNINGTRAFFICOUTPEAK  | Threshold                                                                                                                                        |               |           |
| CRITICALTRAFFICOUTPEAK | Threshold                                                                                                                                        |               |           |
| WARNINGTRAFFICOUTPRCT  | Threshold                                                                                                                                        |               |           |
| CRITICALTRAFFICOUTPRCT | Threshold                                                                                                                                        |               |           |
| EXTRAOPTIONS           | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           | --verbose     |           |

</TabItem>
<TabItem value="Router-Objects-Global" label="Router-Objects-Global">

| Macro                      | Description                                                                                                                                                                                                                                   | Default value | Mandatory |
|:---------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| INCLUDE\_NAME              | Filter router objects by name (can be a regexp)                                                                                                                                                                                               |               |           |
| EXCLUDE\_NAME              | Exclude router objects by name (can be a regexp)                                                                                                                                                                                              |               |           |
| WARNING\_BACKUP\_COUNT     | Warning threshold on the number of Backup gateways currently DOWN for the router                                                                                                                                                              |               |           |
| CRITICAL\_BACKUP\_COUNT    | Critical threshold on the number of Backup gateways currently DOWN for the router                                                                                                                                                             |               |           |
| WARNING\_JITTER            | Warning threshold on jitter (in milliseconds), applied to `snsRouteJitter` for each gateway of the router                                                                                                                                     |               |           |
| CRITICAL\_JITTER           | Critical threshold on jitter (in milliseconds), applied to `snsRouteJitter` for each gateway of the router                                                                                                                                    |               |           |
| WARNING\_LATENCY           | Warning threshold on latency (in milliseconds), applied to `snsRouteLatency` for each gateway of the router. Gateways with a latency of 0 (unreachable) are excluded from this check, since they are already covered by the down logic above  |               |           |
| CRITICAL\_LATENCY          | Critical threshold on latency (in milliseconds), applied to `snsRouteLatency` for each gateway of the router. Gateways with a latency of 0 (unreachable) are excluded from this check, since they are already covered by the down logic above |               |           |
| WARNING\_PACKET\_LOSS      | Warning threshold on packet loss (in percent), applied to `snsRoutePacketLossPrctRaw` / `snsRoutePacketLossPrctOld` for each gateway of the router                                                                                            |               |           |
| CRITICAL\_PACKET\_LOSS     | Critical threshold on packet loss (in percent), applied to `snsRoutePacketLossPrctRaw` / `snsRoutePacketLossPrctOld` for each gateway of the router                                                                                           |               |           |
| WARNING\_PRINCIPAL\_COUNT  | Warning threshold on the number of Principal gateways currently DOWN for the router                                                                                                                                                           |               |           |
| CRITICAL\_PRINCIPAL\_COUNT | Critical threshold on the number of Principal gateways currently DOWN for the router                                                                                                                                                          |               |           |
| EXTRA\_OPTIONS             | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).                                                                                                        |               |           |

</TabItem>
<TabItem value="Swap" label="Swap">

| Macro        | Description                                                                                                                                      | Default value | Mandatory |
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING      | Threshold in percentage                                                                                                                          | 10            |           |
| CRITICAL     | Threshold in percentage                                                                                                                          | 30            |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Traffic-Generic-Id" label="Traffic-Generic-Id">

| Macro        | Description                                                                                                                                                         | Default value | Mandatory |
|:-------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| INTERFACEID  | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name |               |           |
| WARNINGIN    | Thresholds                                                                                                                                                          | 80            |           |
| CRITICALIN   | Thresholds                                                                                                                                                          | 90            |           |
| WARNINGOUT   | Thresholds                                                                                                                                                          | 80            |           |
| CRITICALOUT  | Thresholds                                                                                                                                                          | 90            |           |
| EXTRAOPTIONS | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).                              |               |           |

</TabItem>
<TabItem value="Traffic-Generic-Name" label="Traffic-Generic-Name">

| Macro         | Description                                                                                                                                                         | Default value | Mandatory |
|:--------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| INTERFACENAME | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name |               |           |
| WARNINGIN     | Thresholds                                                                                                                                                          | 80            |           |
| CRITICALIN    | Thresholds                                                                                                                                                          | 90            |           |
| WARNINGOUT    | Thresholds                                                                                                                                                          | 80            |           |
| CRITICALOUT   | Thresholds                                                                                                                                                          | 90            |           |
| EXTRAOPTIONS  | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).                              |               |           |

</TabItem>
<TabItem value="Traffic-Global" label="Traffic-Global">

| Macro          | Description                                                                                                                                                         | Default value                                    | Mandatory |
|:---------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------------------------------|:---------:|
| FILTER         | Check only the interfaces with the specified IDs (OID indexes, e.g.: 1,2,...). If empty, all interfaces will be monitored. To filter on interface names, see --name | .*                                               |           |
| WARNINGIN      | Thresholds                                                                                                                                                          | 80                                               |           |
| CRITICALIN     | Thresholds                                                                                                                                                          | 90                                               |           |
| WARNINGOUT     | Thresholds                                                                                                                                                          | 80                                               |           |
| CRITICALOUT    | Thresholds                                                                                                                                                          | 90                                               |           |
| CRITICALSTATUS | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{admstatus\}, %\{opstatus\}, %\{duplexstatus\}, %\{display\}   | %\{admstatus\} eq "up" and %\{opstatus\} ne "up" |           |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).                              | --verbose                                        |           |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Macro            | Description                                                                                                                                      | Default value | Mandatory |
|:-----------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING\_UPTIME  | Threshold (in seconds)                                                                                                                           |               |           |
| CRITICAL\_UPTIME | Threshold (in seconds)                                                                                                                           |               |           |
| EXTRA\_OPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           | --verbose     |           |

</TabItem>
<TabItem value="Vpn-Status" label="Vpn-Status">

| Macro               | Description                                                                                                                                      | Default value        | Mandatory |
|:--------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------|:---------:|
| FILTERID            | Filter by ID (regexp can be used)                                                                                                                |                      |           |
| FILTERSRCIP         | Filter by src ip (regexp can be used)                                                                                                            |                      |           |
| FILTERDSTIP         | Filter by dst ip (regexp can be used)                                                                                                            |                      |           |
| WARNINGSTATUS       | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{state\}, %\{srcIp\}, %\{dstIp\}             | %\{state\} eq "dead" |           |
| CRITICALSTATUS      | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{state\}, %\{srcIp\}, %\{dstIp\}            |                      |           |
| WARNINGTRAFFIC      | Threshold in b/s (firmware older than 4.2.1)                                                                                                     |                      |           |
| CRITICALTRAFFIC     | Threshold in b/s (firmware older than 4.2.1)                                                                                                     |                      |           |
| WARNINGTRAFFICIN    | Threshold in b/s                                                                                                                                 |                      |           |
| CRITICALTRAFFICIN   | Threshold in b/s                                                                                                                                 |                      |           |
| WARNINGTRAFFICOUT   | Threshold in b/s                                                                                                                                 |                      |           |
| CRITICALTRAFFICOUT  | Threshold in b/s                                                                                                                                 |                      |           |
| WARNINGVPNDETECTED  | Threshold on the number of detected VPN                                                                                                          |                      |           |
| CRITICALVPNDETECTED | Threshold on the number of detected VPN                                                                                                          |                      |           |
| EXTRAOPTIONS        | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           | --verbose            |           |

</TabItem>
</Tabs>

3. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The service appears in the list of services, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the service: it shows the values of the macros.

## How to check in the CLI that the configuration is OK and what are the main options for?

Once the plugin is installed, log into your Centreon poller's CLI using the
**centreon-engine** user account (`su - centreon-engine`). Test that the connector 
is able to monitor a resource using a command like this one (replace the sample values by yours):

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

The expected command output is shown below:

```bash
OK: detected: 56562 All vpn are ok | 'vpn.detected.count'=56562;;;0; 'vpn1#vpn.traffic.bitspersecond'=69638b/s;;;; 'vpn2#vpn.traffic.bitspersecond'=95589b/s;;;; 'vpn1#vpn.traffic.in.bitspersecond'=1950b/s;;;; 'vpn2#vpn.traffic.in.bitspersecond'=4118b/s;;;; 'vpn1#vpn.traffic.out.bitspersecond'=71707b/s;;;; 'vpn2#vpn.traffic.out.bitspersecond'=15158b/s;;;; 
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
/usr/lib/centreon/plugins/centreon_stormshield_snmp.pl \
	--plugin=network::stormshield::snmp::plugin \
	--list-mode
```

The plugin brings the following modes:

| Mode                                                                                                                                    | Linked service template                                                                                                                              |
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
| list-interfaces [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/snmp_standard/mode/listinterfaces.pm)]            | Used for service discovery                                                                                                                           |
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

#### Modes options

All available options for each service template are listed below:

<Tabs groupId="sync" queryString>
<TabItem value="Auto-Update" label="Auto-Update">

| Option            | Description                                                                                                                                                                                   |
|:------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --unknown-status  | Define the conditions to match for the status to be UNKNOWN. You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\}                                                   |
| --warning-status  | Define the conditions to match for the status to be WARNING (default: `%\{state\} =~ /Partially Failed/i`). You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\}    |
| --critical-status | Define the conditions to match for the status to be CRITICAL (default: `%\{state\} =~ /^(Failed\|Broken)$/i`). You can use the following variables: %\{display\}, %\{state\}, %\{last\_date\} |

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

All available options for a given mode can be displayed by adding the
`--help` parameter to the command:

```bash
/usr/lib/centreon/plugins/centreon_stormshield_snmp.pl \
	--plugin=network::stormshield::snmp::plugin \
	--mode=vpn-status \
	--help
```

## Changelog

- [26.11](../releases/release-notes.md#2026-11) - Enhancement: Added the **Network-Stats** and **Router-Objects** service templates and their service discovery rules. Added `--include-*` and `--exclude-*` filtering options to the **ha-nodes**, **health**, **qos** and **vpn-status** modes (the former `--filter-*` options still work but are deprecated).
- [26.11](../releases/release-notes.md#2026-11) - Breaking change: The **qos** mode now reports actual traffic rates in b/s: values and graphs will drop to their real level after the update. The **ha-nodes** mode metrics are renamed (`dead_nodes` becomes `ha.dead_nodes.count`, `health_<serial>` becomes `<serial>#ha.node.health.percentage`): graphs based on the old names will be split. The **memory-detailed** mode no longer reports the total memory usage metric (`memory.usage.percentage`), which added up independent memory pools and was meaningless: the `--warning-total` and `--critical-total` options are now ignored.
- [26.11](../releases/release-notes.md#2026-11) - Bug fix: Fixed the **hardware** mode that returned `CRITICAL: No components are checked.` on HA clusters running SNS 4.7.x. CPUs reported at 0 °C are now ignored in the average temperature. Fixed the **health** mode, where services with no value are now skipped instead of being evaluated. In **hardware** mode, a disk with no name now uses its instance label instead of an empty name. Fixed the status variables listed in the help of the **vpn-status** mode (`%{ipSrc}` and `%{ipDst}`). Fixed the `--snmp-tls-trust-cert` option, which was silently ignored: SNMPv3 over TLS/DTLS checks relying on a trusted CA failed with `unable to get local issuer certificate`.
- [26.08](../releases/release-notes.md#2026-08) - Enhancement: Added new **uptime**, **licenses**, **ha-cluster** and **auto-update** modes. Enhanced **connections** mode, based on community contributions: [PR 6113](https://github.com/centreon/centreon-plugins/pull/6113), [PR 6179](https://github.com/centreon/centreon-plugins/pull/6179) and [PR 6258](https://github.com/centreon/centreon-plugins/pull/6258).
- [26.07](../releases/release-notes.md#2026-07) - Enhancement: Added native SNMP v3 host macro.
- [24.10](../releases/release-notes.md#2024-10) - Bug fix: The temperature value is now correctly used in the **hardware** mode.
- [22.06](../releases/release-notes.md#2022-06) - Enhancement: Added VPN-Status check for latest firmware and add several thresholds.
