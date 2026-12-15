---
id: ot-easyvista-rest-api
title: EasyVista RestAPI
description: "Configurez le fournisseur de tickets EasyVista utilisant l'API REST d'EasyVista, y compris les champs personnalisés et les tests du connecteur"
---

Le fournisseur Open Tickets EasyVista utilise l'API REST d'EasyVista pour ouvrir des incidents à partir de vos alertes de supervision.

## Fonctionnalités

| Ouvrir un ticket | Fermer un ticket (de Centreon vers EasyVista) | Gérer les champs personnalisés |
| -- | -- | -- |
| ✓ | ✓ | ✓ |

## Prérequis

Vous devez [configurer Open Tickets](../../alerts-notifications/ticketing.md) pour que les ressources (hôtes et services) puissent recevoir un numéro de ticket.

### Flux réseau

| Source | Destination | Protocol/Port |
| -- | -- | -- |
| Serveur central Centreon | Easyvista | TCP/443 (https) ou TCP/80 (http) |

### Compte

Vous avez besoin des informations suivantes :

- Compte
- Mot de passe ou jeton

Ce compte doit pouvoir ouvrir un ticket via l'**endpoint d'API /requests**.
Selon la configuration de votre règle Open Tickets, le connecteur tentera également d'accéder à l'endpoint d'API suivant :
- /assets

