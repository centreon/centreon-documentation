---
id: ot-easyvista
title: EasyVista API SOAP
description: "Configurez le fournisseur EasyVista API SOAP de Centreon Open Tickets. Ce fournisseur est obsolète et remplacé par la version API REST d'EasyVista."
---

> Les services web **SOAP** de Service Manager ne sont plus maintenus. Nous vous recommandons donc d'utiliser la [version **API REST**](./ot-easyvista-rest-api.md) pour bénéficier des dernières améliorations et fonctionnalités.

## Fonctionnement

Le fournisseur Open Tickets EasyVista utilise l'API SOAP d'EasyVista pour ouvrir des incidents
à partir de vos alertes de supervision.

![architecture](../../assets/integrations/open-tickets/ot-easyvista-architecture.png)

## Compatibilité

Cette intégration est compatible (au minimum) avec les versions d'EasyVista
suivantes :

**À déterminer**

## Prérequis

Vous devez [configurer Open Tickets](../../alerts-notifications/ticketing.md) pour que les ressources (hôtes et services) puissent recevoir un numéro de ticket.

Notre fournisseur nécessite les paramètres suivants :

| Paramètre       | Exemple de valeur         |
| --------------- | ------------------------- |
| Address         | 192.168.0.27              |
| Webservice Path | /WebService/SmoBridge.php |
| Username        | centreon                  |
| Password        | MyPassword                |
| Timeout         | 60                        |

## Fonctionnalités

Actuellement, le fournisseur peut ouvrir un ticket avec les paramètres suivants :

  - Demandeur (Requestor)
  - Urgence (Urgency)
  - Sévérité (Severity)
  - Asset
  - Référence externe (External reference)
  - Téléphone (Phone)
  - Destinataire (Recipient)
  - Origine (Origin)
  - CI
