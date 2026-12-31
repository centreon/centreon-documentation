---
id: ot-servicenow
title: ServiceNow
description: "Configure the ServiceNow provider in Centreon Open Tickets to open and close incidents through the ServiceNow REST API, with custom fields."
---

## How it works

ServiceNow open-tickets provider uses the ServiceNow REST API to get
configuration data and to open and close incidents about your monitoring alerts. Since it
gathers a lot of configuration objects from ServiceNow, it puts them in cache. Logging
out or waiting 8 hours will flush the cache. Changing the [URL parameters](#url-parameters-of-the-lists)
or the filter of a list in the rule also makes the connector retrieve the list again.

![architecture](../../assets/integrations/open-tickets/ot-service-now-architecture.png)

## Compatibility

This integration is (at least) compatible with the following ServiceNow
versions and latest version of ServiceNow:

  - Madrid
  - London
  - New York

## Feature information

| Open ticket | Close ticket (from Centreon to ServiceNow) | Handle custom fields |
| -- | -- | -- |
| ✓ | ✓ | ✓ |

## Requirements

You need to [configure Open Tickets](../../alerts-notifications/ticketing.md) in order for resources (hosts and services) to receive a ticket number.

Our provider requires the following parameters:

| Parameter           | Description | Example of value |
| ------------------- | ----------- | ---------------- |
| Instance name       | Name of your ServiceNow instance, without the server address. | MyCompany |
| Server address      | Domain that hosts your instance. The connector calls `https://<instance_name>.<server_address>`. Change the default value only if your instance is not hosted on `service-now.com`. | service-now.com (default value) |
| OAuth Client ID     | Client ID of the OAuth application declared in ServiceNow. | xxxxxxxxx |
| OAuth client secret | Client secret of the OAuth application. | yyyyyyyy |
| OAuth username      | ServiceNow account used by the connector. | centreon |
| OAuth password      | Password of the ServiceNow account. | MyPassword |

Click the **Test** button to check these parameters. If the authentication fails, the error returned by ServiceNow is displayed.

The following parameters are optional:

| Parameter                   | Description | Default value |
| --------------------------- | ----------- | ------------- |
| Create endpoint             | API endpoint called to open a ticket. Change it if you use your own endpoint. A custom endpoint must be compatible with the data format of the standard ServiceNow Table REST API: it must accept the same request data, and its response must contain the `sys_id` and the `number` of the ticket in a `result` object. | `/api/now/v1/table/incident` |
| Close state                 | See [Close tickets in ServiceNow](#close-tickets-in-servicenow). | 7 |
| Close code                  | See [Close tickets in ServiceNow](#close-tickets-in-servicenow). | Empty |
| Close notes                 | See [Close tickets in ServiceNow](#close-tickets-in-servicenow). | Closed by Centreon |
| Url parameters of the lists | See [URL parameters of the lists](#url-parameters-of-the-lists). | See the dedicated section |
| SSL Verify Peer             | Checks the SSL certificate of the ServiceNow server. | Enabled |
| Certificate Authority Info  | Path, on the central server, to the certificate authority file used to check the SSL certificate. Only used when **SSL Verify Peer** is enabled. | Empty |

> If you change the **Server address** in an existing rule, check that the **Url** field of the rule uses it too. The default value for new rules is `https://{$instance_name}.{$server_address}/nav_to.do?uri=incident.do?sys_id={$ticket_id}`.

### Network flow

| Source | Destination | Protocol/Port |
| -- | -- | -- |
| Centreon central server | ServiceNow instance | TCP/443 (https) |

### Account

You need the following information:

- Client ID
- Client secret
- Username
- Password
- Instance name
- Server address (usually `service-now.com`)

The aforementioned account must at least be able to open a ticket through the **ServiceNow Table REST API**. This is a POST action into the **incident table**.

To [close tickets](#close-tickets-in-servicenow) from Centreon, the account must also be able to update them. This is a PATCH action into the **incident table**.

The connector will also try to access the following tables from the API depending on the configuration of your open ticket rule:

- sys_user table
- sys_user_group table
- sys_choice table

Some test commands that you can run from your Centreon central server are available in the [Test commands](#test-commands) section.

## Retrieved data

This open ticket connector can retrieve the following information from your ServiceNow instance:

- Categories
- Subcategories
- Impact
- Urgency
- Severity
- Assignment Group
- Assignment

> If you need more information regarding retrieved data from an open ticket connector, please read the [retrieved data chapter](../../alerts-notifications/ticketing/mapping.md) from the Open Ticket global documentation.

### URL parameters of the lists

Each list is retrieved with a call to the ServiceNow Table REST API. In the **Url parameters of the lists** section of the rule, you can change the parameters of each call, for example to retrieve fewer entries or to adapt the query to your instance.

| List | ServiceNow table | Default parameters |
| -- | -- | -- |
| Impact | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHtask^elementSTARTSWITHimpact^inactive=false` |
| Urgency | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident^elementSTARTSWITHurgency^inactive=false` |
| Severity | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident^elementSTARTSWITHseverity^inactive=false` |
| Category | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident^elementSTARTSWITHcategory^inactive=false` |
| Subcategory | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident^elementSTARTSWITHsubcategory^inactive=false` |
| Assignment group | sys_user_group | `sysparm_fields=sys_id,active,name&sysparm_query=active=true` |
| Assigned to | sys_user | `sysparm_fields=sys_id,active,name&sysparm_query=active=true` |

Follow these rules when you change the parameters:

- Leave a field empty to use its default parameters.
- Keep the `value` and `label` fields in `sysparm_fields` for the lists that come from the **sys_choice** table, and the `sys_id` and `name` fields for the other lists. The connector needs them to build the lists.
- You do not need to encode spaces and `^` characters: the connector does it for you. Any other special character must be URL-encoded.

For example, if your instance uses several languages, the same impact may appear once per language. To retrieve the labels in English only, add `^language=en` at the end of the parameters:

```text
sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHtask^elementSTARTSWITHimpact^inactive=false^language=en
```

To list only the groups whose name starts with **Support**, use the following parameters for the **Assignment group** list:

```text
sysparm_fields=sys_id,active,name&sysparm_query=active=true^nameSTARTSWITHSupport
```

## Additional data

This open ticket connector can also send the following information when opening a ticket:

- Short description
- Comments
- Description

By default, the ticket body is sent in the **Comments** argument. To send it in the description of the incident, add a new **Mapping ticket arguments** entry, select the **Description** argument and enter `{$body}` in the **Value** field.

## ServiceNow custom fields

With the ServiceNow connector, you can send fields that are not handled by the connector by default: custom fields that you have created in ServiceNow (their name usually starts with `u_`), or any other field of the **incident table**. Values for these fields need to be configured in your Open Ticket rule. This requires specific actions and syntax. This chapter is going to guide you through this configuration.

### Add a custom field in the provider configuration

The connector recognizes a custom field by the **Id** of its list, which must be `opt_<your_field_name>`. Replace `<your_field_name>` with the name of the field in ServiceNow (the column name, not its label). For example, the Id for the **u_city** field is **opt_u_city**.

- Add a new **List** for your custom field with the **+ Add a new entry** button.
  - In the **Id** field, enter `opt_<your_field_name>`. In our example, the Id is **opt_u_city**.
  - In the **Label** field, enter a meaningful label.
  - In the **Type** field, select **Custom**.
  - The **Filter**, **Mandatory** and **Sort** parameters are optional.

- Add a new **Custom list definition** for each possible value of your custom field with the **+ Add a new entry** button.
  - In the **Id** field, you **must** enter the same Id as in the list. In our example, the Id is **opt_u_city**.
  - In the **Value** field, enter the value that will be sent to ServiceNow. If the field is a choice list in ServiceNow, enter the value of the choice, not its label.
  - In the **Label** field, enter a value that is meaningful for your users. This is what they will see in the ticket opening popup. In our example, it is the name of the city.
  - The **Default** parameter is optional.

> Unlike with other providers, you do not need to add a **Mapping ticket arguments** entry for a custom field: the selected value is sent automatically. If no value is selected, the field is not sent.

### Example

To let your users choose between two cities for the **u_city** field, fill in the **Lists** section as follows:

| Id | Label | Type |
| -- | -- | -- |
| opt_u_city | City | Custom |

Then fill in the **Custom list definition** section:

| Id | Value | Label |
| -- | -- | -- |
| opt_u_city | PAR | Paris |
| opt_u_city | TLS | Toulouse |

If the user selects **Paris** when opening the ticket, Centreon adds the following data to the request sent to ServiceNow:

```json
{
    "u_city": "PAR"
}
```

## Close tickets in ServiceNow

By default, closing a ticket in Centreon does not close it in ServiceNow. To close it in ServiceNow too, tick the **Enable** box in the **Close Ticket** section of the rule. You can then change the following parameters:

| Parameter | ServiceNow field | Description | Default value |
| -- | -- | -- | -- |
| Close state | `state` | State given to the incident. It must be a number. In a standard ServiceNow instance, 7 is the **Closed** state. | 7 |
| Close code | `close_code` | Resolution code of the incident. If this parameter is empty, the field is not sent. Your instance may require it to close an incident: in that case, enter one of the values defined in your instance. | Empty |
| Close notes | `close_notes` | Resolution notes of the incident. If this parameter is empty, the default value is sent. | Closed by Centreon |

> Tickets are always closed through the `/api/now/v1/table/incident/<sys_id>` endpoint, even if you have changed the **Create endpoint** parameter.

## Test commands

The curl commands listed below must be run from your central server. You need to replace everything between `<>`. For example `<server_address>` may be replaced with `service-now.com`.

### Get oauth tokens

```bash
curl --location 'https://<instance_name>.<server_address>/oauth_token.do' \
--header 'Content-Type: application/x-www-form-urlencoded' \
--data-urlencode 'grant_type=password' \
--data-urlencode 'client_id=<client_id>' \
--data-urlencode 'client_secret=<client_secret>' \
--data-urlencode 'username=<username>' \
--data-urlencode 'password=<password>'
```

### Get ServiceNow severities

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHseverity%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Get ServiceNow urgencies

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHurgency%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Get ServiceNow impact

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHtask%5EelementSTARTSWITHimpact%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Get ServiceNow categories

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHcategory%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Get Service Now subcategories

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHsubcategory%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Get ServiceNow users

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_user?sysparm_fields=sys_id,active,name&sysparm_query=active=true' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Get ServiceNow user groups

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_user_group?sysparm_fields=sys_id,active,name&sysparm_query=active=true' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Open a ticket

Keep in mind that the data in the command down below is just an example and your ServiceNow instance may ask you to add mandatory data

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/v1/table/incident' \
--header 'Content-Type: application/json' \
--header 'Accept: application/json' \
--header 'Authorization: Bearer <authentication_token>' \
--data '{
    "short_description": "This a test ticket",
    "description": "Believe it or not, but it is just a test."
}'
```

### Close a ticket

Replace `<sys_id>` with the `sys_id` returned by ServiceNow when the ticket was opened. Remove `close_code` if your instance does not require it.

```bash
curl --location --request PATCH 'https://<instance_name>.<server_address>/api/now/v1/table/incident/<sys_id>' \
--header 'Content-Type: application/json' \
--header 'Accept: application/json' \
--header 'Authorization: Bearer <authentication_token>' \
--data '{
    "state": "7",
    "close_code": "<close_code>",
    "close_notes": "Closed by Centreon"
}'
```
