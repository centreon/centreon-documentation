---
id: operatingsystems-windows-centreon-monitoring-agent
title: Windows CMA
description: "Monitor Windows servers via the Centreon Monitoring Agent (CMA): CPU, memory, swap, storage, services, processes, event logs, updates, uptime, and more."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CMAprerequisites from './_cma-prerequisites.mdx';

The **Windows CMA** connector supplies templates and commands to be used with the Centreon Monitoring Agent (CMA). This is an observability agent implementing the OpenTelemetry protocol.

For more information about the Centreon Monitoring Agent itself:

<Tabs groupId="version" queryString>
<TabItem value="OnPrem" label="OnPrem">

Read [the CMA documentation for Centreon OnPrem](/docs/cma).
(This link redirects you to the latest version of the OnPrem documentation. Use the version selector in the upper right corner to switch to another version if necessary.)

</TabItem>
<TabItem value="Cloud" label="Cloud">

Read [the CMA documentation for Centreon Cloud](/cloud/cma/cma-setup).

</TabItem>
</Tabs>

## Pack assets

### Templates

The Monitoring Connector **Windows CMA** brings a host template:

* **OS-Windows-Centreon-Monitoring-Agent-custom**

The connector brings the following service templates (sorted by the host template they are attached to):

<Tabs groupId="sync" queryString>
<TabItem value="OS-Windows-Centreon-Monitoring-Agent-custom" label="OS-Windows-Centreon-Monitoring-Agent-custom">

| Service Alias  | Service Template                                           | Service Description                                                                                                                                             | Type of check |
|:---------------|:-----------------------------------------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------|
| CMA-Health     | OS-Windows-Health-Centreon-Monitoring-Agent-custom         | Check Centreon monitoring agent health                                                                                                                          | native        |
| CPU            | OS-Windows-CPU-Centreon-Monitoring-Agent-custom            | Check the rate of utilization of CPUs for the machine. This check can give the average CPU utilization rate and the rate per CPU for multi-core CPUs            | native        |
| CPU-detailed   | OS-Windows-CPU-detailed-Centreon-Monitoring-Agent-custom   | Check the detailed rate of utilization of CPUs for the machine. This check can give the average CPU utilization rate and the rate per CPU for multi-core CPUs.  | native        |
| Memory         | OS-Windows-Memory-Centreon-Monitoring-Agent-custom         | Check the rate of memory utilization                                                                                                                            | native        |
| Ntp            | OS-Windows-Ntp-Centreon-Monitoring-Agent-custom            | Check the synchronization with a NTP server.                                                                                                                    | non-native    |
| Pending-Reboot | OS-Windows-Pending-Reboot-Centreon-Monitoring-Agent-custom | Check if Windows needs rebooting.                                                                                                                               | non-native    |
| Services-Auto  | OS-Windows-Services-Auto-Centreon-Monitoring-Agent-custom  | Check if all auto-start Windows services are running                                                                                                            | native        |
| Sessions       | OS-Windows-Sessions-Centreon-Monitoring-Agent-custom       | Check the number of active sessions.                                                                                                                            | non-native    |
| Swap           | OS-Windows-Swap-Centreon-Monitoring-Agent-custom           | Check virtual memory usage                                                                                                                                      | native        |
| Updates        | OS-Windows-Updates-Centreon-Monitoring-Agent-custom        | Check if there are pending updates.                                                                                                                             | non-native    |
| Uptime         | OS-Windows-Uptime-Centreon-Monitoring-Agent-custom         | Check time since the server has been working and available                                                                                                      | native        |
| Custom-Script  | OS-Windows-Custom-Script-Centreon-Monitoring-Agent-custom  | Check using a custom script                                                                                                                                     | non-native    |

> The services listed above are created automatically when the **OS-Windows-Centreon-Monitoring-Agent-custom** host template is used.

</TabItem>
<TabItem value="Not attached to a host template" label="Not attached to a host template">

| Service Alias   | Service Template                                                 | Service Description                                                  | Type of check |
|:----------------|:-----------------------------------------------------------------|:---------------------------------------------------------------------|---------------|
| Certificates    | OS-Windows-Certificates-Centreon-Monitoring-Agent-custom         | Check the local certificates.                                        | non-native    |
| Counter-Generic | OS-Windows-Counter-Generic-Centreon-Monitoring-Agent-custom      | Monitor the value of a Windows _perfmon_ counter.                    | native        |
| Eventlog-Nscp   | OS-Windows-Eventlog-Nscp-Centreon-Monitoring-Agent-custom        | Check event log errors, in the manner of NSClient++.                 | native        |
| Files-Generic   | OS-Windows-Files-Generic-Centreon-Monitoring-Agent-custom        | Check the size or any aspect of a file, in the manner of NSClient++. | native        |
| Process-Generic | OS-Windows-Process-Generic-Nscp-Centreon-Monitoring-Agent-custom | Check the status of a process.                                       | native        |
| Services        | OS-Windows-Services-Centreon-Monitoring-Agent-custom             | Check Windows services states.                                       | native        |
| Storage         | OS-Windows-Storage-Centreon-Monitoring-Agent-custom              | Check storage usages.                                                | native        |
| Task-Global     | OS-Windows-Task-Global-Centreon-Monitoring-Agent-custom          | Check the exit status of the active Windows scheduled tasks.         | native        |
| Task-Name       | OS-Windows-Task-Name-Centreon-Monitoring-Agent-custom            | Check the exit status of a scheduled task.                           | native        |

> The services listed above are not created automatically when a host template is applied. To use them, [create a service manually](/docs/monitoring/basic-objects/services), then apply the service template you want.

</TabItem>
</Tabs>

### Collected metrics & status

Here is the list of services for this connector, detailing all metrics linked to each service.

<Tabs groupId="sync" queryString>
<TabItem value="Certificates" label="Certificates">

| Name                                 | Unit  |
|:-------------------------------------|:------|
| certificates.detected.count          | count |
| certificate#certificate.expires.days | d     |

</TabItem>
<TabItem value="CMA-Health" label="CMA-Health">

| Name     | Unit |
|:---------|:-----|
| runtime  | s    |
| interval | s    |

</TabItem>
<TabItem value="Counter-Generic" label="Counter-Generic">

| Name           | Unit   |
|:---------------|:-------|
| *counter_name* | *unit* |
| critical-count | count  |
| warning-count  | count  |
| _total         | *unit* |

The counters names and their unit depend on the specified counters.

</TabItem>
<TabItem value="CPU" label="CPU">

| Name                                         | Unit |
|:---------------------------------------------|:-----|
| *core_index*#core.cpu.utilization.percentage | %    |
| user#cpu.utilization.percentage              | %    |

</TabItem>
<TabItem value="CPU-detailed" label="CPU-detailed">

| Name                                                        | Unit |
|:------------------------------------------------------------|:-----|
| *core_index*\~user#core.cpu.utilization.percentage          | %    |
| user#cpu.utilization.percentage                             | %    |
| *core_index*\~system#core.cpu.utilization.percentage        | %    |
| *core_index*\~idle#core.cpu.utilization.percentage          | %    |
| *core_index*\~interrupt#core.cpu.utilization.percentage     | %    |
| *core_index*\~dpc_interrupt#core.cpu.utilization.percentage | %    |
| *core_index*\~used#core.cpu.utilization.percentage          | %    |

</TabItem>
<TabItem value="Eventlog-Nscp" label="Eventlog-Nscp">

| Name           | Unit  |
|:---------------|:------|
| critical-count | count |
| warning-count  | count |

</TabItem>
<TabItem value="Files-Generic" label="Files-Generic">

| Name           | Unit  |
|:---------------|:------|
| critical_count | count |
| warning_count  | count |
| ok_count       | count |

</TabItem>
<TabItem value="Memory" label="Memory">

| Name                    | Unit |
|:------------------------|:-----|
| memory.usage.bytes      | B    |
| memory.free.bytes       | B    |
| memory.usage.percentage | %    |

</TabItem>
<TabItem value="Ntp" label="Ntp">

| Name   | Unit |
|:-------|:-----|
| offset | s    |

</TabItem>
<TabItem value="Pending-Reboot" label="Pending-Reboot">

No metrics for this service.

</TabItem>
<TabItem value="Process-Generic" label="Process-Generic">

| Name          | Unit  |
|:--------------|:------|
| process.count | count |

</TabItem>
<TabItem value="Services" label="Services">

| Name                      | Unit  |
|:--------------------------|:------|
| services.stopped.count    | count |
| services.starting.count   | count |
| services.stopping.count   | count |
| services.running.count    | count |
| services.continuing.count | count |
| services.pausing.count    | count |
| services.paused.count     | count |

</TabItem>
<TabItem value="Services-Auto" label="Services-Auto">

| Name                      | Unit  |
|:--------------------------|:------|
| services.stopped.count    | count |
| services.starting.count   | count |
| services.stopping.count   | count |
| services.running.count    | count |
| services.continuing.count | count |
| services.pausing.count    | count |
| services.paused.count     | count |

</TabItem>
<TabItem value="Sessions" label="Sessions">

