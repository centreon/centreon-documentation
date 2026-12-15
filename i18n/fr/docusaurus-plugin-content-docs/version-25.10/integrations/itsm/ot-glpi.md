---
id: ot-glpi
title: GLPI
description: "Configurez le fournisseur GLPI de Centreon Open Tickets basé sur l'ancien plugin webservice, compatible avec GLPI 8.5 à 9.0. Préférez la version API REST."
---

> Les services web de GLPI ne sont plus maintenus. Nous vous recommandons donc d'utiliser la version API REST pour bénéficier des dernières améliorations et fonctionnalités.

## Fonctionnement

Le fournisseur Glpi utilise le plugin webservice de Glpi pour récupérer les données
nécessaires à l'ouverture d'un ticket.

![architecture](../../assets/integrations/open-tickets/ot-glpi-rest-api-architecture.png)

## Compatibilité

Ce connecteur est compatible (au minimum) avec les versions de Glpi suivantes :

  - de 8.5 à 9.0

## Prérequis

Vous devez [configurer Open Tickets](../../alerts-notifications/ticketing.md) pour que les ressources (hôtes et services) puissent recevoir un numéro de ticket.

Notre fournisseur nécessite les paramètres suivants :

| Paramètre | Exemple de valeur                    |
| --------- | ------------------------------------ |
| Address   | 192.168.0.6                          |
| Username  | centreon                             |
| Password  | MyPassword                           |
| Path      | /glpi/plugins/webservices/xmlrpc.php |
| Timeout   | 60                                   |

## Fonctionnalités

Actuellement, le fournisseur peut récupérer les objets suivants depuis Glpi :

  - Entités
  - Catégories ITIL
  - Groupes

Il renseigne également les paramètres suivants à partir d'une liste prédéfinie dans Centreon.
Vous pouvez enrichir ces listes dans la configuration du fournisseur, car il s'agit de
[listes personnalisées](../../alerts-notifications/ticketing.md).

  - Urgence
  - Impact
