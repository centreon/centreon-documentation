---
id: advanced-configuration
title: Configuration avancée
description: "Configurez les paramètres avancés de Centreon Broker : inversion du flux pour traverser un pare-feu, authentification des flux, entrées et sorties."
---

## Centreon Broker et pare-feu

Certaines fois, il n'est pas possible d'initialiser le flux Centreon Broker
depuis le collecteur (ou Remote Server) vers le serveur Centreon Central ou le
Remote Server.

Centreon a développé la possibilité d'initialiser le flux depuis le serveur
Centreon Central vers le collecteur ou du Remote Server vers le collecteur.

Rendez-vous dans le menu **Configuration > Pollers > Broker configuration** et
cliquez sur la configuration **Centreon Broker SQL** du serveur Centreon Central
ou du Remote Server.

Rendez-vous dans l'onglet **Input** et ajouter une nouvelle entrée de type
**TCP - IPv4**.

Saisissez le nom de cette configuration, le port TCP pour le champ **Connection
port** afin de se connecter au collecteur et l'adresse IP du collecteur pour le
champ **Host to connect to**, puis cliquez sur **Save** :

![image](../../assets/monitoring/monitoring-servers/on-peer-configuration-1.png)

Rendez-vous dans le menu **Configuration > Pollers > Broker configuration** et
cliquez sur la configuration **Broker module** de votre collecteur.

Rendez-vous dans l'onglet **Output** et modifiez l'entrée **Output 1 -IPv4** :

1.  Supprimer la valeur pour le champ **Host to connect to**
2.  Contrôlez le port TCP **Connection port**
3.  Activer l'option **One peer retention**

![image](../../assets/monitoring/monitoring-servers/on-peer-configuration-2.png)

Cliquez sur **Save**, générer et exporter la configuration des serveurs
impactés.

## Authentification avec Centreon Broker

Si vous souhaitez authentifier les collecteurs envoyant des données dans votre
système de monitoring vous pouvez utiliser le mécanisme d’authentification
intégré à Centreon Broker. Celui-ci est basé sur l’utilisation de certificats
X.509.

La première étape est de générer un certificat pour l’autorité de certification
(Certificate Authority, CA) avec OpenSSL. ca.key sera la clé privée (à stocker
de manière sécurisée), tandis que ca.crt sera la clé publique servant à
authentifier les connexions entrantes :

```shell
openssl req -x509 -newkey rsa:2048 -nodes -keyout ca.key -out ca.crt -days 365
```

Nous pouvons maintenant générer les certificats en utilisant la clé de la CA :

```shell
openssl req -new -newkey rsa:2048 -nodes -keyout central.key -out central.csr -days 365
openssl req -new -newkey rsa:2048 -nodes -keyout poller.key -out poller.csr -days 365
openssl x509 -req -in central.csr -CA ca.crt -CAkey ca.key -CAcreateserial -out central.crt -days 365 -sha256
openssl x509 -req -in poller.csr -CA ca.crt -CAkey ca.key -CAcreateserial -out poller.crt -days 365 -sha256
```

Placez *central.key*, *central.crt* et *ca.crt* sur le serveur Centreon central
(dans **/etc/centreon-broker** par exemple) et *poller.key*, *poller.crt* et
*ca.crt* sur votre collecteur.

Nous devons maintenant configurer Centreon Broker pour utiliser ces fichiers.
Allez dans **Configuration > Pollers > Broker configuration**. Pour
*central-broker-master*, dans l'onglet *Input*, vous devez remplir les
paramètres suivants pour *central-broker-master-input*.

  - Enable TLS encryption = Yes
  - Private key file = /etc/centreon-broker/central.key
  - Public certificate = /etc/centreon-broker/central.crt
  - Trusted CA's certificate = /etc/centreon-broker/ca.crt

![image](../../assets/monitoring/monitoring-servers/broker-certificates.png)

De manière similaire pour le collecteur, vous devez modifier les paramètres de la
connexion TCP dans l'onglet Output.

  - Enable TLS encryption = Yes
  - Private key file = /etc/centreon-broker/poller.key
  - Public certificate = /etc/centreon-broker/poller.crt
  - Trusted CA's certificate = /etc/centreon-broker/ca.crt

Régénérez la configuration des collecteurs affectés par ces changements
(**Configuration > Pollers > Pollers**) et la mise en place de l'authentification est
terminée.

## Pour aller plus loin avec Centreon Broker

Cette section explique le fonctionnement de Centreon Broker et la façon de le
configurer. Elle présente les bonnes pratiques recommandées par Centreon et décrit
les différentes options utilisées par Centreon Broker.

### Vue d'ensemble

Centreon Broker est avant tout un simple moteur de multiplexage. Il reçoit des
évènements de ses *entrées* et les envoie vers différentes *sorties*. Les *entrées*
sont généralement d'autres instances de Centreon Broker connectées en TCP/IP,
tandis que les *sorties* peuvent être une base de données SQL, d'autres brokers,
un moteur BI/BAM, Centreon Map, etc.

Chaque *entrée* ou *sortie* a un *type*, qui décrit son rôle, et plusieurs
paramètres, obligatoires ou facultatifs. En outre, une *sortie* peut avoir un
*basculement* (failover) : celui-ci démarre lorsque la *sortie* est en erreur, afin
de conserver les données en rétention.

