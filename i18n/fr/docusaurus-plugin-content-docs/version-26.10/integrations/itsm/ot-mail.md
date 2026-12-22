---
id: ot-mail
title: Mail
description: "Configurez le fournisseur Mail de Centreon Open Tickets pour ouvrir des tickets sur vos alertes de supervision par e-mail, via votre serveur SMTP."
---

Le fournisseur Open Tickets Mail utilise le serveur SMTP pour ouvrir des incidents à partir de vos alertes de supervision.

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (depuis l'e-mail) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✘ | ✘ |

## Prérequis

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | Serveur SMTP | TCP/25 (smtp) |

### Informations de messagerie

Vous avez besoin des informations suivantes :

- l'adresse e-mail du destinataire

## Commandes de test

```bash
echo "This is a test" | s-nail -r "<from_address>" -s "this is a test ticket"  <to_address>
```
