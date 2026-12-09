---
id: cloud-release-notes
title: Centreon Cloud release notes
description: "Release notes for Centreon Cloud, listing the new features, improvements, and bug fixes delivered in each release, grouped by date and by product area"
---

## December 14th, 2026

### Centreon IT Edition

**Configuration**

- The default freshness threshold of the Centreon Monitoring Agent (CMA) rises from 120 to 500 seconds to avoid needless re-checks. Custom values are kept on upgrade.

<details>
<summary>Bug fixes</summary>

- [Agent configuration] Errors during automatic host creation are now logged with their real cause instead of a log file permission error.
- [Anomaly Detection] Anomaly detection services added to a service group now show up when you edit the group, and they are no longer removed when you save it again.
- [API] Creating or updating a host, host template, service or service template through the API no longer fails with an error when its check command has macros saved without a description.
- [Configuration] Non-admin users can now remove any host from a host group; previously some removals were silently ignored despite a success message.
- [Configuration] The API now refuses to add a host template under license (IT-100) to a host or host template once the license host limit is reached.
- [Event Logs] System Logs and their CSV export are no longer empty for non-admin users, and show the engine logs of the pollers they can access.
- [Monitoring] Host and service status detail pages no longer fail to open when a contact or contact group is inherited more than once.
- [Resources Status] The listing's auto-refresh no longer continues in the background after you leave the page.
- [Web] Event Logs and the classic status views no longer rely on XSLT, which Google Chrome no longer supports, so they work in all supported browsers.

</details>

**Collect**

The improvements below have been released on the collect components since the previous Centreon Cloud update. They do not come with this platform update: update your pollers and your Centreon Monitoring Agents to the latest available version to benefit from them.

*Centreon Engine*

- Centreon Engine no longer crashes during a configuration deployment when hosts that have active downtimes are deleted.
- Centreon Engine now restarts automatically after a package update, so you no longer need to restart the service manually.

<details>
<summary>Bug fixes</summary>

- [Poller] Fixed an issue where each configuration export was restarting the centreon_vmware process.

</details>

### Centreon Pro Edition

**MAP**

- A new **Use Resource Name** option is available on all MAP resources (hosts, host groups, service groups, etc.). Labels now synchronize automatically when resources are renamed in the configuration.
- When labels are disabled, resource icons are automatically centered and enlarged to improve visibility.

<details>
<summary>Bug fixes</summary>

- [BAM] Exporting the configuration no longer fails when a business activity dependency references a disabled business activity.
- [BAM] Fixed an issue where the Business Activity listing did not immediately display the updated name after saving changes from the tree view.
- [BAM] The BA monitoring page and the KPI and boolean rule configuration pages work again in recent Google Chrome versions without XSLT support.
- [BAM] The critical threshold of Ratio Business Activities is no longer lost or reset to 0 when you edit them from the tree, and both thresholds are now kept and validated. Ratio Business Activities that already lost their critical threshold keep it at its current value until they are saved again.
- [Auto Discovery] Host discovery jobs that use a mapper on an array value with a selected index can be edited again.
- [MAP] Fixed an issue in Centreon Map where disabling the Display legend or Display thresholds options in the Line Chart widget properties had no effect on the graph display.
- [MAP] Fixed an issue in Centreon Map where aggregated statuses for host groups, service groups, and meta-services were not updated live until the map engine was restarted.
- [MAP] Fixed an issue where MAP views failed to reflect host or service changes and deletions after configuration export without restarting the MAP service.
- [MAP] Fixed downtime icons in Centreon MAP. When the improved status calculation was enabled, downtime icons on groups, hosts and services were sometimes wrong. They now appear when a downtime starts. They disappear when it ends or is cancelled.

</details>

## November 12th, 2026

### Centreon IT Edition

**Pollers**

This release brings container support to Centreon Cloud pollers, along with a simpler way to deploy them:

- Pollers can now be deployed in containers. In addition to the package-based installation on a virtual machine, you can run a poller as a container on your own infrastructure, which makes it faster to deploy, easier to scale and simpler to keep consistent across environments.
- A **Create new poller** button (Beta) is now available in the top banner, replacing the former **Copy install command** button. It opens a short form where you choose between a virtual machine and a container, and generates the single command line that installs the poller and registers it with your platform.
- In *Configuration > Pollers*, a copy icon in the **Actions** column of each enabled poller copies its full installation command to the clipboard. The same command also updates an existing poller, so you can retrieve it at any time to install or update that poller.

  > **Note:** this command does not work on pollers running Centreon 25.10 or older on AlmaLinux 8 or an equivalent OS. On these pollers, run `dnf update` instead. See the [documentation](/cloud/installation/poller-update-upgrade).

**Centreon Monitoring Agent (CMA)**

- The default freshness threshold of Centreon Monitoring Agent checks rises from 120 to 500 seconds, which avoids needless re-checks. Custom values you have already set are kept.

**Interface**

The look and feel of the interface has been refreshed this cycle:

- The top banner has been redesigned. Host, service and poller counters are now displayed as status tiles that are easier to read at a glance, and a breadcrumb shows where you are in the interface.
- Interface colors have been refreshed, with a new primary blue, softer table and section headers, and more readable status chips in both light and dark modes.

**Open Tickets**

