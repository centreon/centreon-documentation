---
id: ot-glpi-restapi
title: GLPI RestAPI
description: "Configurez le fournisseur de tickets GLPI utilisant l'API REST de GLPI, compatible avec les versions 9.1 à 11, avec données récupérées et commandes de test"
---

## Fonctionnement

Le fournisseur GlpiRestApi utilise l'API REST de Glpi pour récupérer les données
nécessaires à l'ouverture d'un ticket. Comme il récupère de nombreux objets de
configuration depuis Glpi, il les met en cache. Le cache est vidé lorsque vous vous
déconnectez ou au bout de 10 heures.

![architecture](../../assets/integrations/open-tickets/ot-glpi-rest-api-architecture.png)

## Compatibilité

Ce connecteur est compatible avec les versions de Glpi suivantes :

  - 11
  - 10
  - 9.5
  - 9.4
  - 9.3
  - 9.2
  - 9.1 (apparition de l'API REST de Glpi)

Vous ne pouvez pas utiliser ce fournisseur avec une version de Glpi antérieure à 9.1. Pour les versions 8.5 à 9.0,
utilisez l'[ancien fournisseur Glpi](ot-glpi.md), qui s'appuie sur le plugin Glpi « webservice ».

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers Glpi) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✓ | ✘ |

## Prérequis

Vous devez [configurer Open Tickets](../../alerts-notifications/ticketing.md) pour que les ressources (hôtes et services) puissent recevoir un numéro de ticket.

Notre fournisseur nécessite les paramètres suivants :

| Paramètre    | Exemple de valeur                        |
| ------------ | ---------------------------------------- |
| Address      | 10.30.2.46                               |
| User token   | cYpJTf0SAPHHGP561chJJxoGV2kivhDv3nFYxQbl |
| App token    | f5Rm9t5ozAyhcHDpHoMhFoPapi49TAVsXBZwulMR |
| REST API url | /glpi/apirest.php                        |
| Protocol     | https                                    |
| Timeout      | 60                                       |

### Flux réseau

| Source | Destination | Protocol/Port |
| -- | -- | -- |
| Serveur central Centreon | Glpi | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- Jeton d'API (également appelé app token)
- Jeton utilisateur (user token)
- Adresse du serveur

Ce compte doit au minimum pouvoir ouvrir un ticket via l'**endpoint d'API /Ticket** et s'authentifier via l'**endpoint d'API /initSession**.

Selon la configuration de votre règle Open Tickets, le connecteur tentera également d'accéder aux endpoints d'API suivants :

- /User
- /Group
- /getMyEntities
- /Supplier
- /itilCategory

Des commandes de test à exécuter depuis votre serveur central Centreon sont disponibles dans la section [Commandes de test](#commandes-de-test).

## Données récupérées

Ce connecteur Open Tickets peut récupérer les informations suivantes depuis votre serveur Glpi :

- Entités
- Utilisateurs
- Groupes
- Fournisseurs
- Catégories ITIL

> Pour plus d'informations sur les données récupérées par un connecteur Open Tickets, consultez le [chapitre sur les données récupérées](../../alerts-notifications/ticketing/mapping.md) de la documentation générale d'Open Tickets.

## Données supplémentaires

Ce connecteur Open Tickets peut également envoyer les informations suivantes lors de l'ouverture d'un ticket :

- Urgence
- Impact
- Priorité
- Rôle du groupe et de l'utilisateur

Ces informations ne sont pas récupérées depuis Glpi. Elles sont configurées dans votre règle Open Tickets sous forme de [listes personnalisées](../../alerts-notifications/ticketing/mapping.md#custom-list-definition).

## Commandes de test

Les commandes curl ci-dessous doivent être exécutées depuis votre serveur central. Remplacez tous les éléments entre `<>` : par exemple, `<glpi_address>` peut être remplacé par `my_glpi.local`.

### Récupérer un jeton de session

```bash
curl --location 'https://<glpi_address>/<glpi_api_path>/initSession' \
--header 'Content-Type: application/json' \
--header 'Authorization: user_token <user_token>' \
--header 'App-Token: <app_token>' 
```

### Récupérer les entités Glpi

```bash
curl --location 'https://<glpi_address>/<glpi_api_path>/getMyEntities?is_recursive=1' \
--header 'Content-Type: application/json' \
--header 'App-Token: <app_token>'  \
--header 'Session-Token: <session_token>'
```

### Récupérer les utilisateurs Glpi

```bash
curl --location 'https://<glpi_address>/<glpi_api_path>/User' \
--header 'Content-Type: application/json' \
--header 'App-Token: <app_token>'  \
--header 'Session-Token: <session_token>'
```

### Récupérer les groupes Glpi

```bash
curl --location 'https://<glpi_address>/<glpi_api_path>/Group' \
--header 'Content-Type: application/json' \
--header 'App-Token: <app_token>'  \
--header 'Session-Token: <session_token>'
```

### Récupérer les fournisseurs Glpi

```bash
curl --location 'https://<glpi_address>/<glpi_api_path>/Supplier' \
--header 'Content-Type: application/json' \
--header 'App-Token: <app_token>'  \
--header 'Session-Token: <session_token>'
```

### Récupérer les catégories ITIL Glpi

```bash
curl --location 'https://<glpi_address>/<glpi_api_path>/itilCategory' \
--header 'Content-Type: application/json' \
--header 'App-Token: <app_token>'  \
--header 'Session-Token: <session_token>'
```

### Ouvrir un ticket

Les données de la commande ci-dessous ne sont qu'un exemple : votre serveur Glpi peut exiger des données obligatoires supplémentaires.

```bash
curl --location 'https://<glpi_address>/<glpi_api_path>/Ticket' \
--header 'Content-Type: application/json' \
--header 'App-Token: <app_token>'  \
--header 'Session-Token: <session_token>' \
--data '{
    "input": {
      "name": "this is a test ticket",
      "content": "Believe it or not, but it is just a test"
    }
  }'
```

### Fermer un ticket

```bash
curl -X PUT --location 'https://<glpi_address>/<glpi_api_path>/Ticket/<ticket_id>' \
--header 'Content-Type: application/json' \
--header 'App-Token: <app_token>'  \
--header 'Session-Token: <session_token>' \
--data '{
    "input": {
      "status": 6
    }
  }'
```

## Configuration

Le **jeton d'API** (app token) nécessaire se trouve dans le menu suivant :
![app\_token](../../assets/integrations/open-tickets/ot-glpi-rest-api-app-token.png)

Le **jeton utilisateur** (user token) se trouve dans le menu suivant :
![user\_token](../../assets/integrations/open-tickets/ot-glpi-rest-api-user-token.png)
