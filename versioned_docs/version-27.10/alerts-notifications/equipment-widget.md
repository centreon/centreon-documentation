---
id: equipment-widget
title: Equipment widget
description: "See what each of the 61 drawings of the Equipment widget shows, choose how a host is drawn, and name your services so that its drawing fills in."
---

The **Equipment** widget draws each host as the equipment it is: a switch with its ports, a server with its disks, a tank with its level. You see what is wrong, and where, without reading a list.

![Server](../assets/alerts/equipment-widget/server.svg)

The widget follows one rule: **it only draws what is monitored**. If no service measures the level of a tank, the tank is drawn empty, without a figure.

## Add the widget

1. Open a dashboard in edit mode, then click **Add a widget**.
2. In **Widget type**, select **Equipment**.
3. Select the hosts to draw: hosts, host groups, host categories, etc.
4. If a host is not drawn as the right equipment, [change its type](#choose-the-type).
5. Click **Save**, then save the dashboard.

## Read a drawing

| Color | Meaning |
|---|---|
| Green | OK |
| Orange | Warning |
| Red | Critical |
| Gray | Unknown |
| Turquoise | Pending |
| Beige | Problem that is acknowledged |
| Purple | Problem in downtime |

- The **color of the equipment** is the most severe status among the host and its services.
- An element (port, disk, breaker, etc.) is never shown as more severe than the service that monitors it.
- A **filling level** in blue means that nothing is wrong. It takes the color of the status otherwise.
- When the **host is down**, its screen goes dark, and the air, liquid or waves disappear.

The line under the name tells the first problem, or the most useful measure when all is well. Hover over the equipment to list its services, the problems first. Click it to open the host on the **Resources Status** page.

## All the equipment

The drawings below use sample data.

### Network

| Router | Firewall | Load balancer | Switch |
|:---:|:---:|:---:|:---:|
| ![Router](../assets/alerts/equipment-widget/router.svg) | ![Firewall](../assets/alerts/equipment-widget/firewall.svg) | ![Load balancer](../assets/alerts/equipment-widget/loadBalancer.svg) | ![Switch](../assets/alerts/equipment-widget/switch.svg) |

| Wi-Fi access point | Antenna | Internet link |
|:---:|:---:|:---:|
| ![Wi-Fi access point](../assets/alerts/equipment-widget/accessPoint.svg) | ![Antenna](../assets/alerts/equipment-widget/antenna.svg) | ![Internet link](../assets/alerts/equipment-widget/internetLink.svg) |

### Servers and cloud

| Server | vCenter | ESX host | Pod |
|:---:|:---:|:---:|:---:|
| ![Server](../assets/alerts/equipment-widget/server.svg) | ![vCenter](../assets/alerts/equipment-widget/vcenter.svg) | ![ESX host](../assets/alerts/equipment-widget/esx.svg) | ![Pod](../assets/alerts/equipment-widget/pod.svg) |

| Virtual machine | Database | Website | Storage |
|:---:|:---:|:---:|:---:|
| ![Virtual machine](../assets/alerts/equipment-widget/vm.svg) | ![Database](../assets/alerts/equipment-widget/database.svg) | ![Website](../assets/alerts/equipment-widget/website.svg) | ![Storage](../assets/alerts/equipment-widget/storage.svg) |

| Tape library | UPS | Rack |
|:---:|:---:|:---:|
| ![Tape library](../assets/alerts/equipment-widget/tapeLibrary.svg) | ![UPS](../assets/alerts/equipment-widget/ups.svg) | ![Rack](../assets/alerts/equipment-widget/rack.svg) |

### Workplace

| Desktop PC | Laptop | Smartphone | Printer |
|:---:|:---:|:---:|:---:|
| ![Desktop PC](../assets/alerts/equipment-widget/desktop.svg) | ![Laptop](../assets/alerts/equipment-widget/laptop.svg) | ![Smartphone](../assets/alerts/equipment-widget/smartphone.svg) | ![Printer](../assets/alerts/equipment-widget/printer.svg) |

| IP phone | Camera | Display screen |
|:---:|:---:|:---:|
| ![IP phone](../assets/alerts/equipment-widget/ipPhone.svg) | ![Camera](../assets/alerts/equipment-widget/camera.svg) | ![Display screen](../assets/alerts/equipment-widget/displayScreen.svg) |

### Industry

| PLC | Operator panel | Robot arm |
|:---:|:---:|:---:|
| ![PLC](../assets/alerts/equipment-widget/plc.svg) | ![Operator panel](../assets/alerts/equipment-widget/operatorPanel.svg) | ![Robot arm](../assets/alerts/equipment-widget/robotArm.svg) |

| Conveyor | Motor | Pump |
|:---:|:---:|:---:|
| ![Conveyor](../assets/alerts/equipment-widget/conveyor.svg) | ![Motor](../assets/alerts/equipment-widget/motor.svg) | ![Pump](../assets/alerts/equipment-widget/pump.svg) |

| Valve | Tank | Industrial oven |
|:---:|:---:|:---:|
| ![Valve](../assets/alerts/equipment-widget/valve.svg) | ![Tank](../assets/alerts/equipment-widget/tank.svg) | ![Industrial oven](../assets/alerts/equipment-widget/oven.svg) |

### Energy

| Wind turbine | Solar panels | Generator | Transformer |
|:---:|:---:|:---:|:---:|
| ![Wind turbine](../assets/alerts/equipment-widget/windTurbine.svg) | ![Solar panels](../assets/alerts/equipment-widget/solarPanels.svg) | ![Generator](../assets/alerts/equipment-widget/generator.svg) | ![Transformer](../assets/alerts/equipment-widget/transformer.svg) |

| Electrical panel | Energy meter | EV charger |
|:---:|:---:|:---:|
| ![Electrical panel](../assets/alerts/equipment-widget/electricalPanel.svg) | ![Energy meter](../assets/alerts/equipment-widget/energyMeter.svg) | ![EV charger](../assets/alerts/equipment-widget/evCharger.svg) |

### Buildings

| Environment sensor | Air conditioner | Elevator |
|:---:|:---:|:---:|
| ![Environment sensor](../assets/alerts/equipment-widget/environmentSensor.svg) | ![Air conditioner](../assets/alerts/equipment-widget/airConditioner.svg) | ![Elevator](../assets/alerts/equipment-widget/elevator.svg) |

| Access door | Smoke detector | Street light |
|:---:|:---:|:---:|
| ![Access door](../assets/alerts/equipment-widget/accessDoor.svg) | ![Smoke detector](../assets/alerts/equipment-widget/smokeDetector.svg) | ![Street light](../assets/alerts/equipment-widget/streetLight.svg) |

### Transport

| Car | Truck | Bus |
|:---:|:---:|:---:|
| ![Car](../assets/alerts/equipment-widget/car.svg) | ![Truck](../assets/alerts/equipment-widget/truck.svg) | ![Bus](../assets/alerts/equipment-widget/bus.svg) |

| Forklift | Train | Ship |
|:---:|:---:|:---:|
| ![Forklift](../assets/alerts/equipment-widget/forklift.svg) | ![Train](../assets/alerts/equipment-widget/train.svg) | ![Ship](../assets/alerts/equipment-widget/ship.svg) |

| Plane | Drone | Traffic light |
|:---:|:---:|:---:|
| ![Plane](../assets/alerts/equipment-widget/plane.svg) | ![Drone](../assets/alerts/equipment-widget/drone.svg) | ![Traffic light](../assets/alerts/equipment-widget/trafficLight.svg) |

### Points of sale

| Payment terminal | ATM | Refrigerated display |
|:---:|:---:|:---:|
| ![Payment terminal](../assets/alerts/equipment-widget/paymentTerminal.svg) | ![ATM](../assets/alerts/equipment-widget/atm.svg) | ![Refrigerated display](../assets/alerts/equipment-widget/refrigeratedDisplay.svg) |

### Health

| Patient monitor |
|:---:|
| ![Patient monitor](../assets/alerts/equipment-widget/patientMonitor.svg) |

### Other equipment

| Other equipment |
|:---:|
| ![Other equipment](../assets/alerts/equipment-widget/other.svg) |

## What each drawing shows

The last column lists the measures that the drawing looks for first. See [how they are recognized](#name-services-and-metrics). When none is found, most drawings show the first metric of a service instead, problems first.

**Network**

| Type | What the drawing shows | Measures read |
|---|---|---|
| Router | One port per interface. | Ports |
| Firewall | One port per interface, and the number of sessions. | Ports, sessions |
| Load balancer | The number of sessions, and up to 5 servers behind it. The line to a server at fault is dashed. | Elements, sessions |
| Switch | One light per port, in the color of its status. | Ports |
| Wi-Fi access point | Radio waves, and the number of clients. | Clients |
| Antenna | Radio waves, and the signal level. | Signal |
| Internet link | The response time, and the share of the bandwidth used in each direction. | Response time, incoming and outgoing traffic |

**Servers and cloud**

| Type | What the drawing shows | Measures read |
|---|---|---|
| Server | CPU and memory gauges, and one drive per disk, filled to its real use. | CPU, memory, disks |
| vCenter | CPU and memory gauges, and up to 7 datastores, filled to their real use. | CPU, memory, disks |
| ESX host | CPU and memory gauges, the network ports, and one square per virtual machine: filled when it is on, dashed when it is off. | CPU, memory, virtual machines, Ports |
| Pod | One cell per container, up to 60. | Containers |
| Virtual machine | CPU and memory gauges. | CPU, memory |
| Database | Three layers, one per service. | The first metric of each service |
| Website | A browser with the response time in large, then two other measures. | Response time |
| Storage | Up to 7 drives, filled to their real use. | Disks |
| Tape library | A magazine of 30 slots, filled in proportion to the slots used. | Slots |
| UPS | The battery charge, the time left and the load. | Battery, time left, load |
| Rack | One unit per service, up to 8. | The status of each service |

**Workplace**

| Type | What the drawing shows | Measures read |
|---|---|---|
| Desktop PC | A screen with the CPU and memory gauges. | CPU, memory |
| Laptop | A screen with the CPU gauge and the battery. | CPU, battery |
| Smartphone | The battery, then two other measures. | Battery |
| Printer | Up to 6 supplies, in the color of their ink. | Supplies |
| IP phone | A phone with one measure on its screen. | The first metric of each service |
| Camera | A camera, and the number of images per second. | Images per second |
| Display screen | A picture when the screen is up, a dark screen when it is down. | The first metric of each service |

**Industry**

| Type | What the drawing shows | Measures read |
|---|---|---|
| PLC | One light per service, up to 48. | The status of each service |
| Operator panel | Three measures on a screen. | The first metric of each service |
| Robot arm | One measure at the foot of the robot. | The first metric of each service |
| Conveyor | The speed, and an arrow while the host is up. | Speed |
| Motor | The rotation speed and the vibrations. | Rotation, vibrations |
| Pump | The pressure, and the liquid while the host is up. | Pressure |
| Valve | The opening. The pipe is empty when it is at 0%. | Opening |
| Tank | The liquid, at its real level. | Level |
| Industrial oven | The temperature, and flames while the host is up. | Temperature |

**Energy**

| Type | What the drawing shows | Measures read |
|---|---|---|
| Wind turbine | The power and the wind speed. | Power, wind |
| Solar panels | One cell per panel, up to 40, and the power. | Elements, power |
| Generator | The fuel left and the rotation speed. | Fuel, rotation |
| Transformer | The temperature and the load. | Temperature, load |
| Electrical panel | One breaker per circuit, up to 24. A breaker at fault has its lever down. | Elements, or the status of each service |
| Energy meter | The energy on the display and the power on the dial. | Energy, power |
| EV charger | The power and the charge of the vehicle. | Power, battery |

**Buildings**

| Type | What the drawing shows | Measures read |
|---|---|---|
| Environment sensor | A thermometer at the measured temperature, and the humidity. | Temperature, humidity |
| Air conditioner | The temperature, and the air while the host is up. | Temperature |
| Elevator | The floor above the doors. | Floor |
| Access door | The status on the badge reader. | The status of the host and its services |
| Smoke detector | Smoke, only when a smoke, fire or alarm service has a problem. | Services whose name contains `smoke`, `fire`, `alarm`, `fumee` or `incendie` |
| Street light | The light when the host is up, and the power. | Power |

**Transport**

| Type | What the drawing shows | Measures read |
|---|---|---|
| Car | The fuel or the battery left. | Fuel |
| Truck | The temperature of the cargo, then another measure. | Temperature |
| Bus | The fuel left, on the destination sign. | Fuel, speed |
| Forklift | The battery. | Battery |
| Train | The speed, on a band in the color of the status. | Speed |
| Ship | The speed and the fuel left. | Speed, fuel |
| Plane | The altitude and the speed. | Altitude, speed |
| Drone | The battery and the altitude. | Battery, altitude |
| Traffic light | The lamp that is lit tells the status of the host, not what drivers see. | The first metric of each service |

**Points of sale**

| Type | What the drawing shows | Measures read |
|---|---|---|
| Payment terminal | One measure on the screen, or a dark screen when it is down. | The first metric of each service |
| ATM | Up to 5 cassettes, filled to their real level. | Cash |
| Refrigerated display | The temperature above the doors. | Temperature |

**Health**

| Type | What the drawing shows | Measures read |
|---|---|---|
| Patient monitor | The heart rate and the oxygen level. The curves are only an illustration. | Heart rate, oxygen |

**Other equipment**

| Type | What the drawing shows | Measures read |
|---|---|---|
| Other equipment | Three measures, whatever they are. Used when the type is not recognized. | The first metric of each service |

## Choose the type

### Automatic recognition

By default, the widget looks for the type in this order, and stops at the first match:

1. **The names of the services.** They keep the prefix of the monitoring connector that created them.

   | A service name starts with | Type |
   |---|---|
   | `datacenter`, `vcenter`, `vcsa` | vCenter |
   | `esx` | ESX host |
   | `vm` | Virtual machine |
   | `docker`, `container`, `pod`, `kubernetes`, `k8s` | Pod |
   | `ssid`, `wifi`, `wireless`, `wlan` | Wi-Fi access point |
   | `vpn`, `ipsec`, `firewall` | Firewall |
   | `bgp`, `ospf`, `hsrp`, `vrrp` | Router |

2. **The name of the host**, split into words. `sw-core-01` and `sw01` both give `sw`, so a switch. See [the words recognized](#words-recognized-in-host-names).
3. **The alias of the host, and the name of its icon**, in the same way.
4. **A CPU, memory, disk, storage or swap service**: the host is a server.
5. Otherwise, the host is drawn as **Other equipment**.

### Set the type yourself

Names do not always say what a host is. In the settings of the widget:

- **Draw the hosts as** applies one type to all the hosts of the widget.
- **Draw each host as** applies a type to one host. The list shows the type that is recognized, for example **Automatic (Switch)**: only change the hosts that are wrong.

The choice made for one host takes precedence over the choice made for all hosts, which takes precedence over automatic recognition. The preview changes at once.

> These settings belong to the widget. If you draw the same host in another widget, set its type there too.

## Name services and metrics

This is how you fine-tune a drawing: the widget recognizes a measure by its unit, or by a word in the name of the service or of the metric.

### Measures

Case does not matter. These measures are recognized by their **unit**, or by a word in their **name**:

| Measure | Unit | Name that contains |
|---|---|---|
| Altitude | – | `altitude` |
| Energy | `Wh`, `kWh`, `MWh`, `GWh` | – |
| Floor | – | `floor`, `etage` |
| Heart rate | `bpm` | `heart`, `pulse` |
| Humidity | – | `humid` |
| Images per second | – | `fps`, `frame` |
| Power | `W`, `kW`, `MW`, `VA`, `kVA`, `MVA` | – |
| Pressure | `bar`, `mbar`, `Pa`, `kPa`, `psi` | `pressure` |
| Response time | `s`, `ms` | – |
| Rotation | `rpm`, `tr/min` | – |
| Speed | `km/h`, `mph`, `kn`, `kt` | `speed` |
| Temperature | `°C`, `°F`, `C`, `F` | `temperature` |
| Vibrations | `mm/s` | `vibration` |
| Wind | – | `wind` |

These ones are shares, drawn as a level or a bar. They must be **in %, or have a maximum**, and have one of these words in their **name**:

| Measure | Name that contains |
|---|---|
| Battery | `batter`, `charge` |
| Cash | `cash`, `cassette`, `banknote` |
| Fuel | `fuel`, `batter`, `charge` |
| Level | `level`, `fill`, `volume`, `tank` |
| Load | `load` |
| Opening | `open`, `position`, `valve` |
| Oxygen | `spo2`, `oxygen` |
| Slots | `tape`, `slot`, `cartridge` |
| Supplies | `toner`, `cartridge`, `supply`, `supplies`, `marker`, `ink` |
| Incoming traffic | `traffic.in`, `traffic_in`, `download` |
| Outgoing traffic | `traffic.out`, `traffic_out`, `upload` |

The **time left** of a UPS is a duration whose name contains `batter`, `runtime` or `remaining`.

> To give a maximum to a metric that is not in %, add it at the end of its performance data: `'slots'=27;;;0;30`.

### Ports, disks and other elements

Some drawings have one element per port, disk, breaker, etc. They look at how the name of the **service** begins:

| Element | The service name starts with |
|---|---|
| Ports | `Interface`, `Traffic`, `Nic`, `Port`, `Network` |
| Disks and datastores | `Disk`, `Storage`, `Partition`, `Filesystem`, `Datastore-Usage` |
| Elements of a load balancer, solar panels or an electrical panel | `Backend`, `Member`, `Pool`, `Real-Server`, `Virtual-Server`, `Breaker`, `Circuit`, `Panel`, `String` |
| Containers | `Docker`, `Container`, `Pod`, `Kubernetes`, `K8s` |

The word must be followed by a space, a hyphen or nothing: `Breaker-10`, not `Breaker_10`. You can monitor the elements in two ways:

- **One service per element**: `Breaker-1`, `Breaker-2`, etc. Each element takes the status of its service.
- **One service for all the elements**, with the name of the element before a `#` in each metric: `'Gi0/18#interface.traffic.in.bitspersecond'`. The widget then colors the elements that the output of the service names after `WARNING:` or `CRITICAL:`, and those whose metric exceeds its threshold.

Other elements are recognized as follows:

| Element | Service | Metric |
|---|---|---|
| CPU | name contains `cpu` | `total_cpu_avg`, `cpu.utilization.percentage`, `cpu_total`, `cpu` or `total` |
| Memory | name contains `mem` | `used`, `memory.usage.…` |
| Virtual machines of an ESX host | any | `poweredon`, `poweredoff`, `suspended` |
| Clients of an access point | any | name contains `clients` or `stations` |
| Signal of an antenna | any | unit `dBm`, or name contains `signal` or `rssi` |
| Sessions of a firewall or a load balancer | any | name contains `sessions` |

### Example: a refrigerated truck

The host `fleet-07` is a truck, but its name does not say so.

1. In **Draw each host as**, select **Truck** for `fleet-07`.
2. Create a service for the temperature of the cargo, whose metric has the unit `C`:

   ```text
   CRITICAL: Cargo at -14 C | 'cargo.temperature.celsius'=-14C
   ```

3. Create a second service for the fuel, in %:

   ```text
   OK: Fuel at 48% | 'fuel.level.percentage'=48%;;;0;100
   ```

The truck now shows -14 °C in red and 48%.

### Words recognized in host names

When a name holds several of these words, the first type of this list wins: `srv-db-01` is a server, not a database.

| Type | Words |
|---|---|
| vCenter | `vcenter`, `vcsa` |
| ESX host | `esx`, `esxi` |
| Firewall | `fw`, `firewall`, `fortigate`, `stormshield`, `pfsense` |
| Router | `rtr`, `router`, `routeur`, `gw`, `gateway` |
| Switch | `sw`, `swi`, `switch`, `catalyst`, `nexus` |
| Wi-Fi access point | `ap`, `wifi`, `wlan`, `unifi` |
| Antenna | `antenna`, `antenne`, `bts` |
| Pod | `pod`, `k8s`, `kube` |
| Virtual machine | `vm` |
| Server | `srv`, `server`, `serveur` |
| Load balancer | `lb`, `haproxy`, `bigip`, `loadbalancer` |
| Storage | `nas`, `san`, `netapp`, `synology`, `qnap` |
| UPS | `ups`, `onduleur` |
| Rack | `rack` |
| Database | `db`, `sql`, `mysql`, `mariadb`, `postgres`, `oracle` |
| Laptop | `laptop`, `notebook`, `macbook` |
| Desktop PC | `pc`, `desktop`, `workstation`, `imac` |
| Printer | `prn`, `printer`, `imprimante` |
| IP phone | `phone`, `ipphone`, `voip` |
| Camera | `cam`, `camera`, `cctv` |
| PLC | `plc`, `automate`, `simatic` |
| Pump | `pump`, `pompe` |
| Tank | `tank`, `cuve`, `silo` |
| Environment sensor | `sensor`, `sonde`, `capteur`, `thermometer` |
| EV charger | `evse`, `charger`, `wallbox` |
| Truck | `truck`, `camion`, `lorry` |
| Car | `car`, `vehicle`, `voiture` |
| Ship | `ship`, `boat`, `vessel`, `bateau`, `navire` |
| Payment terminal | `pos`, `tpe` |
| ATM | `atm`, `dab` |
| Wind turbine | `turbine`, `windturbine`, `eolienne` |
| Solar panels | `solar`, `solaire`, `photovoltaic` |
| Generator | `genset`, `generator` |
| Transformer | `transformer`, `transfo` |
| Electrical panel | `tgbt`, `switchboard`, `breaker` |
| Energy meter | `meter`, `compteur`, `linky` |
| Operator panel | `hmi`, `ihm` |
| Robot arm | `robot`, `cobot` |
| Conveyor | `conveyor`, `convoyeur` |
| Motor | `motor`, `moteur` |
| Valve | `valve`, `vanne` |
| Industrial oven | `oven`, `furnace` |
| Air conditioner | `hvac`, `crac`, `aircon`, `clim` |
| Elevator | `elevator`, `lift`, `ascenseur` |
| Access door | `door`, `porte` |
| Smoke detector | `smoke`, `fumee` |
| Street light | `streetlight`, `lampadaire`, `luminaire` |
| Train | `train`, `tgv`, `tram` |
| Bus | `autobus`, `minibus` |
| Plane | `aircraft`, `airplane`, `avion` |
| Drone | `drone`, `uav` |
| Forklift | `forklift`, `agv` |
| Traffic light | `trafficlight` |
| Refrigerated display | `fridge`, `freezer`, `frigo` |
| Smartphone | `smartphone`, `iphone`, `android` |
| Display screen | `signage`, `screen`, `kiosk` |
| Internet link | `wan`, `isp`, `adsl` |
| Website | `website`, `www`, `url` |
| Tape library | `tape`, `lto`, `bandotheque` |
| Patient monitor | `patient`, `icu` |

## Troubleshooting

| Problem | What to do |
|---|---|
| The host is drawn as the wrong equipment. | [Set its type](#set-the-type-yourself) in **Draw each host as**. |
| The drawing has no port, disk or element. | Check [how the service names begin](#ports-disks-and-other-elements). |
| The drawing shows no figure, or not the expected one. | Check the unit and the name [in the table of measures](#measures). |
| A gauge has no bar, only a figure. | Give the metric a maximum in its performance data. |
| All the ports are green, but the service has a problem. | The output of the service does not name the port at fault. Use one service per port, or an output that names it after `WARNING:` or `CRITICAL:`. |

## Limits

- The widget draws up to 60 hosts, the first ones by name, and tells you how many are not shown.
- It reads up to 1,000 services and 5,000 metrics. A message appears when there are more.
- A switch shows up to 48 ports, a router or a firewall up to 24.
- An ESX host shows up to 48 virtual machines. The widget does not know their names, only how many are on and off.
- The widget is not available on public pages.