Des commandes de test à exécuter depuis votre serveur central Centreon sont disponibles dans la section [Commandes de test](#commandes-de-test).

### Mot de passe du compte ou jeton

Vous pouvez utiliser :
- un jeton d'API,
- ou la méthode du mot de passe utilisateur, en définissant le paramètre **Use token** à 1 (un jeton sera nécessaire) ou à 0 (l'utilisateur et le mot de passe seront utilisés).

## Données récupérées

Ce connecteur Open Tickets peut récupérer les informations suivantes depuis votre serveur EasyVista :
- Assets

> Pour plus d'informations sur les données récupérées par un connecteur Open Tickets, consultez le [chapitre sur les données récupérées](../../alerts-notifications/ticketing/mapping.md) de la documentation générale d'Open Tickets.

## Assets

Toutes les informations envoyées à EasyVista proviennent de Centreon, à l'exception des assets. Pour les récupérer, utilisez la syntaxe suivante dans le champ **Filter** de la définition des listes (**Lists**) : **search=field1:value1,field2:value2**. Pour plus d'informations, consultez la [documentation d'EasyVista](https://wiki.easyvista.com/xwiki/bin/view/Documentation/Integration/WebService%20REST/REST%20API%20-%20See%20a%20list%20of%20assets/).

![architecture](../../assets/alerts/ticketing/easy-vista-rest/filters.png)

## Installer le fournisseur EasyVistaRest

1. [Téléchargez](https://share.centreon.com/s/qypnoTgYfxHejaS) le dossier **EasyVistaRest** dans **/usr/share/centreon/www/modules/centreon-open-tickets/providers** sur le serveur central ou sur un serveur distant.

2. Modifiez le fichier **/usr/share/centreon/www/modules/centreon-open-tickets/providers/register.php** en ajoutant à la fin une ligne pour EasyVistaRest, comme ceci :

  ```shell
  $register_providers['RequestTracker2'] = 12;
  $register_providers['Itop'] = 13;
  $register_providers['EasyVistaRest'] = 14;
  ```
  
## Configurer votre serveur EasyVista

Vous devrez peut-être configurer votre serveur EasyVista pour qu'il puisse recevoir des données de Centreon. Consultez la documentation d'EasyVista. Assurez-vous qu'EasyVista peut recevoir les données envoyées par Centreon : les flux ne doivent être bloqués ni par la configuration d'EasyVista, ni par un équipement de sécurité.

## Configurer le connecteur dans Centreon

1. Dans Centreon, allez à la page **Configuration > Notifications > Règles** pour configurer Centreon Open Tickets. Le formulaire **Rules** s'ouvre.

2. Cliquez sur **Add** et saisissez un nouveau nom de règle (**Rule name**) pour EasyVistaRest.

3. Sélectionnez **EasyVistaRest** dans la liste **Provider**.

### Définir les paramètres obligatoires

Vous devez renseigner les paramètres suivants dans la section **Easyvista Rest Api** :

- **Address** : adresse IP du serveur EasyVista sur lequel vous voulez ouvrir des tickets.
- **API path**
- **Account** : compte utilisateur permettant d'accéder à l'API.
- **Bearer token or account password** : il est recommandé d'utiliser un jeton d'API (Bearer token), mais vous pouvez aussi utiliser une authentification standard. Si vous utilisez un **Bearer token**, consultez la [documentation d'EasyVista](https://wiki.easyvista.com/xwiki/bin/view/Documentation/Integration/WebService%20REST/?language=en#HProcedures).
- **Use token** : saisissez **0** si vous utilisez une authentification standard.

### Ajouter des champs personnalisés EasyVista

EasyVista vous permet de créer des champs personnalisés dans le formulaire de vos tickets. Comme ces champs ne sont pas standard, Open Tickets ne permet de les configurer que manuellement. Cela nécessite une syntaxe et des actions spécifiques. Cette section vous guide dans cette configuration.

#### Ajouter un champ personnalisé dans la configuration du fournisseur

- Ajoutez une nouvelle entrée **Mapping ticket arguments** à l'aide du bouton **+ Add a new entry**.
  - Dans le champ **Argument**, sélectionnez **Custom Field**.
  - Dans le champ **Value**, saisissez `{$select.e_<your_field_name>.value}`, en remplaçant `<your_field_name>` par le nom de votre champ personnalisé dans EasyVista. Par exemple, pour un champ personnalisé **city**, vous saisiriez **\{$select.e_city.value\}**.

![arg list](../../assets/alerts/ticketing/easy-vista-rest/custom_field.png)

- Ajoutez une nouvelle entrée **List** pour votre champ personnalisé à l'aide du bouton **+Add a new entry**.
  - Dans le champ **Id**, vous **devez** reprendre la même syntaxe que précédemment. Ainsi, pour un champ personnalisé *e_city*, l'Id sera **e_city**.
  - Dans le champ **Label**, saisissez un libellé explicite.
  - Dans le champ **Type**, sélectionnez **Custom**.
  - Les paramètres **Filters**, **Mandatory** et **Sort** sont facultatifs.

![list](../../assets/alerts/ticketing/easy-vista-rest/custom_type.png)

- Ajoutez de nouvelles entrées **Custom list definitions** pour votre champ personnalisé à l'aide du bouton **+Add a new entry**. C'est ici que vous définissez les valeurs possibles de vos champs.
  - Dans le champ **Id**, vous **devez** reprendre la même syntaxe que précédemment. Ainsi, pour un champ personnalisé *e_city*, l'Id sera **e_city**.
  - Dans le champ **Value**, indiquez généralement la valeur qui sera envoyée à EasyVista. Dans l'exemple ci-dessous, nous avons indiqué le code postal de chaque ville.
  - Dans le champ **Label**, indiquez une valeur explicite pour vos utilisateurs (plus lisible). Dans notre exemple, il s'agit donc du nom de la ville.
  - Le paramètre **Default** est facultatif.

Comme le montre l'exemple ci-dessous, dans **Mapping ticket arguments**, vous pouvez aussi utiliser `{$select.e_<your_field_name>.placeholder}` au lieu de `{$select.e_<your_field_name>.value}` si vous souhaitez envoyer le nom de la ville plutôt que son code postal.

![custom list](../../assets/alerts/ticketing/easy-vista-rest/custom_list.png)

## Paramètre CI

Vous pouvez envoyer le champ CI à EasyVista. Une fois configuré (voir [listes personnalisées](../../alerts-notifications/ticketing/mapping.md#custom-list-definition) pour plus d'informations), il envoie soit le nom de l'hôte, soit un groupe d'hôtes sélectionné si vous cochez l'option « Use hostgroup name as CI ». Lorsque vous ouvrez un ticket sur plusieurs hôtes à la fois, seuls les groupes auxquels appartiennent tous ces hôtes peuvent être sélectionnés. Toujours dans le cas d'une sélection de plusieurs hôtes, si vous n'utilisez pas la fonctionnalité de groupe d'hôtes, vous devrez sélectionner l'un des noms d'hôtes comme CI.

![custom list](../../assets/alerts/ticketing/easy-vista-rest/openticket_demo.gif)

## Commandes de test

Les commandes curl ci-dessous doivent être exécutées depuis votre serveur central. Remplacez tous les éléments entre `<>` : par exemple, `<easy_vista_address>` peut être remplacé par `my_ezv.local`.

Si vous utilisez l'authentification par utilisateur et mot de passe, remplacez la partie `--header 'Authorization: Bearer <token>'` par `-u '<user>:<password>'`.

### Ouvrir un ticket

```bash
curl 'https://<easy_vista_address>/api/v1/requests' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer <token>' \
--data '{"requests":[{"catalog_guid:"1234","catalog_code":"1234"}]}'
```

### Fermer un ticket

```bash
curl -X PUT 'https://<easy_vista_address>/api/v1/requests/<ticket_id>' -H
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer <token>' \
--data '{"closed":{}}'
```

### Récupérer les assets EasyVista

Sans filtre :

```bash
curl -X GET 'https://<easy_vista_address>/api/v1/assets/?fields=asset_tag,HREF' -H
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer <token>'
```

Avec filtres :

```bash
curl -X GET 'https://<easy_vista_address>/api/v1/assets/?fields=asset_tag,HREF&search=<field>:<value>' -H
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer <token>'
```
