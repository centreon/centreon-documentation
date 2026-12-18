---
id: offline
title: Offline installation
description: "Install Centreon on servers without internet access by creating a local mirror of the repository and keeping it up to date (not for Debian)."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> This procedure is currently unavailable for Debian platforms.

To be able to install Centreon on servers with no internet access, create a local copy of the Centreon repository on a server that has an internet access, and then make your offline Centreon servers point to it.

## Creating a local copy of the Centreon repository

1. Install the repository on your mirror server.

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```shell
dnf install -y dnf-plugins-core
dnf config-manager --add-repo https://packages.centreon.com/rpm-standard/26.10/el9/centreon-26.10.repo
dnf clean all --enablerepo=*
dnf update
```

Then retrieve the gpg key for the packages:

```shell
rpm --import https://yum-gpg.centreon.com/RPM-GPG-KEY-CES
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

```shell
dnf install -y dnf-plugins-core
dnf config-manager --add-repo https://packages.centreon.com/rpm-standard/26.10/el10/centreon-26.10.repo
dnf clean all --enablerepo=*
dnf update
```

Then retrieve the gpg key for the packages:

```shell
rpm --import https://yum-gpg.centreon.com/RPM-GPG-KEY-CES
```

</TabItem>
</Tabs>

2. Create a directory for the local repository:

   ```shell
   mkdir -p /var/www/html/repos/centreon
   ```

3. Install the required packages:

   ```shell
   yum install yum-utils createrepo httpd
   ```

4. Synchronize the repositories:

   ```shell
   reposync -p /var/www/html/repos/centreon/ -r centreon-26.10-stable-noarch
   reposync -p /var/www/html/repos/centreon/ -r centreon-26.10-stable
   reposync -p /var/www/html/repos/centreon/ -r centreon-plugins-26.10-stable-noarch
   reposync -p /var/www/html/repos/centreon/ -r centreon-plugins-26.10-stable
   ```

5. Create the repository:

   ```shell
   createrepo /var/www/html/repos/centreon/
   ```

6. Start the web server:

   ```shell
   service httpd start
   ```

7. On your Centreon server, edit the following file:

   ```shell
   vi /etc/yum.repos.d/centreon.repo
   ```

   Add the following lines:

   ```shell
   [centreon]
   name=centreon
   baseurl=http://<mirror_ip_address>/repos/centreon
   gpgcheck=1
   enabled=1
   ```

   > Replace `<mirror_ip_address>` with the actual address of your local repository.

## Keeping your local repository up to date

To synchronize your mirror with the Centreon repository regularly, create a cron file:

```shell
cd  /var/spool/cron
crontab -e
```

The following commands will schedule a synchronization every day at 2:00 for the **centreon-26.10-stable-noarch** and **centreon-plugins-26.10-stable-noarch** repositories and every day at 3:00 for the **centreon-26.10-stable** and **centreon-plugins-26.10-stable** repositories. It will also rebuild the repository metadata every day at 4:

```shell
0 2 * * * reposync -p /var/www/html/repos/centreon/ -r centreon-26.10-stable-noarch
0 3 * * * reposync -p /var/www/html/repos/centreon/ -r centreon-26.10-stable
0 2 * * * reposync -p /var/www/html/repos/centreon/ -r centreon-plugins-26.10-stable-noarch
0 3 * * * reposync -p /var/www/html/repos/centreon/ -r centreon-plugins-26.10-stable
0 4 * * * createrepo --update /var/www/html/repos/centreon/
```
