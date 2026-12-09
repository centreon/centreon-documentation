---
id: add-a-poller-to-configuration
title: Attach a poller to a central or a remote server
description: "Attach a new poller to a Centreon central or remote server with the configuration wizard, enable communication, and export the configuration."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


## Prerequisites

Install the poller [using packages](../../installation/installation-of-a-poller/using-packages.md).

## Step 1: Configure a new poller

As of Centreon version 18.10, a new wizard has been added for adding a new
poller to the Centreon platform.

1. Go to the **Configuration > Pollers > Pollers** menu and click **Add** to configure a new poller.

2. Select **Add a Centreon poller** and click **Next**:

    ![image](../../assets/monitoring/monitoring-servers/wizard-add-poller-1.png)

3. Select the option you want:
    - **Create new poller** if you haven't registered the poller yet on the central or remote server
    - **Select a poller** if you have already registered the poller on the central or remote server.

If the poller your are adding will be used in reverse flow, you must now export the configuration of your central server. In the top left of your screen, click on **Pollers**, then click on **Export configuration**.

4. Fill in the **Server Name**, the **Server address** of the new poller (IP or FQDN), and the **Centreon Central address, as seen by this server**. Click **Next**:

![image](../../assets/monitoring/monitoring-servers/wizard-add-poller-2.png)

 > The **Server address** is the IP address or the FQDN used to access this
 > poller from the central server.
 >
 > The **Centreon Central address, as seen by this server** is the IP address or the FQDN used to
 > access the central server from the poller.

5. Link the poller to the central server or to a remote server:

  - If you want to link the poller to the central Server, click **Apply**:

    ![image](../../assets/monitoring/monitoring-servers/wizard-add-poller-3.png)

  - If you want to link the poller to an existing Remote Server, select one from the list, then click **Apply**.

    > If you want to change the direction of the flow between the central Server
    > (or the Remote Server) and the poller, check the **Advanced: reverse Centreon
    > Broker communication flow** checkbox. In this case, it will be necessary to
    > export the configuration of the poller as well as the server to which it
    > will be attached.

    > If you want the poller to initiate the Gorgone connection to the central server
    > (PullWSS), check the **Advanced: gorgone - poller connects to the central** checkbox.
    > The central server must first be [configured to accept PullWSS connections](../../installation/installation-of-a-poller/pollers-containers-prerequisites.md).

    In a few seconds the wizard will configure your new poller.

    ![image](../../assets/monitoring/monitoring-servers/poller-list-zmq.png)

## Step 2: Enable communication

The communication between the central server and a poller is ensured by Gorgone and can
be done using ZMQ (with a Gorgone running on the poller, recommended) or using
SSH protocol.

<Tabs groupId="sync" queryString>
<TabItem value="Using ZMQ (Recommended)" label="Using ZMQ (Recommended)">

1. Select the communication type:

    Edit the newly created poller configuration, and select **ZMQ** as **Gorgone
    connection protocol**. Define the suitable **port** (port **5556** is
    recommended).

    ![image](../../assets/monitoring/monitoring-servers/poller-edit-zmq.png)

    Click **Save**.

    > Note that the *SSH Legacy port* is no longer used, and will be removed.
    >
    > If you were using it in custom scripts, consider changing to the
    > Gorgone communication system.

