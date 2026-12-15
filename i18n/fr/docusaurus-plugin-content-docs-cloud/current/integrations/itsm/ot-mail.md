---
id: ot-mail
title: Mail
description: "Comment configurer le fournisseur de tickets Mail, qui s'appuie sur un serveur SMTP pour envoyer vos incidents par e-mail, avec une commande de test"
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
