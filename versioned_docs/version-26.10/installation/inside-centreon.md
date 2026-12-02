---
id: inside-centreon
title: Inside Centreon
description: "Understand the internal components of a Centreon platform (Engine, cbmod, Broker, Gorgone, databases, RRD files, web server) and how they work together."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ArchitectureDiagram from '@site/src/components/ArchitectureDiagram';

Here are the bricks that make Centreon work. To find out on which port each brick communicates, see the [Tables of network flows](https://docs.centreon.com/docs/installation/technical/#tables-of-network-flows).

## Schema of a central server

<Tabs groupId="sync" queryString>
<TabItem value="Central server with poller" label="Central server with poller">

In this example, we have a central server (without any Business modules installed), and a poller that is directly attached to it.

<ArchitectureDiagram
  title="Schema of a central server with a poller"
  description="Users access the web server of the central server. On the central server, the web server writes to the MariaDB/MySQL databases and sends orders to Gorgone. Gorgone drives Engine, and sends the configuration to the Gorgone of the poller, which drives the Engine of the poller. The cbmod of each Engine sends data to Broker master, which writes to the MariaDB/MySQL databases and sends a copy to the RRD Broker. Both Engines run checks on the monitored resources."
  left={{ title: 'Users', items: [{ icon: 'users' }, { icon: 'monitor-dot' }] }}
  zones={[
    { id: 'central', title: 'Central server', tone: 'blue' },
    { id: 'poller', title: 'Poller', tone: 'grey' },
  ]}
  nodes={[
    { id: 'web', zone: 'central', col: 1, row: 1, icon: 'globe', label: 'Web server' },
    { id: 'db', zone: 'central', col: 3, row: 1, icon: 'database', label: 'MariaDB/MySQL\ndatabases' },
    { id: 'gorgone', zone: 'central', col: 1, row: 2, icon: 'settings', label: 'Gorgone' },
    { id: 'engine', zone: 'central', col: 2, row: 2, icon: 'activity', label: 'Engine + cbmod' },
    { id: 'master', zone: 'central', col: 3, row: 2, icon: 'arrow-left-right', label: 'Broker master' },
    { id: 'rrd', zone: 'central', col: 4, row: 2, icon: 'chart-column', label: 'RRD Broker' },
    { id: 'pollerGorgone', zone: 'poller', col: 1, row: 1, icon: 'settings', label: 'Poller\nGorgone' },
    { id: 'pollerEngine', zone: 'poller', col: 3, row: 1, icon: 'activity', label: 'Poller Engine\n+ cbmod' },
  ]}
  right={{
    title: 'Monitored\nresources',
    items: [
      { icon: 'sun', label: 'Applications' },
      { icon: 'monitor', label: 'Workstations' },
      { icon: 'server', label: 'Servers' },
      { icon: 'cloud', label: 'Cloud' },
      { icon: 'network', label: 'Network devices' },
      { icon: 'database', label: 'Databases' },
    ],
  }}
  flows={[
    { from: 'left', to: 'web', label: 'TCP 80/443' },
    { from: 'web', to: 'db' },
    { from: 'web', to: 'gorgone' },
    { from: 'gorgone', to: 'engine' },
    { from: 'engine', to: 'master', label: 'TCP 5669\nBBDO' },
    { from: 'master', to: 'rrd', label: 'TCP 5670\nBBDO' },
    { from: 'master', to: 'db', label: 'TCP 3306\nSQL' },
    { from: 'gorgone', to: 'pollerGorgone', label: 'TCP 5556\nZMQ' },
    { from: 'pollerGorgone', to: 'pollerEngine' },
    { from: 'pollerEngine', to: 'master', label: 'TCP 5669\nBBDO' },
    { from: 'engine', to: 'right', type: 'check', label: 'checks' },
    { from: 'pollerEngine', to: 'right', type: 'check', label: 'checks' },
  ]}
/>

</TabItem>
</Tabs>

## Elements of a Centreon setup

### Engine

* **Engine**, (the monitoring engine, i.e. the **centengine** process) is the heart of Centreon: it plans checks, executes them, and [notifies users](https://docs.centreon.com/docs/alerts-notifications/notif-concept) if an incident occurs.
* Checks and notifications are done according to the configuration made by users.
* Centreon Engine is present on each server in your [architecture](https://docs.centreon.com/docs/installation/architectures): [pollers, remote servers and the central server](https://docs.centreon.com/docs/platform).
* To configure Engine, go to **Configuration > Pollers > Engine configuration**. This is for advanced users only.

### cbmod

* Engine’s companion module, **cbmod**, transforms Engine events into Broker events, and sends all the data to Broker.
* Events can be check results, a [downtime](https://docs.centreon.com/docs/alerts-notifications/downtimes), an [acknowledgment](https://docs.centreon.com/docs/alerts-notifications/acknowledge), a change in the configuration.
* **cbmod** is a type of [broker](#broker) and can be configured like any Broker using the **Configuration > Pollers > Broker configuration** page.

### Broker

* There are in fact 2 Brokers: 1 **master Broker** and 1 **RRD Broker**.
* Only central servers and remote servers contain Brokers.
* Engine sends data to the master Broker:
   * The master Broker writes the data in the [MariaDB/MySQL databases](#a-mariadbmysql-database).
   * The master Broker sends a copy of [metrics](https://docs.centreon.com/docs/monitoring/metrics) and [statuses](https://docs.centreon.com/docs/alerts-notifications/concepts) to the RRD Broker so that it can write them to the [RRD database](#a-rrd-databaserrd-files).
* The data is sent in [BBDO format](https://docs.centreon.com/docs/developer/developer-broker-bbdo/).
* Each Broker has inputs and outputs that you can configure. By default, Broker is installed with mostly IPv4 inputs and outputs (in fact, an IPv4 output to the RRD database and a Unified SQL output to the MariaDB/MySQL database). However, it is recommended to set up a BBDO client and server between Engine and the master Broker, as they are easier to configure.
* To configure a Broker, use the **Configuration > Pollers > Broker configuration** page.
* If you decide that your master Broker is going to [receive data in HTTPS](https://docs.centreon.com/docs/monitoring/monitoring-servers/advanced-configuration/#centreon-broker-flow-authentication), then you need to configure each Engine that talks to it in HTTPS too.

See also:

* [Centreon Broker in the Developer resources section](https://docs.centreon.com/docs/developer/centreon-broker).
* [Advanced configuration of Centreon Broker](https://docs.centreon.com/docs/monitoring/monitoring-servers/advanced-configuration/#advanced-configuration-of-centreon-broker).

### Gorgone

* **Gorgone** is present on the central server, on your remote servers and on your pollers.
* Gorgone allows the interface to talk to the Engine of the central server, and to talk to the Engines of your remote servers and pollers, synchronizing data between them.
* Configuration data is transferred from the central to the engines of the pollers and remote servers in ZMQ format.
* When you [deploy the configuration](https://docs.centreon.com/docs/monitoring/monitoring-servers/deploying-a-configuration), Gorgone takes the files that are generated and copies them to all the engines of the pollers and remote servers, and reloads these.

See also [Centreon Gorgone in the Developer resources section](https://docs.centreon.com/docs/developer/centreon-gorgone).

### A MariaDB/MySQL database

The MariaDB or MySQL database contains 2 databases:

   * **centreon** that contains the configuration (i.e. all the objects users have created: hosts, services, etc).
   * **centreon_storage** that contains all the real-time data received by Broker: performance data ([metrics](https://docs.centreon.com/docs/monitoring/metrics)), [statuses](https://docs.centreon.com/docs/alerts-notifications/concepts) and [states](https://docs.centreon.com/docs/alerts-notifications/concepts/#states) and the date and time of any change in them, acknowledgements, downtimes.

The MariaDB or MySQL database can be included in your central server, or [remote](https://docs.centreon.com/docs/installation/architectures/#architecture-with-remote-dbms).

### A RRD database/RRD files

The RRD files contain performance data (metrics) and statuses, and are used to generate graphs (on the following pages: **Monitoring > Resource status**, **Monitoring > Performance > Graphs**, **Administration > Platform status > Engine statistics**).
Metrics and statuses stored there are a copy of those stored in **centreon_storage**, used for performance reasons. If for some reason you have lost your graphs, you can [rebuild your RRD database](https://docs.centreon.com/docs/administration/backup/#graphs-rebuild) from the **centreon_storage** database.

### A web server

The web server (**httpd** process) serves the graphical interface to users. It sends events to the MariaDB/MySQL databases, and to Gorgone.

## Example: what happens when a host is created?

1. A user creates a host in the interface of the central server (using the **Configuration > Hosts > Hosts** page).
2. **httpd** sends the configuration of the host to the **centreon** database (inside MariaDB or MySQL).
3. The user [deploys the configuration](https://docs.centreon.com/docs/monitoring/monitoring-servers/deploying-a-configuration): Gorgone takes the files that are generated and copies them to all the engines of the pollers and remote servers, and reloads these.