Il faut bien distinguer un Centreon Broker autonome (standalone) d'un Centreon
Broker installé comme module de Centreon Engine. Les deux ont exactement les mêmes
capacités et prennent en charge les mêmes *entrées* et *sorties*. La différence est
qu'un Centreon Broker configuré comme module démarre automatiquement en même temps
que Centreon Engine, et génère automatiquement les évènements associés à ce
Centreon Engine. Souvent, ces modules n'ont qu'une seule *sortie*, vers une instance
de Centreon Broker qui joue le rôle de concentrateur.

### Page de configuration principale

Cette page liste toutes les instances de Centreon Broker configurées sur votre
parc, en mode autonome ou en mode module. Chaque instance a un nom, est associée à
un collecteur, possède un certain nombre d'*entrées*, de *sorties* et de *loggers*,
et peut être activée ou désactivée.

Par défaut, un collecteur de type « Central » possède trois instances de Centreon
Broker :

- un Centreon Broker installé comme module de Centreon Engine (appelé ici
  *central-module-master*),
- un Centreon Broker autonome qui joue le rôle de concentrateur (appelé ici
  *central-broker-master*),
- un Centreon Broker dédié à la génération des données RRD utilisées par les
  graphiques (appelé ici *central-rrd-master*).

Nous vous recommandons de toujours utiliser une instance distincte de Centreon
Broker pour générer les données RRD. Ainsi, un problème dans la chaîne RRD
n'affectera pas votre supervision principale.

Comme on peut s'y attendre, *central-module-master* n'a qu'une seule *sortie* et
aucune *entrée*. Configuré comme module de Centreon Engine, il génère lui-même ses
évènements et les transmet à l'instance autonome de Centreon Broker.

Un collecteur n'a généralement qu'une seule instance de Centreon Broker, configurée
comme module de Centreon Engine.

### Page de configuration générale du Broker

Cette section liste toutes les options générales associées à une instance de
Centreon Broker.

Options principales :

  - Poller  
    Le collecteur sur lequel se trouve cette instance.

  - Name  
    Le nom de cette instance.

  - Config file name  
    Le nom du fichier de configuration utilisé par cette instance.

  - Retention path  
    Lorsqu'une *sortie* est en erreur, un *basculement* est lancé. Les
    *basculements* enregistrent les données dans des fichiers appelés fichiers de
    rétention, eux-mêmes stockés dans le répertoire indiqué ici. Bonne pratique :
    **/var/lib/centreon-broker/**.
    Pour des raisons de sécurité, vous pouvez utiliser les répertoires suivants :

      - **/var/lib/centreon-broker/**
      - **/var/lib/centreon-engine/**
      - **/var/cache/centreon/**

  - Status  
    Permet d'activer ou de désactiver cette instance.

Options de log :

  - Log directory
    Chemin du répertoire dans lequel le fichier de log sera créé.

  - Log filename	
    Nom du fichier de log. Par défaut : `<nom de cette entrée de configuration du broker>`.log
    
  - Maximum files size (in bytes)
    Une valeur différente de zéro entraîne la création d'un nouveau fichier de log
    numéroté dès que la taille maximale est atteinte. Valeur recommandée : `0`.
    
  - core	
    Niveau de log des messages `core`, les logs principaux de centreon-broker.
    
  - config
    Niveau de log des messages `config`.
    Utile pour résoudre les problèmes de traitement de la configuration.
    
  - sql
    Niveau de log des messages `sql`.
    Utile pour résoudre les problèmes de requêtes en base de données.
    
  - processing
    Niveau de log des messages `processing`. Ne le modifiez que si vous savez
    exactement ce que vous cherchez.
    
  - perfdata
    Niveau de log des messages `perfdata`.
    Utile pour résoudre les problèmes de traitement des données de performance.
    
  - bbdo
    Niveau de log des messages `bbdo`.
    Utile pour résoudre les problèmes liés au [protocole BBDO (broker binary data objects)](../../developer/developer-broker-bbdo.md).
    
  - tcp
    Niveau de log des messages `tcp`.
    Utile pour résoudre les problèmes réseau.
    
  - tls
    Niveau de log des messages `tls`.
    Utile pour résoudre les problèmes de chiffrement TLS.
    
  - lua
    Niveau de log des messages `lua`.
    Utile pour résoudre les problèmes liés aux [Stream connectors Lua](../../developer/developer-broker-stream-connector.md).
    
  - bam
    Niveau de log des messages `bam`.
    Utile pour résoudre les problèmes liés au [Business Activity Monitoring](../../service-mapping/introduction.md).

  - Write timestamp (s'applique aux anciennes options de logger, désormais obsolètes)
    Si cette option est activée, chaque entrée de log est précédée de l'horodatage
    de son écriture. C'est utile pour savoir quand une erreur s'est produite. Bonne
    pratique : *Yes*.

  - Write thread id  
    Si cette option est activée, chaque entrée de log est précédée de l'ID du
    thread en cours d'exécution à cet instant. Elle ne sert qu'au débogage avancé.
    Bonne pratique : *No*.

Options avancées :

  - Statistics  
    Centreon Broker dispose d'un mécanisme de rapport d'état à la demande, que
    vous pouvez activer ici. Centreon Web l'utilise pour vérifier à tout moment
    l'état de l'instance, savoir quelles entrées et sorties sont en erreur, et
    générer diverses statistiques sur le traitement des évènements. Bonne
    pratique : *Yes*.

  - Correlation  
    Centreon Broker dispose d'un mécanisme de corrélation de haut niveau. Ne
    l'activez que si la corrélation de haut niveau a été correctement configurée
    dans Centreon Web. Dans tous les autres cas, la valeur par défaut est *No*.

  - Event queue max size  
    Taille maximale de la file d'attente en mémoire, en nombre d'évènements. Si le
    nombre d'évènements en mémoire dépasse cette valeur, Centreon Broker commence
    à utiliser des fichiers temporaires pour éviter de consommer trop de mémoire.
    Cela entraîne toutefois davantage d'entrées/sorties disque. Vous pouvez ajuster
    cette valeur pour utiliser plus ou moins de mémoire. Valeur par défaut
    suggérée : 50000.

Si l'option *Statistics* est activée, vous pouvez consulter manuellement l'état à
la demande dans le fichier */var/lib/centreon-broker/name.stats*.

