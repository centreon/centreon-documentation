---
id: ot-itop
title: iTop
description: "Configurez le fournisseur de tickets iTop qui se connecte à votre serveur iTop via son API REST, avec les prérequis du compte et des commandes de test"
---

## Fonctionnement

Le fournisseur iTop se connecte à votre serveur iTop et récupère des données via
l'API REST d'iTop. Les données sont actualisées dynamiquement en fonction de vos choix.
Comme il récupère de nombreux objets de configuration depuis iTop, il les met en
cache. Le cache est vidé lorsque vous vous déconnectez ou au bout de 10 heures.

![architecture](../../assets/integrations/open-tickets/ot-itop-architecture.png)

## Compatibilité

Cette intégration est compatible (au minimum) avec les versions d'iTop suivantes :

  - 1.4
  - 1.3

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers iTop) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✓ | ✘ |

## Prérequis

Vous devez [configurer Open Tickets](../../alerts-notifications/ticketing.md) pour que les ressources (hôtes et services) puissent recevoir un numéro de ticket.

Notre fournisseur nécessite les paramètres suivants :

| Paramètre   | Exemple de valeur   |
| ----------- | ------------------- |
| Address     | 10.30.2.22/itop/web |
| API version | 1.4                 |
| Username    | admin               |
| Password    | itop                |
| Protocol    | https               |
| Timeout     | 60                  |

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | iTop | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- Adresse d'iTop (également appelée app token)
- Nom d'utilisateur
- Mot de passe

Ce compte doit au minimum pouvoir ouvrir un ticket avec la **classe UserRequest** via l'**opération d'API core/create**.

Selon la configuration de votre règle Open Tickets, le connecteur tentera également d'accéder aux classes suivantes avec l'**opération core/get** :

- Person
- Organization
- Service
- ServiceSubcategory

Il utilisera également l'**opération core/update** lors de la fermeture d'un ticket depuis Centreon.

Des commandes de test à exécuter depuis votre serveur central Centreon sont disponibles dans la section [Commandes de test](#commandes-de-test).

## Données récupérées

Ce connecteur Open Tickets peut récupérer les informations suivantes depuis votre serveur iTop :

- Demandeur (Person)
- Organisation (Organization)
- Service
- Sous-catégorie de service (ServiceSubcategory)

Pour plus d'informations sur les données récupérées par un connecteur Open Tickets, consultez le [chapitre sur les données récupérées](../../alerts-notifications/ticketing/mapping.md) de la documentation générale d'Open Tickets.

## Données supplémentaires

Ce connecteur Open Tickets peut également envoyer les informations suivantes lors de l'ouverture d'un ticket :

- Urgence
- Impact
- Origine

Ces informations ne sont pas récupérées depuis iTop. Elles sont configurées dans votre règle Open Tickets sous forme de [listes personnalisées](../../alerts-notifications/ticketing/mapping.md#custom-list-definition).

## Commandes de test

Les commandes curl ci-dessous doivent être exécutées depuis votre serveur central. Remplacez tous les éléments entre `<>` : par exemple, `<itop_address>` peut être remplacé par `my_itop.local`.

### Récupérer les organisations iTop

```bash
curl --location 'https://<itop_address>/webservice/rest.php?version=<api_version>' \
--data 'auth_user=<username>&auth_pwd=<password>&json_data={"operation":"core/get","class":"Organization","key":"SELECT Organization WHERE status=\'active\'","output_fields":"name"}'
```

### Récupérer les demandeurs iTop (personnes)

```bash
curl --location 'https://<itop_address>/webservice/rest.php?version=<api_version>' \
--data 'auth_user=<username>&auth_pwd=<password>&json_data={"operation":"core/get","class":"Person","key":"SELECT Person WHERE status=\'active\' AND org_id = <org_id>","output_fields":"friendlyname"}'
```

### Récupérer les services iTop

```bash
curl --location 'https://<itop_address>/webservice/rest.php?version=<api_version>' \
--data 'auth_user=<username>&auth_pwd=<password>&json_data={"operation":"core/get","class":"Service","key":"SELECT Service WHERE org_id = <org_id>","output_fields":"friendlyname"}'
```

### Récupérer les sous-catégories de service iTop

```bash
curl --location 'https://<itop_address>/webservice/rest.php?version=<api_version>' \
--data 'auth_user=<username>&auth_pwd=<password>&json_data={"operation":"core/get","class":"Service","key":"SELECT ServiceSubcategory WHERE service_id = <service_id>","output_fields":"friendlyname"}'
```

### Ouvrir un ticket

Les données de la commande ci-dessous ne sont qu'un exemple : votre serveur iTop peut exiger des données obligatoires supplémentaires.

```bash
curl --location 'https://<itop_address>/webservice/rest.php?version=<api_version>' \
--data 'auth_user=<username>&auth_pwd=<password>&json_data={"operation":"core/create","class":"UserRequest","output_fields":"id","comment":"Opened from Centreon","fields":{"description":"This is a test","title":"this is a test ticket"}}'
```

### Fermer un ticket

```bash
curl --location 'https://<itop_address>/webservice/rest.php?version=<api_version>' \
--data 'auth_user=<username>&auth_pwd=<password>&json_data={"operation":"core/update","class":"UserRequest","comment":"Closing ticket from Centreon","key":"<ticket_id>","fields":{"status":"closed"}}'
```
