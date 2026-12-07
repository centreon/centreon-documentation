---
id: ot-request-tracker-2
title: Request Tracker 2
description: "Comment configurer le fournisseur de tickets Request Tracker 2, qui ouvre des tickets via l'API REST 2.0 de Request Tracker, avec commandes de test"
---

## Fonctionnement

Le fournisseur Request Tracker 2 utilise l'API REST de Request Tracker pour récupérer
les données nécessaires à l'ouverture d'un ticket.

![architecture](../../assets/integrations/open-tickets/ot-request-tracker2-architecture.png)

## Compatibilité

Ce connecteur nécessite au minimum la version 2.0 de l'API REST de Request
Tracker.

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers Request Tracker) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✘ | ✓ |

## Prérequis

Avant d'aller plus loin, assurez-vous d'avoir correctement configuré
[centreon-open-ticket](../../alerts-notifications/ticketing.md)
sur votre instance Centreon.

Notre fournisseur nécessite les paramètres suivants :

| Paramètre | Exemple de valeur            |
| --------- | ---------------------------- |
| Address   | 192.168.0.7                  |
| token     | xxxxxxxxxxxxxxxxxxxxxxxxxxxx |
| Path      | /REST/2.0/                   |
| Timeout   | 60                           |

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | Request Tracker | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- Adresse
- Jeton

Ce compte doit pouvoir ouvrir un ticket via l'**endpoint d'API /ticket**.

Selon la configuration de votre règle Open Tickets, le connecteur tentera également d'accéder aux endpoints d'API suivants :

- /queues/all
- /customfields
- /customfield

La section [Commandes de test](#commandes-de-test) présente des commandes de test que vous pouvez exécuter depuis votre serveur central Centreon.

## Données récupérées

Ce connecteur Open Tickets peut récupérer les informations suivantes depuis votre serveur Request Tracker :

- Champs personnalisés
- Files d'attente

> Pour plus d'informations sur les données récupérées par un connecteur Open Tickets, consultez le [chapitre sur les données récupérées](../../alerts-notifications/ticketing/mapping.md) de la documentation générale d'Open Tickets.

## Données supplémentaires

Ce connecteur Open Tickets peut également envoyer les informations suivantes lors de l'ouverture d'un ticket :

- Demandeur
- Cc

Ces informations ne sont pas récupérées depuis Request Tracker. Elles sont configurées dans votre règle Open Tickets sous forme de [listes personnalisées](../../alerts-notifications/ticketing/mapping.md#custom-list-definition).

## Commandes de test

Exécutez les commandes curl ci-dessous depuis votre serveur central. Remplacez tous les éléments entre `<>`. Par exemple, remplacez `<rt_address>` par `my_rt.local`.

### Récupérer les files d'attente

```bash
curl 'https://<rt_address>/REST/2.0/queues/all?fields=id,Name&per_page=100&page=1' \
--header 'Content-Type: application/json' \
--header 'Authorization: token <token>' \
```

### Récupérer les champs personnalisés

Lister les champs personnalisés correspondant au filtre :

```bash
curl 'https://<rt_address>/REST/2.0/customfields?fields=Name' \
--header 'Content-Type: application/json' \
--header 'Authorization: token <token>' \
--data '[{"field": "Name","operator":"LIKE","value":"<filter_value>"}]'
```

Récupérer les informations d'un champ personnalisé à partir du résultat précédent :

```bash
curl 'https://<rt_address>/REST/2.0/customfield/<customfield_id>' \
--header 'Content-Type: application/json' \
--header 'Authorization: token <token>'
```

### Ouvrir un ticket

Les données de la commande ci-dessous ne sont qu'un exemple. Votre serveur Request Tracker peut exiger que vous ajoutiez des données obligatoires.

```bash
curl --location 'https://<rt_address>/REST/2.0//Ticket' \
--header 'Content-Type: application/json' \
--header 'Authorization: token <token>' \
--data '{
  "Queue": "queue_name",
  "Subject":"this is a test ticket",
  "Content":"Believe it or not, but it is just a test"
}'
```
