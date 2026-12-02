---
id: administration
title: Administration
description: "Mettez à jour ou désinstallez le module Centreon Auto Discovery et configurez son module Gorgone (architecture distribuée, tâche planifiée, accès API)."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Mise à jour

1. Pour mettre à jour le module, exécutez la commande suivante :

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

``` shell
dnf update -y centreon-auto-discovery-server
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

``` shell
dnf update -y centreon-auto-discovery-server
```

</TabItem>
<TabItem value="Debian 12" label="Debian 12">

``` shell
apt install --only-upgrade centreon-auto-discovery-server
```

</TabItem>
</Tabs>

2. Connectez-vous sur l’interface web de Centreon avec un compte ayant le
droit d’installer des modules et rendez-vous dans le menu **Administration >
Extensions > Gestionnaire**.

3. Assurez-vous que les modules **License Manager** et **Gestionnaire de connecteurs de supervision**
  sont à jour avant de procéder à la mise à jour du module **Auto Discovery**

3. Cliquez sur l’icône de mise à jour correspondant au module **Auto Discovery** :

    ![image](../../assets/monitoring/discovery/update.png)

    Le module est maintenant à jour :

    ![image](../../assets/monitoring/discovery/install-after.png)

## Désinstallation

> La désinstallation du module supprimera toutes les données associées. Les
> données ne pourront être restaurées sauf si une sauvegarde de la base de
> données a été faite.

1. Connectez-vous sur l’interface web de Centreon avec un compte ayant le
droit d’installer des modules et rendez-vous dans le menu **Administration >
Extensions > Gestionnaire**.

2. Cliquez sur l’icône de suppression correspondant au module **Auto Discovery** :

    ![image](../../assets/monitoring/discovery/install-after.png)

3. Une fenêtre de confirmation apparaît. Confirmez l’action :

    ![image](../../assets/monitoring/discovery/uninstall-popin.png)

    Le module est maintenant désinstallé :

    ![image](../../assets/monitoring/discovery/install-before.png)

## Configuration du module Gorgone

Le module **Auto Discovery** amène une configuration spécifique pour le service
Gorgone du serveur Central. La configuration par défaut est
`/etc/centreon-gorgone/config.d/41-autodiscovery.yaml`.

Une durée maximale pour les tâches de découverte d'hôtes est configurée de
manière globale au module. S'il est nécessaire de la modifier (par exemple pour
une découverte SNMP sur un large sous-réseau), il faut éditer le fichier
de configuration et ajouter le directive *global_timeout*.

Si les notifications par mail ont été activées dans des règles de découverte de
services, les paramètres relatifs au système d'envoi peuvent être définis pour
choisir l'expéditeur, le sujet ou la commande mail.

Exemple de configuration :

```yaml
gorgone:
  modules:
    - name: autodiscovery
      package: "gorgone::modules::centreon::autodiscovery::hooks"
      enable: true
      # Host Discovery
      check_interval: 15
      global_timeout: 300
      # Service Discovery
      mail_subject: Centreon Auto Discovery
      mail_from: centreon-autodisco
      mail_command: /bin/mail
```

> Assurez-vous de redémarrer le service Gorgone après chaque modification :
>
> ```shell
> systemctl restart gorgoned
> ```

### Architecture distribuée

La découverte d'hôtes et de services se base sur Gorgone pour effectuer les
découvertes à la fois sur le serveur Central et sur les Remote Servers ou
Pollers.

> Il est nécessaire d'avoir une communication en ZMQ entre le serveur Central
> et un Remote Server pour effectuer une découverte sur un Poller rattaché à ce
> Remote Server.
>
> Consultez la documentation sur les différents types de
> [communication](../monitoring-servers/communications.md) pour en savoir
> plus.

### Tâche planifiée de découverte de services

Toutes les règles de découverte actives sont exécutées périodiquement à travers
une tâche ordonnancée par le module cron de Gorgone. Le module **Auto
Discovery** amène une définition pour cette tâche dans le fichier suivant :
`/etc/centreon-gorgone/config.d/cron.d/41-service-discovery.yaml`.

```yaml
- id: service_discovery
  timespec: "30 22 * * *"
  action: LAUNCHSERVICEDISCOVERY
```

La configuration par défaut exécute les règles de découverte tous les jours à
22h30.

> Si vous aviez changé la tâche cron pour adapter la planification, vous
> devez appliquer ces changements dans le nouveau fichier.

Il est aussi possible d'exécuter plusieurs tâches de découverte de services
avec différents paramètres:

```yaml
- id: service_discovery_poller_1
  timespec: "15 9 * * *"
  action: LAUNCHSERVICEDISCOVERY
  parameters:
    filter_pollers:
      - Poller-1
- id: service_discovery_poller_2_linux
  timespec: "30 9 * * *"
  action: LAUNCHSERVICEDISCOVERY
  parameters:
    filter_pollers:
      - Poller-2
    filter_rules:
      - OS-Linux-SNMP-Disk-Name
      - OS-Linux-SNMP-Traffic-Name
- id: service_discovery_poller_2_windows
  timespec: "45 9 * * *"
  action: LAUNCHSERVICEDISCOVERY
  parameters:
    filter_pollers:
      - Poller-2
    filter_rules:
      - OS-Windows-SNMP-Disk-Name
      - OS-Windows-SNMP-Traffic-Name
```

Voici ci-dessous la liste des paramètres disponibles:

| Clé                  | Valeur                                                                                                               |
|----------------------|----------------------------------------------------------------------------------------------------------------------|
| filter\_rules        | Tableau de règles à utiliser pour la découverte (vide pour toutes les utiliser)                                      |
| force\_rule          | Exécuter les règles désactivées ('0': non forcé, '1': forcé)                                                         |
| filter\_hosts        | Tableau d'hôtes sur lesquels effectuer la découverte (vide pour tous les utiliser)                                   |
| filter\_pollers      | Tableau de collecteurs pour lesquels les hôtes attachés se verront lancer la découverte (vide pour tous les utiliser) |
| dry\_run             | Exécuter la découverte sans faire de modification ('0': modifications, '1': dry run)                                 |
| no\_generate\_config | Sans génération de configuration (même si des changements ont eu lieu) ('0': generation, '1': pas de generation)     |

### Accès aux API

À l'installation de Gorgone, une configuration par défaut pour accéder aux API
de Centreon se trouve ici `/etc/centreon-gorgone/config.d/31-centreon-api.yaml`.

Elle définit les accès pour Centreon CLAPI et l'API Rest pour permettre à la
découverte de communiquer avec Centreon.

Exemple de configuration :

```yaml
gorgone:
  tpapi:
    - name: centreonv2
      base_url: "http://127.0.0.1/centreon/api/latest/"
      username: centreon-gorgone
      password: bpltc4aY
    - name: clapi
      username: centreon-gorgone
      password: PYNM5kcc
```

> Si vous avez [personnalisé l'URI de Centreon](../../administration/secure-platform.md#uri-personnalisée), remplacez **/centreon** par votre chemin personnalisé dans la valeur **base_url**.

L'accès à l'API Rest, représenté par *centreonv2*, nécessite les identifiants
d'un utilisateur ayant accès à l'API de configuration. Il est utilisé
pour la découverte d'hôtes.

L'accès à CLAPI nécessite les identifiants d'un utilisateur *Administrateur*.
Il est utilisé pour la découverte de services.

> Un seul utilisateur peut être utilisé pour les deux accès. De plus, les
> utilisateurs n'ont pas besoin d'avoir accès à l'interface web.