### Page de configuration des entrées du Broker

Cette section liste toutes les entrées activées pour cette instance de Centreon
Broker. Centreon Broker peut avoir autant d'entrées que nécessaire.

#### TCP - IPV4

Ce type d'entrée est obsolète. Ces entrées lisent les évènements depuis une
connexion TCP. Toutes les entrées ont les paramètres suivants :

  - Name  
    Le nom de l'entrée. Il doit être unique.

  - Serialization protocol  
    Le protocole utilisé pour sérialiser les données : 'BBDO' ou 'NDO'. NDO est
    un ancien protocole textuel aux performances, à la densité de données et à la
    sécurité médiocres. BBDO est un protocole binaire de nouvelle génération,
    performant et sécurisé. NDO est obsolète : ne l'utilisez jamais pour une
    nouvelle installation. Bonne pratique : 'BBDO'.

  - Compression  
    Indique si les données ont été compressées lors de la sérialisation : 'auto',
    'yes' ou 'no'. Avec 'auto', Centreon Broker détecte si la compression a été
    utilisée lors de la négociation TCP (pour les fichiers, il considère qu'il n'y
    a pas de compression). Valeur par défaut : 'auto' pour TCP, 'no' pour les
    fichiers.

  - Filter category  
    Les catégories d'évènements acceptées par cette *entrée*. Si le champ est vide,
    tous les évènements sont acceptés. S'il est renseigné, seuls les évènements du
    type indiqué sont traités. Une *entrée* qui reçoit les données du module
    Broker de Centreon Engine doit être configurée pour n'accepter que les
    évènements 'Neb'.

  - Connection Port  
    Le port utilisé pour la connexion. Obligatoire.

  - Host to connect to  
    Ce paramètre important détermine si l'entrée écoute ou tente d'initier une
    connexion. S'il est vide, l'entrée écoute sur le port indiqué. S'il est
    renseigné, l'entrée tente d'initier une connexion vers l'hôte et le port
    indiqués.

  - Enable TLS encryption  
    Active le chiffrement du flux. Pour que le chiffrement fonctionne, le fichier
    de clé privée, le certificat public et le certificat de la CA de confiance
    doivent être définis aux deux extrémités. Valeur par défaut : 'auto', c'est-à-dire
    'no', sauf si la négociation TCP a été activée et que l'endpoint distant a
    activé le chiffrement.

  - Private Key File  
    Le fichier de clé privée utilisé pour le chiffrement.

  - Public certificate  
    Le certificat public utilisé pour le chiffrement.

  - Trusted CA's certificate  
    Le certificat de la CA de confiance utilisé pour le chiffrement.

  - Enable negociation  
    Active la négociation. Si la valeur est 'yes', cette *entrée* tente de négocier
    le chiffrement et la compression avec l'endpoint distant.

  - One peer retention mode  
    Par défaut, une entrée en écoute accepte un nombre illimité de connexions
    entrantes. En mode 'one peer retention', une seule connexion est acceptée à la
    fois, selon le principe du premier arrivé, premier servi. Valeur par défaut :
    'no'.

Pour résumer, une *entrée* TCP peut soit écouter sur un port donné, soit tenter
d'initier une connexion si un hôte est indiqué. Cela permet une topologie réseau
flexible.

#### BBDO Server

Les entrées BBDO Server reçoivent des évènements d'un endpoint distant. Elles
écoutent sur un port donné et attendent la connexion d'un BBDO Client.

Les entrées de type *BBDO Server* ont les paramètres suivants :

  - Listening address
    Uniquement avec le protocole de transport TCP. Si le champ est vide ou vaut
    0.0.0.0, le serveur écoute toutes les connexions. Sinon, le serveur n'écoute
    que sur l'interface correspondant à l'adresse indiquée.

  - Listening port
    Le port utilisé pour la connexion. Obligatoire.

  - Transport protocol
    Deux choix sont possibles : gRPC (basé sur http2) ou TCP (un peu plus rapide).

  - Authorization token
    Uniquement avec le protocole de transport gRPC. Permet de filtrer le flux BBDO :
    un client BBDO ne peut envoyer des données à ce serveur que si leurs jetons
    d'autorisation correspondent.
    
  - Enable TLS encryption  
    Active le chiffrement du flux. Pour que le chiffrement fonctionne, le fichier
    de clé privée, *Public certificate* et *Trusted CA's certificate* doivent être
    définis aux deux extrémités. Valeur par défaut : *auto*, c'est-à-dire *no*,
    sauf si la négociation TCP a été activée et que l'endpoint distant a activé le
    chiffrement.

  - Private key path  
    Le fichier de clé privée utilisé pour le chiffrement.

  - Certificate path
    Le certificat public utilisé pour le chiffrement.