| Name                                | Unit  |
|:------------------------------------|:------|
| sessions.created.total.count        | count |
| sessions.disconnected.total.count   | count |
| sessions.reconnected.total.count    | count |
| sessions.active.current.count       | count |
| sessions.disconnected.current.count | count |

> To obtain this new metric format, include **--use-new-perfdata** in the **EXTRAOPTIONS** service macro.

</TabItem>
<TabItem value="Storage" label="Storage">

| Name     | Unit |
|:---------|:-----|
| used_C:\ | B    |
| used_D:\ | B    |

</TabItem>
<TabItem value="Swap" label="Swap">

| Name                    | Unit |
|:------------------------|:-----|
| memory.usage.bytes      | B    |
| memory.free.bytes       | B    |
| memory.usage.percentage | %    |
| swap.usage.bytes        | B    |
| swap.free.bytes         | B    |
| swap.usage.percentage   | %    |

</TabItem>
<TabItem value="Task-Global" label="Task-Global">

| Name           | Unit      |
|:---------------|:----------|
| *task_name*    | exit_code |
| ok_count       | count     |
| warning_count  | count     |
| critical_count | count     |

</TabItem>
<TabItem value="Task-Name" label="Task-Name">

| Name           | Unit      |
|:---------------|:----------|
| *task_name*    | exit_code |
| ok_count       | count     |
| warning_count  | count     |
| critical_count | count     |

</TabItem>
<TabItem value="Updates" label="Updates">

| Name                          | Unit  |
|:------------------------------|:------|
| windows.pending.updates.count | count |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Name   | Unit |
|:-------|:-----|
| uptime | s    |

</TabItem>
<TabItem value="Custom-Script" label="Custom-Script">

No metrics for this service.

</TabItem>
</Tabs>

## Prerequisites

<CMAprerequisites />

## Installing the monitoring connector

### Pack

 The installation procedures for monitoring connectors are slightly different depending on [whether your license is offline or online](../getting-started/how-to-guides/connectors-licenses.md).

1. If the platform uses an *online* license, you can skip the package installation
instruction below as it is not required to have the connector displayed within the
**Configuration > Monitoring Connectors Manager** menu.
If the platform uses an *offline* license, install the package on the **central server**
with the command corresponding to the operating system's package manager:

<Tabs groupId="sync" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```bash
dnf install centreon-pack-operatingsystems-windows-centreon-monitoring-agent
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```bash
dnf install centreon-pack-operatingsystems-windows-centreon-monitoring-agent
```

</TabItem>
<TabItem value="Debian 11 & 12" label="Debian 11 & 12">

```bash
apt install centreon-pack-operatingsystems-windows-centreon-monitoring-agent
```

</TabItem>
<TabItem value="CentOS 7" label="CentOS 7">

> None of the versions of Centreon Engine supported on CentOS 7 is compatible with the Centreon Monitoring Agent.

</TabItem>
</Tabs>

2. Whatever the license type (*online* or *offline*), install the **Windows CMA** connector through
the **Configuration > Monitoring Connectors Manager** menu.

3. According to your version of Centreon, skip to the next step or create a connector on your central server.

<Tabs groupId="sync" queryString>
<TabItem value="OnPrem version 24.10.6 or newer" label="OnPrem version 24.10.6 or newer">

For this version, no configuration is needed. Move on to the [next step](#plugin).

</TabItem>
<TabItem value="OnPrem version older than 24.10.6" label="OnPrem version older than 24.10.6">

If your Centreon is in a version older than 24.10.6, you need to create the CMA connector on your central server:

1. Go to **Configuration > Commands > Connectors**.
2. Create a new connector with the following values:

| Parameter             | Value                                                                                                                                                                                         |
|-----------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Connector Name        | Centreon Monitoring Agent                                                                                                                                                                     |
| Connector Description | Centreon Monitoring Agent                                                                                                                                                                     |
| Command Line          | `opentelemetry --processor=centreon_agent --extractor=attributes --host_path=resource_metrics.resource.attributes.host.name --service_path=resource_metrics.resource.attributes.service.name` |
| Used by command       | Select all the commands named like `OS-Windows-Centreon-Monitoring-Agent-*`                                                                                                                   |
| Connector Status      | Enabled                                                                                                                                                                                       |

</TabItem>
</Tabs>

### Plugin

This connector relies on an integration supported by Centreon Engine and does not need a plugin.

## Using the monitoring connector

### Using a host template provided by the connector

1. Log into Centreon and add a new host through **Configuration > Hosts**.
2. Fill the **Name**, **Alias** & **IP Address/DNS** fields according to your ressource settings.
3. Apply the **OS-Windows-Centreon-Monitoring-Agent-custom** template to the host. A list of macros appears. Macros allow you to define how the connector will connect to the resource, and to customize the connector's behavior.
4. Fill in the macros you want. Some macros are mandatory.

| Macro                | Description                                              | Default value                       | Mandatory |
|:---------------------|:---------------------------------------------------------|:------------------------------------|:---------:|
| SYSTEMLANGUAGE       | Language installed on the Windows system.                | en                                  |           |
| CENTREONAGENTPLUGINS | Path where the centreon_plugins.exe plugin can be found. | `C:/Program Files/Centreon/Plugins` |     X     |

5. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The host appears in the list of hosts, and on the **Resources Status** page. The command that is sent by the connector is displayed in the details panel of the host: it shows the values of the macros.

### Using a service template provided by the connector

1. If you have used a host template and checked **Create Services linked to the Template too**, the services linked to the template have been created automatically, using the corresponding service templates. Otherwise, [create manually the services you want](/docs/monitoring/basic-objects/services) and apply a service template to them.
2. Fill in the macros you want (e.g. to change the thresholds for the alerts). Some macros are mandatory (see the table below).

<Tabs groupId="sync" queryString>
<TabItem value="Certificates" label="Certificates">

| Macro                        | Description                                                                                                                                                 | Default value | Mandatory |
|:-----------------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| FILTERSUBJECT                | Filter certificate by subject (can be a regexp).                                                                                                            |               |           |
| FILTERTHUMBPRINT             | Filter certificate by thumbprint (can be a regexp).                                                                                                         |               |           |
| FILTERPATH                   | Filter certificate by path (can be a regexp).                                                                                                               |               |           |
| THRESHOLDSUNIT               | Select the time unit for the expiration thresholds. May be 's' for seconds,'m' for minutes, 'h' for hours, 'd' for days, 'w' for weeks. Default is seconds. | d             |           |
| WARNINGCERTIFICATEEXPIRES    | Thresholds.                                                                                                                                                 | 60:           |           |
| CRITICALCERTIFICATEEXPIRES   | Thresholds.                                                                                                                                                 | 30:           |           |
| WARNINGCERTIFICATESDETECTED  | Thresholds.                                                                                                                                                 |               |           |
| CRITICALCERTIFICATESDETECTED | Thresholds.                                                                                                                                                 |               |           |
| EXTRAOPTIONS                 | Any extra option you may want to add to the command (E.g. a --verbose flag). All options are listed [here](#available-options)                              |               |           |
| TIMEOUT                      | Set timeout for command execution                                                                                                                           | 120           |           |

</TabItem>
<TabItem value="CMA-Health" label="CMA-Health">

| Macro            | Description                                                 | Default value | Mandatory |
|:-----------------|:------------------------------------------------------------|:--------------|:---------:|
| WARNINGRUNTIME   | Warning if a check duration is greater than this value (s)  |               |           |
| CRITICALRUNTIME  | Critical if a check duration is greater than this value (s) |               |           |
| WARNINGINTERVAL  | Warning if a check interval is greater than this value (s)  |               |           |
| CRITICALINTERVAL | Critical if a check interval is greater than this value (s) |               |           |
| TIMEOUT          | Set timeout for command execution                           | 120           |           |

</TabItem>
<TabItem value="Counter-Generic" label="Counter-Generic">

| Macro          | Description                                                                                                       | Default value       | Mandatory |
|:---------------|:------------------------------------------------------------------------------------------------------------------|:--------------------|:---------:|
| COUNTERNAME    | Counter name. Examples: `\\System\\System Up Time`, `\\LogicalDisk(*)\\% Free Space`.                             |                     |     X     |
| DETAILSYNTAX   | Format for each element inside `{list}`. Place-holders: `{label}`, `{value}`.                                     | `{alias} = {value}` |           |
| WARNING        | Minimum WARNING items before overall status is WARNING.                                                           | 1                   |           |
| CRITICAL       | Minimum CRITICAL items before overall status is CRITICAL.                                                         | 1                   |           |
| WARNINGSTATUS  | Filter expression that marks an item WARNING. Example: `value > 80`.                                              |                     |           |
| CRITICALSTATUS | Filter expression that marks an item CRITICAL. Example: `value > 90`.                                             |                     |           |
| OUTPUTSYNTAX   | Format the output. Place-holders: `{status}`, `{count}`, `{total}`, `{list}`, `{warn_count}`, `{crit_count}`, ... | `{status}: {list}`  |           |
| USEENGLISH     | Force the use of English counter names, otherwise they'll be in the local language.                               | true                |           |
| VERBOSE        | Add verbose output in the end.                                                                                    | false               |           |
| TIMEOUT        | Set timeout for command execution                                                                                 | 120                 |           |

</TabItem>
<TabItem value="CPU" label="CPU">

| Macro           | Description                                                  | Default value | Mandatory |
|:----------------|:-------------------------------------------------------------|:--------------|:---------:|
| WARNINGCORE     | Threshold for warning status on core usage in percentage     |               |           |
| CRITICALCORE    | Threshold for critical status on core usage in percentage    |               |           |
| WARNINGAVERAGE  | Threshold for warning status on average usage in percentage  |               |           |
| CRITICALAVERAGE | Threshold for critical status on average usage in percentage |               |           |
| TIMEOUT         | Set timeout for command execution                            | 120           |           |

</TabItem>
<TabItem value="CPU-detailed" label="CPU-detailed">

| Macro                 | Description                                                         | Default value | Mandatory |
|:----------------------|:--------------------------------------------------------------------|:--------------|:---------:|
| WARNINGCORE           | Threshold for warning status on core usage in percentage            |               |           |
| CRITICALCORE          | Threshold for critical status on core usage in percentage           |               |           |
| WARNINGAVERAGE        | Threshold for warning status on average usage in percentage         |               |           |
| CRITICALAVERAGE       | Threshold for critical status on average usage in percentage        |               |           |
| WARNINGCOREUSER       | Threshold for warning status on core user usage in percentage       |               |           |
| CRITICALCOREUSER      | Threshold for critical status on core user usage in percentage      |               |           |
| WARNINGAVERAGEUSER    | Threshold for warning status on average user usage in percentage    |               |           |
| CRITICALAVERAGEUSER   | Threshold for critical status on average user usage in percentage   |               |           |
| WARNINGCORESYSTEM     | Threshold for warning status on core system usage in percentage     |               |           |
| CRITICALCORESYSTEM    | Threshold for critical status on core system usage in percentage    |               |           |
| WARNINGAVERAGESYSTEM  | Threshold for warning status on average system usage in percentage  |               |           |
| CRITICALAVERAGESYSTEM | Threshold for critical status on average system usage in percentage |               |           |
| TIMEOUT               | Set timeout for command execution                                   | 120           |           |

</TabItem>
<TabItem value="Eventlog-Nscp" label="Eventlog-Nscp">

| Macro             | Description                                                                                                                                                   | Default value                                               | Mandatory |
|:------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------------------------------------------------|:---------:|
| FILE              | Event log file to monitor                                                                                                                                     |                                                             |           |
| FILTEREVENT       | Filter to apply on event log                                                                                                                                  | written > 60m and level in ('error', 'warning', 'critical') |           |
| SCANRANGE         | Validity of events, can be s, second, m, minute, h, hour, d, day, w, week                                                                                     | 24h                                                         |           |
| WARNINGSTATUS     | Filter to apply on event log to get warning events                                                                                                            | level = 'warning'                                           |           |
| CRITICALSTATUS    | Filter to apply on event log to get critical events                                                                                                           | level in ('error', 'critical')                              |           |
| WARNINGCOUNT      | Number of warning events to trigger a warning                                                                                                                 | 1                                                           |           |
| CRITICALCOUNT     | Number of critical events to trigger a critical                                                                                                               | 1                                                           |           |
| EMPTYSTATE        | Message to display when no event is found                                                                                                                     | Empty or no match for this filter                           |           |
| OUTPUTSYNTAX      | Output format when status is not ok                                                                                                                           | \{status\}: \{count\} \{problem_list\}                      |           |
| OKSYNTAX          | Output format when status is ok                                                                                                                               | \{status\}: Event log seems fine                            |           |
| EVENTDETAILSYNTAX | Output format for each event                                                                                                                                  | '\{source\} \{id\}'                                         |           |
| UNIQUEINDEX       | Unique index for events, events are grouped by this index. For example is two events have the same provider and the same id, only latest is printed to output | \{provider\}\{id\}                                          |           |
| VERBOSE           | Display all events in long plugins output format (one line per event)                                                                                         | true                                                        |           |
| TIMEOUT           | Set timeout for command execution                                                                                                                             | 120                                                         |           |

</TabItem>
<TabItem value="Files-Generic" label="Files-Generic">

Checks files in a directory tree, applies filters, and evaluates file metadata (size, timestamps, version, line count, etc.) for monitoring and alerting.

| Macro          | Description                                                                              |  Mandatory  | Allowed values                                                                                                                                                                         | Default value                                              | Examples                             |
|:---------------|:-----------------------------------------------------------------------------------------|:-----------:|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------|--------------------------------------|
| PATHS          | Root directory to search files in.                                                       |      X      |                                                                                                                                                                                        |                                                            | path/to/file                         |
| PATTERN        | Shell-style wildcards pattern to match filenames.<br/>* can be used as a wildcard        |             |                                                                                                                                                                                        | `*.*`                                                      |                                      |
| MAXDEPTH       | Max recursion depth.                                                                     |             | - 0: top only <br/>- 1: include subdirs <br/>- -1: recursively include all subdirs                                                                                                     | 0                                                          |                                      |
| OUTPUTSYNTAX   | Output format string for the overall check result.                                       |             | Placeholders: `{status}`, `{count}`, `{total}`, `{list}`, `{warn_count}`, `{warn_list}`, `{crit_count}`, `{crit_list}`, `{problem_count}`, `{problem_list}`, `{ok_count}`, `{ok_list}` | `{status}: {problem_count}/{count} files ({problem_list})` |                                      |     
| DETAILSYNTAX   | Format for each file detail inside `{list}`.                                             |             | `{path}`, `{filename}`, `{size}`, `{creation}`, `{access}`, `{written}`, `{version}`, `{line_count}`, `{extension}`.                                                                   | `{filename}`                                               |                                      |
| OKSYNTAX       | Output if all files are OK.                                                              |             |                                                                                                                                                                                        | `{status}: All {count} files are ok`                       |                                      |
| FILTER         | Filter expression to select files for the check.                                         |             |                                                                                                                                                                                        |                                                            | `size > 1M && extension == '.dll'`   |
| WARNINGSTATUS  | Filter expression: files matching are considered WARNING.                                |             |                                                                                                                                                                                        | no relevant status change if empty                         |                                      |
| CRITICALSTATUS | Filter expression: files matching are considered CRITICAL.                               |             |                                                                                                                                                                                        | no relevant status change if empty                         |                                      |
| WARNING        | WARNING status items count must be strictly higher than this value to trigger WARNING.   |             |                                                                                                                                                                                        | 0                                                          | 0 = at least 1 file to trigger alert |
| CRITICAL       | CRITICAL status items count must be strictly higher than this value to trigger CRITICAL. |             |                                                                                                                                                                                        | 0                                                          | 0 = at least 1 file to trigger alert |
| VERBOSE        | Display detailed file info.                                                              |             |                                                                                                                                                                                        | false                                                      |                                      |
| TIMEOUT        | Set timeout for command execution                                                        |             |                                                                                                                                                                                        | 120                                                        |                                      |

### Filter expressions

> Applies for FILTER, WARNINGSTATUS, CRITICALSTATUS.

Filter syntax is similar to C/SQL:

- Numeric operators: `==`, `!=`, `>`, `<`, `>=`, `<=`
- Logical: `&&` (AND), `||` (OR)
- String equality: `==`, `!=` (note: single `=` is **not** valid)
- IN/NOT IN: `filename in ('myfile.txt')`, `version in ('1.0', '1.1')`

Supported file metadata labels:

- size           (in bytes, supports units: K, Ko, M, Mo, G, Go)
- line_count     (line counting in txt file)
- creation       (file age in seconds since creation, supports units : w, d, h, m, s) no unit = s. Unit can’t be composed (ie : 1d3h)
- access         (file age in seconds since last access, supports units : w, d, h, m, s) no unit = s. Unit can’t be composed (ie : 1d3h)
- written        (file age in seconds since last modification, supports units : w, d, h, m, s) no unit = s. Unit can’t be composed (ie : 1d3h)
- filename       (name of the file, string comparison)
- path           (full file path, string comparison)
- extension      (file extension, e.g. '.dll')
- version        (for .exe/.dll files, string comparison)

You can also add this result list filter in WARNINGSTATUS and CRITICALSTATUS:

- count          number of items


### Warning and Critical Status

Files matching the WARNINGSTATUS/CRITICALSTATUS filters are considered WARNING/CRITICAL.
You can combine with WARNING/CRITICAL to require multiple matches before changing the global state.

### Examples

#### Filters

> Applies for FILTER, WARNINGSTATUS, CRITICALSTATUS.

- "size > 50M"                            # File larger than 50 MB
- "extension == '.bak'"                   # Backup files
- "size > 200m && extension == '.dll'"    # Large DLLs
- "count &lt;= 0"                            # No file found
- "filename in ('myfile.txt')"            # Specific file by name
- "filename == 'myfile.txt'"              # Specific file by name (alternative)


#### File age check

File age can be checked using 3 metadata labels, which can be mixed using logical operators :

- creation       (file age in seconds since creation, supports units : w, d, h, m, s) no unit = s. Unit can’t be composed (ie : 1d3h)
- access         (file age in seconds since last access, supports units : w, d, h, m, s) no unit = s. Unit can’t be composed (ie : 1d3h)
- written        (file age in seconds since last modification, supports units : w, d, h, m, s) no unit = s. Unit can’t be composed (ie : 1d3h)

_“I want to trigger a CRITICAL alert if at least one file of my test directory has not be updated since 1 day or more, and WARNING alert if more than 12 hours and less than 1 day”_

```
PATH= C:/Users/User/Documents/test
PATTERN= *.*
MAXDEPTH= -1,
DETAILSYNTAX= {filename}: {size}
WARNINGSTATUS= written > 12h
CRITICALSTATUS= written > 1d
WARNING= 0
CRITICAL= 0
```

#### File size check

_“I want to trigger CRITICAL alert if at least 1 DLLs in System32 (including subdirs without recursivity) size is >100M, and trigger WARNING alert if at least 2 DLLs size is >10M”_

The extension filter can be done using PATTERN or FILTER.

```
PATH= C:/Windows/System32
PATTERN= *.dll
MAXDEPTH= 1,
OUTPUTSYNTAX= {status}: {problem_count}/{count} DLLs have issues: {problem_list}
DETAILSYNTAX= {filename}: {size} {version}
FILTER= extension == '.dll'
WARNINGSTATUS= size > 10m
CRITICALSTATUS= size > 100m
WARNING= 1
CRITICAL= 0
```

Note:

- If "line_count" is used in any filter or output, line count calculation will be enabled (may impact performance).
- Paths, patterns, and filters are case-insensitive on Windows.
- Use `/` as the path separator instead of `\` (e.g., `C:/Users/...`). Backslashes require extra escaping and may cause errors.


#### File presence check

_“I want to trigger a CRITICAL alert if file is not present“_

```
PATH= C:/Users/User/Documents/test
PATTERN= myfile.txt
MAXDEPTH= -1,
DETAILSYNTAX= {filename}: {size}
WARNINGSTATUS=
CRITICALSTATUS= count < 0
WARNING=
CRITICAL= 0
```

_“I want to trigger a CRITICAL alert if at least one file is present“_

```
PATH= C:/Users/User/Documents/test
PATTERN= myfile.txt
MAXDEPTH= -1,
DETAILSYNTAX= {filename}: {size}
WARNINGSTATUS=
CRITICALSTATUS= count > 0
WARNING=
CRITICAL= 0
```

</TabItem>
<TabItem value="Memory" label="Memory">

| Macro                 | Description                                                          | Default value | Mandatory |
|:----------------------|:---------------------------------------------------------------------|:--------------|:---------:|
| WARNINGUSAGE          | Threshold for warning status on physical memory usage in bytes       |               |           |
| CRITICALUSAGE         | Threshold for critical status on physical memory usage in bytes      |               |           |
| WARNINGUSAGEFREE      | Threshold for warning status on free physical memory in bytes        |               |           |
| CRITICALUSAGEFREE     | Threshold for critical status on free physical memory in bytes       |               |           |
| WARNINGUSAGEPRCT      | Threshold for warning status on physical memory usage in percentage  |               |           |
| CRITICALUSAGEPRCT     | Threshold for critical status on physical memory usage in percentage |               |           |
| WARNINGUSAGEFREEPRCT  | Threshold for warning status on free physical memory in percentage   |               |           |
| CRITICALUSAGEFREEPRCT | Threshold for critical status on free physical memory in percentage  |               |           |
| TIMEOUT               | Set timeout for command execution                                    | 120           |           |

</TabItem>
<TabItem value="Ntp" label="Ntp">

| Macro          | Description                                                                                                                                                          | Default value | Mandatory |
|:---------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| NTPHOSTNAME    | Set the NTP server to use (if not set, we try to find it with w32tm command).                                                                                        |               |           |
| NTPPORT        | Set the NTP port.                                                                                                                                                    | 123           |           |
| WARNINGOFFSET  | Time warning threshold range (in seconds), in the format `-n:n` (e.g., `-5:5`). Returns WARNING when the offset is less than -n seconds or greater than n seconds.   | -1:1          |           |
| CRITICALOFFSET | Time critical threshold range (in seconds), in the format `-n:n` (e.g., `-5:5`). Returns CRITICAL when the offset is less than -n seconds or greater than n seconds. | -2:2          |           |
| TIMEOUT        | Set timeout time for 'w32tm' command execution                                                                                                                       | 30            |           |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (E.g. a --verbose flag). All options are listed [here](#available-options)                                       |               |           |

</TabItem>
<TabItem value="Pending-Reboot" label="Pending-Reboot">

| Macro          | Description                                                                                                                                                                                                                  | Default value                 | Mandatory |
|:---------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------------------|:---------:|
| WARNINGSTATUS  | Define the conditions to match for the status to be WARNING. You can use the following variables: %\{RebootPending\}, %\{WindowsUpdate\}, %\{CBServicing\}, %\{CCMClientSDK\}, %\{PendFileRename\}, %\{PendComputerRename\}  | `%{RebootPending} =~ /true/i` |           |
| CRITICALSTATUS | Define the conditions to match for the status to be CRITICAL. You can use the following variables: %\{RebootPending\}, %\{WindowsUpdate\}, %\{CBServicing\}, %\{CCMClientSDK\}, %\{PendFileRename\}, %\{PendComputerRename\} |                               |           |
| TIMEOUT        | Set timeout time for command execution                                                                                                                                                                                       | 10                            |           |
| EXTRAOPTIONS   | Any extra option you may want to add to the command (E.g. a --verbose flag). All options are listed [here](#available-options)                                                                                               |                               |           |

</TabItem>
<TabItem value="Process-Generic" label="Process-Generic">

| Macro          | Description                                                      | Default value                         | Mandatory |
|:---------------|:-----------------------------------------------------------------|:--------------------------------------|:---------:|
| PROCESS        | Name of the executable                                           |                                       |     X     |
| WARNINGSTATUS  | Filter to apply on processes to identify those in WARNING state  | `status != 'started'`                 |           |
| CRITICALSTATUS | Filter to apply on processes to identify those in CRITICAL state |                                       |           |
| WARNINGRULES   | Condition to match for the overall status to be WARNING          | `warn_count > 0`                      |           |
| CRITICALRULES  | Condition to match for the overall status to be CRITICAL         | `ok_count <1`                         |           |
| EMPTYSTATE     | Message to display when no process is found                      | `No files found matching this filter` |           |
| OUTPUTSYNTAX   | Format of the output when the status is not OK                   | `{status}: {problem_list}`            |           |
| OKSYNTAX       | Format of the output when the status is OK                       | `{status}: All processes are ok`      |           |
| DETAILSYNTAX   | How each process is displayed in the output                      | `{exe}={state}`                       |           |
| VERBOSE        | Display all not ok processes in long output                      | true                                  |           |
| TIMEOUT        | Set timeout for command execution                                | 120                                   |           |

</TabItem>
<TabItem value="Services" label="Services">

| Macro                | Description                                                                                                                               | Default value | Mandatory |
|:---------------------|:------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| STARTAUTO            | Only services that start automatically will be counted                                                                                    | false         |           |
| FILTERNAME           | Regex to filter service names                                                                                                             | .*            |           |
| EXCLUDENAME          | Regex to exclude service names                                                                                                            |               |           |
| FILTERDISPLAY        | Regex to filter service display names as they appear in service manager                                                                   |               |           |
| EXCLUDEDISPLAY       | Regex to exclude service display names                                                                                                    |               |           |
| SERVICE_TYPE         | Regex to filter by service type                                                                                                           | service       |           |
| START_TYPE           | Regex to filter by service startup type. Can be auto, boot, system, demand, disabledn or empty to match all modes.                        |               |           |
| DELAYED              | Regex to filter by delayed startup services. Can be true, false or empty to match all services.                                           |               |           |
| WARNINGSTATE         | Regex to match service state that will trigger a warning. States are (stopped, starting, stopping, running, continuing, pausing, paused)  |               |           |
| CRITICALSTATE        | Regex to match service state that will trigger a critical. States are (stopped, starting, stopping, running, continuing, pausing, paused) |               |           |
| WARNINGTOTALRUNNING  | Running service number threshold below which the service will pass in the warning state                                                   |               |           |
| CRITICALTOTALRUNNING | Running service number threshold below which the service will pass in the critical state                                                  |               |           |
| WARNINGTOTALPAUSED   | Number of services in the pause state above which the service goes into the warning state                                                 |               |           |
| CRITICALTOTALPAUSED  | Number of services in the pause state above which the service goes into the critical state                                                |               |           |
| WARNINGTOTALSTOPPED  | Number of services in a stopped state above which the service takes on a warning status                                                   |               |           |
| CRITICALTOTALSTOPPED | Number of services in a stopped state above which the service takes on a critical status                                                  |               |           |
| TIMEOUT              | Set timeout for command execution                                                                                                         | 120           |           |

> `FILTERNAME`, `EXCLUDENAME`, `FILTERDISPLAY`, and `EXCLUDEDISPLAY` accept regular expressions that are sent to the agent as part of a JSON payload. To match a literal special character (e.g. a `$` in a service name), you must escape it for **both** JSON and regex. For example, to match a service named `SQLAgent$SAGEV12PRD`, use `^SQLAgent\\\\$SAGEV12PRD` (double backslash escaping) or `^SQLAgent\[$\]SAGEV12PRD` (character class).

</TabItem>
<TabItem value="Services-Auto" label="Services-Auto">

| Macro                | Description                                                                                                                               | Default value | Mandatory |
|:---------------------|:------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| STARTAUTO            | Only services that start automatically will be counted                                                                                    | true          |           |
| FILTERNAME           | Regex to filter service names                                                                                                             | .*            |           |
| EXCLUDENAME          | Regex to exclude service names                                                                                                            |               |           |
| FILTERDISPLAY        | Regex to filter service display names as they appear in service manager                                                                   |               |           |
| EXCLUDEDISPLAY       | Regex to exclude service display names                                                                                                    |               |           |
| SERVICE_TYPE         | Regex to filter by service type                                                                                                           | service       |           |
| START_TYPE           | Regex to filter by service startup type. Can be auto, boot, system, demand, disabledn or empty to match all modes.                        |               |           |
| DELAYED              | Regex to filter by delayed startup services. Can be true, false or empty to match all services.                                           |               |           |
| WARNINGSTATE         | Regex to match service state that will trigger a warning. States are (stopped, starting, stopping, running, continuing, pausing, paused)  |               |           |
| CRITICALSTATE        | Regex to match service state that will trigger a critical. States are (stopped, starting, stopping, running, continuing, pausing, paused) |               |           |
| WARNINGTOTALRUNNING  | Running service number threshold below which the service will pass in the warning state                                                   |               |           |
| CRITICALTOTALRUNNING | Running service number threshold below which the service will pass in the critical state                                                  |               |           |
| WARNINGTOTALPAUSED   | Number of services in the pause state above which the service goes into the warning state                                                 |               |           |
| CRITICALTOTALPAUSED  | Number of services in the pause state above which the service goes into the critical state                                                |               |           |
| WARNINGTOTALSTOPPED  | Number of services in a stopped state above which the service takes on a warning status                                                   |               |           |
| CRITICALTOTALSTOPPED | Number of services in a stopped state above which the service takes on a critical status                                                  |               |           |
| TIMEOUT              | Set timeout for command execution                                                                                                         | 120           |           |

> `FILTERNAME`, `EXCLUDENAME`, `FILTERDISPLAY`, and `EXCLUDEDISPLAY` accept regular expressions that are sent to the agent as part of a JSON payload. To match a literal special character (e.g. a `$` in a service name), you must escape it for **both** JSON and regex. For example, to match a service named `SQLAgent$SAGEV12PRD`, use `^SQLAgent\\\\$SAGEV12PRD` (double backslash escaping) or `^SQLAgent\[$\]SAGEV12PRD` (character class).

</TabItem>
<TabItem value="Sessions" label="Sessions">

| Macro                               | Description                                                                                                                                          | Default value | Mandatory |
|:------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| FILTERSESSIONNAME                   | Filter session name (can be a regexp).                                                                                                               |               |           |
| CONFIG                              | The command can be localized by using a configuration file. This parameter can be used to specify an alternative location for the configuration file |               |           |
| WARNINGSESSIONSACTIVE               | Thresholds.                                                                                                                                          |               |           |
| CRITICALSESSIONSACTIVE              | Thresholds.                                                                                                                                          |               |           |
| WARNINGSESSIONSCREATED              | Thresholds.                                                                                                                                          |               |           |
| CRITICALSESSIONSCREATED             | Thresholds.                                                                                                                                          |               |           |
| WARNINGSESSIONSDISCONNECTED         | Thresholds.                                                                                                                                          |               |           |
| CRITICALSESSIONSDISCONNECTED        | Thresholds.                                                                                                                                          |               |           |
| WARNINGSESSIONSRECONNECTED          | Thresholds.                                                                                                                                          |               |           |
| CRITICALSESSIONSRECONNECTED         | Thresholds.                                                                                                                                          |               |           |
| WARNINGSESSIONSDISCONNECTEDCURRENT  | Thresholds.                                                                                                                                          |               |           |
| CRITICALSESSIONSDISCONNECTEDCURRENT | Thresholds.                                                                                                                                          |               |           |
| TIMEOUT                             | Timeout in seconds for the command                                                                                                                   | 10            |           |
| EXTRAOPTIONS                        | Any extra option you may want to add to the command (E.g. a --verbose flag). All options are listed [here](#available-options)                       |               |           |

</TabItem>
<TabItem value="Storage" label="Storage">

| Macro             | Description                                                                                                                                                                                                                                                                                    | Default value | Mandatory |
|:------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNING           | Thresholds                                                                                                                                                                                                                                                                                     | 80            |           |
| CRITICAL          | Thresholds                                                                                                                                                                                                                                                                                     | 90            |           |
| FILTERSTORAGETYPE | Case insensitive regex to filter storage type it includes drive type (fixed, network...). Types recognized by agent: hrunknown, hrstoragefixeddisk, hrstorageremovabledisk, hrstoragecompactdisc, hrstorageramdisk, hrstoragenetworkdisk, hrfsunknown, hrfsfat, hrfsntfs, hrfsfat32, hrfsexfat | .*            |           |
| FILTERFS          | Case insensitive regex to filter filesystem. Example: [C-D]:\\.*                                                                                                                                                                                                                               | .*            |           |
| TIMEOUT           | Set timeout for command execution                                                                                                                                                                                                                                                              | 120           |           |

</TabItem>
<TabItem value="Swap" label="Swap">

| Macro                | Description                                                      | Default value | Mandatory |
|:---------------------|:-----------------------------------------------------------------|:--------------|:---------:|
| WARNINGSWAP          | Threshold for warning status on swap memory usage in bytes       |               |           |
| CRITICALSWAP         | Threshold for critical status on swap memory usage in bytes      |               |           |
| WARNINGSWAPFREE      | Threshold for warning status on free swap memory in bytes        |               |           |
| CRITICALSWAPFREE     | Threshold for critical status on free swap memory in bytes       |               |           |
| WARNINGSWAPPRCT      | Threshold for warning status on swap memory usage in percentage  |               |           |
| CRITICALSWAPPRCT     | Threshold for critical status on swap memory usage in percentage |               |           |
| WARNINGSWAPFREEPRCT  | Threshold for warning status on free swap memory in percentage   |               |           |
| CRITICALSWAPFREEPRCT | Threshold for critical status on free swap memory in percentage  |               |           |
| TIMEOUT              | Set timeout for command execution                                | 120           |           |

</TabItem>
<TabItem value="Task-Global" label="Task-Global">

| Macro          | Description                                                                                                               | Default value                                                                                   | Mandatory |
|:---------------|:--------------------------------------------------------------------------------------------------------------------------|:------------------------------------------------------------------------------------------------|:---------:|
| FILTERTASK     | Filter expression that determines which tasks to check.                                                                   | `enabled == 1`                                                                                  |     X     |
| WARNINGSTATUS  | Filter expression that marks a task WARNING.                                                                              | `exit_code != 0`                                                                                |           |
| CRITICALSTATUS | Filter expression that marks a task CRITICAL.                                                                             | `exit_code < 0 \|\| missed_runs > 2`                                                            |           |
| WARNING        | Minimum WARNING tasks before overall status is WARNING.                                                                   | `1`                                                                                             |           |
| CRITICAL       | Minimum CRITICAL tasks before overall status is CRITICAL.                                                                 | `1`                                                                                             |           |
| OUTPUTSYNTAX   | Format the not OK output. Place-holders: `{status}`, `{count}`, `{total}`, `{list}`, `{warn_count}`, `{crit_count}`, etc. | `{status}: {ok_count} Ok - {warn_count} Warning - {crit_count} Critical tasks - {problem_list}` |           |
| OKSYNTAX       | Format the OK output. Place-holders: `{status}`, `{count}`, `{total}`, `{list}`, `{warn_count}`, `{crit_count}`, etc.     | `{status}: All tasks are ok - {ok_list}`                                                        |           |
| DETAILSYNTAX   | Format for each task detail inside `{list}`. Place-holders: `{folder}`, `{name}`, `{exit_code}`, etc.                     | `{folder}/{name} exit code: {exit_code}`                                                        |           |
| VERBOSE        | Add verbose output including detailed task information.                                                                   | `false`                                                                                         |           |
| TIMEOUT        | Set timeout for command execution                                                                                         | 120                                                                                             |           |

</TabItem>
<TabItem value="Task-Name" label="Task-Name">

| Macro          | Description                                                                                                               | Default value                                                                                   | Mandatory |
|:---------------|:--------------------------------------------------------------------------------------------------------------------------|:------------------------------------------------------------------------------------------------|:---------:|
| TASKNAME       | Name of the task to monitor. Omit the task's folder. Example: put `WinSAT` not ` \Microsoft\Windows\Maintenance\WinSAT`   |                                                                                                 |     X     |
| WARNINGSTATUS  | Filter expression that marks a task WARNING.                                                                              | `exit_code != 0`                                                                                |           |
| CRITICALSTATUS | Filter expression that marks a task CRITICAL.                                                                             | `exit_code < 0 \|\| missed_runs > 2`                                                            |           |
| WARNING        | Minimum WARNING tasks before overall status is WARNING.                                                                   | `1`                                                                                             |           |
| CRITICAL       | Minimum CRITICAL tasks before overall status is CRITICAL.                                                                 | `1`                                                                                             |           |
| OUTPUTSYNTAX   | Format the not OK output. Place-holders: `{status}`, `{count}`, `{total}`, `{list}`, `{warn_count}`, `{crit_count}`, etc. | `{status}: {ok_count} Ok - {warn_count} Warning - {crit_count} Critical tasks - {problem_list}` |           |
| OKSYNTAX       | Format the OK output. Place-holders: `{status}`, `{count}`, `{total}`, `{list}`, `{warn_count}`, `{crit_count}`, etc.     | `{status}: All tasks are ok - {ok_list}`                                                        |           |
| DETAILSYNTAX   | Format for each task detail inside `{list}`. Place-holders: `{folder}`, `{name}`, `{exit_code}`, etc.                     | `{folder}/{name} exit code: {exit_code}`                                                        |           |
| VERBOSE        | Add verbose output including detailed task information.                                                                   | `false`                                                                                         |           |
| TIMEOUT        | Set timeout for command execution                                                                                         | 120                                                                                             |           |

</TabItem>
<TabItem value="Updates" label="Updates">

| Macro                  | Description                                                                                                                    | Default value               | Mandatory |
|:-----------------------|:-------------------------------------------------------------------------------------------------------------------------------|:----------------------------|:---------:|
| WARNINGPENDINGUPDATES  | Thresholds                                                                                                                     | 1                           |           |
| CRITICALPENDINGUPDATES | Thresholds                                                                                                                     |                             |           |
| TIMEOUT                | Set timeout time for command execution                                                                                         | 30                          |           |
| EXTRAOPTIONS           | Any extra option you may want to add to the command (E.g. a --verbose flag). All options are listed [here](#available-options) | --verbose --display-updates |           |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Macro          | Description                                                                                          | Default value | Mandatory |
|:---------------|:-----------------------------------------------------------------------------------------------------|:--------------|:---------:|
| WARNINGUPTIME  | Warning threshold, if computer has been up for less than this time, service will be in warning state | 3600:         |           |
| CRITICALUPTIME | Critical threshold                                                                                   | 600:          |           |
| TIMEOUT        | Set timeout for command execution                                                                    | 120           |           |

</TabItem>
<TabItem value="Custom-Script" label="Custom-Script">

| Macro       | Description                                                       | Default value | Mandatory |
|:------------|:------------------------------------------------------------------|:--------------|:---------:|
| CUSTOMCHECK | Name of the custom check to use                                   |               |     X     |
| ARG1        | Extra argument 1 to pass to the custom check command              |               |           |
| ARG2        | Extra argument 2 to pass to the custom check command              |               |           |
| ARG3        | Extra argument 3 to pass to the custom check command              |               |           |
| ARG4        | Extra argument 4 to pass to the custom check command              |               |           |
| ARG5        | Extra argument 5 to pass to the custom check command              |               |           |
| ARG6        | Extra argument 6 to pass to the custom check command              |               |           |
| ARG7        | Extra argument 7 to pass to the custom check command              |               |           |
| ARG8        | Extra argument 8 to pass to the custom check command              |               |           |
| TIMEOUT     | Set timeout for command execution                                 | 120           |           |

> Commands are defined in a dedicated file on the host.
> The path to this file is configured via the installer or the registry using the custom_check_file parameter.
> To update commands, edit the file and reload the agent.

```cmd
[custom_checks]
check_echo = /usr/bin/echo "$ARG1$ $ARG2$"
custom_check_2 = /path/to/custom_check_2 -c /arg=$ARG1$
```

</TabItem>

</Tabs>

3. [Deploy the configuration](/docs/monitoring/monitoring-servers/deploying-a-configuration). The service appears in the list of services, and on page **Resources Status**. The command that is sent by the connector is displayed in the details panel of the service: it shows the values of the macros.

## How to check in the CLI that the configuration is OK and what are the main options for? (non-native checks only)

Test that the plugin is able to monitor your Windows server by using a command like this one (replace the sample values by yours):

```cmd
"C:\Program Files\Centreon\Plugins\centreon_plugins.exe" --plugin os::windows::local::plugin --mode sessions --language=fr --timeout=30 --use-new-perfdata
```

> NB: This command cannot be run on the pollers, it must be launched directly on the Windows host.

The expected command output is shown below:

```bash
OK: Sessions created: 0, disconnected: 0, reconnected : 0, current active : 1, current disconnected : 1 | 'sessions.created.total.count'=0;;;0; 'sessions.disconnected.total.count'=0;;;0; 'sessions.reconnected.total.count'=0;;;0; 'sessions.active.current.count'=1;;;0; 'sessions.disconnected.current.count'=1;;;0;
```

### Available modes

In most cases, a mode corresponds to a service template. The mode appears in the execution command for the connector.
In the Centreon interface, you don't need to specify a mode explicitly: its use is implied when you apply a service template.
However, you will need to specify the correct mode for the template if you want to test the execution command for the
connector in your terminal.

The plugin brings the following modes:

| Mode                                                                                                                          | Linked service template                                    |
|:------------------------------------------------------------------------------------------------------------------------------|:-----------------------------------------------------------|
| certificates [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/os/windows/local/mode/certificates.pm)]    | OS-Windows-Certificates-Centreon-Monitoring-Agent-custom   |
| pending-reboot [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/os/windows/local/mode/pendingreboot.pm)] | OS-Windows-Pending-Reboot-Centreon-Monitoring-Agent-custom |
| sessions [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/os/windows/local/mode/sessions.pm)]            | OS-Windows-Sessions-Centreon-Monitoring-Agent-custom       |
| time [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/os/windows/local/mode/ntp.pm)]                     | OS-Windows-Ntp-Centreon-Monitoring-Agent-custom            |
| updates [[code](https://github.com/centreon/centreon-plugins/blob/develop/src/os/windows/local/mode/updates.pm)]              | OS-Windows-Updates-Centreon-Monitoring-Agent-custom        |

### Available options

#### Generic options

All generic options are listed here:

| Option                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|:-------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --mode                                     | Define the mode in which you want the plugin to be executed (see--list-mode).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --dyn-mode                                 | Specify a mode with the module's path (advanced).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --list-mode                                | List all available modes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --mode-version                             | Check minimal version of mode. If not, unknown error.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --version                                  | Return the version of the plugin.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --pass-manager                             | Define the password manager you want to use. Supported managers are: environment, file, keepass, hashicorpvault and teampass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --verbose                                  | Display extended status information (long output).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --debug                                    | Display debug messages.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --filter-perfdata                          | Filter perfdata that match the regexp. Eg: adding --filter-perfdata='avg' will remove all metrics that do not contain 'avg' from performance data.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --filter-perfdata-adv                      | Filter perfdata based on a "if" condition using the following variables: label, value, unit, warning, critical, min, max. Variables must be written either %\{variable\} or %(variable). Eg: adding --filter-perfdata-adv='not (%(value) == 0 and %(max) eq "")' will remove all metrics whose value equals 0 and that don't have a maximum value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --explode-perfdata-max                     | Create a new metric for each metric that comes with a maximum limit. The new metric will be named identically with a '\_max' suffix). Eg: it will split 'used\_prct'=26.93%;0:80;0:90;0;100 into 'used\_prct'=26.93%;0:80;0:90;0;100 'used\_prct\_max'=100%;;;;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --change-perfdata --extend-perfdata        | Change or extend perfdata. Syntax: --extend-perfdata=searchlabel,newlabel,target\[,\[newuom\],\[min\],\[m ax\]\]  Common examples:      Convert storage free perfdata into used:     --change-perfdata=free,used,invert()      Convert storage free perfdata into used:     --change-perfdata=used,free,invert()      Scale traffic values automatically:     --change-perfdata=traffic,,scale(auto)      Scale traffic values in Mbps:     --change-perfdata=traffic\_in,,scale(Mbps),mbps      Change traffic values in percent:     --change-perfdata=traffic\_in,,percent()                                                                                                                                                                                                                                                                                                                                                                        |
| --extend-perfdata-group                    | Add new aggregated metrics (min, max, average or sum) for groups of metrics defined by a regex match on the metrics' names. Syntax: --extend-perfdata-group=regex,namesofnewmetrics,calculation\[,\[ne wuom\],\[min\],\[max\]\] regex: regular expression namesofnewmetrics: how the new metrics' names are composed (can use $1, $2... for groups defined by () in regex). calculation: how the values of the new metrics should be calculated newuom (optional): unit of measure for the new metrics min (optional): lowest value the metrics can reach max (optional): highest value the metrics can reach  Common examples:      Sum wrong packets from all interfaces (with interface need     --units-errors=absolute):     --extend-perfdata-group=',packets\_wrong,sum(packets\_(discard     \|error)\_(in\|out))'      Sum traffic by interface:     --extend-perfdata-group='traffic\_in\_(.*),traffic\_$1,sum(traf     fic\_(in\|out)\_$1)' |
| --change-short-output --change-long-output | Modify the short/long output that is returned by the plugin. Syntax: --change-short-output=pattern~replacement~modifier Most commonly used modifiers are i (case insensitive) and g (replace all occurrences). Eg: adding --change-short-output='OK\~Up\~gi' will replace all occurrences of 'OK', 'ok', 'Ok' or 'oK' with 'Up'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --change-exit                              | Replace an exit code with one of your choice. Eg: adding --change-exit=unknown=critical will result in a CRITICAL state instead of an UNKNOWN state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --range-perfdata                           | Rewrite the ranges displayed in the perfdata. Accepted values: 0: nothing is changed. 1: if the lower value of the range is equal to 0, it is removed. 2: remove the thresholds from the perfdata.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --filter-uom                               | Mask the units when they don't match the given regular expression.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --opt-exit                                 | Replace the exit code in case of an execution error (i.e. wrong option provided, SSH connection refused, timeout, etc). Default: unknown.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --output-ignore-perfdata                   | Remove all the metrics from the service. The service will still have a status and an output.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --output-ignore-label                      | Remove the status label ("OK:", "WARNING:", "UNKNOWN:", CRITICAL:") from the beginning of the output. Eg: 'OK: Ram Total:...' will become 'Ram Total:...'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --output-xml                               | Return the output in XML format (to send to an XML API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --output-json                              | Return the output in JSON format (to send to a JSON API).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --output-openmetrics                       | Return the output in OpenMetrics format (to send to a tool expecting this format).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --output-file                              | Write output in file (can be combined with json, xml and openmetrics options). E.g.: --output-file=/tmp/output.txt will write the output in /tmp/output.txt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --disco-format                             | Applies only to modes beginning with 'list-'. Returns the list of available macros to configure a service discovery rule (formatted in XML).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --disco-show                               | Applies only to modes beginning with 'list-'. Returns the list of discovered objects (formatted in XML) for service discovery.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --float-precision                          | Define the float precision for thresholds (default: 8).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --source-encoding                          | Define the character encoding of the response sent by the monitored resource Default: 'UTF-8'.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

#### Modes options

All available options for each service template are listed below:

<Tabs groupId="sync" queryString>
<TabItem value="Certificates" label="Certificates">

| Option                           | Description                                                                                                                                                 |
|:---------------------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --filter-thumbprint              | Filter certificate by thumbprint (can be a regexp).                                                                                                         |
| --filter-subject                 | Filter certificate by subject (can be a regexp).                                                                                                            |
| --filter-path                    | Filter certificate by path (can be a regexp).                                                                                                               |
| --unit                           | Select the time unit for the expiration thresholds. May be 's' for seconds,'m' for minutes, 'h' for hours, 'd' for days, 'w' for weeks. Default is seconds. |
| --warning-certificates-detected  | Thresholds.                                                                                                                                                 |
| --critical-certificates-detected | Thresholds.                                                                                                                                                 |
| --warning-certificate-expires    | Thresholds.                                                                                                                                                 |
| --critical-certificate-expires   | Thresholds.                                                                                                                                                 |
| --no-ps                          | Don't encode powershell. To be used with --command and 'type' command.                                                                                      |
| --command                        | Command to get information (default: 'powershell.exe'). Can be changed if you have output in a file. To be used with --no-ps option!!!                      |
| --command-path                   | Command path (default: none).                                                                                                                               |
| --command-options                | Command options (default: '-InputFormat none -NoLogo -EncodedCommand').                                                                                     |
| --ps-display                     | Display powershell script.                                                                                                                                  |
| --ps-exec-only                   | Print powershell output.                                                                                                                                    |

</TabItem>
<TabItem value="CPU" label="CPU">

| Option                            | Description                                                                        |
|:----------------------------------|:-----------------------------------------------------------------------------------|
| --use-nt-query-system-information | (default true): true: use NtQuerySystemInformation instead of performance counters |
| --cpu-detailed                    | (default false): true: add detailed cpu usage to output                            |
| --warning-core                    | Threshold for warning status on core usage in percentage                           |
| --critical-core                   | Threshold for critical status on core usage in percentage                          |
| --warning-average                 | Threshold for warning status on average usage in percentage                        |
| --critical-average                | Threshold for critical status on average usage in percentage                       |
| --warning-core-user               | Threshold for warning status on core user usage in percentage                      |
| --critical-core-user              | Threshold for critical status on core user usage in percentage                     |
| --warning-average-user            | Threshold for warning status on average user usage in percentage                   |
| --critical-average-user           | Threshold for critical status on average user usage in percentage                  |
| --warning-core-system             | Threshold for warning status on core system usage in percentage                    |
| --critical-core-system            | Threshold for critical status on core system usage in percentage                   |
| --warning-average-system          | Threshold for warning status on average system usage in percentage                 |
| --critical-average-system         | Threshold for critical status on average system usage in percentage                |

</TabItem>
<TabItem value="CPU-detailed" label="CPU-detailed">

| Option                            | Description                                                                        |
|:----------------------------------|:-----------------------------------------------------------------------------------|
| --use-nt-query-system-information | (default true): true: use NtQuerySystemInformation instead of performance counters |
| --cpu-detailed                    | (default false): true: add detailed cpu usage to output                            |
| --warning-core                    | Threshold for warning status on core usage in percentage                           |
| --critical-core                   | Threshold for critical status on core usage in percentage                          |
| --warning-average                 | Threshold for warning status on average usage in percentage                        |
| --critical-average                | Threshold for critical status on average usage in percentage                       |
| --warning-core-user               | Threshold for warning status on core user usage in percentage                      |
| --critical-core-user              | Threshold for critical status on core user usage in percentage                     |
| --warning-average-user            | Threshold for warning status on average user usage in percentage                   |
| --critical-average-user           | Threshold for critical status on average user usage in percentage                  |
| --warning-core-system             | Threshold for warning status on core system usage in percentage                    |
| --critical-core-system            | Threshold for critical status on core system usage in percentage                   |
| --warning-average-system          | Threshold for warning status on average system usage in percentage                 |
| --critical-average-system         | Threshold for critical status on average system usage in percentage                |

</TabItem>
<TabItem value="Memory" label="Memory">

| Option                       | Description                                                          |
|:-----------------------------|:---------------------------------------------------------------------|
| --swap                       | (default false): true: add swap to output                            |
| --virtual                    | (default false): true: add virtual memory to output                  |
| --warning-usage              | Threshold for warning status on physical memory usage in bytes       |
| --critical-usage             | Threshold for critical status on physical memory usage in bytes      |
| --warning-usage-free         | Threshold for warning status on free physical memory in bytes        |
| --critical-usage-free        | Threshold for critical status on free physical memory in bytes       |
| --warning-usage-prct         | Threshold for warning status on physical memory usage in percentage  |
| --critical-usage-prct        | Threshold for critical status on physical memory usage in percentage |
| --warning-usage-free-prct    | Threshold for warning status on free physical memory in percentage   |
| --critical-usage-free-prct   | Threshold for critical status on free physical memory in percentage  |
| --warning-swap               | Threshold for warning status on swap usage in bytes                  |
| --critical-swap              | Threshold for critical status on swap usage in bytes                 |
| --warning-swap-free          | Threshold for warning status on free swap in bytes                   |
| --critical-swap-free         | Threshold for critical status on free swap in bytes                  |
| --warning-swap-prct          | Threshold for warning status on swap usage in percentage             |
| --critical-swap-prct         | Threshold for critical status on swap usage in percentage            |
| --warning-swap-free-prct     | Threshold for warning status on free swap in percentage              |
| --critical-swap-free-prct    | Threshold for critical status on free swap in percentage             |
| --warning-virtual            | Threshold for warning status on virtual memory usage in bytes        |
| --critical-virtual           | Threshold for critical status on virtual memory usage in bytes       |
| --warning-virtual-free       | Threshold for warning status on free virtual memory in bytes         |
| --critical-virtual-free      | Threshold for critical status on free virtual memory in bytes        |
| --warning-virtual-prct       | Threshold for warning status on virtual memory usage in percentage   |
| --critical-virtual-prct      | Threshold for critical status on virtual memory usage in percentage  |
| --warning-virtual-free-prct  | Threshold for warning status on free virtual memory in percentage    |
| --critical-virtual-free-prct | Threshold for critical status on free virtual memory in percentage   |

</TabItem>
<TabItem value="Ntp" label="Ntp">

| Option         | Description                                                                |
|:---------------|:---------------------------------------------------------------------------|
| --warning      | Warning threshold.                                                         |
| --critical     | Critical threshold.                                                        |
| --ntp-hostname | Set the ntp hostname (if not set, we try to find it with w32tm command).   |
| --ntp-port     | Set the ntp port (Default: 123).                                           |
| --timeout      | Set timeout time for 'w32tm' command execution (Default: 30 sec)           |

</TabItem>
<TabItem value="Pending-Reboot" label="Pending-Reboot">

| Option            | Description                                                                                                                                                                                                                                                             |
|:------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --timeout         | Set timeout time for command execution (Default: 50 sec)                                                                                                                                                                                                                |
| --no-ps           | Don't encode powershell. To be used with --command and 'type' command.                                                                                                                                                                                                  |
| --command         | Command to get information (Default: 'powershell.exe'). Can be changed if you have output in a file. To be used with --no-ps option!!!                                                                                                                                  |
| --command-path    | Command path (Default: none).                                                                                                                                                                                                                                           |
| --command-options | Command options (Default: '-InputFormat none -NoLogo -EncodedCommand').                                                                                                                                                                                                 |
| --ps-display      | Display powershell script.                                                                                                                                                                                                                                              |
| --ps-exec-only    | Print powershell output.                                                                                                                                                                                                                                                |
| --warning-status  | Define the conditions to match for the status to be WARNING (Default: '%\{RebootPending\} =~ /true/i'). You can use the following variables: %\{RebootPending\}, %\{WindowsUpdate\}, %\{CBServicing\}, %\{CCMClientSDK\}, %\{PendFileRename\}, %\{PendComputerRename\}. |
| --critical-status | Define the conditions to match for the status to be CRITICAL (Default: ''). You can use the following variables: %\{RebootPending\}, %\{WindowsUpdate\}, %\{CBServicing\}, %\{CCMClientSDK\}, %\{PendFileRename\}, %\{PendComputerRename\}.                             |

</TabItem>
<TabItem value="Sessions" label="Sessions">

| Option                   | Description                                                                                                                                                                                                                                   |
|:-------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --config                 | command can be localized by using a configuration file. This parameter can be used to specify an alternative location for the configuration file                                                                                              |
| --language               | Set the language used in config file (default: 'en').                                                                                                                                                                                         |
| --command                | Command to get information (Default: 'qwinsta'). Can be changed if you have output in a file.                                                                                                                                                 |
| --command-path           | Command path (Default: none).                                                                                                                                                                                                                 |
| --command-options        | Command options (Default: '/COUNTER').                                                                                                                                                                                                        |
| --timeout                | Timeout in seconds for the command (Default: 30).                                                                                                                                                                                             |
| --filter-sessionname     | Filter session name (can be a regexp).                                                                                                                                                                                                        |
| --warning-* --critical-* | Thresholds. Can be: 'sessions-created', 'sessions-disconnected', 'sessions-reconnected', 'sessions-active', 'sessions-disconnected-current'.                                                                                                  |

</TabItem>
<TabItem value="Storage" label="Storage">

| Option                | Description                                                                                                                                                                                                                                                                                    |
|:----------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| --unit                | (default %): unit of threshold. If different from % threshold are in bytes                                                                                                                                                                                                                     |
| --free                | (default used): true: threshold is applied on free space and service become warning if free sapce is lower than threshold. false: threshold is applied on used space and service become warning if used space is higher than threshold                                                         |
| --warning             | warning threshold                                                                                                                                                                                                                                                                              |
| --critical            | critical threshold                                                                                                                                                                                                                                                                             |
| --filter-storage-type | Case insensitive regex to filter storage type it includes drive type (fixed, network...). Types recognized by agent: hrunknown, hrstoragefixeddisk, hrstorageremovabledisk, hrstoragecompactdisc, hrstorageramdisk, hrstoragenetworkdisk, hrfsunknown, hrfsfat, hrfsntfs, hrfsfat32, hrfsexfat |
| --filter-fs           | Regex to filter filesystem. Example: [C-D]:\\.*                                                                                                                                                                                                                                                |
| --exclude-fs          | Regex to exclude filesystem                                                                                                                                                                                                                                                                    |

</TabItem>
<TabItem value="Swap" label="Swap">

| Option                       | Description                                                          |
|:-----------------------------|:---------------------------------------------------------------------|
| --swap                       | (default false): true: add swap to output                            |
| --virtual                    | (default false): true: add virtual memory to output                  |
| --warning-usage              | Threshold for warning status on physical memory usage in bytes       |
| --critical-usage             | Threshold for critical status on physical memory usage in bytes      |
| --warning-usage-free         | Threshold for warning status on free physical memory in bytes        |
| --critical-usage-free        | Threshold for critical status on free physical memory in bytes       |
| --warning-usage-prct         | Threshold for warning status on physical memory usage in percentage  |
| --critical-usage-prct        | Threshold for critical status on physical memory usage in percentage |
| --warning-usage-free-prct    | Threshold for warning status on free physical memory in percentage   |
| --critical-usage-free-prct   | Threshold for critical status on free physical memory in percentage  |
| --warning-swap               | Threshold for warning status on swap usage in bytes                  |
| --critical-swap              | Threshold for critical status on swap usage in bytes                 |
| --warning-swap-free          | Threshold for warning status on free swap in bytes                   |
| --critical-swap-free         | Threshold for critical status on free swap in bytes                  |
| --warning-swap-prct          | Threshold for warning status on swap usage in percentage             |
| --critical-swap-prct         | Threshold for critical status on swap usage in percentage            |
| --warning-swap-free-prct     | Threshold for warning status on free swap in percentage              |
| --critical-swap-free-prct    | Threshold for critical status on free swap in percentage             |
| --warning-virtual            | Threshold for warning status on virtual memory usage in bytes        |
| --critical-virtual           | Threshold for critical status on virtual memory usage in bytes       |
| --warning-virtual-free       | Threshold for warning status on free virtual memory in bytes         |
| --critical-virtual-free      | Threshold for critical status on free virtual memory in bytes        |
| --warning-virtual-prct       | Threshold for warning status on virtual memory usage in percentage   |
| --critical-virtual-prct      | Threshold for critical status on virtual memory usage in percentage  |
| --warning-virtual-free-prct  | Threshold for warning status on free virtual memory in percentage    |
| --critical-virtual-free-prct | Threshold for critical status on free virtual memory in percentage   |

</TabItem>
<TabItem value="Updates" label="Updates">

| Option                   | Description                                                                                                                              |
|:-------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------|
| --timeout                | Set timeout time for command execution (Default: 50 sec)                                                                                 |
| --no-ps                  | Don't encode powershell. To be used with --command and 'type'command.                                                                    |
| --command                | Command to get information (Default: 'powershell.exe'). Can be changed if you have output in a file. To be used with --no-ps option!!!   |
| --command-path           | Command path (Default: none).                                                                                                            |
| --command-options        | Command options (Default: '-InputFormat none -NoLogo -EncodedCommand').                                                                  |
| --ps-display             | Display powershell script.                                                                                                               |
| --ps-exec-only           | Print powershell output.                                                                                                                 |
| --filter-title           | Filter windows updates by title (can be a regexp).                                                                                       |
| --exclude-title          | Exclude windows updates by title (regexp can be used).                                                                                   |
| --display-updates        | Display updates in verbose output.                                                                                                       |
| --warning-* --critical-* | Thresholds. Can be: 'pending-updates'.                                                                                                   |

</TabItem>
<TabItem value="Uptime" label="Uptime">

| Option             | Description                                                                                          |
|:-------------------|:-----------------------------------------------------------------------------------------------------|
| --unit             | (defaults s): can be s, second, m, minute, h, hour, d, day, w, week                                  |
| --warning-uptime   | warning threshold, if computer has been up for less than this time, service will be in warning state |
| --critical-uptime  | critical threshold                                                                                   |

</TabItem>
</Tabs>

All available options for a given mode can be displayed by adding the
`--help` parameter to the command:

```bash
"C:\Program Files\Centreon\Plugins\centreon_plugins.exe" --plugin=os::windows::local::plugin --mode=certificates --help
```

## Changelog

- [26.11](../releases/release-notes.md#2026-11) - Bug fix: Fixed the **NTP** service, which did not work with an empty port: the port now defaults to 123 and the timeout matches the plugin default.
- [26.09](../releases/release-notes.md#2026-09) - Enhancement: `centreon_plugins.exe` now supports the curl HTTP backend.
- [26.09](../releases/release-notes.md#2026-09) - Bug fix: Fixed qwinsta parsing failures with specific languages in **sessions** mode.
- [26.07](../releases/release-notes.md#2026-07) - Enhancement: Added timeout macro to all native CMA checks.
- [26.07](../releases/release-notes.md#2026-07) - Bug fix: Fixed `CRITICALSTATUS` macro default value.
- [26.03](../releases/release-notes.md#2026-03) - Breaking change: Handle extended thresholds on CMA native checks.
- [26.02](../releases/release-notes.md#2026-02) - Enhancement: Added new parameters for the **Services** service template and added a **Custom-Script** service template to run custom commands.
- [25.12](../releases/release-notes.md#2025-12) - Enhancement: All templates inherit **Generic-Passive-CMA-Service** from **base-generic** to avoid multiple notifications.
- [25.08](../releases/release-notes.md#2025-08) - Enhancement: Added native checks for **Process**, **Counter**, **Tasksched** and **Files**. Added default timeout service macro, set to 120s.
- [25.08](../releases/release-notes.md#2025-08) - Breaking change: Converted into stable with the new CMA version leading to breaking changes for earlier versions.
- [25.04](../releases/release-notes.md#2025-04) - Enhancement: Added new native checks: **cma-health**, **eventlog** and **services**.
- [24.12](../releases/release-notes.md#2024-12) - Enhancement: Added native checks for CPU, Cpu-detailed, Memory, Storage, Swap and Uptime (requires Collect 24.10.3 or later).
- [24.10](../releases/release-notes.md#2024-10) - New connector: Initial release of Windows CMA.
