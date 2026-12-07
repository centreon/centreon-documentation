---
id: ot-matrix42
title: Matrix42
---

Le fournisseur Open Tickets Matrix42 utilise l'API REST Matrix42 Enterprise pour ouvrir (et fermer) des incidents
ou des demandes de service à partir de vos alertes de supervision. Il peut aussi récupérer directement depuis votre
instance Matrix42 les utilisateurs, les rôles responsables (groupes), les services, les actifs et les catégories.
Vous n'avez ainsi pas besoin de les maintenir manuellement sous forme de listes personnalisées.

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers Matrix42) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✓ | ✘ |

## Prérequis

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | Instance Matrix42 | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- Adresse de votre instance Matrix42.
- Un **jeton d'API**.

Ce jeton d'API doit au minimum permettre d'ouvrir un ticket via la **Ticket API**
(`POST /m42Services/api/ticket/Create`).

Selon la configuration de votre règle Open Tickets, le connecteur tentera également d'accéder aux endpoints d'API suivants :

- `/ApiToken/GenerateAccessTokenFromApiToken/`, pour échanger le jeton d'API configuré contre un jeton d'accès
  de courte durée, utilisé pour authentifier tous les autres appels.
- `/ticket/close`, pour fermer un ticket depuis Centreon.
- `/data/fragments/{ddname}`, pour lister les utilisateurs, les rôles responsables (groupes), les services, les actifs et les catégories.

La section [Commandes de test](#commandes-de-test) présente des commandes de test que vous pouvez exécuter
depuis votre serveur central Centreon.

## Données récupérées

Ce connecteur Open Tickets peut récupérer les informations suivantes depuis votre instance Matrix42, via l'API
Matrix42 **Fragments Data Service** :

- Utilisateurs
- Rôles responsables (groupes)
- Services
- Actifs
- Catégories

Chacune de ces listes est lue depuis une « Data Definition » Matrix42 (le nom technique de l'objet). Centreon
fournit les valeurs par défaut suivantes :

| Liste | Nom de la Data Definition par défaut |
| -- | -- |
| Utilisateurs | `SPSUserClassBase` |
| Rôles responsables (groupes) | `SPSScRoleClassBase` |
| Actifs | `SPSComputerClassBase` |
| Catégories | `SPSScCategoryClassBase` |
| Services | `SPSArticleClassBase` |

> Pour plus d'informations sur les données récupérées par un connecteur Open Tickets, consultez le
> [chapitre sur les données récupérées](../../alerts-notifications/ticketing/mapping.md) de la documentation
> générale d'Open Tickets.

### Filtres

Vous pouvez filtrer les données récupérées depuis Matrix42 en utilisant la syntaxe A-SQL de Matrix42 dans le champ Filter. Pour plus d'informations, consultez la documentation de Matrix42.

## Données supplémentaires

Ce connecteur Open Tickets peut également envoyer les informations suivantes lors de l'ouverture d'un ticket :

- Priorité
- Impact
- Urgence

## Commandes de test

Exécutez les commandes curl ci-dessous depuis votre serveur central. Remplacez tous les éléments entre `<>`.
Par exemple, remplacez `<matrix42_address>` par `mycompany.matrix42.cloud`.

### Obtenir un jeton d'accès

Les jetons d'API Matrix42 ne peuvent pas être utilisés directement : vous devez d'abord les échanger contre un
jeton d'accès de courte durée. C'est ce jeton d'accès qui est envoyé comme jeton bearer dans tous les autres appels.

```bash
curl --location 'https://<matrix42_address>/m42Services/api/ApiToken/GenerateAccessTokenFromApiToken/' \
--header 'Content-Type: application/json;charset=UTF-8' \
--header 'Authorization: Bearer <api_token>' \
--data '{}'
```

### Récupérer les utilisateurs Matrix42

```bash
curl --location 'https://<matrix42_address>/m42Services/api/data/fragments/SPSUserClassBase?columns=ID' \
--header 'Authorization: Bearer <access_token>' \
--header 'Content-Type: application/json;charset=UTF-8'
```

### Récupérer les rôles responsables (groupes) Matrix42

```bash
curl --location 'https://<matrix42_address>/m42Services/api/data/fragments/SPSScRoleClassBase?columns=ID' \
--header 'Authorization: Bearer <access_token>' \
--header 'Content-Type: application/json;charset=UTF-8'
```

### Récupérer les services Matrix42

```bash
curl --location 'https://<matrix42_address>/m42Services/api/data/fragments/SPSArticleClassBase?columns=ID' \
--header 'Authorization: Bearer <access_token>' \
--header 'Content-Type: application/json;charset=UTF-8'
```

### Récupérer les actifs Matrix42

```bash
curl --location 'https://<matrix42_address>/m42Services/api/data/fragments/SPSComputerClassBase?columns=ID' \
--header 'Authorization: Bearer <access_token>' \
--header 'Content-Type: application/json;charset=UTF-8'
```

### Récupérer les catégories Matrix42

```bash
curl --location 'https://<matrix42_address>/m42Services/api/data/fragments/SPSScCategoryClassBase?columns=ID' \
--header 'Authorization: Bearer <access_token>' \
--header 'Content-Type: application/json;charset=UTF-8'
```

### Ouvrir un ticket

Les données de la commande ci-dessous ne sont qu'un exemple. Les champs `Priority`, `Impact`, `Urgency`,
`User`, `ResponsibleUser`, `ResponsibleRole`, `Service`, `Asset` et `Category` sont tous facultatifs.
Les champs `User`/`ResponsibleUser`/`ResponsibleRole`/`Service`/`Asset`/`Category` attendent l'identifiant (guid)
de l'objet Matrix42 correspondant.

```bash
curl --location 'https://<matrix42_address>/m42Services/api/ticket/Create?activityType=<activity_type_id>' \
--header 'Content-Type: application/json;charset=UTF-8' \
--header 'Authorization: Bearer <access_token>' \
--data '{
    "Subject": "This a test ticket",
    "DescriptionHTML": "Believe it or not, but it is just a test.",
    "Priority": 2
}'
```

### Fermer un ticket

```bash
curl --location 'https://<matrix42_address>/m42Services/api/ticket/close' \
--header 'Content-Type: application/json;charset=UTF-8' \
--header 'Authorization: Bearer <access_token>' \
--data '{
    "ObjectIds": ["<ticket_id>"],
    "Comments": "<p>Closed from Centreon</p>"
}'
```
