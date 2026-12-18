---
id: technical
title: Technical information
description: "Reference tables of network flows for Centreon central servers, remote servers and pollers, plus the users, groups and software dependencies they rely on."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ArchitectureDiagram from '@site/src/components/ArchitectureDiagram';

## Tables of network flows

### Tables of network flows to integrate monitoring platform to IT

#### Central server

| From           | To             | Protocol   | Port               | Application                                                                        |
|----------------|----------------|------------|--------------------|------------------------------------------------------------------------------------|
| Central server | NTP server     | NTP        | UDP 123            | Synchronization of the system clock                                                |
| Central server | DNS server     | DNS        | UDP 53             | Domain name resolution                                                             |
| Central server | SMTP server    | SMTP       | TCP 25             | Notification via email                                                             |
| Central server | LDAP(s) server | LDAP(s)    | TCP 389 (636)      | Authentication to access the Centreon web interface                                |
| Central server | DBMS server    | MySQL      | TCP 3306           | Access to Centreon databases (if moved to a dedicated server)                   |
| Central server | HTTP Proxy     | HTTP(s)    | TCP 80, 8080 (443) | If your platform needs to connect to a web proxy to access the Centreon IT Edition |
| Central server | Repository     | HTTP (FTP) | TCP 80 (FTP 20)    | Repository for system and application packages                                     |

#### Poller

| From   | To          | Protocol   | Port               | Application                                    |
|--------|-------------|------------|--------------------|------------------------------------------------|
| Poller | NTP server  | NTP        | UDP 123            | Synchronization of the system clock            |
| Poller | DNS server  | DNS        | UDP 53             | Domain name resolution                         |
| Poller | SMTP server | SMTP       | TCP 25             | Notification via email                         |
| Poller | Repository  | HTTP (FTP) | TCP 80 (FTP 20,21) | Repository for system and application packages |

#### Remote Server

| From          | To             | Protocol   | Port            | Application                                                      |
|---------------|----------------|------------|-----------------|------------------------------------------------------------------|
| Remote Server | NTP server     | NTP        | UDP 123         | Synchronization of the system clock                              |
| Remote Server | DNS server     | DNS        | UDP 53          | Domain name resolution                                           |
| Remote Server | SMTP server    | SMTP       | TCP 25          | Notification via email                                           |
| Remote Server | LDAP(s) server | LDAP(s)    | TCP 389 (636)   | Authentication to access the Centreon web interface              |
| Remote Server | DBMS server    | MySQL      | TCP 3306        | Access to Centreon databases (if moved to a dedicated server) |
| Remote Server | Repository     | HTTP (FTP) | TCP 80 (FTP 20) | Repository for system and application packages                   |

> Other flows can be necessary for Centreon web authentication (RADIUS, etc.)
> or notification system defined.

### Tables of platform flows

#### Poller

| From           | To             | Protocol     | Port         | Application                                                        |
|----------------|----------------|--------------|--------------|--------------------------------------------------------------------|
| Central server | Poller         | ZMQ          | TCP 5556     | Export of Centreon configuration (depending on communication type) |
| Central server | Poller         | SSH (legacy) | TCP 22       | Export of Centreon configuration (depending on communication type) |
| Poller         | Central server | BBDO         | TCP 5669     | Transfer of collected data (can be tcp-ipv4 or grpc)               |
| Poller         | Central server | HTTP(S)      | TCP 80 (443) | Poller registration                                                |

#### Remote Server

| From           | To             | Protocol     | Port         | Application                                                        |
|----------------|----------------|--------------|--------------|--------------------------------------------------------------------|
| Central server | Remote Server  | ZMQ          | TCP 5556     | Export of Centreon configuration                                   |
| Remote Server  | Central server | BBDO         | TCP 5669     | Transfer of collected data                                         |
| Remote Server  | Central server | HTTP(S)      | TCP 80 (443) | Remote Server registration                                         |
| Remote Server  | Poller         | ZMQ          | TCP 5556     | Export of Centreon configuration (depending on communication type) |
| Remote Server  | Poller         | SSH (legacy) | TCP 22       | Export of Centreon configuration (depending on communication type) |
| Poller         | Remote Server  | BBDO         | TCP 5669     | Transfer of collected data                                         |
| Poller         | Remote Server  | HTTP(S)      | TCP 80 (443) | Poller registration                                                |

> If Remote Server is not used as proxy for a Poller, Poller network flows
> apply.

#### Monitoring

