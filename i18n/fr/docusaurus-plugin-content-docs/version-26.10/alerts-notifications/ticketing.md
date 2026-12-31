---
id: ticketing
title: Configuration
description: "Configurez Centreon Open Tickets : ajoutez un fournisseur, paramétrez hôtes, services et widgets, gérez les tickets et définissez listes et règles."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Configuration

### Sélectionner un fournisseur de service

La liste des fournisseurs disponibles est actualisée dans la section de documentation
dédiée aux intégrations [ITSM](../integrations/itsm/itsm-overview.md).

Chaque fournisseur a sa propre configuration, cependant, l'ajout d'un
fournisseur dans Centreon peut se faire de la manière suivante.

Rendez-vous dans le menu
`Configuration > Notifications > Open Tickets > Rules` et cliquez sur le
bouton **Add**.

Renseignez le champ **Rule name** et sélectionnez un **Provider**.

Un nouveau formulaire apparaît. Configurez ce dernier en fonction de ses
spécificités.

#### Sécuriser la connexion au fournisseur (HTTPS)

Si Centreon se connecte à votre fournisseur en HTTPS, configurez les options suivantes dans la règle :

- **SSL Verify Peer** : cochez cette case pour vous assurer que la connexion HTTPS utilise un certificat valide.
- **Certificate Authority Info** : si vous avez coché **SSL Verify Peer** et que votre fournisseur utilise un certificat autosigné, saisissez le chemin vers le certificat de l'autorité de certification, par exemple `/etc/pki/tls/certs/my_ca.crt`. Le fichier doit se trouver sur le serveur central.

#### Débuguer une règle

Utilisez le champ **Log level** de la règle pour définir quels messages concernant le module Open Tickets et votre fournisseur sont journalisés : **Error** (valeur par défaut), **Info** ou **Debug**.

Les messages sont enregistrés dans le fichier suivant sur le serveur central : `/var/log/centreon/prod.web.log`.

Exemple de message journalisé au niveau **Debug** :

```text
[2026-12-31T11:16:48.540889+01:00] web.INFO: [open-tickets][GLPI][debug] API response: {"id": 960355, "message": "Item successfully added: 960355"} {"apiAddress":"http://192.168.100.193:3111/glpi/apirest.php/Ticket","method":1,"peerVerify":true,"verifyHost":2,"caCertPath":"","headers":{"1":"Content-Type: application/json"},"httpCode":201,"curlError":""} {"uid":"3be0182","url":"/centreon/widgets/open-tickets/src/ajax/callforwardmodule.php","ip":"192.168.100.191","http_method":"POST","server":"192.168.100.193","referrer":"http://192.168.100.193/centreon/main.get.php?p=103","unique_id":"azYrjnEFFcWK8YWi4sGuhgAAANQ"}
```

### Hôtes et services

Pour que les ressources (hôtes et services) reçoivent un numéro de
ticket, il est nécessaire de leur ajouter une macro personnalisée à leur
configuration.

La meilleure façon est de créer ces macros dans un modèle hôte et un
modèle de service hérité par toutes les ressources.

Rendez-vous dans le menu **Configuration > Hosts > Templates** et
recherchez le modèle **generic-active-host-custom** et éditez ce
dernier. Ajouter la macro **TICKET\_ID** et cliquez sur **Save**.

Rendez-vous dans le menu **Configuration > Services > Templates** et
recherchez le modèle **generic-active-service-custom** et éditez ce
dernier. Ajouter la macro **TICKET\_ID** et cliquez sur **Save**.

### Configuration du widget

Vous pouvez configurer Open Ticket pour qu'il soit intégré dans un widget :
- en utilisant la fonctionnalité **Tableaux de bord** avec le widget **Tableau des ressources**,
- ou en utilisant la fonctionnalité **Vues personnalisées (legacy)**.

<Tabs groupId="sync" queryString>
<TabItem value="Tableaux de bord" label="Tableaux de bord">

> Dans la fonctionnalité **Tableaux de bord**, Open Ticket est disponible via le widget **Tableau des ressources**, dans la liste des événements.

Pour utiliser **Open Ticket**, vous devez l'ajouter à un tableau de bord.

1. Allez dans le menu **Accueil > Tableaux de bord**, sélectionnez votre tableau de bord et ajoutez un widget **Tableau des ressources**.

2. Renseignez les propriétés.

3. Définissez les paramètres de vos tickets dans la section **Gestion des tickets**.
   - Dans **Règle (fournisseur de tickets)**, vous pouvez choisir d'afficher les **Ressources sans ticket** ou les **Ressources liés à un ticket**.
   - Dans **Afficher les boutons de création de tickets**, vous pouvez **Activer la création de tickets pour les hôtes** et **Activer la création de tickets pour les services**.