- A new provider is available for Matrix42, so you can open tickets in Matrix42 directly from Centreon.

<details>
<summary>**Bug fixes**</summary>

- [Administration] API tokens now display correctly after the user who created them is deleted.
- [Agent configuration] Deleting a host no longer stops the poller from collecting data from the other hosts using poller-initiated connections.
- [Agent configuration] Hosts are now created as expected when **Create hosts automatically** is enabled in an agent configuration.
- [Agent configuration] Fixed an error that prevented the Centreon Monitoring Agent installation command from being generated on platforms updated to 26.07.
- [API] API requests containing invalid non-integer values for the page or limit parameters (e.g., ?page=abc) now correctly return an HTTP 400 Bad Request instead of an uncaught HTTP 500 error.
- [API] Listing services with the configuration API no longer fails with an error when some of them are deployed by host group.
- [Configuration] Applying a mass change to host templates now correctly removes the services from the old templates instead of only adding the new ones.
- [Configuration] Changes made in a host's Relations tab are now recorded in the logs like other configuration changes.
- [Configuration] Exporting the configuration of pollers with many services is now faster, especially when services use many templates.
- [Configuration] Exporting the configuration no longer hangs at 0% when a resource macro linked to a poller has an empty value.
- [Custom Views] The Host Monitoring widget's CSV export now includes each host's last comment instead of always showing "-".
- [Dashboards] Acknowledgment and downtime modals in resource table widgets now use the configured monitoring defaults.
- [Dashboards] Playlists now play dashboards in the order defined in the playlist, instead of falling back to alphabetical order.
- [Dashboards] The quick access menu now lists all dashboards, not only search results.
- [Dashboards] The resource table widget now requires an Open Ticket rule when ticket management is enabled.
- [Downtimes] Multiple recurring downtimes on the same service template via a service group now all apply.
- [Downtimes] Recurrent downtimes now apply in their creator's timezone, like simple downtimes, and the form shows which timezone is used.
- [Logs] Filtering by the "Command" type in Administration > Logs now returns command changes, including previously recorded ones.
- [Monitoring] Host group and service group listings no longer time out on large platforms.
- [Open Tickets] Category and group lists now load correctly with the GLPI provider on GLPI 9.5 and later.
- [Open Tickets] The widget loads faster and no longer overloads the database server on large platforms.
- [Performance Graphs] Metaservice graphs now display the metaservice name as their title, so they are easier to identify on the page.
- [Web] Fixed an issue where exporting the configuration caused pollers running Centreon Broker versions prior to 25.10.3 to lose connection to the Central server.

</details>

**Collect**

The improvements below have been released on the collect components since the previous Centreon Cloud update. They do not come with this platform update: update your pollers and your Centreon Monitoring Agents to the latest available version to benefit from them.

*Centreon Engine*

- Centreon Engine no longer hangs, grows in memory or makes services flap because of passive service freshness checks, an issue mostly seen on services monitored by the Centreon Monitoring Agent.

<details>
<summary>**Bug fixes**</summary>

- [CMA] Removed an irrelevant error message logged by native checks.

</details>

### Centreon Pro Edition

**Service Mapping**

- The Business Activities counter in the top banner now uses the same tile design as the host and service counters, in line with the redesigned top banner.

**MAP**

- Centreon MAP now uses the same icons as the rest of the Centreon interface, following the icon refresh delivered in the previous release.
- The icon of a standard map or a geographic view can now be changed, or reset to the default one.

<details>
<summary>**Bug fixes**</summary>

- [BAM] Creating a child Business Activity with the Ratio calculation method from the Business Activity tree no longer fails with a threshold validation error.
- [BAM] In simulation mode, a Ratio business activity no longer appears in downtime, or propagates it to its parent, when no KPI is in downtime.
- [BAM] The event handler command now stays visible in the Business Activity configuration form after saving and reopening it.
- [MAP] Fixed an issue in Centreon MAP where duplicating a multi-selection of different object types caused the map to break upon saving.
- [MAP] Fixed an issue in Centreon MAP where hovering over a host inside a host group resource caused an error and failed to display host information when the host was not directly added to the map.
- [MAP] Fixed an issue in Centreon MAP where switching a Gauge or Metric Link widget's resource type from metaservice to service caused a "can't load module" error.
- [MAP] Fixed an issue in Centreon Map where business activities hosted on an additional poller did not display their real-time status and output on maps.
- [MAP] Fixed an issue where error messages were displayed when an authentication token expired.
- [MAP] Fixed an issue where the Geoview widget was not displaying resources when viewed through a public playlist.
- [MAP] Fixed an issue where updating a container's image failed to save and reverted to the default image.
- [MAP] Fixed a truncated label.
- [MAP] Fixed an issue where performance graphs failed to load in service popups and graph widgets.

</details>

## September 8th, 2026

### Centreon IT Edition

**Configuration**
 
- Host forms now include relationship fields to define dependencies between resources and reduce alert fatigue.
- Freshness control for CMA checks (check freshness and threshold) can now be configured directly from host, service, host template, and service template forms.
 
**Resource Status**
 
- The CSV export from **Resource Status** now includes host and service IDs, making it easier to correlate exported data with the API and other external tools.
 
**Centreon Dashboards**
 
