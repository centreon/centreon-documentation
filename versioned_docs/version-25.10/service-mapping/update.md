---
id: update
title: Update the extension
description: "Update the Centreon BAM extension to a new minor version: update the centreon-bam-server package, then update the module from the Centreon interface."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Update the package

In order to update the Centreon BAM module, execute the
following command:

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```shell
dnf update centreon-bam-server
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```shell
dnf update centreon-bam-server
```

</TabItem>
<TabItem value="Debian 12" label="Debian 12">

```shell
apt update && apt install --only-upgrade centreon-bam-server
```

</TabItem>
</Tabs>

## Update through the interface

Log on to the Centreon web interface and go to `Administration > Extension >
Manager`.

Click the orange button to update the module, and do the same for the widget.
