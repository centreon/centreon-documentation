---
id: ot-serena-itsm
title: Serena ITSM
description: "Configurez le fournisseur Serena ITSM de Centreon Open Tickets pour ouvrir des incidents à partir des alertes de supervision via l'API SOAP de Serena ITSM."
---

Le fournisseur Open Tickets Serena ITSM utilise le serveur Serena ITSM pour ouvrir des incidents à partir de vos alertes de supervision.

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers Serena ITSM) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✘ | ✘ |

## Prérequis

### Flux réseau

| Source | Destination | Protocole/Port |
| -- | -- | -- |
| Serveur central Centreon | Serena ITSM | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- Nom d'utilisateur
- Mot de passe

Ce compte doit au minimum pouvoir ouvrir un ticket via l'endpoint d'API SOAP **gsoap/gsoap_ssl.dll?XXXXXX**, où **XXXXXX** est l'espace de noms qui sera utilisé.

La section [Commandes de test](#commandes-de-test) présente des commandes de test que vous pouvez exécuter depuis votre serveur central Centreon.

## Données envoyées

Ce connecteur Open Tickets peut envoyer les informations suivantes lors de l'ouverture d'un ticket :

- ID du projet
- Catégorie
- Sous-catégorie
- Détails de la sous-catégorie

## Commandes de test

Exécutez les commandes curl ci-dessous depuis votre serveur central. Remplacez tous les éléments entre `<>`. Par exemple, remplacez `<URL>` par `http://127.0.0.1//gsoap/gsoap_ssl.dll?XXXXXX`.

Dans la **partie --data** de la commande curl, remplacez toutes les informations `<EN MAJUSCULES>` par les valeurs appropriées (par exemple, remplacez `<TITLE>` par « Test ticket »).

### Ouvrir un ticket

Les données de la commande ci-dessous ne sont qu'un exemple. Votre serveur Serena ITSM peut exiger que vous ajoutiez des données obligatoires.

```bash
curl --location 'https://<URL>' \
--header 'text/xml;charset=UTF-8' \
--header 'SOAPAction: ae:CreatePrimaryItem' \
--data '<?xml version="1.0"?>
<SOAP-ENV:Envelope
  xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/"
  SOAP-ENV:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
<SOAP-ENV:Body>
<ae:CreatePrimaryItem xmlns:ae="urn:XXXXXXX">
    <ae:auth>
        <ae:userId><USERNAME></ae:userId>
        <ae:password><![CDATA[<PASSWORD>]]></ae:password>
        <ae:hostname></ae:hostname>
        <ae:loginAsUserId></ae:loginAsUserId>
    </ae:auth>
    <ae:project>
        <ae:displayName></ae:displayName>
        <ae:id><PROJECT_ID></ae:id>
        <ae:uuid></ae:uuid>
        <ae:fullyQualifiedName></ae:fullyQualifiedName>
    </ae:project>
    <ae:parentItem></ae:parentItem>
    <ae:item>
        <ae:id>
                <ae:displayName></ae:displayName>
                <ae:id></ae:id>
                <ae:uuid></ae:uuid>
                <ae:tableId></ae:tableId>
                <ae:tableIdItemId></ae:tableIdItemId>
                <ae:issueId></ae:issueId>
        </ae:id>
        <ae:itemType></ae:itemType>
        <ae:project>
                <ae:displayName></ae:displayName>
                <ae:id></ae:id>
                <ae:uuid></ae:uuid>
                <ae:fullyQualifiedName></ae:fullyQualifiedName>
        </ae:project>
        <ae:title><![CDATA[<TITLE>]]></ae:title>
        <ae:description><![CDATA[<TICKET CONTENT>]]></ae:description>
        <ae:createdBy>
                <ae:displayName></ae:displayName>
                <ae:id></ae:id>
                <ae:uuid></ae:uuid>
                <ae:loginId></ae:loginId>
        </ae:createdBy>
        <ae:createDate></ae:createDate>
        <ae:modifiedBy>
                <ae:displayName></ae:displayName>
                <ae:id></ae:id>
                <ae:uuid></ae:uuid>
                <ae:loginId></ae:loginId>
        </ae:modifiedBy>
        <ae:modifiedDate></ae:modifiedDate>
        <ae:activeInactive></ae:activeInactive>
        <ae:state>
                <ae:displayName></ae:displayName>
                <ae:id></ae:id>
                <ae:uuid></ae:uuid>
                <ae:isClosed></ae:isClosed>
        </ae:state>
        <ae:owner>
                <ae:displayName></ae:displayName>
                <ae:id></ae:id>
                <ae:uuid></ae:uuid>
                <ae:loginId></ae:loginId>
        </ae:owner>
        <ae:url/>
        <ae:subtasks/>

    </ae:item>
</ae:CreatePrimaryItem>
</SOAP-ENV:Body>
</SOAP-ENV:Envelope>
'
```