#### BBDO Client

Les entrées BBDO Client reçoivent des évènements d'un endpoint distant. Elles
établissent une connexion sur un port donné vers un BBDO Server.

Les entrées de type *BBDO Client* ont les paramètres suivants :

  - Server address
    L'adresse à laquelle se connecter.

  - Server port  
    Le port du serveur.

  - Retry interval
    En cas d'échec, le client attend ce délai (en secondes) avant de tenter de se
    reconnecter.
    
  - Transport protocol
    Deux choix sont possibles : gRPC (basé sur http2) ou TCP (un peu plus rapide).

  - Authorization token
    Uniquement avec le protocole de transport gRPC. Permet de filtrer le flux BBDO :
    un client BBDO ne peut envoyer des données à ce serveur que si leurs jetons
    d'autorisation correspondent.
    
  - Enable TLS encryption  
    Active le chiffrement du flux. Pour que le chiffrement fonctionne, le fichier
    de clé privée, *Public certificate* et *Trusted CA's certificate* doivent être
    définis aux deux extrémités. Valeur par défaut : *auto*, c'est-à-dire *no*,
    sauf si la négociation TCP a été activée et que l'endpoint distant a activé le
    chiffrement.

  - Trusted CA's certificate path
    Le fichier du certificat de la CA de confiance.

  - Certificate Common Name
    Le Common Name du certificat.

### Page de configuration des sorties du Broker

Cette section liste toutes les *sorties* activées pour cette instance de Centreon
Broker. Centreon Broker peut avoir autant de *sorties* que nécessaire.

Pour chaque *sortie*, les paramètres sont les suivants :

  - Type
    Centreon Broker gère plusieurs types de sorties :

    1.  **TCP - IPV4** et **TCP - IPV6** : cette sortie transmet les données à un
        autre serveur, un autre Centreon Broker ou Centreon Map. Actuellement, elle
        ne fonctionne pas en IPV6. Cette sortie est également obsolète, car elle
        est remplacée par deux sorties : **BBDO Server** et **BBDO Client**.
    2.  **BBDO Server** : cette sortie transmet les données à un client BBDO, un autre Centreon Broker ou Centreon Map.
    3.  **BBDO Client** : cette sortie transmet les données à un serveur BBDO, un autre Centreon Broker ou Centreon Map.
    4.  **File** : écrit les données dans un fichier. Cette sortie est obsolète.
    5.  **RRD** : génère des données RRD à partir des données de performance.
    6.  **Storage** : écrit les métriques dans la base de données et génère des
        données de performance (obsolète).
    7.  **SQL** : écrit les statuts temps réel dans la base de données de Centreon
        (obsolète).
    8.  **unified-sql** : écrit les statuts temps réel dans la base de données de
        Centreon. Une seule sortie de ce type remplace à la fois les sorties
        **Storage** et **SQL**.
    9.  **Dumper Reader** : lit une base de données lorsque Broker doit synchroniser
        des bases de données (obsolète).
    10.  **Dumper Writer** : écrit dans une base de données lorsque Broker doit
        synchroniser des bases de données (obsolète).
    11.  **BAM Monitoring** : génère des données BAM à partir des évènements bruts
        et met à jour les statuts BAM en temps réel.
    12. **BAM Reporting** : écrit les logs BAM à long terme, qui peuvent ensuite
        être utilisés par MBI.
    13. **Generic - Stream connector** : il s'agit d'une sortie générique. Vous
        devez écrire un script Lua pour décrire le comportement souhaité.

  - Failover
    Un *basculement* (failover) est une sortie qui démarre lorsque la sortie
    principale est en erreur, par exemple lorsqu'une connexion TCP « part en
    vrille » ou qu'un serveur MySQL se déconnecte brusquement. Par défaut, chaque
    sortie dispose d'un basculement automatique qui stocke toujours les données
    dans des fichiers de rétention, puis les rejoue lorsque la sortie principale
    n'est plus en erreur. C'est le comportement souhaité dans 99 % des cas. Si
    besoin, vous pouvez indiquer une autre sortie qui servira de basculement.

  - Retry interval
    Lorsque la sortie est en erreur, ce paramètre définit le délai d'attente de la
    sortie avant une nouvelle tentative. Par défaut : une tentative toutes les 30
    secondes.

  - Buffering timeout  
    Lorsque cette sortie est en erreur, Centreon Broker attend le délai indiqué
    avant de lancer le basculement. C'est surtout utile si Centreon Broker doit
    attendre l'initialisation d'un autre logiciel avant d'activer son basculement.
    Dans tous les autres cas, n'utilisez pas ce paramètre. Valeur par défaut : 0
    seconde.

  - Filter category
    Les catégories d'évènements acceptées par cette sortie. Si le champ est vide,
    tous les évènements sont acceptés. S'il est renseigné, seuls les évènements du
    type indiqué sont traités. Les bonnes pratiques dépendent de la sortie :

    1.  *BAM Reporting* ne doit accepter que les évènements *BAM*.
    2.  *Dump Writer* ne doit accepter que les évènements *dumper*.
    3.  *RRD* ne doit accepter que les évènements *storage*.

    Dans tous les autres cas, ne configurez aucune restriction.

Les évènements générés par une sortie sont réinjectés dans la file d'attente
d'évènements de Centreon Broker.