| From              | To                               | Protocol   | Port      | Application |
|-------------------|----------------------------------|------------|-----------|-------------|
| Poller            | Network equipment, servers, etc. | SNMP       | UDP 161   | Monitoring  |
| Network equipment | Poller                           | Trap SNMP  | UDP 162   | Monitoring  |
| Poller            | Servers                          | NRPE       | TCP 5666  | Monitoring  |
| Poller            | Servers                          | NSClient++ | TCP 12489 | Monitoring  |

> If the Centreon server is a poller too, remember to open monitoring
> flows.

> Other flows can be necessary to monitor databases, access to API, or
> application ports.

## Users and groups

Description of software and linked users:

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

| Software          | Service          | User             | Comment         |
| ----------------- | ---------------- | ---------------- | --------------- |
| Apache            | httpd            | apache           | automatic start |
| PHP-FPM           | php-fpm          | apache           | automatic start |
| MariaDB/MySQL     | mariadb/mysqld   | mysql            | automatic start |
| Centreon          | centreontrapd    | centreon         | automatic start |
| Centreon Broker   | cbwd             | centreon-broker  | automatic start |
| Centreon Broker   | cbd              | centreon-broker  | automatic start |
| Centreon Engine   | centengine       | centreon-engine  | automatic start |
| Centreon Gorgone  | gorgoned         | centreon-gorgone | automatic start |

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 10" label="Alma / RHEL / Oracle Linux 10">

| Software          | Service          | User             | Comment         |
| ----------------- | ---------------- | ---------------- | --------------- |
| Apache            | httpd            | apache           | automatic start |
| PHP-FPM           | php-fpm          | apache           | automatic start |
| MariaDB/MySQL     | mariadb/mysqld    | mysql            | automatic start |
| Centreon          | centreontrapd    | centreon         | automatic start |
| Centreon Broker   | cbwd             | centreon-broker  | automatic start |
| Centreon Broker   | cbd              | centreon-broker  | automatic start |
| Centreon Engine   | centengine       | centreon-engine  | automatic start |
| Centreon Gorgone  | gorgoned         | centreon-gorgone | automatic start |

</TabItem>
<TabItem value="Debian 13" label="Debian 13">

| Software          | Service          | User             | Comment         |
| ----------------- | ---------------- | ---------------- | --------------- |
| Apache            | apache2          | www-data         | automatic start |
| PHP-FPM           | php-fpm          | apache           | automatic start |
| MariaDB/MySQL     | mariadb/mysqld   | mysql            | automatic start |
| Centreon          | centreontrapd    | centreon         | automatic start |
| Centreon Broker   | cbwd             | centreon-broker  | automatic start |
| Centreon Broker   | cbd              | centreon-broker  | automatic start |
| Centreon Engine   | centengine       | centreon-engine  | automatic start |
| Centreon Gorgone  | gorgoned         | centreon-gorgone | automatic start |

</TabItem>
</Tabs>

Description of optional software and linked users:

| Software        | Service         | User      | Comment                                            |
|-----------------|-----------------|-----------|----------------------------------------------------|
| Centreon VMware | centreon_vmware | centreon  | not installed by default                           |
| RRDtool         | rrdcached       | rrdcached | not enabled and not defined in Centreon by default |

Description of groups and linked users for Centreon Open Source and IT Edition:

| Group            | Users                                                            |
|------------------|------------------------------------------------------------------|
| apache           | nagios,centreon,centreon-gorgone                                 |
| centreon         | centreon-engine,centreon-broker,apache,centreon-gorgone          |
| centreon-broker  | centreon,nagios,centreon-engine,apache,centreon-gorgone          |
| centreon-engine  | centreon-broker,apache,nagios,centreon,centreon-gorgone          |
| centreon-gorgone | centreon,apache,centreon-gorgone,centreon-engine,centreon-broker |
| rrdcached        | centreon-broker,apache                                           |

Description of groups and linked users for Centreon Business Edition:

| Group            | Users                                                                        |
|----------------- |------------------------------------------------------------------------------|
| apache           | nagios,centreonBI,centreon,centreon-gorgone                                  |
| centreon         | centreon-engine,centreon-broker,apache,rrdcached,centreonBI,centreon-gorgone |
| centreon-broker  | centreon,nagios,centreon-engine,apache,rrdcached,centreon-gorgone            |
| centreon-engine  | centreon-broker,apache,nagios,centreon,centreon-gorgone                      |
| centreon-gorgone | centreon,apache,centreon-gorgone,centreon-engine,centreon-broker             |
| centreonBI       | apache                                                                       |
| centreon-map     |                                                                              |
| mysql            | centreonBI                                                                   |

