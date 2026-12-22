---
id: ot-jira
title: Jira
description: "Configurez le fournisseur Jira de Centreon Open Tickets pour créer des tickets dans Jira Cloud à partir des alertes de supervision via l'API REST de Jira."
---

## Fonctionnement

Le fournisseur Jira se connecte à votre serveur Jira et récupère des données via
l'API REST de Jira.

![architecture](../../assets/integrations/open-tickets/ot-jira-architecture.png)

## Compatibilité

Cette intégration est compatible (au minimum) avec Jira Cloud.

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers Jira) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✘ | ✘ |

## Prérequis

Avant d'aller plus loin, assurez-vous d'avoir correctement configuré
[centreon-open-ticket](../../alerts-notifications/ticketing.md)
sur votre instance Centreon.

Notre fournisseur nécessite les paramètres suivants :

| Paramètre         | Exemple de valeur   |
| ----------------- | ------------------- |
| Address           | xxxxx.atlassian.net |
| Rest Api Resource | /rest/api/latest/   |
| Username          | MyUser              |
| Password          | MyPassword          |
| Timeout           | 60                  |

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | jira | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- Adresse de Jira
- Rest Api Resource (généralement `/rest/api/latest/`)
- Nom d'utilisateur
- Mot de passe

Ce compte doit au minimum pouvoir ouvrir un ticket via l'**endpoint d'API /issue**.

Selon la configuration de votre règle Open Tickets, le connecteur tentera également d'accéder aux endpoints d'API suivants :

- /priority
- /issuetype
- /project
- /user/search

Des commandes de test à exécuter depuis votre serveur central Centreon sont disponibles dans la section [Commandes de test](#commandes-de-test).

## Données récupérées

Ce connecteur Open Tickets peut récupérer les informations suivantes depuis votre serveur Jira :

- Priorités
- Utilisateurs
- Types de tickets
- Projets

> Pour plus d'informations sur les données récupérées par un connecteur Open Tickets, consultez le [chapitre sur les données récupérées](../../alerts-notifications/ticketing.md) de la documentation générale d'Open Tickets.

## Commandes de test

Les commandes curl ci-dessous doivent être exécutées depuis votre serveur central. Remplacez tous les éléments entre `<>` : par exemple, `<jira_address>` peut être remplacé par `my_jira.atlassian.net`.

### Récupérer les priorités Jira

```bash
curl --location 'https://<jira_address>/<rest_api_resource>/priority' \
--header 'Content-Type: application/json' \
-u '<user>:<user_token>'
```

### Récupérer les utilisateurs Jira

```bash
curl --location 'https://<jira_address>/<rest_api_resource>/user/search' \
--header 'Content-Type: application/json' \
-u '<user>:<user_token>'
```

### Récupérer les types de tickets Jira

```bash
curl --location 'https://<jira_address>/<rest_api_resource>/issuetype' \
--header 'Content-Type: application/json' \
-u '<user>:<user_token>'
```

### Récupérer les projets Jira

```bash
curl --location 'https://<jira_address>/<rest_api_resource>/project' \
--header 'Content-Type: application/json' \
-u '<user>:<user_token>'
```

### Ouvrir un ticket

Les données de la commande ci-dessous ne sont qu'un exemple : votre serveur Jira peut exiger des données obligatoires supplémentaires.

```bash
curl --location 'https://<jira_address>/<rest_api_resource>/issue' \
--header 'Content-Type: application/json' \
-u '<user>:<user_token>' \
--data '{
    "fields": {
      "project": {
        "id": "<project_id>"
      },
      "summary": "this is a test ticket",
      "description": "Believe it or not, but it is just a test"
    }
  }'
```
