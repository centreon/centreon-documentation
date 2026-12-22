---
id: operatingsystems-linux-snmp-rs
title: Linux SNMP (Rust)
description: "Monitor Linux servers via SNMP with an experimental Rust plugin in beta: CPU, memory, swap, uptime, disk space, and processes."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> The centreon-plugin-rust-snmp Rust plugin is currently in beta.

## Connector dependencies

The following monitoring connectors will be installed when you install the **Linux SNMP (Rust)** connector through the
**Configuration > Connectors > Monitoring Connectors** menu:
* [Generic SNMP (Rust)](./applications-protocol-snmp-rs.md)

## Pack assets

### Templates

The Monitoring Connector **Linux SNMP (Rust)** brings a host template:

* **OS-Linux-SNMP-Rs-custom**

The connector brings the following service templates (sorted by the host template they are attached to):

<Tabs groupId="sync" queryString>
<TabItem value="OS-Linux-SNMP-Rs-custom" label="OS-Linux-SNMP-Rs-custom">

| Service Alias | Service Template               | Service Description                        |
|:--------------|:-------------------------------|:-------------------------------------------|
| Cpu           | OS-Linux-Cpu-SNMP-Rs-custom    | Check CPU utilization rate for the machine |
| Memory        | OS-Linux-Memory-SNMP-Rs-custom | Monitor the memory (RAM) usage             |
| Swap          | OS-Linux-Swap-SNMP-Rs-custom   | Check the swap usage                       |
| Uptime        | OS-Linux-Uptime-SNMP-Rs-custom | Time since the host has been running       |

> The services listed above are created automatically when the **OS-Linux-SNMP-Rs-custom** host template is used.

</TabItem>
<TabItem value="Not attached to a host template" label="Not attached to a host template">

| Service Alias   | Service Template                        | Service Description                                               |
|:----------------|:----------------------------------------|:------------------------------------------------------------------|
| Disk-Global     | OS-Linux-Disk-Global-SNMP-Rs-custom     | Check the rate of free space on disks                             |
| Memory          | OS-Linux-Memory-64bits-SNMP-Rs-custom   | Monitor the memory (RAM) usage for sizes higher than 4TB          |
| Process-Generic | OS-Linux-Process-Generic-SNMP-Rs-custom | Check if processes are started and monitor their CPU/memory usage |
| Swap            | OS-Linux-Swap-64bits-SNMP-Rs-custom     | Check the swap usage for sizes higher than 4TB                    |

> The services listed above are not created automatically when a host template is applied. To use them, [create a service manually](/docs/monitoring/basic-objects/services), then apply the service template you want.

</TabItem>
</Tabs>

### Collected metrics & status

Here is the list of services for this connector, detailing all metrics and statuses linked to each service.

<Tabs groupId="sync" queryString>
<TabItem value="Cpu" label="Cpu">

| Name                         | Unit |
|:-----------------------------|:-----|
| avg.cpu.usage.percent        | %    |
| *cpu*#core.cpu.usage.percent | %    |

</TabItem>
<TabItem value="Disk-Global" label="Disk-Global">

| Name                                        | Unit |
|:--------------------------------------------|:-----|
| *storage.description*#storage.usage.bytes   | B    |
| *storage.description*#storage.usage.percent | %    |

</TabItem>
<TabItem value="Memory" label="Memory">

| Name                 | Unit |
|:---------------------|:-----|
| memory.free.bytes    | B    |
| memory.usage.bytes   | B    |
| memory.usage.percent | %    |
| memory.total.bytes   | B    |

</TabItem>
<TabItem value="Process-Generic" label="Process-Generic">

| Name                                  | Unit |
|:--------------------------------------|:-----|
| *processes.name*#process.memory.bytes | B    |
| *processes.name*#process.cpu.percent  | %    |

</TabItem>
<TabItem value="Swap" label="Swap">