2. Copy the Gorgone configuration:

    From the poller list, click the **Display Gorgone configuration** action
    icon on the line corresponding to your poller ![image](../../assets/monitoring/monitoring-servers/gorgone-configuration.png#thumbnail1)

    A popin will show the configuration to copy into the **poller terminal**.
    Click **Copy to clipboard**.

    ![image](../../assets/monitoring/monitoring-servers/poller-gorgone-display-config.png)

    Paste the content of the clipboard directly into the **poller terminal** as it
    contains the following content, and will fill the right file:

    ``` shell
    cat <<EOF > /etc/centreon-gorgone/config.d/40-gorgoned.yaml
    name:  gorgoned-My Poller
    description: Configuration for poller My Poller
    gorgone:
      gorgonecore:
        id: 2
        external_com_type: tcp
        external_com_path: "*:5556"
        authorized_clients:
          - key: Np1wWwpbFD2I0MdeHWRlFx51FmlYkDRZy9JTFxkrDPI
        privkey: "/var/lib/centreon-gorgone/.keys/rsakey.priv.pem"
        pubkey: "/var/lib/centreon-gorgone/.keys/rsakey.pub.pem"
      modules:
        - name: action
          package: gorgone::modules::core::action::hooks
          enable: true

        - name: engine
          package: gorgone::modules::centreon::engine::hooks
          enable: true
          command_file: "/var/lib/centreon-engine/rw/centengine.cmd"

    EOF
    ```

    Hit the *Enter* key for the command to be applied.

    > You can copy the configuration in a custom file by copying the content from
    > the popin.

3. Restart the Gorgone daemon:

    From the poller, run the following command to restart the Gorgone service:

    ``` shell
    systemctl restart gorgoned
    ```

    Make sure it is started by running the following command:

    ``` shell
    systemctl status gorgoned
    ```

    It should result as follows:

    ``` shell
    ● gorgoned.service - Centreon Gorgone
      Loaded: loaded (/etc/systemd/system/gorgoned.service; disabled; vendor preset: disabled)
      Active: active (running) since Mon 2020-03-24 19:45:00 CET; 20h ago
    Main PID: 28583 (perl)
      CGroup: /system.slice/gorgoned.service
              ├─28583 /usr/bin/perl /usr/bin/gorgoned --config=/etc/centreon-gorgone/config.yaml --logfile=/var/log/centreon-gorgone/gorgoned.log --severity=info
              ├─28596 gorgone-dbcleaner
              ├─28597 gorgone-engine
              └─28598 gorgone-action

    Mar 24 19:45:00 localhost.localdomain systemd[1]: Started Centreon Gorgone.
    ```

4. **To force the central's Gorgone daemon to connect to the poller**, restart it with
the following command from the **central server**:

  ```shell
  systemctl restart gorgoned
  ```

</TabItem>
<TabItem value="Using SSH" label="Using SSH">

1. Select the communication type:

    Edit the newly created poller configuration, and select **SSH** as **Gorgone
    connection protocol**. Define the suitable **port**.

2. Click **Save**.

    > Note that the *SSH Legacy port* is no longer used, and will be removed.
    >
    > If you were using it in custom scripts, consider changing to the
    > Gorgone communication system.

3. Exchange SSH keys:

    If you do not have any private SSH keys on the **central server** for the
    **centreon-gorgone** user, create one with the following commands:

    ``` shell
    su - centreon-gorgone
    ssh-keygen -t rsa
    ```

    > Hit enter when it prompts for a file to save the key to use the default
    > location, or create one in a specified directory. **Leave the passphrase
    > blank**. You will receive a key fingerprint and a randomart image.

    Generate a password for the **centreon** user on the **new poller**:

    ``` shell
    passwd centreon
    ```

    Then, copy this key on to the **new poller** with the following commands:

    ``` shell
    su - centreon-gorgone
    ssh-copy-id -i .ssh/id_rsa.pub centreon@<IP_POLLER>
    ```

4. **To force the central's Gorgone daemon to connect to the poller**, restart it with
the following command from the **central server**:

  ```shell
  systemctl restart gorgoned
  ```

</TabItem>
</Tabs>

## Step 3: Export the configuration of the remote

This step only applies if you are attaching a poller to a remote server (not to a central server).

1. On the central server, deploy the configuration of the remote server to which the poller will be attached:

   - Go to **Configuration > Pollers > Pollers** and select the remote server.
   - Click **Export configuration**.
   - Select the first four boxes, select the **Restart** method, and then click **Export**.

2. Restart gorgone on the remote server:

  ```shell
  systemctl restart gorgoned
  ```

## Step 4: Export the configuration of the poller

1. From the poller list, select the poller and click **Export
configuration**.

2. Then check the first four boxes, select the **Restart** method, and click
**Export**:

  ![image](../../assets/monitoring/monitoring-servers/poller-generate-config.png)

  The poller's engine will then start and connect to the Broker service of the central server or remote server (according to which one you have attached the poller to).

## Getting started

Go to the [Getting Started](../../getting-started/welcome.md)
chapter to configure your first monitoring.
