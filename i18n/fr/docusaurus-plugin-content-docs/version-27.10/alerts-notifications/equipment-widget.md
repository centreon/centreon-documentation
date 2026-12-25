---
id: equipment-widget
title: Widget Équipements
description: "Découvrez ce que montre chacun des 61 dessins du widget Équipements, choisissez le dessin d'un hôte et nommez vos services pour qu'il se remplisse."
---

Le widget **Équipements** dessine chaque hôte comme l'équipement qu'il est : un switch avec ses ports, un serveur avec ses disques, une cuve avec son niveau. Vous voyez ce qui ne va pas, et où, sans lire de liste.

![Serveur](../assets/alerts/equipment-widget/server.svg)

Le widget suit une règle : **il ne dessine que ce qui est supervisé**. Si aucun service ne mesure le niveau d'une cuve, elle est dessinée vide, sans chiffre.

## Ajouter le widget

1. Ouvrez un tableau de bord en mode édition, puis cliquez sur **Ajouter un widget**.
2. Dans **Type de widget**, sélectionnez **Équipements**.
3. Sélectionnez les hôtes à dessiner : hôtes, groupes d'hôtes, catégories d'hôtes, etc.
4. Si un hôte n'est pas dessiné comme le bon équipement, [changez son type](#choisir-le-type).
5. Cliquez sur **Enregistrer**, puis enregistrez le tableau de bord.

## Lire un dessin

| Couleur | Signification |
|---|---|
| Vert | OK |
| Orange | Avertissement |
| Rouge | Critique |
| Gris | Inconnu |
| Turquoise | En attente |
| Beige | Problème acquitté |
| Violet | Problème en plage de maintenance |

- La **couleur de l'équipement** est celle du statut le plus grave parmi l'hôte et ses services.
- Un élément (port, disque, disjoncteur, etc.) n'est jamais affiché comme plus grave que le service qui le supervise.
- Un **niveau de remplissage** en bleu signifie que tout va bien. Sinon, il prend la couleur du statut.
- Quand **l'hôte est indisponible**, son écran s'éteint, et l'air, le liquide ou les ondes disparaissent.

La ligne sous le nom indique le premier problème, ou la mesure la plus utile quand tout va bien. Survolez l'équipement pour lister ses services, les problèmes d'abord. Cliquez dessus pour ouvrir l'hôte dans la page **Statut des ressources**.

## Tous les équipements

Les dessins ci-dessous utilisent des données d'exemple.

### Réseau

| Routeur | Pare-feu | Répartiteur de charge | Switch |
|:---:|:---:|:---:|:---:|
| ![Routeur](../assets/alerts/equipment-widget/router.svg) | ![Pare-feu](../assets/alerts/equipment-widget/firewall.svg) | ![Répartiteur de charge](../assets/alerts/equipment-widget/loadBalancer.svg) | ![Switch](../assets/alerts/equipment-widget/switch.svg) |

| Borne Wi-Fi | Antenne | Lien Internet |
|:---:|:---:|:---:|
| ![Borne Wi-Fi](../assets/alerts/equipment-widget/accessPoint.svg) | ![Antenne](../assets/alerts/equipment-widget/antenna.svg) | ![Lien Internet](../assets/alerts/equipment-widget/internetLink.svg) |

### Serveurs et cloud

| Serveur | vCenter | Hôte ESX | Pod |
|:---:|:---:|:---:|:---:|
| ![Serveur](../assets/alerts/equipment-widget/server.svg) | ![vCenter](../assets/alerts/equipment-widget/vcenter.svg) | ![Hôte ESX](../assets/alerts/equipment-widget/esx.svg) | ![Pod](../assets/alerts/equipment-widget/pod.svg) |

| Machine virtuelle | Base de données | Site web | Stockage |
|:---:|:---:|:---:|:---:|
| ![Machine virtuelle](../assets/alerts/equipment-widget/vm.svg) | ![Base de données](../assets/alerts/equipment-widget/database.svg) | ![Site web](../assets/alerts/equipment-widget/website.svg) | ![Stockage](../assets/alerts/equipment-widget/storage.svg) |