| Name               | Unit |
|:-------------------|:-----|
| swap.free.bytes    | B    |
| swap.usage.bytes   | B    |
| swap.usage.percent | %    |
| swap.total.bytes   | B    |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Name                  | Unit |
|:----------------------|:-----|
| system.uptime.seconds | s    |

</TabItem>
</Tabs>

## Prerequisites

To monitor a Linux based device, the SNMP service must be installed and configured. Most of Linux distributions rely on net-snmp. 

## SNMP server configuration

### Basic configuration

**Notice:** the configuration below may vary depending on your distribution. Refer to the official documentation if this does not work for you.

Find below a minimalist snmpd.conf / net-snmp config file (replace **my-snmp-community** by the relevant value).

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

The SNMP server must be restarted each time the configuration is modified. Also make sure that the SNMP server is configured to automatically start on boot.

### SNMP v3

To use SNMP v3, select version **3** in the **SNMP version** field of the host, then fill in the **SNMP\_V3\_USERNAME** macro and, depending on the security level configured on the agent, **SNMP\_V3\_AUTH\_PROTOCOL** and **SNMP\_V3\_AUTH\_PASSPHRASE** (authentication), **SNMP\_V3\_PRIV\_PROTOCOL** and **SNMP\_V3\_PRIV\_PASSPHRASE** (encryption). Passphrases must be at least 8 characters long.

### Network flow

The target server must be reachable from the Centreon Poller on the UDP/161 SNMP port.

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

2. Whatever the license type (*online* or *offline*), install the **Linux SNMP (Rust)** connector through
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

## Using the monitoring connector

### Using a host template provided by the connector

1. Log into Centreon and add a new host through **Configuration > Hosts**.
2. Fill in the **Name**, **Alias** & **IP Address/DNS** fields according to your resource's settings.
3. Apply the **OS-Linux-SNMP-Rs-custom** template to the host. A list of macros appears. Macros allow you to define how the connector will connect to the resource, and to customize the connector's behavior.
4. Fill in the macros you want. Some macros are mandatory.