- The Resource table widget now supports **Notes** and **Action** columns, surfacing operational context directly inside dashboards.
 
**Interface**
 
- Resources across the interface now use new, consistent icons for easier identification.
- The user menu in the top counter now shows a circular avatar with the user's initials.

 
<details>
<summary>**Bug fixes**</summary>
 
- [API] Internal API calls now follow the configured base URL scheme, fixing failures when Centreon runs behind a TLS-terminating proxy.
- [Autodiscovery] Fixed an error preventing service discovery rules from being enabled or disabled from the list.
- [Autodiscovery] Fixed discovery jobs failing after activating Vault when existing job credentials had not yet been migrated.
- [CMA] Filtering agent configurations by name or poller now returns the matching results instead of a blank page or wrong entries.
- [Configuration] Editing a host or host template no longer triggers a 404 error when loading the check command default values.
- [Configuration] The severity "Level" field now enforces the valid 1–127 range instead of showing a blank page.
- [Configuration] Fixed an issue where mass change allowed moving a service to a host that already had a service with the same name.
- [Dashboard] Fixed an issue where host and service severity levels appeared as duplicates in dashboard Resource table widgets.
- [Dashboards] Interacting with a widget (pagination, page size, display view, map navigation) no longer switches the dashboard to edit mode.
- [Monitoring] Clicking a resource in Custom Views or legacy pages now opens its details panel instead of showing an error.
- [Open Tickets] Fixed an "Insufficient privileges" error that occurred when a user without access to notification rules tried to open a ticket from a Custom View.
- [Open Tickets] ACL-restricted accounts can now view logs again, which previously failed with an SQL error.
- [Performance Graphs] Curve thickness set in the curve settings now applies to the on-screen graph, matching the PNG export.
- [Poller] Fixed newly added pollers not starting or supervising any resource, caused by a failed plugin installation step during configuration export.
- [Poller] Fixed poller configuration generation failing with an "Unknown database centreon_storage" error on platforms where the database is not named `centreon`/`centreon_storage` — always the case on Centreon Cloud — a regression introduced in 26.07.
- [Pollers] Fixed the Pollers menu "Database updates are not active" indicator staying red after an upgrade to 26.07, which was caused by stale legacy poller rows left in the real-time database.
- [Resource Access Management] Fixed an issue in Centreon Cloud where filtering by host name while creating an ACL resource access rule returned a 500 error.
- [Resource Status] Selected resources are now deselected after a check action.
 
</details>
 
### Centreon Pro Edition
 
**BAM**
 
The Business Activity configuration experience keeps expanding this cycle, with a new simulation mode and finer control over how Business Activities are organized and displayed.
 
- Business Activities now support a simulation mode, so you can preview how your changes will affect results before saving them - making it easier to catch mistakes and fine-tune configurations with confidence.
- Custom icons can now be defined for Business Activities, making nodes and indicators easier to identify in the Business Activity tree.
- The Business Activity configuration listing now includes a "Show only top level" filter.
- The impact-weight selector now shows each word's percentage (e.g. Major (50%)) directly in the dropdown.
 
**MAP**
 
- Resources on maps now support a flapping state icon, aligning them with flapping indicators shown elsewhere in the interface.
 
 
<details>
<summary>**Bug fixes**</summary>
 
- [BAM] Fixed incorrect impact percentages displayed for word-type indicators in the BAM real-time monitoring view.
- [BAM] Obsolete "Notifications" section has been removed from Business Activity configuration.
- [Configuration] Fixed missing access-rights checks on Business Activity API actions.
- [MAP] Improved the performance of map-engine during startup on platforms with a large number of host groups, service groups, or BA groups.
- [MAP] Fixed a foreign key constraint error that prevented saving a map after replicating and deleting multiple containers.
- [BAM] Fixed an issue with KPIs under downtime being counted for a Business Activity's status after editing the BA's KPI list.
- [MAP] Fixed two MAP server errors (HTTP 500) affecting the import and save of standard-map views.
- [MAP] Fixed an issue in the MAP viewer where clicking on a container's pop-up title redirected to an incorrect URL, resulting in errors.
- [MAP] Fixed an issue where the MAP widget in dashboards and custom views could intermittently display the MAP homepage instead of the selected map, caused by a rare condition in the view loading order.
- [MAP] Removed the line height option that caused the label to break and exposed raw HTML tags in the resource name.
- [MAP] MAP server JWTs are now invalidated when the originating Centreon Web session ends, preventing stale or cross-user authorization on map-engine after logout.
- [MAP] Fixed an issue in the MAP editor where custom border or text colors applied to an object were incorrectly carried over as defaults to newly created objects, instead of each new object starting with default color values.
- [MAP] Fixed an issue in MAP where changing a resource (e.g., host) in the editor did not update the icon data, causing the editor and viewer to retain the previously selected resource's information instead of reflecting the new selection.
- [MAP] Fixed a pie chart widget's inner radius being ignored when set to 0%, and capped the maximum value at 95% to prevent the chart from becoming invisible.
- [MAP] Fixed map-engine failing to start when a poller identifier (UID) exceeds the 32-bit integer range.
- [MAP] Restored map-engine listening on port 9443 by default when TLS is enabled.
- [MAP] Improved outline visibility for resources and shapes in the map editor, complementing the earlier fix for link outlines.
- [MAP] Fixed a memory leak causing browser slowdowns when dashboard playlists containing MAP widgets rotate over an extended period.
 
