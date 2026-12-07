---
id: ot-otrs-restapi
title: OTRS RestAPI
description: "Configurez le fournisseur OTRS de Centreon Open Tickets basé sur l'API REST d'OTRS, y compris l'import du webservice et la configuration pour OTRS 4 et 5."
---

## Fonctionnement

Le fournisseur OTRS utilise l'API REST d'OTRS pour récupérer les données nécessaires à l'ouverture d'un
ticket.

![architecture](../../assets/integrations/open-tickets/ot-otrs-architecture.png)

## Compatibilité

Ce connecteur est compatible (au minimum) avec les versions d'OTRS suivantes :

  - OTRS 5
  - OTRS 4

## Prérequis

Vous devez [configurer Open Tickets](../../alerts-notifications/ticketing.md) pour que les ressources (hôtes et services) puissent recevoir un numéro de ticket.

Notre fournisseur nécessite les paramètres suivants :

| Paramètre       | Exemple de valeur                  |
| --------------- | ---------------------------------- |
| Address         | 192.168.0.8                        |
| Rest link       | nph-genericinterface.pl/Webservice |
| Path            | /otrs                              |
| Webservice name | centreon                           |
| Username        | centreon                           |
| Password        | MyPassword                         |
| Timeout         | 60                                 |

## Données récupérées

Actuellement, le fournisseur peut récupérer les objets suivants depuis OTRS :

  - Files d'attente (Queues)
  - Priorités
  - États
  - Types
  - Utilisateurs clients

## Configuration

Une configuration supplémentaire est malheureusement nécessaire pour récupérer ces données depuis
OTRS.

1.  Copier les fichiers personnalisés du webservice

Copiez le contenu de `extra/Custom` et `extra/Kernal` dans `/opt/otrs/` sur votre
serveur OTRS.

2.  Modifier le fichier de configuration

Ajoutez les lignes suivantes dans le fichier `/opt/otrs/Kernel/Config.pm` :

``` perl
# ---------------------------------------------------- #
# insert your own config settings "here"               #
# config settings taken from Kernel/Config/Defaults.pm #
# ---------------------------------------------------- #
# $Self->{SessionUseCookie} = 0;
# $Self->{CheckMXRecord} = 0;
$Self->{'GenericInterface::Operation::Module'}->{'Priority::PriorityGet'} =  {
    'ConfigDialog' => 'AdminGenericInterfaceOperationDefault',
    'Controller' => 'Priority',
    'Name' => 'PriorityGet'
};
$Self->{'GenericInterface::Operation::Module'}->{'Queue::QueueGet'} =  {
    'ConfigDialog' => 'AdminGenericInterfaceOperationDefault',
    'Controller' => 'Queue',
    'Name' => 'QueueGet'
};
$Self->{'GenericInterface::Operation::Module'}->{'State::StateGet'} =  {
    'ConfigDialog' => 'AdminGenericInterfaceOperationDefault',
    'Controller' => 'State',
    'Name' => 'StateGet'
};
$Self->{'GenericInterface::Operation::Module'}->{'Type::TypeGet'} =  {
    'ConfigDialog' => 'AdminGenericInterfaceOperationDefault',
    'Controller' => 'Type',
    'Name' => 'TypeGet'
};
$Self->{'GenericInterface::Operation::Module'}->{'CustomerUser::CustomerUserGet'} =  {
    'ConfigDialog' => 'AdminGenericInterfaceOperationDefault',
    'Controller' => 'CustomerUser',
    'Name' => 'CustomerUserGet'
};
```

3.  Importer le webservice

Dans l'interface web d'OTRS, utilisez le bouton d'import de web service et sélectionnez le
fichier YAML approprié : `extra/export/otrs4/centreon.yml` ou
`extra/export/otrs5/centreon.yml`.