| Macro                      | Description                                                                                                                              | Default value | Mandatory |
|:---------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| SNMP\_V3\_USERNAME         | Security name of the user (required with SNMP v3)                                                                                        |               |           |
| SNMP\_V3\_AUTH\_PROTOCOL   | Authentication protocol: MD5, SHA, SHA224, SHA256, SHA384 or SHA512. Without it, the requests are neither authenticated nor encrypted    |               |           |
| SNMP\_V3\_PRIV\_PROTOCOL   | Privacy (encryption) protocol: DES, AES, AES192, AES192C, AES256 or AES256C. Requires the authentication options                         |               |           |
| SNMP\_V3\_AUTH\_PASSPHRASE | Authentication passphrase, at least 8 characters                                                                                         |               |           |
| SNMP\_V3\_PRIV\_PASSPHRASE | Privacy passphrase, at least 8 characters                                                                                                |               |           |
| SNMP\_EXTRA\_OPTIONS       | Any extra option you may want to add to every command (a --verbose flag for example). All options are listed [here](#available-options). |               |           |

5. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The host appears in the list of hosts, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the host: it shows the values of the macros.

### Using a service template provided by the connector

1. If you have used a host template and checked **Create Services linked to the Template too**, the services linked to the template have been created automatically, using the corresponding service templates. Otherwise, [create manually the services you want](/docs/monitoring/basic-objects/services) and apply a service template to them.
2. Fill in the macros you want (e.g. to change the thresholds for the alerts). Some macros are mandatory (see the table below).

<Tabs groupId="sync" queryString>
<TabItem value="Cpu" label="Cpu">

| Macro             | Description                                                                                                                                      | Default value | Mandatory |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING\_AVERAGE  | Warning threshold for the metric 'avg.cpu.usage.percent'                                                                                         | 90            |           |
| CRITICAL\_AVERAGE | Critical threshold for the metric 'avg.cpu.usage.percent'                                                                                        | 95            |           |
| WARNING\_CORE     | Warning threshold for the metric 'core.cpu.usage.percent'                                                                                        |               |           |
| CRITICAL\_CORE    | Critical threshold for the metric 'core.cpu.usage.percent'                                                                                       |               |           |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Disk-Global" label="Disk-Global">

| Macro             | Description                                                                                                                            | Default value                                           | Mandatory |
|:------------------|:---------------------------------------------------------------------------------------------------------------------------------------|:--------------------------------------------------------|:---------:|
| INCLUDE\_NAME     | Include filter (can be used multiple times)                                                                                            | .*                                                      |           |
| EXCLUDE\_NAME     | Exclude filter (can be used multiple times)                                                                                            | (\[Ss\]wap\|\[Mm\]emory\|/dev.*\|/run.*\|/sys.*\|/boot) |           |
| WARNING\_BYTES    | Warning threshold for the metric 'storage.usage.bytes'                                                                                 |                                                         |           |
| CRITICAL\_BYTES   | Critical threshold for the metric 'storage.usage.bytes'                                                                                |                                                         |           |
| WARNING\_PERCENT  | Warning threshold for the metric 'storage.usage.percent'                                                                               | 80                                                      |           |
| CRITICAL\_PERCENT | Critical threshold for the metric 'storage.usage.percent'                                                                              | 90                                                      |           |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |                                                         |           |

</TabItem>
<TabItem value="Memory" label="Memory">

| Macro             | Description                                                                                                                                      | Default value | Mandatory |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING\_BYTES    | Warning threshold for the metric 'memory.usage.bytes'                                                                                            |               |           |
| CRITICAL\_BYTES   | Critical threshold for the metric 'memory.usage.bytes'                                                                                           |               |           |
| WARNING\_PERCENT  | Warning threshold for the metric 'memory.usage.percent'                                                                                          | 90            |           |
| CRITICAL\_PERCENT | Critical threshold for the metric 'memory.usage.percent'                                                                                         | 95            |           |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Process-Generic" label="Process-Generic">

| Macro            | Description                                                                                                                            | Default value | Mandatory |
|:-----------------|:---------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| INCLUDE\_NAME    | Include filter (can be used multiple times)                                                                                            | .*            |           |
| EXCLUDE\_NAME    | Exclude filter (can be used multiple times)                                                                                            | ^$            |           |
| NO\_DATA\_STATUS | Status when the filters keep no data: OK, WARNING, CRITICAL or UNKNOWN                                                                 | CRITICAL      |           |
| WARNING\_CPU     | Warning threshold for the metric 'process.cpu.percent'                                                                                 |               |           |
| CRITICAL\_CPU    | Critical threshold for the metric 'process.cpu.percent'                                                                                |               |           |
| WARNING\_MEMORY  | Warning threshold for the metric 'process.memory.bytes'                                                                                |               |           |
| CRITICAL\_MEMORY | Critical threshold for the metric 'process.memory.bytes'                                                                               |               |           |
| EXTRA\_OPTIONS   | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options). |               |           |

</TabItem>
<TabItem value="Swap" label="Swap">