Certaines sorties ne fonctionnent qu'en consommant les données générées par une
autre sortie. Une sortie RRD consomme les données d'une sortie storage, une sortie
*dumper writer* consomme les données d'une sortie *dumper reader*, et une sortie
*BAM reporting* consomme les données d'une sortie *BAM monitoring*.

Centreon Web a besoin d'au moins une sortie *SQL* active pour activer ses
fonctionnalités de supervision en temps réel. Les sorties storage et RRD sont
nécessaires pour que Centreon Web puisse tracer les graphiques de métriques. La
sortie BAM monitoring est nécessaire pour les données BAM en temps réel, et la
sortie BAM reporting pour les rapports BI.

Comme Centreon Broker est entièrement distribué, les sorties qui produisent et
celles qui consomment des données peuvent se trouver sur des instances
logiquement ou physiquement différentes, tant qu'elles sont connectées entre elles.

**Important** : Centreon Web 2.x utilise deux bases de données : la base de
configuration et la base temps réel, appelées respectivement *centreon* et
*centreon-storage*. Selon la sortie, la configuration attend l'une ou l'autre de
ces bases de données.

| Type de sortie | Base de données attendue |
| -------------- | ------------------------ |
| SQL            | centreon-storage         |
| Storage        | centreon-storage         |
| Unified SQL    | centreon-storage         |
| Dumper Reader  | centreon                 |
| Dumper Writer  | centreon                 |
| BAM Monitoring | centreon                 |
| BAM Reporting  | centreon-storage         |

#### Sorties TCP

Les sorties TCP transmettent les évènements à un endpoint distant. Comme les
entrées TCP, les sorties TCP peuvent soit écouter sur un port donné, soit tenter
d'initier une connexion si un hôte est indiqué. Cela permet une topologie réseau
flexible.

Les sorties de type *TCP* ont les paramètres suivants :

  - Serialization protocol  
    Le protocole utilisé pour sérialiser les données : *BBDO* ou *NDO*. NDO est un
    ancien protocole textuel aux performances, à la densité de données et à la
    sécurité inférieures. BBDO est un protocole binaire de nouvelle génération,
    efficace et sécurisé. NDO est obsolète : ne l'utilisez jamais pour une nouvelle
    installation. Bonne pratique : *BBDO*.

  - Enable negotiation  
    Si la valeur est *yes*, cette sortie tente de négocier le chiffrement et la
    compression avec l'endpoint distant.

  - Connection Port  
    Le port utilisé pour la connexion. Obligatoire.

  - Host to connect to  
    Ce paramètre clé détermine si la sortie écoute ou tente d'initier une
    connexion. S'il est vide, la sortie écoute sur le port indiqué. S'il est
    renseigné, elle tente d'initier une connexion vers l'hôte et le port indiqués.

  - Enable TLS encryption  
    Active le chiffrement du flux. Pour que le chiffrement fonctionne, le fichier
    de clé privée, *Public certificate* et *Trusted CA's certificate* doivent être
    définis aux deux extrémités. Valeur par défaut : *auto*, c'est-à-dire *no*,
    sauf si la négociation TCP a été activée et que l'endpoint distant a activé le
    chiffrement.

  - Private Key File  
    Le fichier de clé privée utilisé pour le chiffrement.

  - Public certificate  
    Le certificat public utilisé pour le chiffrement.

  - Trusted CA's certificate  
    Le certificat de la CA de confiance utilisé pour le chiffrement.

  - One peer retention mode  
    Par défaut, une sortie en écoute accepte un nombre illimité de connexions
    entrantes. En mode *one peer retention*, une seule connexion est acceptée à la
    fois, selon le principe du premier arrivé, premier servi. Valeur par défaut :
    *no*.

  - Compression  
    Indique si les données doivent être compressées lors de la sérialisation :
    *auto*, *yes* ou *no*. Avec *auto*, Centreon Broker détecte si l'endpoint prend
    en charge la compression lors de la négociation TCP. Valeur par défaut : *auto*
    pour TCP.

  - Compression Level  
    Le niveau de compression à utiliser, de 1 à 9. Valeur par défaut (ou si le
    champ est vide) : 6. Plus le niveau est élevé, plus la compression est forte,
    au prix d'une consommation de ressources de calcul plus importante.

  - Compression Buffer  
    La taille du tampon de compression à utiliser. Bonne pratique : *0* ou aucune
    valeur.

#### BBDO Server

Les sorties BBDO Server transmettent les évènements à un endpoint distant. Elles
écoutent sur un port donné et attendent la connexion d'un BBDO Client.

Les sorties de type *BBDO Server* ont les paramètres suivants :

  - Listening address
    Uniquement avec le protocole de transport TCP. Si le champ est vide ou vaut
    0.0.0.0, le serveur écoute toutes les connexions. Sinon, le serveur n'écoute
    que sur l'interface correspondant à l'adresse indiquée.

  - Listening port  
    Le port utilisé pour la connexion. Obligatoire.

  - Transport protocol
    Deux choix sont possibles : gRPC (basé sur http2) ou TCP (un peu plus rapide).

  - Authorization token
    Uniquement avec le protocole de transport gRPC. Permet de filtrer le flux BBDO :
    un client BBDO ne peut envoyer des données à ce serveur que si leurs jetons
    d'autorisation correspondent.
    
  - Enable TLS encryption  
    Active le chiffrement du flux. Pour que le chiffrement fonctionne, le fichier
    de clé privée, *Public certificate* et *Trusted CA's certificate* doivent être
    définis aux deux extrémités. Valeur par défaut : *auto*, c'est-à-dire *no*,
    sauf si la négociation TCP a été activée et que l'endpoint distant a activé le
    chiffrement.

  - Private key path  
    Le fichier de clé privée utilisé pour le chiffrement.

  - Certificate path
    Le certificat public utilisé pour le chiffrement.

  - Compression  
    Avec cette option, les données sont compressées.
    
  - Enable retention
    Avec cette option, aucune donnée ne peut être perdue. Si le pair ne lit pas les
    données envoyées, celles-ci sont empilées jusqu'à ce qu'il parvienne à les lire.

