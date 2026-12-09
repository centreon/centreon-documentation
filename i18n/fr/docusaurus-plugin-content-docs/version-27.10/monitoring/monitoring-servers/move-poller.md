---
id: move-poller
title: Rattacher un collecteur à un serveur distant différent
description: "Rattachez un collecteur à un autre serveur distant, ou du serveur central à un serveur distant, en mettant à jour sa configuration Gorgone et Broker."
---

Voici la procédure pour attacher un collecteur du serveur Centreon Central à un serveur distant, ou à partir d'un
serveur distant à un autre.

## Mise à jour de la configuration Centreon Poller

Rendez-vous dans le menu **Configuration > Pollers > Pollers** et éditer votre collecteur.

Dans le champ **Attach to Master Remote Server** sélectionné le nouveau serveur :

![image](../../assets/monitoring/monitoring-servers/move_poller_conf_1.png)

Cliquez sur **Save**.

## Mise à jour de la configuration Centreon Gorgone

Depuis la liste des collecteurs, cliquez sur l'icône d'action **Gorgone
configuration** sur la ligne correspondant à votre collecteur ![image](../../assets/monitoring/monitoring-servers/gorgone-configuration.png#thumbnail2)

Une pop-in affiche la configuration à copier dans le **terminal du collecteur**.
Cliquez sur **Copy to clipboard**.

![image](../../assets/monitoring/monitoring-servers/poller-gorgone-display-config.png)

Collez le contenu du presse-papier directement dans le **terminal du collecteur**
car celui-ci créera le fichier de configuration attendu :

```shell
cat <<EOF > /etc/centreon-gorgone/config.d/40-gorgoned.yaml
name:  gorgoned-My Poller
description: Configuration for poller My Poller
gorgone:
  gorgonecore:
    id: 2
    external_com_type: tcp
    external_com_path: "*:5556"
    authorized_clients:
      - key: Np1wWwpbFD2I0MdeHWRlFx51FmlYkDRZy9JTFxkrDPI
    privkey: "/var/lib/centreon-gorgone/.keys/rsakey.priv.pem"
    pubkey: "/var/lib/centreon-gorgone/.keys/rsakey.pub.pem"
  modules:
    - name: action
      package: gorgone::modules::core::action::hooks
      enable: true

    - name: engine
      package: gorgone::modules::centreon::engine::hooks
      enable: true
      command_file: "/var/lib/centreon-engine/rw/centengine.cmd"

EOF
```

Appuyer sur la touche *Entrée* pour que la commande soit appliquée.

> Vous pouvez copier la configuration en sélectionnant le contenu de la popin
> pour la copier dans un fichier de configuration personnalisé.

Redémarrez Centreon Gorgone:
```shell
systemctl restart gorgoned
```

## Mise à jour de la configuration Centreon Broker

Rendez-vous dans le menu **Configuration > Pollers > Pollers** et éditez la configuration liée à votre collecteur.

Dans l'onglet **Output** , ajoutez ou modifiez l'entrée **TCP - IPv4** pour se connecter au nouveau serveur :

![image](../../assets/monitoring/monitoring-servers/move_poller_conf_2.png)

Cliquez sur **Save**

## Deploy the new configuration

Rendez-vous dans le menu **Configuration > Pollers > Pollers** et déployez la configuration de votre collecteur.

Sur le serveur sur lequel vous avez connecté votre serveur, redémarrez Centreon Gorgone :
```shell
systemctl restart gorgoned
```
