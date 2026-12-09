---
id: map-web-upgrade
title: Upgrading MAP
description: "Upgrade Centreon MAP to a new major version: update the RPM signing key, stop the MAP Engine service, then update the web client and engine packages."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> If you're upgrading to a new major version (i.e: A.B.x with A or B that
> changes) you need to install the new Business
> repository. You can find its address on the [support portal](https://support.centreon.com/hc/en-us/categories/10341239833105-Repositories).

> From Centreon 24.10, MAP Legacy is no longer available. Follow this [link](https://archives-docs.centreon.com/24.04/docs/graph-views/introduction/) to see the latest available version of the MAP Legacy documentation (archived version).

## Prerequisites

### Update the RPM signing key

For security reasons, the keys used to sign Centreon RPMs are rotated regularly. The last change occurred on October 14, 2021. When upgrading from an older version, you need to go through the [key rotation procedure](../security/key-rotation.md#existing-installation), to remove the old key and install the new one.

## Update the package

1. Stop the **centreon-map-engine** service by running this command on the machine hosting the Centreon MAP service:
 
  ```shell
  sudo systemctl stop centreon-map-engine
  ```

2. In order to update the Centreon MAP module, execute the
following commands:

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

 - On the central server:
 
 ``` shell
 sudo dnf update centreon-map-web-client
 ```
 
 - On the MAP server:
 ``` shell
 sudo dnf update centreon-map-engine
 ```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

 - On the central server:
 
 ``` shell
 sudo dnf update centreon-map-web-client
 ```
 
 - On the MAP server:
 ``` shell
 sudo dnf update centreon-map-engine
 ```

</TabItem>
<TabItem value="Debian 12" label="Debian 12">

 - If MAP only is installed:
 
 On the central server:

 ``` shell
 sudo apt install --only-upgrade centreon-map-web-client
 ```
  
 On the MAP server:
 
 ``` shell
 sudo apt install --only-upgrade centreon-map-engine
 ```
 
 - If MAP and MAP Legacy are installed on the same server:
   
   - Make a backup of the **map.cnf** file:
    
    ```shell
    cp /etc/my.cnf.d/map.cnf /etc/my.cnf.d/map.cnf.bk
    ```

   - Update the centreon-map-engine package
    
    On the central server:
    
    ``` shell
    sudo apt install -o Dpkg::Options::="--force-overwrite" centreon-map-web-client
    ```
    
    On the MAP server:
    
    ``` shell
    sudo apt install -o Dpkg::Options::="--force-overwrite" centreon-map-engine
    ```
    
   - Retrieve the configuration file backup:
   
    ```shell
    cp /etc/my.cnf.d/map.cnf.bk /etc/my.cnf.d/map.cnf
    ```

   - Answer **Y** when prompted. Then restart MySQL:
   
    ```shell
    systemctl restart mariadb
    ```

</TabItem>
</Tabs>

3. Clear your browser cache.

4. Finalize the update of the module and the widget in the Centreon interface **Administration > Extensions > Manager**.

 > An orange update button is visible, indicating that an update is available. Click on it to update the module, and do the same for the widget.

5. Restart the **centreon-map-engine** service using the following command:
 
  ```shell
  sudo systemctl start centreon-map-engine
  ```

6. When upgrading to version 24.04 and above, you have to upgrade MariaDB to version 10.11. See [Upgrading MariaDB](../upgrade/upgrade-mariadb.md).
