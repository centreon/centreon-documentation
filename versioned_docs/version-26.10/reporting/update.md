---
id: update
title: Update the extension
description: "Update Centreon MBI to a new minor version in two steps: update the extension interface on the central server, then update the reporting server."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Centreon MBI is updated in two steps:

- Updating the extension interface
- Updating the reporting server

## Update the extension interface

> Please ensure that the ETL process has been completed before updating the extension.

1. Update the package, run the following commands:

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```shell
dnf clean all
dnf update centreon-bi-server
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```shell
dnf clean all
dnf update centreon-bi-server
```

</TabItem>
<TabItem value="Debian 13" label="Debian 13">

```shell
apt clean
apt update
apt --only-upgrade install centreon-bi\*
```

</TabItem>
</Tabs>

2. Update through the interface: Log on to the Centreon web interface, go to
the **Administration > Extension > Manager** page and click the
Update button to update the extension and the widgets.

## Update the reporting server

Connect to your reporting server and stop the scheduler service **CBIS**:

```shell
systemctl stop cbis
```

Then stop **gorgoned**:

```shell
systemctl stop gorgoned
```

Then run the following commands: :

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```shell
dnf clean all
dnf update centreon-bi\*
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```shell
dnf clean all
dnf update centreon-bi\*
```

</TabItem>
<TabItem value="Debian 13" label="Debian 13">

```shell
apt clean
apt update
apt --only-upgrade install centreon-bi\*
```

</TabItem>
</Tabs>

You also need to update Centreon Gorgone:

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```shell
dnf update centreon-gorgone\*
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```shell
dnf update centreon-gorgone\*
```

</TabItem>
<TabItem value="Debian 13" label="Debian 13">

```shell
apt update
apt --only-upgrade install centreon-gorgone\*
```

</TabItem>
</Tabs>

Start the scheduler service **CBIS**:

```shell
systemctl start cbis
```

Then start **gorgoned**:

```shell
systemctl start gorgoned
```

MBI is now updated.

> Follow this procedure if [you get an error due to a column update issue](../resources/known-issues.md#you-get-some-errors-during-daily-import-and-statistic-calculation) in the database.
