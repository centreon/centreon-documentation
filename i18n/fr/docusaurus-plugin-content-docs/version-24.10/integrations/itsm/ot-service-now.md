---
id: ot-servicenow
title: ServiceNow
description: "Configurez le fournisseur de tickets ServiceNow utilisant l'API REST de ServiceNow, compatible avec les versions Madrid, London et New York."
---

## Fonctionnement

Le fournisseur Open Tickets ServiceNow utilise l'API REST de ServiceNow pour obtenir
des données de configuration et ouvrir des incidents à partir de vos alertes de supervision.
Comme il récupère de nombreux objets de configuration depuis ServiceNow, il les met en cache.
Le cache est vidé lorsque vous vous déconnectez ou au bout de 10 heures.

![architecture](../../assets/integrations/open-tickets/ot-service-now-architecture.png)

## Compatibilité

Cette intégration est compatible (au minimum) avec les versions de ServiceNow
suivantes, ainsi qu'avec la dernière version de ServiceNow :

  - Madrid
  - London
  - New York

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers ServiceNow) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✘ | ✘ |

## Prérequis

Vous devez [configurer Open Tickets](../../alerts-notifications/ticketing.md) pour que les ressources (hôtes et services) reçoivent un numéro de ticket.

Notre fournisseur nécessite les paramètres suivants :

| Paramètre           | Exemple de valeur |
| ------------------- | ----------------- |
| Instance Name       | MyCompany         |
| OAuth Client ID     | xxxxxxxxx         |
| OAuth Client Secret | yyyyyyyy          |
| Username            | centreon          |
| Password            | MyPassword        |
| Protocol            | https             |
| Timeout             | 60                |

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | Instance ServiceNow | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- ID client
- Secret client
- Nom d'utilisateur
- Mot de passe
- Nom de l'instance

Ce compte doit au minimum pouvoir ouvrir un ticket via la **ServiceNow Table REST API**. Il s'agit d'une action POST dans la **table incident**.

Selon la configuration de votre règle Open Tickets, le connecteur tentera également d'accéder aux tables suivantes via l'API :

- table sys_user
- table sys_user_group
- sys_choice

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

> Pour plus d'informations sur les données récupérées par un connecteur Open Tickets, consultez le [chapitre sur les données récupérées](../../alerts-notifications/ticketing.md) de la documentation générale d'Open Tickets.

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
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value%2Clabel%2Cinactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHseverity' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les urgences ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHurgency' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les impacts ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHtask%5EelementSTARTSWITHimpact' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les catégories ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHcategory' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les sous-catégories ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_choice?sysparm_fields=value,label,inactive&sysparm_query=nameSTARTSWITHincident%5EelementSTARTSWITHsubcategory' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les utilisateurs ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_user?sysparm_fields=sys_id,active,name' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Récupérer les groupes d'utilisateurs ServiceNow

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/sys_user_group?sysparm_fields=sys_id,active,name' \
--header 'Authorization: Bearer <authentication_token>' \
--header 'Content-Type: application/json'
```

### Ouvrir un ticket

Les données de la commande ci-dessous ne sont qu'un exemple. Votre instance ServiceNow peut exiger que vous ajoutiez des données obligatoires.

```bash
curl --location 'https://<instance_name>.<server_address>/api/now/table/incident' \
--header 'Content-Type: application/json' \
--header 'Accept: application/json' \
--header 'Authorization: Basic <authentication_token>' \
--data '{
    "short_description": "This a test ticket",
    "description": "Believe it or not, but it is just a test."
}'
```