</details>


## August 11th, 2026

### Centreon IT Edition

**Resource Status**

- Performance has been drastically improved on many search use cases. The default **Unhandled alerts** filter, free-text search, searching on several tags at once, and sorting or filtering by severity level are all significantly faster, for administrators as well as for users restricted by access groups.

**Centreon Dashboards**

- Status Grid widget: a new filter based on the state of the resources (unhandled, acknowledged, in downtime, flapping) is now available for the condensed view, allowing a more precise selection of what is displayed — for example excluding problems that have already been acknowledged by a user. This filter was already available for the standard view.

**Configuration**

- The VMware additional configuration no longer restarts the `centreon_vmware` process on every configuration deployment. The process is now restarted only when its own configuration has actually changed, which removes collection interruptions previously triggered by unrelated configuration changes.


**Centreon Collect**

The improvements below have been released on the collect components since the previous Centreon Cloud update. They do not come with this platform update: update your pollers and your **Centreon Monitoring Agents** to the latest available version to benefit from them.

- Check timeperiods are now honored on resources monitored by the Centreon Monitoring Agent. The **check period** configured on the host or the service is respected with the same semantics as checks scheduled by the Centreon Engine: no check is executed outside the valid window, no performance data is collected and no status update is produced, and the next check is rescheduled on the next valid window. Freshness calculation excludes the inactive window, forced checks still run regardless of the timeperiod, and the timezone used is the one of the host where the agent is installed. This behavior is available on both Linux and Windows agents.
- The Linux installation script of the agent now prepares the plugin cache directory required by several native checks, so that modes such as CPU, disk I/O, processes, traffic or packet errors work as expected right after installation.

### Centreon Pro Edition

**Service Mapping**

The Business Activity configuration experience has been thoroughly reworked around an interactive tree, and refined based on the first feedback collected:

- Business Activities can now be configured directly through an interactive dependency tree. The whole hierarchy — the top-level activity, its child activities and all their KPIs — is displayed and edited on a single page, and saved in one single action, with a clear distinction between blocking errors and warnings.
- Two new actions allow you to expand or collapse the entire tree at once, making it much faster to grasp the overall structure or to reach a specific node.
- The tree is now rendered with straight, orthogonal links instead of curves. The layout is far more compact and requires much less zooming and panning to navigate large activities.
- The configuration workflow has been smoothed out: the side panel is now closed by default when opening a Business Activity, so that the tree structure is immediately visible, and a Business Activity created from the tree is attached to its parent right away, without having to open and save its panel.
- The tooltips describing the **Impact** and **Ratio** threshold calculation methods have been corrected and clarified.

**MAP**

- Hover pop-ups in the Viewer are now positioned reliably next to the cursor. They no longer appear far above it at the bottom of the view, no longer overlap the cursor or get clipped by the edges of the container, and they follow the map when it is panned or zoomed. Firefox behavior, in particular, has been fixed.
- Metric Link widget: metaservices can now be used as a data source. By combining one metaservice aggregating inbound metrics with another one aggregating outbound metrics, you can represent the cumulative traffic of a bidirectional network link and anticipate its saturation.


## June 22nd, 2026

### Centreon IT Edition

**REST API**

This release delivers a significant expansion of the Centreon REST API, enabling broader automation and integration capabilities across the platform.
* A new endpoint is now available to retrieve Services (GET).
* New endpoints have been introduced for retrieving and deleting Media resources (GET, DELETE).
* A new endpoint allows retrieving Host configurations (GET).
* New endpoints are available for Host Templates (GET) and Service Templates (GET).
* Service Categories can now be retrieved and updated via API (GET, UPDATE).
* Service Groups can now be retrieved and updated via API (GET, UPDATE).
* Missing filter parameters have been added to the GET Maps API specification.

**Authentication**

* A new token type has been introduced: poller tokens. Dedicated tokens and agent configurations are now automatically created when deploying or upgrading a platform.
* The accepted list of special characters has been improved for better compatibility.

**Configuration**

* Macros can now reference other macros (recursive macros), enabling more flexible and dynamic configurations.
* BBDO state synchronization reliability has been improved: the default periodic reload is now disabled, while a manual sync API remains available.
* The commands configuration page has been reworked for improved usability.

**Collect**

Several important improvements have been made to Centreon Broker to enhance performance, security, and protocol support:
* The broker event queue capacity has been expanded to enhance overall performance.
* The fixed-size BBDO message queue has been replaced with a dynamic scaling queue, preventing message loss while maintaining strict memory usage limits.

**Centreon Monitoring Agent (CMA)**

* The CMA installer now handles upgrades of existing instances, ensuring seamless version transitions.
A new feature allows retrieving a public CA certificate using its fingerprint and establishing a TLS connection from it.
* A dedicated window now allows you to automatically generate the correct CMA installation command for your target host. Simply copy the command and run it on the host.
### Centreon Pro Edition

**Service Mapping**

A new streamlined and guided mode has been introduced for creating Business Activities, simplifying the setup process step by step.

**MAP**