| Macro             | Description                                                                                                                                      | Default value | Mandatory |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING\_BYTES    | Warning threshold for the metric 'swap.usage.bytes'                                                                                              |               |           |
| CRITICAL\_BYTES   | Critical threshold for the metric 'swap.usage.bytes'                                                                                             |               |           |
| WARNING\_PERCENT  | Warning threshold for the metric 'swap.usage.percent'                                                                                            | 10            |           |
| CRITICAL\_PERCENT | Critical threshold for the metric 'swap.usage.percent'                                                                                           | 30            |           |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Macro             | Description                                                                                                                                      | Default value | Mandatory |
|:------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING\_SECONDS  | Warning threshold for the metric 'system.uptime.seconds'                                                                                         | 3600:         |           |
| CRITICAL\_SECONDS | Critical threshold for the metric 'system.uptime.seconds'                                                                                        |               |           |
| EXTRA\_OPTIONS    | Any extra option you may want to add to the command (a --verbose flag for example). All options are listed [here](#available-options).           |               |           |

</TabItem>
</Tabs>

3. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The service appears in the list of services, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the service: it shows the values of the macros.

## How to check in the CLI that the configuration is OK and what are the main options for?

Once the plugin is installed, log into your Centreon poller's CLI using the
**centreon-engine** user account (`su - centreon-engine`). Test that the connector 
is able to monitor a resource using a command like this one (replace the sample values by yours):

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

The expected command output is shown below:

```bash
OK: Uptime: 64750s | 'system.uptime.seconds'=64750s;3600:;;0;
```

To query the device with SNMP v3, replace `-c 'my-snmp-community' -v '2c'` with `-v '3'` and fill in the SNMPv3 options, e.g. `--snmpv3-username='centreon' --snmpv3-auth-protocol='SHA256' --snmpv3-auth-passphrase='my-auth-passphrase' --snmpv3-priv-protocol='AES' --snmpv3-priv-passphrase='my-priv-passphrase'`.

### Troubleshooting

Please find the [troubleshooting documentation](../getting-started/how-to-guides/troubleshooting-plugins.md)
for Centreon Plugins typical issues.

### Available modes

In most cases, a mode corresponds to a service template. The mode appears in the execution command for the connector.
In the Centreon interface, you don't need to specify a mode explicitly: its use is implied when you apply a service template.
However, you will need to specify the correct mode for the template if you want to test the execution command for the 
connector in your terminal.

All available modes can be displayed by listing the collections installed with the plugin:

```bash
ls /usr/lib/centreon/plugins/rs-collections/operatingsystems-linux-snmp/
```

The plugin brings the following modes:

| Mode                                                                                                                                                                      | Linked service template                 |
|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------------------|
| cpu [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/cpu.json)]                                   | OS-Linux-Cpu-SNMP-Rs-custom             |
| inodes [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/inodes.json)]                            | Not used in this Monitoring Connector   |
| memory [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/memory.json)]                            | OS-Linux-Memory-SNMP-Rs-custom          |
| memory-64 [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/memory-64.json)]                      | OS-Linux-Memory-64bits-SNMP-Rs-custom   |
| processcount [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/processcount.json)]                 | OS-Linux-Process-Generic-SNMP-Rs-custom |
| storage [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/storage.json)]                           | OS-Linux-Disk-Global-SNMP-Rs-custom     |
| swap [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/swap.json)]                                | OS-Linux-Swap-SNMP-Rs-custom            |
| swap-64 [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/operatingsystems-linux-snmp/swap-64.json)]                          | OS-Linux-Swap-64bits-SNMP-Rs-custom     |
| sysdesc [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/sysdesc.json)]                           | Not used in this Monitoring Connector   |
| uptime [[code](https://github.com/centreon/centreon-plugins/blob/develop/rust-plugins/rs-collections/applications-protocol-snmp/uptime.json)]                             | OS-Linux-Uptime-SNMP-Rs-custom          |

### Available options

#### Generic options

All generic options are listed here:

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

#### Modes options

All available options for each service template are listed below:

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

All available options for a given mode can be displayed by adding the
`--help` parameter to the command:

```bash
/usr/lib/centreon/plugins/centreon-plugin-rust-snmp -H '10.0.0.1' -c 'my-snmp-community' -v '2c' \
	--json '/usr/lib/centreon/plugins/rs-collections/operatingsystems-linux-snmp/uptime.json' \
	--help
```

## Changelog

- [26.12](../releases/release-notes.md#2026-12) - Enhancement: The Rust SNMP plugin now supports SNMP v1 and SNMP v3, added the SNMP v3 options (`--snmpv3-*`) to the commands.
- [26.09](../releases/release-notes.md#2026-09) - New connector: Initial release (experimental).