Description of users, umask and home directory for Centreon Open Source and IT Edition:

| User             | umask | home                      | Shell         |
|------------------|-------|---------------------------|---------------|
| root             | 0022  | /root                     | /bin/bash     |
| apache           | 0022  | /var/www                  | /sbin/nologin |
| centreon         | 0002  | /var/spool/centreon       | /bin/bash     |
| centreon-broker  | 0002  | /var/lib/centreon-broker  | /bin/bash     |
| centreon-engine  | 0002  | /var/lib/centreon-engine  | /bin/bash     |
| centreon-gorgone | 0002  | /var/lib/centreon-gorgone | /bin/bash     |
| mysql            | 0002  | /var/lib/mysql            | /sbin/nologin |
| rrdcached        | 0002  | /var/rrdtool/rrdcached    | /bin/bash     |

Description of users, umask and home directory for Centreon Business Edition:

| User             | umask | home                      | Shell         |
|------------------|-------|---------------------------|---------------|
| root             | 0022  | /root                     | /bin/bash     |
| apache           | 0022  | /var/www                  | /sbin/nologin |
| centreon         | 0002  | /var/spool/centreon       | /bin/bash     |
| centreonBI       | 0002  | /home/centreonBI          | /bin/bash     |
| centreon-agent   | 0002  | /var/lib/centreon-agent   | /bin/bash     |
| centreon-broker  | 0002  | /var/lib/centreon-broker  | /bin/bash     |
| centreon-engine  | 0002  | /var/lib/centreon-engine  | /bin/bash     |
| centreon-gorgone | 0002  | /var/lib/centreon-gorgone | /bin/bash     |
| centreon-map     | 0002  | /home/centreon-map        | /bin/bash     |
| mysql            | 0002  | /var/lib/mysql            | /sbin/nologin |
| rrdcached        | 0002  | /var/rrdtool/rrdcached    | /bin/bash     |

## Software dependencies

For your information, the following table describes the software dependencies. Everything comes prepackaged with Centreon; you do not need to install anything manually.

| Software | Version    |
| -------- | ---------- |
| Apache   | 2.4        |
| GnuTLS   | \>= 2.0    |
| Net-SNMP | 5.7        |
| openssl  | \>= 1.0.1k |
| PHP      | 8.4        |
| RRDtools | 1.4.7      |
| zlib     | 1.2.3      |

## Architectures

### Standalone central server

If you are not monitoring many hosts, you may only need one central server.

#### Components

The following components are used in a central server:

* Apache web server for the Centreon web interface
* MariaDB or MySQL databases to store Centreon configuration parameters as well as monitoring and performance data
* A monitoring engine to collect data
* Collected data are sent to Centreon Broker SQL using cbmod by the monitoring engine
* Centreon Broker SQL stores information in MariaDB/MySQL databases and forwards them to Centreon Broker RRD
* Centreon Broker RRD generates and updates RRD files with data in order to display performance graphs

#### Architecture

The diagram below summarizes how a central server works:

<ArchitectureDiagram
  title="Architecture of a standalone central server"
  description="On the central server, the web server reads the RRD files and the MariaDB/MySQL databases, and sends orders to Gorgone, which writes them to externalcmd. Engine reads its commands from externalcmd, runs the Centreon Plugins on the monitored resources and sends the collected data to Broker SQL through cbmod. Broker SQL writes them to the databases and forwards them to Broker RRD, which writes the RRD files."
  zones={[
    { id: 'central', title: 'Central server', tone: 'blue' },
  ]}
  nodes={[
    { id: 'rrdFiles', zone: 'central', col: 1, row: 1, icon: 'layers', label: 'RRD files' },
    { id: 'web', zone: 'central', col: 2, row: 1, icon: 'globe', label: 'Web server' },
    { id: 'gorgone', zone: 'central', col: 3, row: 1, icon: 'settings', label: 'Gorgone' },
    { id: 'centralRrd', zone: 'central', col: 1, row: 2, icon: 'chart-column', label: 'Broker RRD' },
    { id: 'databases', zone: 'central', col: 2, row: 2, icon: 'database', label: 'MariaDB/MySQL\ndatabases' },
    { id: 'centralSql', zone: 'central', col: 2, row: 3, icon: 'arrow-left-right', label: 'Broker SQL' },
    { id: 'externalcmd', zone: 'central', col: 3, row: 3, icon: 'file-text', label: 'externalcmd' },
    { id: 'cbmod', zone: 'central', col: 1, row: 4, icon: 'plug', label: 'cbmod' },
    { id: 'engine', zone: 'central', col: 2, row: 4, icon: 'activity', label: 'Engine' },
    { id: 'plugins', zone: 'central', col: 4, row: 4, icon: 'boxes', label: 'Centreon\nPlugins' },
  ]}
  right={{
    title: 'Monitored\nresources',
    items: [
      { icon: 'sun', label: 'Applications' },
      { icon: 'server', label: 'Servers' },
      { icon: 'network', label: 'Network devices' },
      { icon: 'cloud', label: 'Cloud' },
    ],
  }}
  flows={[
    { from: 'web', to: 'rrdFiles' },
    { from: 'web', to: 'gorgone' },
    { from: 'web', to: 'databases' },
    { from: 'centralRrd', to: 'rrdFiles' },
    { from: 'centralSql', to: 'databases', label: 'TCP 3306\nSQL' },
    { from: 'centralSql', to: 'centralRrd', label: 'TCP 5670\nBBDO' },
    { from: 'engine', to: 'cbmod' },
    { from: 'cbmod', to: 'centralSql', label: 'TCP 5669\nBBDO' },
    { from: 'gorgone', to: 'externalcmd' },
    { from: 'engine', to: 'externalcmd' },
    { from: 'engine', to: 'plugins' },
    { from: 'plugins', to: 'right', type: 'check', label: 'checks' },
  ]}