| Bandothèque | Onduleur | Baie |
|:---:|:---:|:---:|
| ![Bandothèque](../assets/alerts/equipment-widget/tapeLibrary.svg) | ![Onduleur](../assets/alerts/equipment-widget/ups.svg) | ![Baie](../assets/alerts/equipment-widget/rack.svg) |

### Poste de travail

| PC fixe | Ordinateur portable | Smartphone | Imprimante |
|:---:|:---:|:---:|:---:|
| ![PC fixe](../assets/alerts/equipment-widget/desktop.svg) | ![Ordinateur portable](../assets/alerts/equipment-widget/laptop.svg) | ![Smartphone](../assets/alerts/equipment-widget/smartphone.svg) | ![Imprimante](../assets/alerts/equipment-widget/printer.svg) |

| Téléphone IP | Caméra | Écran d'affichage |
|:---:|:---:|:---:|
| ![Téléphone IP](../assets/alerts/equipment-widget/ipPhone.svg) | ![Caméra](../assets/alerts/equipment-widget/camera.svg) | ![Écran d'affichage](../assets/alerts/equipment-widget/displayScreen.svg) |

### Industrie

| Automate | Pupitre opérateur | Bras robot |
|:---:|:---:|:---:|
| ![Automate](../assets/alerts/equipment-widget/plc.svg) | ![Pupitre opérateur](../assets/alerts/equipment-widget/operatorPanel.svg) | ![Bras robot](../assets/alerts/equipment-widget/robotArm.svg) |

| Convoyeur | Moteur | Pompe |
|:---:|:---:|:---:|
| ![Convoyeur](../assets/alerts/equipment-widget/conveyor.svg) | ![Moteur](../assets/alerts/equipment-widget/motor.svg) | ![Pompe](../assets/alerts/equipment-widget/pump.svg) |

| Vanne | Cuve | Four industriel |
|:---:|:---:|:---:|
| ![Vanne](../assets/alerts/equipment-widget/valve.svg) | ![Cuve](../assets/alerts/equipment-widget/tank.svg) | ![Four industriel](../assets/alerts/equipment-widget/oven.svg) |

### Énergie

| Éolienne | Panneaux solaires | Groupe électrogène | Transformateur |
|:---:|:---:|:---:|:---:|
| ![Éolienne](../assets/alerts/equipment-widget/windTurbine.svg) | ![Panneaux solaires](../assets/alerts/equipment-widget/solarPanels.svg) | ![Groupe électrogène](../assets/alerts/equipment-widget/generator.svg) | ![Transformateur](../assets/alerts/equipment-widget/transformer.svg) |

| Tableau électrique | Compteur d'énergie | Borne de recharge |
|:---:|:---:|:---:|
| ![Tableau électrique](../assets/alerts/equipment-widget/electricalPanel.svg) | ![Compteur d'énergie](../assets/alerts/equipment-widget/energyMeter.svg) | ![Borne de recharge](../assets/alerts/equipment-widget/evCharger.svg) |

### Bâtiments

| Sonde d'environnement | Climatiseur | Ascenseur |
|:---:|:---:|:---:|
| ![Sonde d'environnement](../assets/alerts/equipment-widget/environmentSensor.svg) | ![Climatiseur](../assets/alerts/equipment-widget/airConditioner.svg) | ![Ascenseur](../assets/alerts/equipment-widget/elevator.svg) |

| Porte d'accès | Détecteur de fumée | Lampadaire |
|:---:|:---:|:---:|
| ![Porte d'accès](../assets/alerts/equipment-widget/accessDoor.svg) | ![Détecteur de fumée](../assets/alerts/equipment-widget/smokeDetector.svg) | ![Lampadaire](../assets/alerts/equipment-widget/streetLight.svg) |

### Transport

| Voiture | Camion | Bus |
|:---:|:---:|:---:|
| ![Voiture](../assets/alerts/equipment-widget/car.svg) | ![Camion](../assets/alerts/equipment-widget/truck.svg) | ![Bus](../assets/alerts/equipment-widget/bus.svg) |

| Chariot élévateur | Train | Bateau |
|:---:|:---:|:---:|
| ![Chariot élévateur](../assets/alerts/equipment-widget/forklift.svg) | ![Train](../assets/alerts/equipment-widget/train.svg) | ![Bateau](../assets/alerts/equipment-widget/ship.svg) |

| Avion | Drone | Feu tricolore |
|:---:|:---:|:---:|
| ![Avion](../assets/alerts/equipment-widget/plane.svg) | ![Drone](../assets/alerts/equipment-widget/drone.svg) | ![Feu tricolore](../assets/alerts/equipment-widget/trafficLight.svg) |

### Points de vente

| Terminal de paiement | Distributeur de billets | Vitrine réfrigérée |
|:---:|:---:|:---:|
| ![Terminal de paiement](../assets/alerts/equipment-widget/paymentTerminal.svg) | ![Distributeur de billets](../assets/alerts/equipment-widget/atm.svg) | ![Vitrine réfrigérée](../assets/alerts/equipment-widget/refrigeratedDisplay.svg) |

### Santé

| Moniteur patient |
|:---:|
| ![Moniteur patient](../assets/alerts/equipment-widget/patientMonitor.svg) |

### Autres équipements

| Autre équipement |
|:---:|
| ![Autre équipement](../assets/alerts/equipment-widget/other.svg) |

## Ce que montre chaque dessin

La dernière colonne liste les mesures que le dessin cherche en premier. Voir [comment elles sont reconnues](#nommer-les-services-et-les-métriques). S'il n'en trouve aucune, la plupart des dessins montrent à la place la première métrique d'un service, les problèmes d'abord.

**Réseau**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| Routeur | Un port par interface. | Ports |
| Pare-feu | Un port par interface, et le nombre de sessions. | Ports, sessions |
| Répartiteur de charge | Le nombre de sessions, et jusqu'à 5 serveurs derrière lui. Le trait vers un serveur en défaut est en pointillés. | Éléments, sessions |
| Switch | Un voyant par port, de la couleur de son statut. | Ports |
| Borne Wi-Fi | Les ondes radio, et le nombre de clients. | Clients |
| Antenne | Les ondes radio, et le niveau du signal. | Signal |
| Lien Internet | Le temps de réponse, et la part de bande passante utilisée dans chaque sens. | Temps de réponse, trafic entrant et sortant |

**Serveurs et cloud**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| Serveur | Les jauges de CPU et de mémoire, et un tiroir par disque, rempli selon son utilisation réelle. | CPU, mémoire, disques |
| vCenter | Les jauges de CPU et de mémoire, et jusqu'à 7 datastores, remplis selon leur utilisation réelle. | CPU, mémoire, disques |
| Hôte ESX | Les jauges de CPU et de mémoire, les ports réseau, et un carré par machine virtuelle : plein si elle est allumée, en pointillés si elle est éteinte. | CPU, mémoire, machines virtuelles, Ports |
| Pod | Une cellule par conteneur, jusqu'à 60. | Conteneurs |
| Machine virtuelle | Les jauges de CPU et de mémoire. | CPU, mémoire |
| Base de données | Trois couches, une par service. | La première métrique de chaque service |
| Site web | Un navigateur avec le temps de réponse en grand, puis deux autres mesures. | Temps de réponse |
| Stockage | Jusqu'à 7 disques, remplis selon leur utilisation réelle. | Disques |
| Bandothèque | Un magasin de 30 emplacements, rempli en proportion des emplacements occupés. | Emplacements |
| Onduleur | La charge de la batterie, l'autonomie restante et la charge électrique. | Batterie, autonomie, charge |
| Baie | Une unité par service, jusqu'à 8. | Le statut de chaque service |

**Poste de travail**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| PC fixe | Un écran avec les jauges de CPU et de mémoire. | CPU, mémoire |
| Ordinateur portable | Un écran avec la jauge de CPU et la batterie. | CPU, batterie |
| Smartphone | La batterie, puis deux autres mesures. | Batterie |
| Imprimante | Jusqu'à 6 consommables, de la couleur de leur encre. | Consommables |
| Téléphone IP | Un téléphone avec une mesure sur son écran. | La première métrique de chaque service |
| Caméra | Une caméra, et le nombre d'images par seconde. | Images par seconde |
| Écran d'affichage | Une image quand l'écran fonctionne, un écran noir quand il est indisponible. | La première métrique de chaque service |

**Industrie**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| Automate | Un voyant par service, jusqu'à 48. | Le statut de chaque service |
| Pupitre opérateur | Trois mesures sur un écran. | La première métrique de chaque service |
| Bras robot | Une mesure au pied du robot. | La première métrique de chaque service |
| Convoyeur | La vitesse, et une flèche tant que l'hôte est disponible. | Vitesse |
| Moteur | La vitesse de rotation et les vibrations. | Rotation, vibrations |
| Pompe | La pression, et le liquide tant que l'hôte est disponible. | Pression |
| Vanne | L'ouverture. Le tuyau est vide quand elle est à 0 %. | Ouverture |
| Cuve | Le liquide, à son niveau réel. | Niveau |
| Four industriel | La température, et des flammes tant que l'hôte est disponible. | Température |

**Énergie**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| Éolienne | La puissance et la vitesse du vent. | Puissance, vent |
| Panneaux solaires | Une cellule par panneau, jusqu'à 40, et la puissance. | Éléments, puissance |
| Groupe électrogène | Le carburant restant et la vitesse de rotation. | Carburant, rotation |
| Transformateur | La température et la charge. | Température, charge |
| Tableau électrique | Un disjoncteur par circuit, jusqu'à 24. Le levier d'un disjoncteur en défaut est abaissé. | Éléments, ou le statut de chaque service |
| Compteur d'énergie | L'énergie sur l'afficheur et la puissance sur le cadran. | Énergie, puissance |
| Borne de recharge | La puissance et la charge du véhicule. | Puissance, batterie |

**Bâtiments**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| Sonde d'environnement | Un thermomètre à la température mesurée, et l'humidité. | Température, humidité |
| Climatiseur | La température, et l'air soufflé tant que l'hôte est disponible. | Température |
| Ascenseur | L'étage au-dessus des portes. | Étage |
| Porte d'accès | Le statut sur le lecteur de badge. | Le statut de l'hôte et de ses services |
| Détecteur de fumée | De la fumée, seulement quand un service de fumée, d'incendie ou d'alarme a un problème. | Les services dont le nom contient `smoke`, `fire`, `alarm`, `fumee` ou `incendie` |
| Lampadaire | La lumière quand l'hôte est disponible, et la puissance. | Puissance |

**Transport**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| Voiture | Le carburant ou la batterie restants. | Carburant |
| Camion | La température du chargement, puis une autre mesure. | Température |
| Bus | Le carburant restant, sur la girouette. | Carburant, vitesse |
| Chariot élévateur | La batterie. | Batterie |
| Train | La vitesse, sur une bande de la couleur du statut. | Vitesse |
| Bateau | La vitesse et le carburant restant. | Vitesse, carburant |
| Avion | L'altitude et la vitesse. | Altitude, vitesse |
| Drone | La batterie et l'altitude. | Batterie, altitude |
| Feu tricolore | Le feu allumé indique le statut de l'hôte, pas ce que voient les conducteurs. | La première métrique de chaque service |

**Points de vente**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| Terminal de paiement | Une mesure sur l'écran, ou un écran noir quand il est indisponible. | La première métrique de chaque service |
| Distributeur de billets | Jusqu'à 5 cassettes, remplies selon leur niveau réel. | Billets |
| Vitrine réfrigérée | La température au-dessus des portes. | Température |

**Santé**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| Moniteur patient | Le rythme cardiaque et le taux d'oxygène. Les courbes ne sont qu'une illustration. | Rythme cardiaque, oxygène |

**Autres équipements**

| Type | Ce que montre le dessin | Mesures lues |
|---|---|---|
| Autre équipement | Trois mesures, quelles qu'elles soient. Utilisé quand le type n'est pas reconnu. | La première métrique de chaque service |

## Choisir le type

### Reconnaissance automatique

Par défaut, le widget cherche le type dans cet ordre, et s'arrête à la première correspondance :

1. **Les noms des services.** Ils gardent le préfixe du connecteur de supervision qui les a créés.

   | Un nom de service commence par | Type |
   |---|---|
   | `datacenter`, `vcenter`, `vcsa` | vCenter |
   | `esx` | Hôte ESX |
   | `vm` | Machine virtuelle |
   | `docker`, `container`, `pod`, `kubernetes`, `k8s` | Pod |
   | `ssid`, `wifi`, `wireless`, `wlan` | Borne Wi-Fi |
   | `vpn`, `ipsec`, `firewall` | Pare-feu |
   | `bgp`, `ospf`, `hsrp`, `vrrp` | Routeur |

2. **Le nom de l'hôte**, découpé en mots. `sw-core-01` et `sw01` donnent tous deux `sw`, donc un switch. Voir [les mots reconnus](#mots-reconnus-dans-les-noms-dhôtes).
3. **L'alias de l'hôte et le nom de son icône**, de la même manière.
4. **Un service de CPU, de mémoire, de disque, de stockage ou de swap** : l'hôte est un serveur.
5. Sinon, l'hôte est dessiné comme **Autre équipement**.

### Choisir le type vous-même

Les noms ne disent pas toujours ce qu'est un hôte. Dans les paramètres du widget :

- **Dessiner les hôtes en tant que** applique un même type à tous les hôtes du widget.
- **Dessiner chaque hôte en tant que** applique un type à un seul hôte. La liste indique le type reconnu, par exemple **Automatique (Switch)** : ne changez que les hôtes mal reconnus.

Le choix fait pour un hôte passe avant le choix fait pour tous, qui passe avant la reconnaissance automatique. L'aperçu change aussitôt.

> Ces paramètres appartiennent au widget. Si vous dessinez le même hôte dans un autre widget, choisissez-y aussi son type.

## Nommer les services et les métriques

C'est ainsi que l'on règle finement un dessin : le widget reconnaît une mesure à son unité, ou à un mot présent dans le nom du service ou de la métrique.

### Mesures

Les majuscules ne comptent pas. Ces mesures sont reconnues à leur **unité**, ou à un mot de leur **nom** :

| Mesure | Unité | Nom qui contient |
|---|---|---|
| Altitude | – | `altitude` |
| Énergie | `Wh`, `kWh`, `MWh`, `GWh` | – |
| Étage | – | `floor`, `etage` |
| Rythme cardiaque | `bpm` | `heart`, `pulse` |
| Humidité | – | `humid` |
| Images par seconde | – | `fps`, `frame` |
| Puissance | `W`, `kW`, `MW`, `VA`, `kVA`, `MVA` | – |
| Pression | `bar`, `mbar`, `Pa`, `kPa`, `psi` | `pressure` |
| Temps de réponse | `s`, `ms` | – |
| Rotation | `rpm`, `tr/min` | – |
| Vitesse | `km/h`, `mph`, `kn`, `kt` | `speed` |
| Température | `°C`, `°F`, `C`, `F` | `temperature` |
| Vibrations | `mm/s` | `vibration` |
| Vent | – | `wind` |

Celles-ci sont des proportions, dessinées comme un niveau ou une barre. Elles doivent être **en %, ou avoir un maximum**, et avoir l'un de ces mots dans leur **nom** :

| Mesure | Nom qui contient |
|---|---|
| Batterie | `batter`, `charge` |
| Billets | `cash`, `cassette`, `banknote` |
| Carburant | `fuel`, `batter`, `charge` |
| Niveau | `level`, `fill`, `volume`, `tank` |
| Charge | `load` |
| Ouverture | `open`, `position`, `valve` |
| Oxygène | `spo2`, `oxygen` |
| Emplacements | `tape`, `slot`, `cartridge` |
| Consommables | `toner`, `cartridge`, `supply`, `supplies`, `marker`, `ink` |
| Trafic entrant | `traffic.in`, `traffic_in`, `download` |
| Trafic sortant | `traffic.out`, `traffic_out`, `upload` |

L'**autonomie** d'un onduleur est une durée dont le nom contient `batter`, `runtime` ou `remaining`.

> Pour donner un maximum à une métrique qui n'est pas en %, ajoutez-le à la fin de ses données de performance : `'slots'=27;;;0;30`.

### Ports, disques et autres éléments

Certains dessins ont un élément par port, disque, disjoncteur, etc. Ils regardent comment commence le nom du **service** :

| Élément | Le nom du service commence par |
|---|---|
| Ports | `Interface`, `Traffic`, `Nic`, `Port`, `Network` |
| Disques et datastores | `Disk`, `Storage`, `Partition`, `Filesystem`, `Datastore-Usage` |
| Éléments d'un répartiteur de charge, de panneaux solaires ou d'un tableau électrique | `Backend`, `Member`, `Pool`, `Real-Server`, `Virtual-Server`, `Breaker`, `Circuit`, `Panel`, `String` |
| Conteneurs | `Docker`, `Container`, `Pod`, `Kubernetes`, `K8s` |

Le mot doit être suivi d'une espace, d'un tiret ou de rien : `Breaker-10`, et non `Breaker_10`. Vous pouvez superviser les éléments de deux façons :

- **Un service par élément** : `Breaker-1`, `Breaker-2`, etc. Chaque élément prend le statut de son service.
- **Un service pour tous les éléments**, avec le nom de l'élément avant un `#` dans chaque métrique : `'Gi0/18#interface.traffic.in.bitspersecond'`. Le widget colore alors les éléments que la sortie du service nomme après `WARNING:` ou `CRITICAL:`, et ceux dont la métrique dépasse son seuil.

Les autres éléments sont reconnus ainsi :

| Élément | Service | Métrique |
|---|---|---|
| CPU | le nom contient `cpu` | `total_cpu_avg`, `cpu.utilization.percentage`, `cpu_total`, `cpu` ou `total` |
| Mémoire | le nom contient `mem` | `used`, `memory.usage.…` |
| Machines virtuelles d'un hôte ESX | tous | `poweredon`, `poweredoff`, `suspended` |
| Clients d'une borne Wi-Fi | tous | le nom contient `clients` ou `stations` |
| Signal d'une antenne | tous | unité `dBm`, ou le nom contient `signal` ou `rssi` |
| Sessions d'un pare-feu ou d'un répartiteur de charge | tous | le nom contient `sessions` |

### Exemple : un camion frigorifique

L'hôte `fleet-07` est un camion, mais son nom ne le dit pas.

1. Dans **Dessiner chaque hôte en tant que**, sélectionnez **Camion** pour `fleet-07`.
2. Créez un service pour la température du chargement, dont la métrique a l'unité `C` :

   ```text
   CRITICAL: Cargo at -14 C | 'cargo.temperature.celsius'=-14C
   ```

3. Créez un second service pour le carburant, en % :

   ```text
   OK: Fuel at 48% | 'fuel.level.percentage'=48%;;;0;100
   ```

Le camion affiche maintenant -14 °C en rouge, et 48 %.

### Mots reconnus dans les noms d'hôtes

Quand un nom contient plusieurs de ces mots, le premier type de cette liste l'emporte : `srv-db-01` est un serveur, pas une base de données.

| Type | Mots |
|---|---|
| vCenter | `vcenter`, `vcsa` |
| Hôte ESX | `esx`, `esxi` |
| Pare-feu | `fw`, `firewall`, `fortigate`, `stormshield`, `pfsense` |
| Routeur | `rtr`, `router`, `routeur`, `gw`, `gateway` |
| Switch | `sw`, `swi`, `switch`, `catalyst`, `nexus` |
| Borne Wi-Fi | `ap`, `wifi`, `wlan`, `unifi` |
| Antenne | `antenna`, `antenne`, `bts` |
| Pod | `pod`, `k8s`, `kube` |
| Machine virtuelle | `vm` |
| Serveur | `srv`, `server`, `serveur` |
| Répartiteur de charge | `lb`, `haproxy`, `bigip`, `loadbalancer` |
| Stockage | `nas`, `san`, `netapp`, `synology`, `qnap` |
| Onduleur | `ups`, `onduleur` |
| Baie | `rack` |
| Base de données | `db`, `sql`, `mysql`, `mariadb`, `postgres`, `oracle` |
| Ordinateur portable | `laptop`, `notebook`, `macbook` |
| PC fixe | `pc`, `desktop`, `workstation`, `imac` |
| Imprimante | `prn`, `printer`, `imprimante` |
| Téléphone IP | `phone`, `ipphone`, `voip` |
| Caméra | `cam`, `camera`, `cctv` |
| Automate | `plc`, `automate`, `simatic` |
| Pompe | `pump`, `pompe` |
| Cuve | `tank`, `cuve`, `silo` |
| Sonde d'environnement | `sensor`, `sonde`, `capteur`, `thermometer` |
| Borne de recharge | `evse`, `charger`, `wallbox` |
| Camion | `truck`, `camion`, `lorry` |
| Voiture | `car`, `vehicle`, `voiture` |
| Bateau | `ship`, `boat`, `vessel`, `bateau`, `navire` |
| Terminal de paiement | `pos`, `tpe` |
| Distributeur de billets | `atm`, `dab` |
| Éolienne | `turbine`, `windturbine`, `eolienne` |
| Panneaux solaires | `solar`, `solaire`, `photovoltaic` |
| Groupe électrogène | `genset`, `generator` |
| Transformateur | `transformer`, `transfo` |
| Tableau électrique | `tgbt`, `switchboard`, `breaker` |
| Compteur d'énergie | `meter`, `compteur`, `linky` |
| Pupitre opérateur | `hmi`, `ihm` |
| Bras robot | `robot`, `cobot` |
| Convoyeur | `conveyor`, `convoyeur` |
| Moteur | `motor`, `moteur` |
| Vanne | `valve`, `vanne` |
| Four industriel | `oven`, `furnace` |
| Climatiseur | `hvac`, `crac`, `aircon`, `clim` |
| Ascenseur | `elevator`, `lift`, `ascenseur` |
| Porte d'accès | `door`, `porte` |
| Détecteur de fumée | `smoke`, `fumee` |
| Lampadaire | `streetlight`, `lampadaire`, `luminaire` |
| Train | `train`, `tgv`, `tram` |
| Bus | `autobus`, `minibus` |
| Avion | `aircraft`, `airplane`, `avion` |
| Drone | `drone`, `uav` |
| Chariot élévateur | `forklift`, `agv` |
| Feu tricolore | `trafficlight` |
| Vitrine réfrigérée | `fridge`, `freezer`, `frigo` |
| Smartphone | `smartphone`, `iphone`, `android` |
| Écran d'affichage | `signage`, `screen`, `kiosk` |
| Lien Internet | `wan`, `isp`, `adsl` |
| Site web | `website`, `www`, `url` |
| Bandothèque | `tape`, `lto`, `bandotheque` |
| Moniteur patient | `patient`, `icu` |

## Résoudre un problème

| Problème | Que faire |
|---|---|
| L'hôte est dessiné comme le mauvais équipement. | [Choisissez son type](#choisir-le-type-vous-même) dans **Dessiner chaque hôte en tant que**. |
| Le dessin n'a aucun port, disque ou élément. | Vérifiez [comment commencent les noms des services](#ports-disques-et-autres-éléments). |
| Le dessin n'affiche aucun chiffre, ou pas le bon. | Vérifiez l'unité et le nom [dans les tables des mesures](#mesures). |
| Une jauge n'a pas de barre, seulement un chiffre. | Donnez un maximum à la métrique dans ses données de performance. |
| Tous les ports sont verts, mais le service a un problème. | La sortie du service ne nomme pas le port en défaut. Utilisez un service par port, ou une sortie qui le nomme après `WARNING:` ou `CRITICAL:`. |

## Limites

- Le widget dessine jusqu'à 60 hôtes, les premiers par ordre alphabétique, et indique combien ne sont pas affichés.
- Il lit jusqu'à 1 000 services et 5 000 métriques. Un message s'affiche s'il y en a davantage.
- Un switch affiche jusqu'à 48 ports, un routeur ou un pare-feu jusqu'à 24.
- Un hôte ESX affiche jusqu'à 48 machines virtuelles. Le widget ne connaît pas leurs noms, seulement combien sont allumées et éteintes.
- Le widget n'est pas disponible sur les pages publiques.
