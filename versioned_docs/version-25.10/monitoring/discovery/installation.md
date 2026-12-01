---
id: installation
title: Installation
description: "Install the Centreon Auto Discovery module on the central server: install the packages, then complete the installation from the web interface."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Installing the Autodiscovery module

1. To install packages, execute the following command on the Central server:

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

``` shell
dnf install -y centreon-auto-discovery-server
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

``` shell
dnf install -y centreon-auto-discovery-server
```

</TabItem>
<TabItem value="Debian 12" label="Debian 12">

``` shell
apt update && apt install centreon-auto-discovery-server
```

</TabItem>
</Tabs>

2. Connect to the Centreon web interface using an account allowed to install
products and go to the **Administration > Extensions > Manager** menu.

3. Make sure the **License Manager** and **Monitoring Connector Manager** modules are
 up to date before installing the **Auto Discovery** module.

4. Click the Installation icon corresponding to the **Auto Discovery** module.
    The module is now installed:

    ![image](../../assets/monitoring/discovery/install-after.png)

5. To get ready-to-use discovery rules, go to the **Configuration > Plugin
Packs** page and [install the Monitoring Connectors](../pluginpacks.md#installing-the-pack) for the 
discovery providers you want.
