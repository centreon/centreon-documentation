---
id: ot-bmc-footprints-11
title: BMC Footprints 11
description: "Configurez le fournisseur BMC Footprints 11 de Centreon Open Tickets pour ouvrir des incidents à partir des alertes via l'API SOAP de BMC Footprints."
---

## Fonctionnement

Le fournisseur Open Tickets BMC Footprints 11 utilise l'API SOAP de BMC Footprints pour ouvrir
des incidents à partir de vos alertes de supervision.

![architecture](../../assets/integrations/open-tickets/ot-bmc-footprint-architecture.png)

## Compatibilité

Cette intégration est compatible (au minimum) avec les versions suivantes de
BMC Footprints :

  - 11.x

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers BMC Footprints) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✘ | ✘ |

## Prérequis

Avant d'aller plus loin, assurez-vous d'avoir correctement configuré
[centreon-open-ticket](../../alerts-notifications/ticketing.md)
sur votre instance Centreon.

Ce fournisseur nécessite les paramètres suivants :

| Paramètre       | Exemple de valeur       |
| --------------- | ----------------------- |
| Address         | 10.11.12.13             |
| Webservice Path | /MRcgi/MRWebServices.pl |
| Action          | /MRWebServices          |
| Username        | centreon                |
| Password        | MyPassword              |
| Timeout         | 60                      |

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | BMC Footprints | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- Nom d'utilisateur
- Mot de passe

Ce compte doit pouvoir ouvrir un ticket via l'action **MRWebServices** de l'API SOAP.
La section [Commandes de test](#commandes-de-test) fournit des commandes que vous pouvez exécuter depuis votre serveur central Centreon.

## Données envoyées

Lors de l'ouverture d'un ticket, ce fournisseur Open Tickets peut envoyer les informations suivantes :

- Project ID
- Priority
- Assignee
- Status

## Commandes de test

Exécutez les commandes curl ci-dessous depuis votre serveur central. Remplacez tous les éléments entre `<>`. Par exemple, vous pouvez remplacer `<footprints_address>` par `my_footprints.local`.

Dans la partie **--data** de la commande curl, remplacez toutes les informations `<EN MAJUSCULES>` par les valeurs appropriées (par exemple, vous pouvez remplacer `<TITLE>` par "Ticket de test").

### Ouvrir un ticket

Les données de la commande ci-dessous ne sont qu'un exemple : votre serveur Footprints peut exiger des données obligatoires supplémentaires.

```bash
curl --location 'https://<footprints_address>/<footprints_action>' \
--header 'text/xml;charset=UTF-8' \
--header 'SOAPAction: https://<footprints_address>/<footprints_action>#MRWebServices__createIssue' \
--data '<?xml version="1.0" encoding="UTF-8"?>
          <soap:Envelope
              xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
              xmlns:soapenc="http://schemas.xmlsoap.org/soap/encoding/"
              xmlns:xsd="http://www.w3.org/2001/XMLSchema"
              soap:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"
              xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
          <soap:Body>
              <MRWebServices__createIssue
                  xmlns="https://<footprints_address>/<footprints_action>">
                  <c-gensym3 xsi:type="xsd:string"><USERNAME></c-gensym3>
        <c-gensym5 xsi:type="xsd:string"><![CDATA[<PASSWORD>]]></c-gensym5>
        <c-gensym7 xsi:type="xsd:string"/>
        <c-gensym9>
            <assignees
                soapenc:arrayType="xsd:string[1]" xsi:type="soapenc:Array">
                <item xsi:type="xsd:string"><ASSIGNEE></item>
            </assignees>
            <projfields><PROJECT_NAME> xsi:type="xsd:string"><PROJECT_VALUE></<PROJECT_NAME></projfields>
          
            <status xsi:type="xsd:string"><STATUS></status>
            <projectID xsi:type="xsd:int"><PROJECT_ID></projectID>
            <title xsi:type="xsd:string"><![CDATA[<TITLE>]]></title>
            <description xsi:type="xsd:string"><![CDATA[<DESCRIPTION>]]></description>
        </c-gensym9>
    </MRWebServices__createIssue>
</soap:Body>
</soap:Envelope>
'
```

## Possibilités

Actuellement, le fournisseur peut ouvrir un ticket.