/>

### Distributed architecture

#### Description (Distributed)

The distributed architecture has the following elements:

* A central Centreon server to display information
* One or more remote servers and/or pollers to collect data

The central Centreon server includes the following items:

* Centreon web interface
* Databases (MariaDB/MySQL + RRD)
* Monitoring Engine
* Broker

The Poller includes the following items:

* Monitoring Engine
* Broker module to forward collected data to a central broker

This architecture is used for:

* Enabling load balancing across multiple remote monitoring servers
* Network stream isolation: if your monitoring architecture has to monitor a DMZ area, it is easier (and safe) to place a remote server in the DMZ network

#### Components

##### Central Centreon server

Many components are used to build a central Centreon server:

* Apache web server for Centreon web interface
* MariaDB/MySQL databases to store Centreon configuration parameters as well as monitoring and performance data
* The Centreon Gorgone process is used to send the monitoring configuration to the remote server and to manage it
* A monitoring engine to collect data
* Collected data are sent to Centreon Broker SQL using cbmod by the monitoring engine
* Centreon Broker SQL stores information in MariaDB/MySQL databases and forwards them to Centreon Broker RRD
* Centreon Broker RRD generates and updates RRD files with data in order to display performance graphs

##### Poller

Many components are used to build a poller:

* A monitoring engine to collect data
* Collected data are sent to Centreon Broker SQL using cbmod by the monitoring engine

#### Architecture

The diagram below summarizes the architecture:

<ArchitectureDiagram
  title="Distributed architecture"
  description="The central server runs the web server, the RRD files, the MariaDB/MySQL databases, Gorgone, Broker RRD, Broker SQL and Engine with cbmod, externalcmd and the Centreon Plugins. The poller runs Gorgone and Engine with cbmod, externalcmd and the Centreon Plugins. The Gorgone of the central server sends the configuration and the orders to the Gorgone of the poller, which writes them to the externalcmd of the poller. The Engine of the poller runs the Centreon Plugins on the monitored resources and sends the collected data to Broker SQL on the central server through cbmod."
  zones={[
    { id: 'central', title: 'Central server', tone: 'blue' },
    { id: 'poller', title: 'Poller', tone: 'grey' },
  ]}
  nodes={[
    { id: 'rrdFiles', zone: 'central', col: 1, row: 1, icon: 'layers', label: 'RRD files' },
    { id: 'web', zone: 'central', col: 2, row: 1, icon: 'globe', label: 'Web server' },
    { id: 'gorgone', zone: 'central', col: 3, row: 1, icon: 'settings', label: 'Gorgone' },
    { id: 'centralRrd', zone: 'central', col: 1, row: 2, icon: 'chart-column', label: 'Broker RRD' },
    { id: 'databases', zone: 'central', col: 2, row: 2, icon: 'database', label: 'MariaDB/MySQL\ndatabases' },
    { id: 'centralSql', zone: 'central', col: 2, row: 3, icon: 'arrow-left-right', label: 'Broker SQL' },
    { id: 'externalcmd', zone: 'central', col: 3, row: 3, icon: 'file-text', label: 'externalcmd' },
    { id: 'cbmod', zone: 'central', col: 1, row: 4, icon: 'plug', label: 'cbmod' },
    { id: 'engine', zone: 'central', col: 2, row: 4, icon: 'activity', label: 'Engine' },
    { id: 'plugins', zone: 'central', col: 4, row: 4, icon: 'boxes', label: 'Centreon\nPlugins' },
    { id: 'pollerGorgone', zone: 'poller', col: 3, row: 1, icon: 'settings', label: 'Gorgone' },
    { id: 'pollerExternalcmd', zone: 'poller', col: 3, row: 2, icon: 'file-text', label: 'externalcmd' },
    { id: 'pollerCbmod', zone: 'poller', col: 1, row: 3, icon: 'plug', label: 'cbmod' },
    { id: 'pollerEngine', zone: 'poller', col: 2, row: 3, icon: 'activity', label: 'Engine' },
    { id: 'pollerPlugins', zone: 'poller', col: 4, row: 3, icon: 'boxes', label: 'Centreon\nPlugins' },
  ]}
  right={{
    title: 'Monitored\nresources',
    items: [
      { icon: 'sun', label: 'Applications' },
      { icon: 'server', label: 'Servers' },
      { icon: 'network', label: 'Network devices' },
      { icon: 'cloud', label: 'Cloud' },
    ],
  }}
  flows={[
    { from: 'web', to: 'rrdFiles' },
    { from: 'web', to: 'gorgone' },
    { from: 'web', to: 'databases' },
    { from: 'centralRrd', to: 'rrdFiles' },
    { from: 'centralSql', to: 'databases', label: 'TCP 3306\nSQL' },
    { from: 'centralSql', to: 'centralRrd', label: 'TCP 5670\nBBDO' },
    { from: 'engine', to: 'cbmod' },
    { from: 'cbmod', to: 'centralSql', label: 'TCP 5669\nBBDO' },
    { from: 'gorgone', to: 'externalcmd' },
    { from: 'engine', to: 'externalcmd' },
    { from: 'engine', to: 'plugins' },
    { from: 'gorgone', to: 'pollerGorgone', label: 'TCP 5556\nZMQ' },
    { from: 'pollerGorgone', to: 'pollerExternalcmd' },
    { from: 'pollerEngine', to: 'pollerExternalcmd' },
    { from: 'pollerEngine', to: 'pollerCbmod' },
    { from: 'pollerEngine', to: 'pollerPlugins' },
    { from: 'pollerCbmod', to: 'centralSql', label: 'TCP 5669\nBBDO' },
    { from: 'plugins', to: 'right', type: 'check', label: 'checks' },
    { from: 'pollerPlugins', to: 'right', type: 'check', label: 'checks' },
  ]}
/>

### Remote DBMS

The distributed architecture with remote DBMS includes three types of entities:

* A central Centreon server to display information
* A DBMS server to store collected data
* One or more remote servers to collect data

The central Centreon server includes the following items:

* Centreon web interface
* Monitoring Engine
* Broker
* RRD files

The DBMS server stores information in MariaDB/MySQL databases.

The poller includes the following items:

* Monitoring Engine
* Broker module to forward collected data to a central broker

This architecture is used for:

* Enabling load balancing across multiple remote monitoring servers
* Network stream isolation: if your monitoring architecture has to monitor a DMZ area, it is easier (and safe) to place a remote server in the DMZ network
* Providing a remote DBMS

#### Components

##### DBMS server

The DBMS server is used only to store Centreon configuration parameters as well as monitoring and performance data in MariaDB/MySQL databases.

##### Central Centreon server

Many components are used to build a central Centreon server:

* Apache web server for Centreon web interface
* The central Centreon server obtains configuration and collected data from the DBMS server
* The Centreon Gorgone process is used to send the monitoring configuration to the remote server and to manage it
* A monitoring engine to collect data
* Collected data are sent to Centreon Broker SQL using cbmod by the monitoring engine
* Centreon Broker SQL stores information in MariaDB/MySQL databases and forwards them to Centreon Broker RRD
* Centreon Broker RRD generates and updates RRD files with data in order to display performance graphs

##### Poller

Many components are used to build a poller:

* A monitoring engine to collect data
* Collected data are sent to Centreon Broker SQL by the monitoring engine, using cbmod

#### Architecture

The diagram below summarizes the architecture:

<ArchitectureDiagram
  title="Distributed architecture with a remote DBMS"
  description="The MariaDB/MySQL databases are on a DBMS server. On the central server, the web server reads them, and Broker SQL writes the collected data to them. The central server also runs the RRD files, Gorgone, Broker RRD and Engine with cbmod, externalcmd and the Centreon Plugins. The Gorgone of the central server sends the orders to the Gorgone of the poller, whose Engine sends the collected data to Broker SQL on the central server through cbmod."
  zones={[
    { id: 'dbms', title: 'DBMS server', tone: 'green' },
    { id: 'central', title: 'Central server', tone: 'blue' },
    { id: 'poller', title: 'Poller', tone: 'grey' },
  ]}
  nodes={[
    { id: 'databases', zone: 'dbms', col: 2, row: 1, icon: 'database', label: 'MariaDB/MySQL\ndatabases' },
    { id: 'rrdFiles', zone: 'central', col: 1, row: 1, icon: 'layers', label: 'RRD files' },
    { id: 'web', zone: 'central', col: 2, row: 1, icon: 'globe', label: 'Web server' },
    { id: 'gorgone', zone: 'central', col: 3, row: 1, icon: 'settings', label: 'Gorgone' },
    { id: 'centralRrd', zone: 'central', col: 1, row: 2, icon: 'chart-column', label: 'Broker RRD' },
    { id: 'centralSql', zone: 'central', col: 2, row: 3, icon: 'arrow-left-right', label: 'Broker SQL' },
    { id: 'externalcmd', zone: 'central', col: 3, row: 3, icon: 'file-text', label: 'externalcmd' },
    { id: 'cbmod', zone: 'central', col: 1, row: 4, icon: 'plug', label: 'cbmod' },
    { id: 'engine', zone: 'central', col: 2, row: 4, icon: 'activity', label: 'Engine' },
    { id: 'plugins', zone: 'central', col: 4, row: 4, icon: 'boxes', label: 'Centreon\nPlugins' },
    { id: 'pollerGorgone', zone: 'poller', col: 3, row: 1, icon: 'settings', label: 'Gorgone' },
    { id: 'pollerExternalcmd', zone: 'poller', col: 3, row: 2, icon: 'file-text', label: 'externalcmd' },
    { id: 'pollerCbmod', zone: 'poller', col: 1, row: 3, icon: 'plug', label: 'cbmod' },
    { id: 'pollerEngine', zone: 'poller', col: 2, row: 3, icon: 'activity', label: 'Engine' },
    { id: 'pollerPlugins', zone: 'poller', col: 4, row: 3, icon: 'boxes', label: 'Centreon\nPlugins' },
  ]}
  right={{
    title: 'Monitored\nresources',
    items: [
      { icon: 'sun', label: 'Applications' },
      { icon: 'server', label: 'Servers' },
      { icon: 'network', label: 'Network devices' },
      { icon: 'cloud', label: 'Cloud' },
    ],
  }}
  flows={[
    { from: 'web', to: 'databases', label: 'TCP 3306\nSQL' },
    { from: 'centralSql', to: 'databases', label: 'TCP 3306\nSQL' },
    { from: 'web', to: 'rrdFiles' },
    { from: 'web', to: 'gorgone' },
    { from: 'centralRrd', to: 'rrdFiles' },
    { from: 'centralSql', to: 'centralRrd', label: 'TCP 5670\nBBDO' },
    { from: 'engine', to: 'cbmod' },
    { from: 'cbmod', to: 'centralSql', label: 'TCP 5669\nBBDO' },
    { from: 'gorgone', to: 'externalcmd' },
    { from: 'engine', to: 'externalcmd' },
    { from: 'engine', to: 'plugins' },
    { from: 'gorgone', to: 'pollerGorgone', label: 'TCP 5556\nZMQ' },
    { from: 'pollerGorgone', to: 'pollerExternalcmd' },
    { from: 'pollerEngine', to: 'pollerExternalcmd' },
    { from: 'pollerEngine', to: 'pollerCbmod' },
    { from: 'pollerEngine', to: 'pollerPlugins' },
    { from: 'pollerCbmod', to: 'centralSql', label: 'TCP 5669\nBBDO' },
    { from: 'plugins', to: 'right', type: 'check', label: 'checks' },
    { from: 'pollerPlugins', to: 'right', type: 'check', label: 'checks' },
  ]}
/>

### Remote Server

The distributed architecture with Remote server includes three types of entities:

* A Centreon Central server to configure monitoring and to display and operate on collected data
* One or more Centreon Remote servers to display and operate on a subset of collected data
* One or more pollers to collect data