The logo used as the MAP default image has been modernized to align with the current product branding.
The Viewer now features a modernized resource display and updated status indicators, improving readability and consistency with Centreon's design standards.
Host group tooltips in the Viewer now explicitly display each host's status alongside its most degraded service state, providing clearer incident visibility at a glance.

## April 8th, 2026

### Centreon IT Edition

**Centreon Monitoring Agent (CMA)**

This release focuses on streamlining the deployment lifecycle of the Centreon Monitoring Agent, from installation to automated host provisioning:

* Automated Host Creation: To accelerate large-scale deployments, hosts can now be automatically created in the Centreon configuration upon agent registration. This behavior can be enabled via a new option in the Agent configuration menu.
* Simplified Deployment: New helper scripts for both Linux and Windows are now available to simplify the download, installation, and initial registration of the agent.
* Enhanced Native Checks: The **File** native check has been improved and can now trigger alerts when a result set is empty, providing better visibility into missing critical files.
* Certificate Management: The Centreon Engine is now capable of automatically generating and renewing CMA certificates, reducing manual administrative overhead and ensuring continuous secure communication.
* Threshold Compatibility: A dedicated script is now provided to help administrators adapt threshold formats specifically for CMA native checks.
* Certificate Authority: New columns dedicated to CA certificates have been integrated into the instances database to support enhanced security tracking.

**Centreon Dashboards**

* Resource Table Widget: To offer better control over incident management workflows, new options allow users to enable or disable the ticket creation action directly from the widget (available for both hosts and services).

**Configuration & Poller Wizard**

* Global Macros: In an effort to clarify configuration terminology, **Resource macros** have been renamed **Global macros** throughout the interface.
* Poller Setup: When creating a new poller, the system now automatically generates the dedicated token and agent configuration, ensuring a "ready-to-monitor" state immediately.
* Poller Commands: The poller wizard has been updated to use systemctl instead of the legacy service command for Engine and Broker management, aligning with modern OS standards.
* Broker Enhancements: A new Broker output has been added to handle script execution, and a mechanism has been implemented to delay write retries in specific scenarios where the system call does not return a boolean.

**Centreon Customer Identity and Access Management**

* Improved invitation management: A new page is available to have visibility over invitation status.

## February 17th, 2026

### Centreon IT Edition

**Centreon Monitoring Agent (CMA)**

This release brings significant enhancements to the Centreon Monitoring Agent, focusing on automation, security, and broader check capabilities:
* A new generic native check for custom scripts has been added.
* For Windows environments, service checks now include filters for startup type and delayed services.
* Deploying a CMA-related Monitoring Connector now automatically activates freshness by default and creates the required links to the commands connector. Freshness is also activated by default on all CMA-related services, hosts, and templates.
* The CMA Token is now mandatory even when using "No TLS" mode. Additionally, the agent configuration now supports .cert formats, allows any certificate path, and includes a listening port parameter for agent-initiated connections.

**Data Visualization**

* Charts in Performance Graphs are now limited to 20 metrics to keep them readable.
* The Resource Table widget in Centreon Dashboards now includes a direct link to ticket details in the incident management system, helping connect monitoring and incident response.

**Configuration**

* We have improved the handling of password fields in additional configuration menus to enhance security and usability.

### Centreon Pro Edition

**MAP**

* Geoviews: The geographic view interface now includes new actions, allowing users to duplicate or delete views, copy their URL, and save the map position directly.
* Editor: For better visual impact and clarity, geometric resources can now be enlarged up to a maximum size of 84x84 pixels and other shapes reduced to a minimum of 20x20 pixels.

## January 8th, 2026

### Centreon IT Edition

**Centreon Monitoring Agent**

This release brings significant improvements to the Centreon Monitoring Agent (CMA) to align its behavior with standard monitoring logic and to offer more flexibility in deployment:

* CMA now supports the **retry_interval** and **max_attempts** parameters, allowing for more granular control over alerting. Additionally, freshness checks are now fully supported, ensuring data consistency even in case of communication silence.
* The Windows installer has been enhanced to support multiple CMA instances on a single host, catering to complex infrastructure requirements.
* To simplify the configuration process, the “CA common name” field is now only displayed when **Insecure TLS** mode is selected.

**Centreon Dashboards**

* A new filtering layer has been added to the **Status Grid** widget. You can now filter resources based on their specific state: unhandled, acknowledged, in downtime, or flapping. This allows for a much more focused view of critical events.

**Configuration**

* When using the **Deploy Service** action on a host, the **Pollers** list will now correctly display the **Conf Changed** status, ensuring administrators know exactly when a configuration update is required.

### Centreon Pro Edition

**Business Activities**

* We have improved the readability of Business Activity diagrams. Label width has been increased to accommodate longer names, and an ellipsis is displayed to gracefully handle very long strings.

**MAP**

* Enhancements have been made to geographic views. It is now possible to define specific geo-coordinates directly for maps and display them accurately within your geographic views, bridging the gap between logical topology and physical location.


## November 6th, 2025

### Centreon IT Edition

**Centreon Dashboards**

It is now easier to keep your dashboards up to date, as regular expressions are supported in the dataset configuration section of the **Resource Table**, **Group Monitoring** and **Status Grid** widgets.

**User interface**

A few adjustments have been made to the Centreon Monitoring Agent configuration interface. 

**Collect**