Les sorties BBDO Client transmettent les évènements à un endpoint distant. Elles
établissent une connexion sur un port donné vers un BBDO Server.

Les sorties de type *BBDO Client* ont les paramètres suivants :

  - Server address
    L'adresse à laquelle se connecter.

  - Server port  
    Le port du serveur.

  - Retry interval
    En cas d'échec, le client attend ce délai (en secondes) avant de tenter de se
    reconnecter.
    
  - Transport protocol
    Deux choix sont possibles : gRPC (basé sur http2) ou TCP (un peu plus rapide).

  - Authorization token
    Uniquement avec le protocole de transport gRPC. Permet de filtrer le flux BBDO :
    un client BBDO ne peut envoyer des données à ce serveur que si leurs jetons
    d'autorisation correspondent.
    
  - Enable TLS encryption  
    Active le chiffrement du flux. Pour que le chiffrement fonctionne, le fichier
    de clé privée, *Public certificate* et *Trusted CA's certificate* doivent être
    définis aux deux extrémités. Valeur par défaut : *auto*, c'est-à-dire *no*,
    sauf si la négociation TCP a été activée et que l'endpoint distant a activé le
    chiffrement.

  - Trusted CA's certificate path
    Le fichier du certificat de la CA de confiance.

  - Certificate Common Name
    Le Common Name du certificat.

  - Compression
    Avec cette option, les données sont compressées.
    
#### Sorties File

Les *sorties* File écrivent les évènements dans un fichier sur le disque. Elles
peuvent aussi rejouer les données de ce fichier lorsqu'elles servent de sortie de
basculement. La plupart des sorties File sont utilisées comme basculements.

Les sorties de type *File* ont les paramètres suivants :

  - Serialization protocol  
    Le protocole utilisé pour sérialiser les données : *BBDO* ou *NDO*. NDO est un
    ancien protocole textuel aux performances, à la densité de données et à la
    sécurité inférieures. BBDO est un protocole binaire de nouvelle génération,
    efficace et sécurisé. NDO est obsolète : ne l'utilisez jamais pour une nouvelle
    installation. Bonne pratique : *BBDO*.

  - File path  
    Le chemin du fichier dans lequel les données sont écrites.

  - Compression  
    Indique si les données doivent être compressées lors de la sérialisation :
    *auto*, *yes* ou *no*. Pour les fichiers, *auto* équivaut à *no*.

  - Compression Level  
    Le niveau de compression à utiliser, de 1 à 9. Valeur par défaut (ou si le
    champ est vide) : 6. Plus le niveau est élevé, plus la compression est forte,
    au prix d'une consommation de ressources de calcul plus importante.

  - Compression Buffer  
    La taille du tampon de compression à utiliser. Bonne pratique : *0*.

#### Sorties RRD

Les sorties *RRD* génèrent des données RRD (utilisées par Centreon Web pour
générer les graphiques) à partir des métriques produites par une sortie storage.
Nous vous recommandons d'isoler cette sortie sur sa propre instance de Centreon
Broker : ainsi, un problème dans la chaîne RRD n'aura aucun impact sur l'instance
principale de Centreon Broker.