The central Centreon server includes the following items:

* Centreon web interface (configure, display and operate)
* Monitoring Engine
* Broker
* Databases (MariaDB/MySQL + RRD)

The Remote servers include the following items:

* Centreon web interface (display & operate a subset of data)
* Monitoring Engine
* Databases (MariaDB/MySQL + RRD)
* Broker module to forward collected data to a central broker

This architecture is used for:

* Enabling load balancing across multiple remote monitoring servers
* Network stream isolation: if your monitoring architecture has to monitor a DMZ area, it is easier (and safe) to place a remote server in the DMZ network
* Having a dedicated web interface to display and operate on a subset of data.

#### Components

##### Central Centreon server

Many components are used to build a Centreon server:

* Apache web server for Centreon web interface
* MariaDB/MySQL databases to store Centreon configuration parameters as well as monitoring and performance data
* The Centreon Gorgone process is used to send the monitoring configuration to the remote server and to manage it
* A monitoring engine to collect data
* Collected data are sent to Centreon Broker SQL using cbmod by the monitoring engine
* Centreon Broker SQL stores information in MariaDB/MySQL databases and forwards them to Centreon Broker RRD
* Centreon Broker RRD generates and updates RRD files with data in order to display performance graphs

##### Remote monitoring server

Many components are used to build a remote server:

* Apache web server for Centreon web interface
* MariaDB/MySQL databases to store monitoring and performance data
* The Centreon Gorgone process is used to operate on collected data
* A monitoring engine to collect data
* Collected data are sent to Centreon Broker SQL using cbmod by the monitoring engine
* Centreon Broker SQL stores information in MariaDB/MySQL databases and forwards them to Centreon Broker RRD locally. All information is forwarded to the Centreon central server.
* Centreon Broker RRD generates and updates RRD files with data in order to display performance graphs

##### Poller

Many components are used to build a poller:

* A monitoring engine to collect data
* Collected data are sent to Centreon Broker SQL by the monitoring engine, using cbmod 

#### Architecture

The diagram below summarizes the architecture:

<ArchitectureDiagram
  title="Distributed architecture with a Remote Server"
  description="The central server and the Remote Server run the same components: web server, RRD files, MariaDB/MySQL databases, Gorgone, Broker RRD, Broker SQL and Engine with cbmod, externalcmd and the Centreon Plugins. The Gorgone of the central server forwards the orders to the Gorgone of the Remote Server, which forwards them to the Gorgone of the poller. The poller sends its collected data to Broker SQL on the Remote Server, which stores them and forwards all the data to Broker SQL on the central server."
  zones={[
    { id: 'central', title: 'Central server', tone: 'blue' },
    { id: 'remote', title: 'Remote server', tone: 'purple' },
    { id: 'poller', title: 'Poller', tone: 'grey' },
  ]}
  nodes={[
    { id: 'rrdFiles', zone: 'central', col: 1, row: 1, icon: 'layers', label: 'RRD files' },
    { id: 'web', zone: 'central', col: 2, row: 1, icon: 'globe', label: 'Web server' },
    { id: 'gorgone', zone: 'central', col: 3, row: 1, icon: 'settings', label: 'Gorgone' },
    { id: 'centralRrd', zone: 'central', col: 1, row: 2, icon: 'chart-column', label: 'Broker RRD' },
    { id: 'databases', zone: 'central', col: 2, row: 2, icon: 'database', label: 'MariaDB/MySQL\ndatabases' },
    { id: 'centralSql', zone: 'central', col: 2, row: 3, icon: 'arrow-left-right', label: 'Broker SQL' },
    { id: 'externalcmd', zone: 'central', col: 3, row: 3, icon: 'file-text', label: 'externalcmd' },
    { id: 'cbmod', zone: 'central', col: 1, row: 4, icon: 'plug', label: 'cbmod' },
    { id: 'engine', zone: 'central', col: 2, row: 4, icon: 'activity', label: 'Engine' },
    { id: 'plugins', zone: 'central', col: 4, row: 4, icon: 'boxes', label: 'Centreon\nPlugins' },
    { id: 'remoteRrdFiles', zone: 'remote', col: 1, row: 1, icon: 'layers', label: 'RRD files' },
    { id: 'remoteWeb', zone: 'remote', col: 2, row: 1, icon: 'globe', label: 'Web server' },
    { id: 'remoteGorgone', zone: 'remote', col: 3, row: 1, icon: 'settings', label: 'Gorgone' },
    { id: 'remoteCentralRrd', zone: 'remote', col: 1, row: 2, icon: 'chart-column', label: 'Broker RRD' },
    { id: 'remoteDatabases', zone: 'remote', col: 2, row: 2, icon: 'database', label: 'MariaDB/MySQL\ndatabases' },
    { id: 'remoteCentralSql', zone: 'remote', col: 2, row: 3, icon: 'arrow-left-right', label: 'Broker SQL' },
    { id: 'remoteExternalcmd', zone: 'remote', col: 3, row: 3, icon: 'file-text', label: 'externalcmd' },
    { id: 'remoteCbmod', zone: 'remote', col: 1, row: 4, icon: 'plug', label: 'cbmod' },
    { id: 'remoteEngine', zone: 'remote', col: 2, row: 4, icon: 'activity', label: 'Engine' },
    { id: 'remotePlugins', zone: 'remote', col: 4, row: 4, icon: 'boxes', label: 'Centreon\nPlugins' },
    { id: 'pollerGorgone', zone: 'poller', col: 3, row: 1, icon: 'settings', label: 'Gorgone' },
    { id: 'pollerExternalcmd', zone: 'poller', col: 3, row: 2, icon: 'file-text', label: 'externalcmd' },
    { id: 'pollerCbmod', zone: 'poller', col: 1, row: 3, icon: 'plug', label: 'cbmod' },
    { id: 'pollerEngine', zone: 'poller', col: 2, row: 3, icon: 'activity', label: 'Engine' },
    { id: 'pollerPlugins', zone: 'poller', col: 4, row: 3, icon: 'boxes', label: 'Centreon\nPlugins' },
  ]}
  right={{
    title: 'Monitored\nresources',
    items: [
      { icon: 'sun', label: 'Applications' },
      { icon: 'server', label: 'Servers' },
      { icon: 'network', label: 'Network devices' },
      { icon: 'cloud', label: 'Cloud' },
    ],
  }}
  flows={[
    { from: 'web', to: 'rrdFiles' },
    { from: 'web', to: 'gorgone' },
    { from: 'web', to: 'databases' },
    { from: 'centralRrd', to: 'rrdFiles' },
    { from: 'centralSql', to: 'databases', label: 'TCP 3306\nSQL' },
    { from: 'centralSql', to: 'centralRrd', label: 'TCP 5670\nBBDO' },
    { from: 'engine', to: 'cbmod' },
    { from: 'cbmod', to: 'centralSql', label: 'TCP 5669\nBBDO' },
    { from: 'gorgone', to: 'externalcmd' },
    { from: 'engine', to: 'externalcmd' },
    { from: 'engine', to: 'plugins' },
    { from: 'gorgone', to: 'remoteGorgone', label: 'TCP 5556\nZMQ' },
    { from: 'remoteCentralSql', to: 'centralSql', label: 'TCP 5669\nBBDO' },
    { from: 'remoteWeb', to: 'remoteRrdFiles' },
    { from: 'remoteWeb', to: 'remoteGorgone' },
    { from: 'remoteWeb', to: 'remoteDatabases' },
    { from: 'remoteCentralRrd', to: 'remoteRrdFiles' },
    { from: 'remoteCentralSql', to: 'remoteDatabases', label: 'TCP 3306\nSQL' },
    { from: 'remoteCentralSql', to: 'remoteCentralRrd', label: 'TCP 5670\nBBDO' },
    { from: 'remoteEngine', to: 'remoteCbmod' },
    { from: 'remoteCbmod', to: 'remoteCentralSql', label: 'TCP 5669\nBBDO' },
    { from: 'remoteGorgone', to: 'remoteExternalcmd' },
    { from: 'remoteEngine', to: 'remoteExternalcmd' },
    { from: 'remoteEngine', to: 'remotePlugins' },
    { from: 'remoteGorgone', to: 'pollerGorgone', label: 'TCP 5556\nZMQ' },
    { from: 'pollerGorgone', to: 'pollerExternalcmd' },
    { from: 'pollerEngine', to: 'pollerExternalcmd' },
    { from: 'pollerEngine', to: 'pollerCbmod' },
    { from: 'pollerEngine', to: 'pollerPlugins' },
    { from: 'pollerCbmod', to: 'remoteCentralSql', label: 'TCP 5669\nBBDO' },
    { from: 'plugins', to: 'right', type: 'check', label: 'checks' },
    { from: 'remotePlugins', to: 'right', type: 'check', label: 'checks' },
    { from: 'pollerPlugins', to: 'right', type: 'check', label: 'checks' },
  ]}
/>
