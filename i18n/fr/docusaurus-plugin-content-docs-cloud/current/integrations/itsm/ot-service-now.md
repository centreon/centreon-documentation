---
id: ot-servicenow
title: ServiceNow
description: "Configurez le fournisseur ServiceNow de Centreon Open Tickets pour ouvrir et fermer des incidents via l'API REST et gérer les champs personnalisés."
---

## Fonctionnement

Le fournisseur Open Tickets ServiceNow utilise l'API REST de ServiceNow pour obtenir
des données de configuration, et pour ouvrir et fermer des incidents à partir de vos alertes de supervision.
Comme il récupère de nombreux objets de configuration depuis ServiceNow, il les met en cache.
Le cache est vidé lorsque vous vous déconnectez ou au bout de 8 heures. Si vous modifiez les
[paramètres d'URL](#paramètres-durl-des-listes) ou le filtre d'une liste dans la règle, le connecteur
récupère également la liste à nouveau.

![architecture](../../assets/integrations/open-tickets/ot-service-now-architecture.png)

## Compatibilité

Cette intégration est compatible (au minimum) avec les versions de ServiceNow
suivantes :

  - Madrid
  - London
  - New York

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers ServiceNow) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✓ | ✓ |

## Prérequis

Vous devez [configurer Open Tickets](../../alerts-notifications/ticketing.md) pour que les ressources (hôtes et services) reçoivent un numéro de ticket.

Notre fournisseur nécessite les paramètres suivants :

| Paramètre           | Description | Exemple de valeur |
| ------------------- | ----------- | ----------------- |
| Instance name       | Nom de votre instance ServiceNow, sans l'adresse du serveur. | MyCompany |
| Server address      | Domaine qui héberge votre instance. Le connecteur appelle `https://<instance_name>.<server_address>`. Ne modifiez la valeur par défaut que si votre instance n'est pas hébergée sur `service-now.com`. | service-now.com (valeur par défaut) |
| OAuth Client ID     | ID client de l'application OAuth déclarée dans ServiceNow. | xxxxxxxxx |
| OAuth client secret | Secret client de l'application OAuth. | yyyyyyyy |
| OAuth username      | Compte ServiceNow utilisé par le connecteur. | centreon |
| OAuth password      | Mot de passe du compte ServiceNow. | MyPassword |

Cliquez sur le bouton **Test** pour vérifier ces paramètres. Si l'authentification échoue, l'erreur renvoyée par ServiceNow s'affiche.

Les paramètres suivants sont facultatifs :

