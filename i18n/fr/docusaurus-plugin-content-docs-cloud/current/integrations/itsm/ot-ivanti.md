---
id: ot-ivanti
title: Ivanti
description: "Comment configurer le fournisseur de tickets Ivanti pour ouvrir et fermer des incidents depuis vos alertes, avec champs personnalisés et tests"
---

Le fournisseur Open Tickets Ivanti utilise le serveur Ivanti pour ouvrir des incidents à partir de vos alertes de supervision.

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers Ivanti) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✓ | ✓ |

## Prérequis

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | Ivanti | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- Clé d'API REST

Ce compte doit au minimum pouvoir ouvrir un ticket avec l'**API /HEAT/api/odata/businessobject** via l'**endpoint /incidents**.

Selon la configuration de votre règle Open Tickets, le connecteur tentera également d'accéder aux endpoints d'API suivants :

- /Categorys
- /Employees
- /standarduserteams

Des commandes de test à exécuter depuis votre serveur central Centreon sont disponibles dans la section [Commandes de test](#commandes-de-test).

## Données récupérées

Ce connecteur Open Tickets peut récupérer les informations suivantes depuis votre serveur Ivanti :

- Catégories
- Utilisateurs
- Équipes

> Pour plus d'informations sur les données récupérées par un connecteur Open Tickets, consultez le [chapitre sur les données récupérées](../../alerts-notifications/ticketing/mapping.md) de la documentation générale d'Open Tickets.

## Données supplémentaires

Ce connecteur Open Tickets peut également envoyer les informations suivantes lors de l'ouverture d'un ticket :

- Urgence
- Impact
- Service
- Source
- Lien vers le profil (Profile Link)
- Lien vers un autre contact (Alternate Contact Link)

Ces informations ne sont pas récupérées depuis Ivanti. Elles sont configurées dans votre règle Open Tickets sous forme de [listes personnalisées](../../alerts-notifications/ticketing/mapping.md#custom-list-definition).

## Champs personnalisés Ivanti

Avec le connecteur Ivanti, vous pouvez envoyer des champs que le connecteur ne gère pas par défaut. Les valeurs de ces champs doivent être configurées dans votre règle Open Tickets. Cela demande des actions et une syntaxe spécifiques, décrites dans cette section.

### Ajouter un champ personnalisé dans la configuration du fournisseur

- Ajoutez une nouvelle entrée **Mapping ticket arguments** avec le bouton **+ Add a new entry**.
  - Dans le champ **Argument**, sélectionnez **Ivanti Custom Field**.
  - Dans le champ **Value**, saisissez `{$select._cf_<your_field_name>.value}` en remplaçant `<your_field_name>` par le nom de votre champ personnalisé dans Ivanti. Par exemple, pour un champ personnalisé **city**, la valeur sera **\{$select._cf_city.value\}**.

- Ajoutez une nouvelle entrée **List** pour votre champ personnalisé avec le bouton **+Add a new entry**.
  - Dans le champ **Id**, vous **devez** conserver la même syntaxe que précédemment. Ainsi, pour un champ personnalisé **_cf_city**, l'Id sera **_cf_city**.
  - Dans le champ **Label**, saisissez un libellé explicite.
  - Dans le champ **Type**, sélectionnez **Custom**.
  - Les paramètres **Filters**, **Mandatory** et **Sort** sont facultatifs.

- Ajoutez une nouvelle entrée **Custom list definitions** pour votre champ personnalisé avec le bouton **+Add a new entry**. C'est ici que vous définissez les valeurs possibles de vos champs.
  - Dans le champ **Id**, vous **devez** conserver la même syntaxe que précédemment. Ainsi, pour un champ personnalisé **_cf_city**, l'Id sera **_cf_city**.
  - Dans le champ **Value**, indiquez généralement la valeur qui sera envoyée à Ivanti. Pour un champ ville, il peut s'agir par exemple du code postal.
  - Dans le champ **Label**, indiquez une valeur explicite pour vos utilisateurs (plus lisible). Dans notre exemple, il s'agira du nom de la ville.
  - Le paramètre **Default** est facultatif.

## Commandes de test

Les commandes curl ci-dessous doivent être exécutées depuis votre serveur central. Remplacez tous les éléments entre `<>` : par exemple, `<ivanti_address>` peut être remplacé par `my_ivanti.local`.

Si vous utilisez l'authentification par nom d'utilisateur et mot de passe, remplacez la partie `--header 'Authorization: Bearer <token>'` par `-u '<user>:<password>'`.

### Ouvrir un ticket

```bash
curl -X POST 'https://<ivanti_address>/HEAT/api/odata/businessobject/incidents' \
--header 'Content-Type: application/json' \
--header 'Authorization: rest_api_key=<REST_API_KEY>' \
--data '{"Symptom":"can not find my homework","Subject":"My dog ate my homework","Status":"Logged"}'
```

### Fermer un ticket

```bash
curl -X PATCH 'https://<ivanti_address>/HEAT/api/odata/businessobject/incidents(<ticket_id>)' \
--header 'Content-Type: application/json' \
--header 'Authorization: rest_api_key=<REST_API_KEY>' \
--data '{"Status":"Closed"}'
```

### Récupérer les catégories Ivanti

```bash
curl -X GET 'https://<ivanti_address>/HEAT/api/odata/businessobject/Categorys' \
--header 'Content-Type: application/json' \
--header 'Authorization: rest_api_key=<REST_API_KEY>'
```

### Récupérer les utilisateurs Ivanti

```bash
curl -X GET 'https://<ivanti_address>/HEAT/api/odata/businessobject/Employees' \
--header 'Content-Type: application/json' \
--header 'Authorization: rest_api_key=<REST_API_KEY>'
```

### Récupérer les équipes Ivanti

```bash
curl -X GET 'https://<ivanti_address>/HEAT/api/odata/businessobject/standarduserteams' \
--header 'Content-Type: application/json' \
--header 'Authorization: rest_api_key=<REST_API_KEY>'
```
