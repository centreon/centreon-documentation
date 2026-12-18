---
id: nagios-to-centreon
title: Nagios Reader vers Centreon CLAPI
description: "Utilisez le script Nagios Reader to Centreon CLAPI pour convertir des fichiers de configuration Nagios en commandes CLAPI à importer dans Centreon."
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


**Nagios Reader to Centreon CLAPI** est un projet libre et open source qui
permet d'analyser une configuration Nagios contenue dans les fichiers CFG et de
transformer celle-ci en commandes compatibles Centreon CALPI afin de pouvoir
importer les objets dans l'interface Centreon web.

## Prérequis

Avant toute chose vous devez avoir une plate-forme Centreon installée et prête à
l'emploi. Se référer à la documentation
[d'installation de Centreon](../installation/installation-of-a-central-server/using-packages.md).

Avant toute chose, effectuez une sauvegarde de l’ensemble des serveurs de votre plateforme :

- Serveur Centreon central,
- Serveur de gestion de base de données.

Si vous utilisez un fournisseur Open Ticket avec des configurations personnalisées, [sauvegardez-les avant de mettre à jour Centreon](../alerts-notifications/ticketing-install.md#sauvegarder-votre-configuration-personnalisée-de-fournisseur-openticket).

## Installation

Le script nécessite le module Perl-Nagios-Object pour lire les fichiers CFG.
Pour installer ce dernier, exécutez les commandes suivantes sur votre serveur
Nagios(R) :

<Tabs groupId="os" queryString>
<TabItem value="Alma / RHEL / Oracle Linux 8" label="Alma / RHEL / Oracle Linux 8">

```shell
dnf install perl-Module-Build
```

</TabItem>
<TabItem value="Alma / RHEL / Oracle Linux 9" label="Alma / RHEL / Oracle Linux 9">

```shell
dnf install perl-Module-Build
```

</TabItem>
<TabItem value="Debian 12" label="Debian 12">

```shell
apt-get install libmodule-build-perl
```

</TabItem>
</Tabs>

```shell
cd /tmp
wget http://search.cpan.org/CPAN/authors/id/D/DU/DUNCS/Nagios-Object-0.21.20.tar.gz
tar xzf Nagios-Object-0.21.20.tar.gz
cd Nagios-Object-0.21.20
perl Build.PL
./Build
./Build test
./Build install
```

Puis télécharger le script depuis GitHub sur votre serveur Nagios(R) :

```shell
cd /tmp
git clone https://github.com/centreon/nagiosToCentreon.git
cd nagiosToCentreon
```

## Utilisation

Sur une nouvelle installation de Centreon, le collecteur par défaut est appelé
"Central". Si le nom de ce dernier est différent, vous devez modifier le script
pour modifier le nom par défaut à la ligne 65 :

```perl
my $default_poller = "Central";
```

Pour afficher l'aide, exécutez la commande :

```shell
$ perl nagios_reader_to_centreon_clapi.pl --help
######################################################
#    Copyright (c) 2005-2015 Centreon                #
#    Bugs to http://github.com/nagiosToCentreon      #
######################################################

Usage: nagios_reader_to_centreon_clapi.pl
    -V (--version) Show script version
    -h (--help)    Usage help
    -C (--config)  Path to nagios.cfg file
```

Pour exécuter le script lancer la commande :

```shell
perl nagios_reader_to_centreon_clapi.pl --config /usr/local/nagios/etc/ > /tmp/centreon_clapi_import_commands.txt
```

Exportez le fichier **/tmp/centreon\_clapi\_import\_commands.txt** sur votre
serveur Centreon.

Enfin exécutez la commande suivante pour importer les objets dans Centreon web :

```shell
/usr/share/centreon/bin/centreon -u admin -p <PASSWORD> -i /tmp/centreon_clapi_import_commands.txt
```

> Remplacez **`<PASSWORD>`** par le mot de passe de l'utilisateur **admin** de
> Centreon web.
