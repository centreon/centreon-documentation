---
id: generic-actions
title: Generic actions
description: "How to add, duplicate, mass change, enable, disable, and delete configuration objects such as hosts and services in the Centreon Configuration menu"
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


In the **Configuration** menu it is possible to perform certain “generic” actions on the various objects.

## Adding objects

To create a new object, click the **Add** button next to the **More actions** menu/above the list of objects.

![image](../assets/configuration/common/add.png)

## Duplicating objects

Duplicate an object to re-use its properties for the creation of a new
object. Example: You need to monitor 10 identical web servers:

1. Add the first web server with all the necessary properties.
2. Duplicate this host 9 times.
3. All you have to do now is to change the host names and the IP addresses of each duplication to adapt them to the 9 other web servers to be monitored.

Thanks to this method, it is no longer necessary to create each host individually.

To duplicate an object:

<Tabs groupId="sync" queryString>
<TabItem value="Method 1" label="Method 1">

For example, to duplicate a Business Activity:

1. Select the Business Activity that you want to duplicate by checking the associated box.
2. Click on the duplicate icon: ![image](../assets/configuration/common/duplicate_new.png#thumbnail1)
3. Enter the number of extra copies you want to obtain:

    ![image](../assets/configuration/common/duplicate_objects_new.png)

4. Click **OK**.

</TabItem>
<TabItem value="Method 2" label="Method 2">

For example, to duplicate a host:

1. Select the host that you want to duplicate.
2. In the **Options** column, enter the number of extra copies you want to obtain:

    ![image](../assets/configuration/common/01duplicate.png)

3. In the **More actions** menu, click **Duplicate**:

    ![image](../assets/configuration/common/01duplicateobjects.png)

</TabItem>
</Tabs>

## Mass Change

Mass change enables you to apply a change to multiple objects.

Example: All the web servers previously created change SNMP communities. A mass change enables us to change this
community without it being necessary to change each sheet of each host individually.

To perform a mass change:

<Tabs groupId="sync" queryString>
<TabItem value="Method 1" label="Method 1">

1. Select the objects that you want to change.
2. Click the **Mass change** icon above the list of objects: ![image](../assets/configuration/common/mass_change.png)
3. Confirm the changes.

</TabItem>
<TabItem value="Method 2" label="Method 2">

1. Select the objects you want to change.
2. In the **More actions** menu, click **Mass Change**.
3. The form for the type of object opens, with 2 options next to each field:

  * **Incremental**: means that the change will be added to the existing options
  * **Replacement**: means that the change will overwrite the existing options.

</TabItem>
</Tabs>

## Enabling/disabling objects

The enabling and disabling of objects allows you to take objects into account or not during configuration generation.
The main advantage is to be able to keep the configuration of an object without applying it.

To enable/disable an object:

<Tabs groupId="sync" queryString>
<TabItem value="Method 1" label="Method 1">

1. Select the objects you want to enable/disable.
2. Click the icon you want in line with the object, or above the list:

    * **Enable**: ![image](../assets/configuration/common/enabled_new.png#thumbnail1)
    * **Disable**: ![image](../assets/configuration/common/disabled_new.png#thumbnail1)

</TabItem>
<TabItem value="Method 2" label="Method 2">

1. Select the objects you want to change.
2. In the **More actions**  menu, click **Enable/Disable**.

You can also use the following buttons at the end of the line:

*  **Enable**: ![image](../assets/configuration/common/enabled.png#thumbnail1)
* **Disable**: ![image](../assets/configuration/common/disabled.png#thumbnail1)

![image](../assets/configuration/common/enable_disable.png)

</TabItem>
</Tabs>

## Deleting objects

> Deleting an object is final. If you delete an object by accident, you will need to re-create it. In the same way,
> deleting an object automatically deletes all the objects that are linked to it and that cannot exist without it. Example:
> Deleting a host results in all the services associated with that host being deleted too.

To delete an object:

<Tabs groupId="sync" queryString>
<TabItem value="Method 1" label="Method 1">

1. Select the objects you want to delete.
2. Click the **Delete** icon: ![image](../assets/configuration/common/delete_new.png#thumbnail1)
3. Confirm the action.

</TabItem>
<TabItem value="Method 2" label="Method 2">

1. Select the objects you want to delete.
2. In the **More actions** menu, click **Delete**.
3. Confirm the action.

</TabItem>
</Tabs>