| Paramètre                   | Description | Valeur par défaut |
| --------------------------- | ----------- | ----------------- |
| Create endpoint             | Endpoint d'API appelé pour ouvrir un ticket. Modifiez-le si vous utilisez votre propre endpoint. Un endpoint personnalisé doit être compatible avec le format de données de l'API standard ServiceNow Table REST API : il doit accepter les mêmes données en entrée, et sa réponse doit contenir le `sys_id` et le `number` du ticket dans un objet `result`. | `/api/now/v1/table/incident` |
| Close state                 | Voir [Fermer les tickets dans ServiceNow](#fermer-les-tickets-dans-servicenow). | 7 |
| Close code                  | Voir [Fermer les tickets dans ServiceNow](#fermer-les-tickets-dans-servicenow). | Vide |
| Close notes                 | Voir [Fermer les tickets dans ServiceNow](#fermer-les-tickets-dans-servicenow). | Closed by Centreon |
| Url parameters of the lists | Voir [Paramètres d'URL des listes](#paramètres-durl-des-listes). | Voir la section dédiée |
| SSL Verify Peer             | Vérifie le certificat SSL du serveur ServiceNow. | Activé |
| Certificate Authority Info  | Chemin, sur le serveur central, du fichier de l'autorité de certification utilisé pour vérifier le certificat SSL. Ce paramètre n'est utilisé que si **SSL Verify Peer** est activé. | Vide |

> Si vous modifiez **Server address** dans une règle existante, vérifiez que le champ **Url** de la règle l'utilise également. Pour les nouvelles règles, la valeur par défaut est `https://{$instance_name}.{$server_address}/nav_to.do?uri=incident.do?sys_id={$ticket_id}`.

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | Instance ServiceNow | TCP/443 (https) |

### Compte

Vous avez besoin des informations suivantes :

- ID client
- Secret client
- Nom d'utilisateur
- Mot de passe
- Nom de l'instance
- Adresse du serveur (généralement `service-now.com`)

Ce compte doit au minimum pouvoir ouvrir un ticket via la **ServiceNow Table REST API**. Il s'agit d'une action POST dans la **table incident**.

Pour [fermer des tickets](#fermer-les-tickets-dans-servicenow) depuis Centreon, le compte doit également pouvoir les modifier. Il s'agit d'une action PATCH dans la **table incident**.

Selon la configuration de votre règle Open Tickets, le connecteur tentera également d'accéder aux tables suivantes via l'API :

- table sys_user
- table sys_user_group
- table sys_choice

La section [Commandes de test](#commandes-de-test) présente des commandes de test que vous pouvez exécuter depuis votre serveur central Centreon.

## Données récupérées

Ce connecteur Open Tickets peut récupérer les informations suivantes depuis votre instance ServiceNow :

- Catégories
- Sous-catégories
- Impact
- Urgence
- Sévérité
- Groupe d'affectation
- Affectation

> Pour plus d'informations sur les données récupérées par un connecteur Open Tickets, consultez le [chapitre sur les données récupérées](../../alerts-notifications/ticketing/mapping.md) de la documentation générale d'Open Tickets.

### Paramètres d'URL des listes

Chaque liste est récupérée par un appel à la ServiceNow Table REST API. Dans la section **Url parameters of the lists** de la règle, vous pouvez modifier les paramètres de chaque appel, par exemple pour récupérer moins d'éléments ou pour adapter la requête à votre instance.

| Liste | Table ServiceNow | Paramètres par défaut |
| -- | -- | -- |
| Impact | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHtask^elementSTARTSWITHimpact^inactive=false` |
| Urgency | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident^elementSTARTSWITHurgency^inactive=false` |
| Severity | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident^elementSTARTSWITHseverity^inactive=false` |
| Category | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident^elementSTARTSWITHcategory^inactive=false` |
| Subcategory | sys_choice | `sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident^elementSTARTSWITHsubcategory^inactive=false` |
| Assignment group | sys_user_group | `sysparm_fields=sys_id,active,name&sysparm_query=active=true` |
| Assigned to | sys_user | `sysparm_fields=sys_id,active,name&sysparm_query=active=true` |

Respectez les règles suivantes lorsque vous modifiez les paramètres :

- Laissez un champ vide pour utiliser ses paramètres par défaut.
- Dans `sysparm_fields`, conservez les champs `value` et `label` pour les listes issues de la table **sys_choice**, et les champs `sys_id` et `name` pour les autres listes. Le connecteur en a besoin pour construire les listes.
- Vous n'avez pas besoin d'encoder les espaces et les caractères `^` : le connecteur s'en charge. Tout autre caractère spécial doit être encodé au format URL.

Par exemple, si votre instance utilise plusieurs langues, un même impact peut apparaître une fois par langue. Pour ne récupérer que les libellés en anglais, ajoutez `^language=en` à la fin des paramètres :

```text
sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHtask^elementSTARTSWITHimpact^inactive=false^language=en
```

Pour ne lister que les groupes dont le nom commence par **Support**, utilisez les paramètres suivants pour la liste **Assignment group** :

```text
sysparm_fields=sys_id,active,name&sysparm_query=active=true^nameSTARTSWITHSupport
```

## Données supplémentaires

Ce connecteur Open Tickets peut également envoyer les informations suivantes lors de l'ouverture d'un ticket :

- Description courte (Short description)
- Commentaires (Comments)
- Description

Par défaut, le corps du ticket est envoyé dans l'argument **Comments**. Pour l'envoyer dans la description de l'incident, ajoutez une nouvelle entrée **Mapping ticket arguments**, sélectionnez l'argument **Description** et saisissez `{$body}` dans le champ **Value**.

## Champs personnalisés ServiceNow

Avec le connecteur ServiceNow, vous pouvez envoyer des champs que le connecteur ne gère pas par défaut : des champs personnalisés que vous avez créés dans ServiceNow (leur nom commence généralement par `u_`), ou tout autre champ de la **table incident**. Les valeurs de ces champs doivent être configurées dans votre règle Open Tickets. Cela demande des actions et une syntaxe spécifiques, décrites dans cette section.

### Ajouter un champ personnalisé dans la configuration du fournisseur

Le connecteur reconnaît un champ personnalisé grâce à l'**Id** de sa liste, qui doit être `opt_<your_field_name>`. Remplacez `<your_field_name>` par le nom du champ dans ServiceNow (le nom de la colonne, et non son libellé). Par exemple, pour le champ **u_city**, l'Id est **opt_u_city**.

- Ajoutez une nouvelle entrée **List** pour votre champ personnalisé avec le bouton **+ Add a new entry**.
  - Dans le champ **Id**, saisissez `opt_<your_field_name>`. Dans notre exemple, l'Id est **opt_u_city**.
  - Dans le champ **Label**, saisissez un libellé explicite.
  - Dans le champ **Type**, sélectionnez **Custom**.
  - Les paramètres **Filter**, **Mandatory** et **Sort** sont facultatifs.

- Ajoutez une nouvelle entrée **Custom list definition** pour chaque valeur possible de votre champ personnalisé avec le bouton **+ Add a new entry**.
  - Dans le champ **Id**, vous **devez** saisir le même Id que dans la liste. Dans notre exemple, l'Id est **opt_u_city**.
  - Dans le champ **Value**, saisissez la valeur qui sera envoyée à ServiceNow. Si le champ est une liste de choix dans ServiceNow, saisissez la valeur du choix, et non son libellé.
  - Dans le champ **Label**, saisissez une valeur explicite pour vos utilisateurs. C'est elle qu'ils verront dans la fenêtre d'ouverture de ticket. Dans notre exemple, il s'agit du nom de la ville.
  - Le paramètre **Default** est facultatif.

> Contrairement à d'autres fournisseurs, vous n'avez pas besoin d'ajouter une entrée **Mapping ticket arguments** pour un champ personnalisé : la valeur sélectionnée est envoyée automatiquement. Si aucune valeur n'est sélectionnée, le champ n'est pas envoyé.

### Exemple

Pour permettre à vos utilisateurs de choisir entre deux villes pour le champ **u_city**, remplissez la section **Lists** comme suit :

| Id | Label | Type |
| -- | -- | -- |
| opt_u_city | City | Custom |

Remplissez ensuite la section **Custom list definition** :

| Id | Value | Label |
| -- | -- | -- |
| opt_u_city | PAR | Paris |
| opt_u_city | TLS | Toulouse |

Si l'utilisateur sélectionne **Paris** à l'ouverture du ticket, Centreon ajoute les données suivantes à la requête envoyée à ServiceNow :

```json
{
    "u_city": "PAR"
}
```

## Fermer les tickets dans ServiceNow

Par défaut, fermer un ticket dans Centreon ne le ferme pas dans ServiceNow. Pour le fermer également dans ServiceNow, cochez la case **Enable** dans la section **Close Ticket** de la règle. Vous pouvez ensuite modifier les paramètres suivants :

| Paramètre | Champ ServiceNow | Description | Valeur par défaut |
| -- | -- | -- | -- |
| Close state | `state` | État attribué à l'incident. Il doit s'agir d'un nombre. Dans une instance ServiceNow standard, 7 correspond à l'état **Closed**. | 7 |
| Close code | `close_code` | Code de résolution de l'incident. Si ce paramètre est vide, le champ n'est pas envoyé. Votre instance peut l'exiger pour fermer un incident : dans ce cas, saisissez l'une des valeurs définies dans votre instance. | Vide |
| Close notes | `close_notes` | Notes de résolution de l'incident. Si ce paramètre est vide, la valeur par défaut est envoyée. | Closed by Centreon |

> Les tickets sont toujours fermés via l'endpoint `/api/now/v1/table/incident/<sys_id>`, même si vous avez modifié le paramètre **Create endpoint**.

## Commandes de test

Exécutez les commandes curl ci-dessous depuis votre serveur central. Remplacez tous les éléments entre `<>`. Par exemple, remplacez `<server_address>` par `service-now.com`.

### Obtenir des jetons OAuth

```bash
curl --location 'https://<instance_name>.<server_address>/oauth_token.do' \
--header 'Content-Type: application/x-www-form-urlencoded' \
--data-urlencode 'grant_type=password' \
--data-urlencode 'client_id=<client_id>' \
--data-urlencode 'client_secret=<client_secret>' \
--data-urlencode 'username=<username>' \
--data-urlencode 'password=<password>'
```

### Récupérer les sévérités ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHseverity%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les urgences ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHurgency%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les impacts ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHtask%5EelementSTARTSWITHimpact%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les catégories ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHcategory%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les sous-catégories ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHsubcategory%5Einactive=false' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les utilisateurs ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_user?sysparm_fields=sys_id,active,name&sysparm_query=active=true' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les groupes d'utilisateurs ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_user_group?sysparm_fields=sys_id,active,name&sysparm_query=active=true' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Ouvrir un ticket

Les données de la commande ci-dessous ne sont qu'un exemple. Votre instance ServiceNow peut exiger que vous ajoutiez des données obligatoires.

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

### Fermer un ticket

Remplacez `<sys_id>` par le `sys_id` renvoyé par ServiceNow à l'ouverture du ticket. Supprimez `close_code` si votre instance ne l'exige pas.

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