**Note:** Updating your poller (as described [here](https://docs.centreon.com/docs/installation/poller-update-upgrade)) and the Centreon Monitoring Agent will unlock the following features.

Thanks to the new version of the Centreon Monitoring Agent, you will be able to use autosigned certificates as CMA now allows insecure TLS connection mode. Security has still be reenforced by making usage of Centreon authentication tokens mandatory.

On top of that, new native Files check for Windows have been implemented, and it is now possible to trigger on-demand forced check performed by CMA.

### Centreon Pro Edition

**MAP**

* This release introduces image folders in Resource Access Management: folder-level access control is now available for images in MAP. Administrators can organize images into folders and manage access permissions in one place.
* It is now possible to use the MAP API. As for the Centreon web API, use an authentication token to get started and begin automating your MAP usage.
* Besides, you can now customize geographic view tiles in the dashboard homepage by adding a custom image to the tile.

## September 25th, 2025

### Centreon IT Edition

**Centreon Monitoring Agent**

The Centreon Monitoring Agent is now generally available and fully supported by our teams.
As such, we have implemented the following features and enhancements:

- Authenticated communication thanks to token management.
- Dedicated whitelist for CMA commands. Only whitelisted commands can be executed by the CMA agent.
- Native **Files** and **Task scheduler** check for Windows & Linux.
- Central poller configuration: you can now use the central poller to collect data from your agents.
- The agent configuration now requires a valid authentication token for TLS connection.
- To avoid disrupting configurations already in place at the time of the update, a default token has been generated and applied to existing configurations and hosts.
  * This token must be copied (from the **Administration > Authentication tokens** page) and applied to the agent configuration, on the host.
- An issue has also been fixed regarding host mapping in **Poller-initiated connection** mode, and may need a check if you are using the same IP addresses for multiple hosts:
  * In **Agent configuration**, please ensure each host is correctly mapped in the **Select host** field, which must display the host's name
  * Deploy the configuration and restart Engine, as well as the agent on the host.

**Metaservices**

It is now possible to use Centreon metaservices. 
A metaservice is a virtual service providing the aggregation of metrics from different services via a mathematical operation. 
Metaservices are managed in the same way as a service, i.e. they have thresholds, a notification process, they generate a performance graph, etc.


**Miscellaneous**

Centreon uses service accounts for technical purposes. Those are now correctly hidden in all user interfaces, and only real users are listed.

Flapping detection is now enabled, as well as the possibility to disable service checks when a host is down.

Two new options have been added to the script which handles poller installation and update:
- the **--reset** option allows you to reinstall the poller from scratch.
- the **--private-repo** option allows you to specify a repository from where Centreon packages are fetched in case you cannot use the default ones.

## July 29th, 2025

### Centreon IT Edition

**Centreon Monitoring Agent**

As the Centreon Monitoring Agent (CMA) is about to be generally available, enhancements in its configuration are now available for our Centreon Cloud customers.

As a reminder, CMA collects metrics and computes statuses on the servers it monitors, and sends them to Centreon.
Centreon plugins as well as Nagios-compatible plugins can be used with this agent.
More information about configuration is available in our [official documentation](https://docs.centreon.com/cloud/cma/).

This version adds the following enhancements to agent communication configuration:
- A "no TLS" option was added for troubleshooting purposes (valid for a time-limited period).
- It is now possible to store certificates in sub-directories.

> With the changes introduced in communication schemes, if you are planning on using CMA,
> it is important to update your poller to at least version 24.10.8 of the Centreon Collect package.

**Centreon Dashboards**

The **Metrics graph** widget has been enhanced to add the name of the service and/or host when needed in order to more clearly identify metrics that have the same name.

**Resource status**

It is now possible to export the current data as filtered by Resource status in CSV format.

**Host group configuration**

The configuration page for host groups has been improved to provide a better experience with listing, adding, editing etc.

### Centreon Pro Edition

**MAP**

The MAP widget is now operational when displayed in Dashboard public playlists.
An option to "Display icons" was added to map containers and resources. If checked, custom and state icons are displayed on the shape.

**Business Activities**

A new Dashboard widget was added: **Business Activity status timeline**. It displays the distribution of current statuses on a BA, as a chronological timeline for a given time period.
In addition, a new, modern version of the BA monitoring page is now available. It includes the BA tree and the BA timeline, and lists BA KPIs.

## June 12th, 2025

### Centreon IT Edition

**Centreon Monitoring Agent Beta**

The Beta version of the Centreon Monitoring Agent is now available for our Centreon Cloud customers.
The Centreon Monitoring Agent (CMA) collects metrics and computes statuses on the servers it monitors, and sends them to Centreon. 
Centreon plugins as well as Nagios-compatible plugins can be used with this agent.
More information about configuration is available in our [official documentation](https://docs.centreon.com/cloud/cma/) and in a dedicated [TheWatch group](https://thewatch.centreon.com/groups/opentelemetry-agent-beta-program-61).

**Centreon Dashboards**

No big new features for Centreon Dashboards this time, but still some improvements have been made.
The readability of the Business Activities Diagram widget has been improved by adding the host's name to service KPIs and by increasing the number of characters displayed. 
Designing dashboards has been made easier: you can now resize the widgets in all directions, and reduce unused spacing between widgets.

**Resource status**

Performance for the Resource Status page has been improved by optimizing filtering requests.

### Centreon Business Edition

**MAP**

We have enhanced access control on maps: you can now assign privileges (owner, editor, viewer or none) to geographic views.
Note that for now, it is only possible to select ACL groups derived either from roles (Administrator, Editor, Viewer) or from Resource Access Management rules. A section based on user groups will follow.
The widget that displays the output of a check has also been improved by adding more macros that the editor can display.

## March 18th, 2025

### Centreon IT Edition

**Open Ticket**

Centreon Open Tickets, our module to create tickets into an ITSM platform directly from Centreon is now available.
Once a provider is configured, the module allows for an operator to create tickets for hosts and services in a non-OK status, using the Resource table widget in dashboards.

**Event Handler**

Event handlers are optional system commands (scripts or executables) that are run whenever a resource status change occurs. 
Define your event handler command in the Centreon interface and authorize it on your poller using whitelists.

**Centreon Dashboards**

As usual, we continue to make improvements to our dashboard feature. 
You can now mark a dashboard as favorite for immediate access.
It is also possible to expand widgets to get a better visibility on specific data.
The home page has also been improved with dashboard thumbnails which allows to identify dashboards easily.


### Centreon Business Edition

**Centreon MAP**

This version brings significant performance enhancements.
Other minor improvements have been made: improvements to the design of tooltips, a link to the Resource Status page, the ability to combine tile background color with weather icons to represent the status of a resource, the possibility to open the links in URL widgets to a new tab and the display of the resource's parent name in Gauge widgets.


## December 17th, 2024

This release contains numerous bug and vulnerability fixes but also the following improvements:

### Centreon IT Edition

**Data Collection**

- Thanks to the Additional Connector Configurations feature, you can now define the credentials to access a monitored resource through the Centreon interface rather than having to connect to your pollers manually.

  > Warning: If you were using the following monitoring connectors, you must now declare all of their configurations using [the **Configuration \> Additional connector configurations** page](/pp/integrations/plugin-packs/getting-started/how-to-guides/additional-connector-configuration) before deploying the configuration of the corresponding poller:
  > * [VMware ESX](https://docs.centreon.com/pp/integrations/plugin-packs/procedures/virtualization-vmware2-esx/)
  > * [VMware vCenter](https://docs.centreon.com/pp/integrations/plugin-packs/procedures/virtualization-vmware2-vcenter-generic/)
  > * [VMware VM](https://docs.centreon.com/pp/integrations/plugin-packs/procedures/virtualization-vmware2-vm/)
  > * [VMware vCenter v4](https://docs.centreon.com/fr/pp/integrations/plugin-packs/procedures/virtualization-vmware2-vcenter-4/)
  > * [VMware vCenter v5](https://docs.centreon.com/fr/pp/integrations/plugin-packs/procedures/virtualization-vmware2-vcenter-5/)
  > * [VMware vCenter v6](https://docs.centreon.com/pp/integrations/plugin-packs/procedures/virtualization-vmware2-vcenter-6/)
- It is also now possible to duplicate and then customize commands coming from official Centreon Monitoring Connectors.


## October 10th, 2024

### Centreon IT Edition

**Notifications**

It is now possible to configure a time period for a notification. When you do so, notifications will be issued only in the time range corresponding to the defined time period.
Please note that time period exceptions are not taken into account yet.

**Centreon Dashboards**

A new widget named "Clock / Timer" is available, allowing you to contextualize your dashboards by adding a time reference in it (either time and date of a specific timezone or a timer).
Status Grid widget tiles have also been improved by displaying resource icons and information about the state of the resource (acknowledged or in downtime).

**APIs**

The creation of a resource is now synchronous with the computation of its associated access rights, which improves automatic resource creation using the API.


### Centreon Business Edition

**MAP**

It is now possible to use different common fonts in your maps. As a note, "roboto" will now be the default font. 
You are now also able to display the host's name in a service object.

**Service Mapping**

We have also improved the integration of Business Edition features in "Centreon Dashboard" by adding the possibility to display Business Activities in the Status Grid widget.

## August 22, 2024

### Centreon IT Edition

**Security**

As we keep improving the security of our software, the SNMP community is now considered as a password. As such, it is now obfuscated in host and host template forms. There is no way to copy or read the SNMP community from the configuration form. Users can still edit the SNMP community. Please note that exporting the monitoring configuration is required to enforce changes.

**Open Access to Centreon APIs**

It is now possible to interact with Centreon through APIs and therefore integrate Centreon with any monitoring or data processing tool you may use, automate monitoring configuration updates and any other use case you may have in mind. Access to APIs is granted thanks to tokens linked to users (the user's access rights apply).
[The API documentation is available here](https://docs-api.centreon.com/api/centreon-web/cloud/).

**Centreon Dashboards**

It is now possible to declare dashboard playlists as public. A URL is generated, giving access to the dashboard playlist without authentication. This feature is ideal to display dashboards on big screens.
Note that this feature was implemented in a completely secure way. No confidential information is carried by the URL, and it is not possible to have access to any other information or data than the one displayed.
Note: The MAP widget is not supported yet on public playlists.

This version of Centreon Dashboards comes with many other improvements.
The Graph widget allows for much more configuration (automatic curve color adjustment for metrics of the same kind, bar chart and stacked bar chart presentations, 3 different designs for curves, and many others).
Widgets are also now more compact, allowing you to display more of them on a single dashboard.
And finally, data freshness is now displayed, and users can reload data at widget level.

**Miscellaneous improvements**

The Resource Status filter window has been improved by adding 'resource type' and 'host name' filters.

### Centreon Business Edition

**MAP**

The Geoview window has been redesigned.
In standard maps, it is now possible to hide container labels and to use the status as background color for resources in weather style.

## June 26, 2024

### Centreon IT Edition

**Resource Access Management**

Resource Access Management allows administrators to assign specific access permissions to each user or user group. This enables control over which users can access particular monitored resources. An intuitive interface helps manage these permissions, while audit logs provide a record of access activities. This feature supports organizations in maintaining security and efficiency by allowing tailored access control.

**Centreon Dashboards**

Centreon Dashboards is now Generally Available!
In addition to our stabilization work through the beta, we have added several features like dashboard duplication, or a new mechanism to prevent exiting edition mode with unsaved changes.
We have also improved the look and feel of existing widgets, in particular graph legends and tooltips, and enriched our widget library with two new widgets: Status Chart and Business Activity Diagram.

**Stream Connectors**

It is now possible to forward data collected by Centreon to third-party systems using our Stream Connector library. Please contact your Customer Success Manager if you need to set up such an integration.

**Pollers**

You can now choose amongst all operating systems supported by Centreon to install your poller. This includes Alma, RHEL, and Oracle Linux version 8 and 9, and Debian version 11 and 12 (from poller version 24.04).


## April 11, 2024

### Centreon IT Edition

**Custom check command definition**

You now have the ability to define your own check commands, allowing for customized monitoring configurations.
To maintain system integrity, this feature is secured by a whitelist mechanism, ensuring only authorized commands are executed.
As an important note, whether or not you plan to use this feature, it may introduce a security vulnerability if you do not update your poller by following [this procedure](https://docs.centreon.com/docs/installation/poller-update-upgrade).

**Dashboards Beta**

As usual, lots of improvements to the dashboard feature with this release:
- Navigation in dashboards has been enhanced with a new search feature, a listing presentation and a better responsiveness.
- Existing widgets have been improved, based on feedback from beta testers. It is now more intuitive to select metrics or to select the widget you need.
- A new widget named “Resource Table” is available, allowing you to visualize the status of a set of selected resources.
- It is now possible to create dashboards playlists. Selected dashboards will be displayed sequentially without any interaction allowing to broadcast them on TV set on public spaces.

**Important note**: this is the last time Centreon Dashboards is delivered as a beta version. In the next version, Centreon Dashboards will be generally available.

**Miscellaneous improvements**

- You can now display any page in Centreon, and in particular dashboards, in full screen mode.
- It is now possible to use semicolons in command macros (and in particular in passwords).


## February 26, 2024

### Centreon IT Edition

**More configuration options for hosts and services**

When configuring your hosts and services, you can now configure the interval between checks, both when the resource is OK and when validating a non-OK state. You can also configure the number of checks needed to validate a non-OK state before triggering an alert.
Finally, you can also assign your resources with specific icons to improve the readability of the interface. 

**Dashboards Beta**

We keep improving our new proposition for creating and sharing intuitive dashboards effortlessly! With this release you can benefit from multiple improvements (with the selection of resources, with the look and feel of graphs...), from a new widget named "Status grid", and from bug fixes.


## December 5, 2023

### Centreon IT Edition

**New notification configuration system**

You can now configure notifications on a per user and per resource basis.
Associate users with resources and the statuses for which users will be notified, define a notification format, and tailor notifications according to your users' scope of monitoring. Only email notifications are available now (more to come).

**Resources Status**

   - In addition to the current view (**All** view), you can now access to two new views to see only the services (**By Services** view), as well as a view to see the hosts and all their attached services (**By Hosts** view).
   - We have also completely redesigned filters, making it easier to select resources.

**Dashboards Beta**

With Dashboards, you can effortlessly create and share intuitive dashboards for real-time monitoring of metrics, host/service statuses, and much more. Join our [Dashboards Beta group](https://thewatch.centreon.com/groups/centreon-dashboards-beta-59) on our community platform The Watch!

**HTTPS connection between SaaS platform and poller**:

Communication between the SaaS platform and the pollers is now done using HTTPS instead of going through Centreon's VPN.

### Centreon Business Edition

**Centreon BAM**

The output message for business activities has been modified to give more understandable information about the reason for the BA's status. This will particularly affect the clarity of the notifications.

**Centreon MAP**

- [Editor] Improved the layout of the output widget edition window.
- [Editor] You can now add Centreon resources to a map by searching their names.
- [Server] Made link anchors consistent between viewer and editor.
- [Server] You can now save maps that contain elements not associated with a Centreon resource.
- [UI] You can now use the MAP module in French.
- [UI] You can now use a button to save zoom and position in editor and viewer.
- [UI] You can now hide the label of a resource.
- [UI] Made the labels in the metric link window more explicit by replacing "metric 1" and "metric 2" by "metric in" and "metric out".
- [UX] You can now duplicate maps.
- [Viewer] Made resource status unique for hosts (include host status in inherited status computation).
- [Viewer] You can now define a label for a URL shape.