4. Enregistrez vos modifications.

Votre tableau de bord affiche maintenant le widget **Tableau des ressources** contenant les ressources avec ou sans ticket.

> Vous pouvez également fermer les tickets directement à partir du widget.

</TabItem>
<TabItem value="Vues personnalisees (legacy)" label="Vues personnalisées (legacy)">

Pour utiliser le widget, vous devez l'ajouter dans une vue personnalisée. 

1. Allez dans le menu **Accueil > Vues personnalisées**, sélectionnez votre vue et cliquez sur le bouton **Ajouter widget**.

2. Définissez un titre pour votre widget (par exemple: Open-Tickets) et
sélectionnez le widget **Open Tickets**. Faites la même manipulation
pour ajouter à nouveau ce widget.

3. Sur le premier widget, pour ouvrir le ticket, cliquez sur le bouton de
**configuration** :
   - Sélectionnez la règle **Rule** précédemment définie.
   - Ne cochez pas la case **Opened Tickets**.
   - Sélectionnez d'autres filtres.
   -  Ne cochez pas les cases **Display Ticket ID** et **Display Ticket Time**.

4. Sur le deuxième widget, pour afficher les tickets ouverts, cliquez sur le bouton de **configuration** :
   - Sélectionnez la règle **Rule** précédemment définie.
   - Cochez la case **Opened Tickets**.
   - Sélectionnez d'autres filtres.
   - Cochez les cases **Display Ticket ID** et **Display Ticket Time**.

</TabItem>
</Tabs>

## Guide utilisateur

### Créer un ticket

- Pour ouvrir un ticket, sélectionnez la ressource à l'aide de la case à
cocher et dans le menu **– Plus d'actions –** sélectionnez l'action
requise.
- Une fenêtre s'ouvre pour saisir un commentaire. Une fois saisi, cliquez sur
le bouton **Open** pour créer le ticket.
- Une fois le ticket créé, l'ID de ce dernier apparaît.
- Les ressources précédemment sélectionnées disparaissent du widget
d'ouverture de tickets.

### Fermer un ticket

- Pour fermer un ticket, sélectionnez la ressource à l'aide de la case à
cocher et dans le menu **-- Plus d'actions --** sélectionnez l'action requise.
- Le ticket est fermé (pour Centreon seulement).
- Les ressources précédemment sélectionnées disparaissent du widget des
tickets ouverts.

## Configuration avancée

Ce module propose des fournisseurs prêts à l'emploi. Cependant, selon la
configuration de votre ITSM, il peut être nécessaire de les modifier
pour les adapter à votre environnement.

### Définition de liste

Avant d'ouvrir un ticket, un utilisateur peut choisir certaines options
dans une fenêtre. Une option peut être une liste de sélection. Dans la
configuration fournisseur, vous pouvez les configurer dans `Lists` and
`Custom list definition`. Pour chaque entrée dans `Lists`, vous pouvez
définir :

-   **Id** : valeur alphanumeric value (doit être unique)
-   **Label** : affiché dans la fenêtre
-   **Type** : type de liste. Il existe 3 types de listes
    -   Liste du fournisseur (données du logiciel de gestion de tickets)
    -   Liste Centreon (comme `Host group`)
    -   Liste personnalisées (provenant de la configuration
        `Custom list definition`. Les champs **Id** doivent être
        identiques)
-   **Mandatory** : l'utilisateur doit définir l'option obligatoirement

![image](../assets/alerts/open_ticket_advanced_list_01.png)

Le module stocke la sélection de la liste d'utilisateurs dans un tableau
(peut être utilisé dans la section smarty comme `body` ou
`mapping ticket arguments`). Il y a 3 champs (**LIST\_ID** doit être
remplacé):

-   \{$select.LIST\_ID.id\}
-   \{$select.LIST\_ID.value\}
-   \{$select.LIST\_ID.label\}

### Règles de chaînage

Après avoir ouvert un ticket, vous souhaitez peut-être envoyer un
e-mail. Le système de règles de chaînage est conçu pour le faire :

-   Créez une règle avec le nom `emailme` et le fourisseur `Mail`
-   Configurez `emailme` pour le champ **Chain rules**

![image](../assets/alerts/open_ticket_advanced_chain_01.png)

### Commandes

Après avoir ouvert un ticket, vous pouvez également configurer des
commandes à exécuter, dans le champ **Commands** de l'onglet **Advanced**.