Les sorties de type *RRD* ont les paramètres suivants :

  - RRD file directory for metrics  
    Le répertoire dans lequel sont écrits les fichiers RRD des métriques. Valeur
    par défaut recommandée : */var/lib/centreon/metrics/*.

  - RRD file directory for status  
    Le répertoire dans lequel sont écrits les fichiers RRD des statuts. Valeur
    par défaut recommandée : */var/lib/centreon/status/*.

  - TCP port  
    Le port utilisé par RRDCached, si RRDCached a été configuré sur ce serveur.
    Sinon, laissez le champ vide.

  - Unix socket  
    Le socket Unix utilisé par RRDCached, si RRDCached a été configuré sur ce
    serveur. Sinon, laissez le champ vide.

  - Write metrics  
    Indique si les fichiers RRD des métriques doivent être écrits. Valeur par
    défaut : *yes*.

  - Write status  
    Indique si les fichiers RRD des statuts doivent être écrits. Valeur par
    défaut : *yes*.

#### Sorties Storage

Les sorties Storage enregistrent les métriques dans une base de données et
génèrent les données RRD utilisées par la sortie RRD. Cette sortie génère
généralement de nombreuses requêtes et est très gourmande en ressources. Si
Centreon Broker est lent, essayez d'ajuster le paramètre *maximum queries per
transaction* pour optimiser la vitesse de traitement.

Cette sortie peut être chargée de reconstruire les données RRD à partir des
métriques stockées dans une base de données. C'est en général un processus lent
et coûteux, mais vous pouvez continuer à traiter les nouvelles métriques en
parallèle, à vitesse réduite.

Les sorties de type *Storage* ont les paramètres suivants :

  - DB Type  
    Le type de la base de données utilisée.

  - DB Port  
    Le port de la base de données utilisée.

  - DB User  
    Le compte utilisateur utilisé pour se connecter à cette base de données.

  - DB Name  
    Le nom de la base de données. Dans Centreon, il s'agit de la base qui contient
    les données de supervision en temps réel, généralement appelée
    *centreon-storage*.

  - DB Password  
    Le mot de passe utilisé par la sortie pour se connecter à cette base de
    données.

  - Maximum queries per transaction  
    Ce paramètre permet de regrouper plusieurs requêtes dans de grandes
    transactions. Cela améliore les performances, mais peut générer de la latence
    si le nombre de requêtes générées est insuffisant pour remplir ces lots. Valeur
    par défaut : 20000 requêtes par transaction. Si votre charge est faible et
    votre latence anormalement élevée, essayez de diminuer cette valeur. Si votre
    charge et votre latence sont élevées, essayez de l'augmenter.

  - Transaction commit timeout  
    Nombre de secondes autorisées avant qu'un commit soit forcé. Valeur par
    défaut : infini. Si votre charge est faible et votre latence anormalement
    élevée, essayez 5 secondes.

  - Replication enabled  
    Indique si Centreon Broker doit vérifier que la réplication de cette base de
    données est terminée avant d'essayer d'insérer des données. N'est utile que
    si la réplication est activée pour cette base de données.

  - Rebuild check interval in seconds  
    Le nombre de secondes entre deux vérifications de reconstruction. Valeur par
    défaut : 300 secondes.

  - Store in performance data in data\_bin  
    Indique si cette sortie doit enregistrer les métriques dans la base de
    données. Valeur par défaut : *yes*. Avec *no*, cette sortie génère des données
    RRD sans les enregistrer dans la base de données, ce qui rend toute
    reconstruction impossible.

  - Insert in index data  
    Indique si les nouvelles données d'index doivent être insérées dans la base de
    données. Valeur par défaut : *no*. Ne modifiez jamais ce paramètre, sauf à la
    demande du support Centreon ou si la documentation le recommande explicitement.

#### Sorties SQL

Les sorties *SQL* enregistrent les statuts temps réel dans la base de données
temps réel utilisée par Centreon Web. C'est la sortie la plus importante pour le
fonctionnement de Centreon Web.

Cette sortie dispose en outre d'un *garbage collector* qui supprime
régulièrement les anciennes données de la base de données. Ce processus est
facultatif, car les anciennes données sont marquées comme *disabled* ; il peut
même être utile de les conserver pour le débogage.

Les sorties de type *SQL* ont les paramètres suivants :

  - DB Type  
    Le type de la base de données utilisée.

  - DB Port  
    Le port de la base de données utilisée.

  - DB User  
    Le compte utilisateur utilisé pour se connecter à cette base de données.

  - DB Name  
    Le nom de la base de données. Dans Centreon, il s'agit de la base qui contient
    les données de supervision en temps réel, généralement appelée
    *centreon-storage*.

  - DB Password  
    Le mot de passe utilisé par la sortie pour se connecter à cette base de
    données.

  - Maximum queries per transaction  
    Ce paramètre permet de regrouper plusieurs requêtes dans de grandes
    transactions. Cela améliore les performances, mais peut générer de la latence
    si le nombre de requêtes générées est insuffisant pour remplir ces lots. Valeur
    par défaut : 20000 requêtes par transaction. Si votre charge est faible et
    votre latence anormalement élevée, essayez de diminuer cette valeur. Si votre
    charge et votre latence sont élevées, essayez de l'augmenter.

  - Transaction commit timeout  
    Nombre de secondes autorisées avant qu'un commit soit forcé. Valeur par
    défaut : infini. Si votre charge est faible et votre latence anormalement
    élevée, essayez 5 secondes.

  - Replication enabled  
    Indique si Centreon Broker doit vérifier que la réplication de cette base de
    données est terminée avant d'essayer d'insérer des données. N'est utile que
    si la réplication est activée pour cette base de données.

  - Cleanup check interval  
    Nombre de secondes entre deux exécutions du garbage collector qui « nettoie »
    les anciennes données de la base de données. Valeur par défaut : jamais.

  - Instance timeout  
    Nombre de secondes avant qu'une instance soit marquée comme *unresponding* et
    que tous ses hôtes et services soient marqués comme *unknown*. Valeur par
    défaut : 300 secondes.

#### Sorties Unified SQL

Les sorties Unified SQL réunissent les sorties **Storage** et **SQL**. Elles
enregistrent les métriques dans une base de données et génèrent les données RRD
utilisées par la sortie RRD.

Cette sortie génère généralement de nombreuses requêtes et est très gourmande en
ressources. Si Centreon Broker est lent, essayez d'ajuster le paramètre
**maximum queries per transaction** pour optimiser la vitesse de traitement.

Cette sortie peut être chargée de reconstruire les données RRD à partir des
métriques stockées dans une base de données. C'est en général un processus lent
et coûteux, mais vous pouvez continuer à traiter les nouvelles métriques en
parallèle, à vitesse réduite.

Les sorties **Unified SQL** enregistrent aussi les statuts temps réel dans la base
de données temps réel utilisée par Centreon Web. C'est la sortie la plus
importante pour le fonctionnement de Centreon Web.

Cette sortie dispose en outre d'un **garbage collector** qui supprime
régulièrement les anciennes données de la base de données. Ce processus est
facultatif, car les anciennes données sont marquées comme **disabled** ; il peut
même être utile de les conserver pour le débogage.

Depuis **BBDO 3**, il est préférable d'utiliser cette sortie plutôt que les sorties
**storage** et **sql**. Ainsi, une seule sortie suffit vers la base de données, la
configuration n'est à renseigner qu'une fois et les conflits entre sorties sont
moins nombreux.

Les sorties de type **unified-sql** ont les paramètres suivants :

  - DB Type
    Le type de la base de données utilisée.

  - DB Port
    Le port de la base de données utilisée.

  - DB User
    Le compte utilisateur utilisé pour se connecter à cette base de données.

  - DB Name
    Le nom de la base de données. Dans Centreon, il s'agit de la base qui contient
    les données de supervision en temps réel, généralement appelée
    *centreon-storage*.

  - DB Password
    Le mot de passe utilisé par la sortie pour se connecter à cette base de
    données.

  - Maximum queries per transaction
    Ce paramètre permet de regrouper plusieurs requêtes dans de grandes
    transactions. Cela améliore les performances, mais peut générer de la latence
    si le nombre de requêtes générées est insuffisant pour remplir ces lots. Valeur
    par défaut : 20000 requêtes par transaction. Si votre charge est faible et
    votre latence anormalement élevée, essayez de diminuer cette valeur. Si votre
    charge et votre latence sont élevées, essayez de l'augmenter.

  - Transaction commit timeout
    Nombre de secondes autorisées avant qu'un commit soit forcé. Valeur par
    défaut : infini. Si votre charge est faible et votre latence anormalement
    élevée, essayez 5 secondes.

  - Replication enabled
    Indique si Centreon Broker doit vérifier que la réplication de cette base de
    données est terminée avant d'essayer d'insérer des données. N'est utile que
    si la réplication est activée pour cette base de données.

  - Rebuild check interval in seconds
    Le nombre de secondes entre deux vérifications de reconstruction. Valeur par
    défaut : 300 secondes.

  - Store performance data in data\_bin
    Indique si cette sortie doit enregistrer les métriques dans la base de
    données. Valeur par défaut : *yes*. Avec *no*, cette sortie génère des données
    RRD sans les enregistrer dans la base de données, ce qui rend toute
    reconstruction impossible.

  - Insert in index data
    Indique si les nouvelles données d'index doivent être insérées dans la base de
    données. Valeur par défaut : *no*. Ne modifiez jamais ce paramètre, sauf à la
    demande du support Centreon ou si la documentation le recommande explicitement.

  - Cleanup check interval
    Nombre de secondes entre deux exécutions du garbage collector qui « nettoie »
    les anciennes données de la base de données. Valeur par défaut : jamais.

  - Instance timeout
    Nombre de secondes avant qu'une instance soit marquée comme *unresponding* et
    que tous ses hôtes et services soient marqués comme *unknown*. Valeur par
    défaut : 300 secondes.

  - Connections count
    Nombre de connexions à la base de données maintenues par cette sortie. Broker
    peut ainsi écrire les données en parallèle, avec jusqu'à 3 connexions :

    * 1 : tout le trafic vers la base de données passe par une seule connexion. Ce réglage convient aux petites plateformes.
    * 2 : une connexion est dédiée au trafic (instructions BULK INSERT) vers les tables **data_bin** et **logs**, et la seconde gère le reste.
    * 3 : deux connexions sont dédiées au trafic (instructions BULK INSERT) vers les tables **data_bin** et **logs**, et la troisième gère le reste. Nous recommandons ce réglage pour les grandes plateformes.

#### Sorties Lua

Les sorties *Lua* envoient les informations des métriques à un script, sous forme
de paires clé-valeur. Le script Lua doit se trouver sur votre serveur.

  - Path
    Le chemin du script Lua sur votre serveur.

  - Filter category
    Les catégories d'évènements acceptées par cette sortie. Si le champ est vide,
    tous les évènements sont acceptés. S'il est renseigné, seuls les évènements du
    type indiqué sont traités. Une sortie qui reçoit les données du module Broker
    de Centreon Engine doit être configurée pour n'accepter que les évènements
    *Neb*.

**Paramètres Lua**

  - Type
    Le type de la valeur de la métrique.

  - Name/Key
    Le nom de la valeur de la métrique.

  - Value
    La valeur de la métrique.

#### Dumper reader/writer

Une paire Dumper Reader/Writer sert à synchroniser une partie d'une base de
données entre deux instances de Centreon Broker. Un mécanisme de synchronisation
plus complet est prévu à l'avenir. Aujourd'hui, cette paire sert surtout à
synchroniser les activités métier (BA) pour le mécanisme BAM Poller Display.

La documentation de configuration de BAM Poller Display explique comment
configurer correctement ces *sorties*.

Les *sorties* de type 'Dumper Reader' et 'Dumper Writer' ont les paramètres
suivants :

  - DB Type  
    Le type de la base de données utilisée.

  - DB Port  
    Le port de la base de données utilisée.

  - DB User  
    L'utilisateur utilisé par cette *sortie* pour se connecter à cette base de
    données.

  - DB Name  
    Le nom de cette base de données. Dans Centreon, il s'agit de la base qui
    contient les données de configuration, généralement appelée 'centreon'.

  - DB Password  
    Le mot de passe utilisé par cette *sortie* pour se connecter à cette base de
    données.
