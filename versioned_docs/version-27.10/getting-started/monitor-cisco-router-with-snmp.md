---
id: monitor-cisco-router-with-snmp
title: Monitor your first Cisco router
description: "Monitor a Cisco router with Centreon over SNMP: configure SNMP on the device, install the Cisco standard connector, then create and deploy the host."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Monitoring a Cisco Router with SNMP


In this tutorial, we're assuming that your Centreon platform is installed and running well, and that you have at least a [Centreon IT 100 Edition](it100.md) that provides Centreon Monitoring Connectors (your [license](../administration/licenses.md) is already set up).

Your Cisco router will be monitored using the [Cisco standard Monitoring Connector](/pp/integrations/plugin-packs/procedures/network-cisco-standard-snmp). (More about Monitoring Connectors [here](../monitoring/pluginpacks.md)). 


## Prerequisites

### On the Cisco router you want to monitor


The first step is to activate and configure an SNMP service on your Cisco device.
Please refer to the documentation of your Cisco device to find out how to configure the SNMP service. The monitoring procedure for the [Cisco standard Monitoring Connector](/pp/integrations/plugin-packs/procedures/network-cisco-standard-snmp) includes an example.


### Network flow

The target device must be reachable from the Centreon Poller on the UDP/161 SNMP port.

### On the poller

Connect to your poller using SSH and install the Cisco standard plugin (see the [monitoring procedure for the **Cisco standard** Monitoring Connector](/pp/integrations/plugin-packs/procedures/network-cisco-standard-snmp) for more information):

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

``` shell
dnf install centreon-plugin-Network-Cisco-Standard-Snmp
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

``` shell
dnf install centreon-plugin-Network-Cisco-Standard-Snmp
```

</TabItem>
<TabItem value="Debian 13" label="Debian 13">

```shell
apt install centreon-plugin-network-cisco-standard-snmp
```

</TabItem>

</Tabs>

### On the central server

In the web interface, go to **Configuration > Connectors > Monitoring Connectors**, search for **Cisco Standard SNMP**, then click the **+** icon on the Monitoring Connector's tile to install it.

## Configure the host and deploy the configuration

1. Go to **Configuration > Hosts > Hosts** and click **Add**.

2. Input the following information:

  * The name of the router in the **Name** field (1)
  * A description of the router in the **Alias** field (2)
  * The IP address of the router in the **Address** field (3)
  * The SNMP community and version in the **SNMP Community & Version** fields (4)
  * In the **Monitoring server** list, select the poller that will monitor the device (keep "Central" if you have no other poller) (5)

3. Click **+ Add a new entry** in the **Templates** field (6), then select the **Net-Cisco-Standard-SNMP-custom** template (7) from the list:

  ![image](../assets/getting-started/quick_start_cisco_2.png)

4. Click **Save**(8). Your device has been added to the list of hosts in **Configuration > Hosts > Hosts**.

5. Go to **Configuration > Services > Services by host**. A set of indicators has been created automatically.

  You can also click the **Display all Services for this host** icon beside the host's name to go directly to **Configuration > Services > Services by host**. The list will be filtered by host name:

  ![image](../assets/getting-started/quick_start_cisco_5.png)

6. [Deploy the configuration](../monitoring/monitoring-servers/deploying-a-configuration.md).

7. Go to **Monitoring > Resources Status** and select **All** from the **Resource status** filter. At first, the resources appear with the status **Pending**, which means that no checks have been executed yet.

   After a few minutes, the first results of the monitoring appear:

   ![image](../assets/getting-started/quick_start_cisco_7.png)

   If not all services are in an OK state, check what is causing the error and fix the problem.
