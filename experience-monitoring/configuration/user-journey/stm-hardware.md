---
id: stm-hardware
title: Hardware requirements for STM zone probes
description: Size the resources of the probes running in your private Synthetic Monitoring Zones, and calculate how many containers a zone needs.
---

In an STM zone, probes run as Docker containers on your own machine.
A container without limits uses whatever processing power is free at the time, so its performance, and therefore the probe results, varies with the machine's usage.
Setting CPU and memory limits makes each run happen in the same conditions.

This topic explains how to calculate the right limits for your machine, as there is no universal value.
The values are different depending on whether you run an STM probe or a recommendations probe.

To set these limits, use the Docker options `--cpus`, `--memory` and `--memory-swap`. Write them before the image name on the command line.
`--memory-swap` is the total of memory plus swap that the container can use. Set it to the same value as `--memory` so that the container cannot use any swap, which would slow it down and distort the results. Setting it to 0, or leaving it out, does not disable swap.

```shell
docker run -d \
  --cpus="<COMPUTED_VALUE>" \
  --memory="2g" --memory-swap="2g" \
  --restart unless-stopped \
  <PROBE_IMAGE> \
  --auth-token <AUTH_TOKEN> \
  --zone-id <ZONE_ID> \
  --run-mode stm
```

## Rules for all probe containers

- Never run a probe container without CPU and memory limits (`--cpus`, `--memory` and `--memory-swap`).
- Give all the containers of a zone the same limits and the same image version. You can check the version of each probe in the **Version** column of the zone's probe list (see [Internal probe versions](stm-zones-versions.md)).
- For the recommendations probe, avoid burstable or shared vCPUs.

Containers that have no limits, or containers with different limits in the same zone, bring back the variations that the limits are meant to remove.

## Resource usage over time

- **STM probe**: low and steady load. Less than one vCPU is enough for two or three journeys.
- **Recommendations probe**: a peak of a few minutes per journey and per day, while the audit runs. The rest of the time, it uses almost nothing.

## Computing for an STM probe

To get timings that you can compare with those of Centreon-hosted probes, each STM container gets the same resources as those probes:

- Processor: about 620 MHz per container, well under one vCPU.
- Memory: a limit of 2 GB per container. A container actually uses about 1 GB: there is no need to reserve 2 GB per container.

The processor value is a fixed budget, not a starting point: do not increase it.
It is the same as in public zones so that the measurements of your zone remain comparable with those of public zones, and it must be the same for all the containers of a zone.

To convert this budget into a value for `--cpus`, divide 620 MHz by the sustained clock speed of the machine's processor.
The sustained speed is neither the maximum speed printed on the box nor the idle speed.
On Linux, run the following command to see it:

```shell
watch grep MHz /proc/cpuinfo
```

| Processor sustained clock speed   | `--cpus` to use    |
| --------------------------------- | ------------------ |
| 2.4 GHz (a slower server)         | 620 / 2400 ≈ 0.26  |
| 3.1 GHz (same as a public zone)   | 620 / 3100 = 0.20  |
| 3.6 GHz (a workstation)           | 620 / 3600 ≈ 0.17  |
| 4.5 GHz (a fast desktop)          | 620 / 4500 ≈ 0.14  |

A limit only has an effect if the container actually reaches it; otherwise, it is the same as having no limit at all.
Let the probe run a few journeys. Then, run the following command to see how many times the container was throttled (paused because it reached its limit):

```shell
docker exec <container> cat /sys/fs/cgroup/cpu.stat
```

The `nr_throttled` counter must be greater than zero to confirm that the container reaches its limit.
If the counter shows zero, check the clock speed you used and gradually reduce `--cpus`.

## Computing for a recommendations probe

For the recommendations probe, you want the opposite of the STM probe: this probe should never reach its container's limits.
This is because the recommendations probe runs Google Lighthouse audits, which intentionally slow down the browser to simulate browsing from different devices.
Lighthouse measures how fast the machine is before it applies this slowdown. This depends on the speed of one core, not on the number of cores: on a slow or shared core, the performance scores are lower than reality and can no longer be compared with those of public zones.
You still need to set limits so that other activity on the machine does not affect the results.

```shell
docker run -d \
  --cpus="2" \
  --memory="4g" --memory-swap="4g" \
  --restart unless-stopped \
  <PROBE_IMAGE> \
  --auth-token <AUTH_TOKEN> \
  --zone-id <ZONE_ID> \
  --run-mode recommendations
```

For reference, in public zones, recommendations probes use two 3.1 GHz logical CPUs with no limit, and 8 GB of memory. For your recommendations probe:

- **Processor**: never set `--cpus` below 1. Use a core of about 3 GHz that is not shared with other workloads. `--cpus="2"` gives the same resources as public zones.
- **Memory**: 4 GB minimum, 8 GB to match public zones.
- **Placement**: do not run this container next to STM containers that share the same cores.

After the first audit, check the **CPU/Memory power** value in the audit report. It should be 1000 or more. Below 1000, the machine is too slow for Lighthouse, and the performance scores are lower than they should be.

You can also check that the container never had to pause, using the command shown previously:

```shell
docker exec <container> cat /sys/fs/cgroup/cpu.stat
```

For recommendations probes, the `nr_throttled` counter should always be 0.

### Running the recommendations probe on demand

Each journey is audited only once every 24 hours. You do not have to keep the recommendations container running all the time: you can start it when you need it, as long as 24 hours have passed since the last audit. The audits that are due run when the container starts.

## Disk usage

- **Result cache**: limited to 500 MB by default. The probe stores the results it could not send to the platform, and drops the oldest ones when it reaches the limit.
- **Temporary folder**: a few hundred MB at most per run, deleted at the end of the run.

For the location and settings of these folders, see the [STM probe FAQ](stm-probe-faq.md#which-folders-does-the-probe-write-to).

## Capacity planning

Each container runs one journey at a time.

- If a zone has more journeys to run than its containers can handle, the runs that do not fit do not take place: they are neither queued nor caught up later. This results in gaps or irregularly spaced points in the journey's graph.
- When several journeys are due, the container is given the most overdue journey of the zone first.

If you see gaps, your STM zone needs more containers, or fewer runs.

> **STM probes**: we recommend having at least two STM containers per zone, even if the monitored journeys are short, so that one is always available if the other needs to restart or update. This is a recommendation for high availability, not a technical requirement.
>
> **Recommendations probes**: run only one recommendations container per zone. A single container handles several hundred audits a day, and with two containers, the same journey can be audited twice.

### How containers share the work

- Every 60 seconds, each container asks the platform for one journey to run in its zone.
- The container runs the journey to the end and sends the result before asking for the next one. A journey that takes more than a minute delays the container's next request.
- The platform gives out the most overdue journey of the zone first. A run that could not take place in time is not made up for later.

To add a container to a zone, run the same `docker run` command again.
Each container works independently. There is nothing else to configure.

### Calculating the number of containers for the STM probe

For each journey of the zone, you need two values:

- **The polling interval**: how often the journey should run, as set in the journey's settings (1, 2, 3, 6, 12, 24 or 60 minutes, 2 minutes by default).
Your plan may impose a minimum interval.

  ![image](../../assets/configuration/user-journey/polling-interval.png)

- **The run duration**: the duration of the journey, as displayed in Experience Monitoring. Add 10 seconds to this number to account for starting the browser and sending the result.

Then:

1. For each journey, take its run duration, or 60 seconds if the journey is shorter. A container never asks for work more than once a minute, so even a short journey keeps it busy for a full minute.
2. Divide this value by the polling interval in seconds. The result is the share of a container that the journey uses.
3. Add up the results for all the journeys of the zone. This is the load of the zone.
4. Divide the load by 0.7 and round up. This gives you the number of containers, with 30% spare capacity so that the zone can absorb the moments when several journeys are due at the same time.

For example, for a zone with the following journeys:

| Journeys                 | Polling interval | Run duration | Time a container is busy (step 1) | Load (step 2)    |
| ------------------------ | ---------------- | ------------ | --------------------------------- | ---------------- |
| 10 short journeys        | 60 s             | 20 s         | 60 s                              | 10 × 1.00 = 10.0 |
| 20 medium journeys       | 120 s            | 45 s         | 60 s                              | 20 × 0.50 = 10.0 |
| 5 long checkout journeys | 360 s            | 150 s        | 150 s                             | 5 × 0.42 = 2.1   |
| **Load of the zone**     |                  |              |                                   | **22.1**         |

The zone needs 22.1 / 0.7 ≈ 31.6, rounded up to **32 containers**.

### Reducing the number of containers needed

In the example above, the ten journeys that run every minute make up almost half of the load: a journey that runs every minute keeps a container busy all the time. Before adding machines, consider the following:

- **Increase the polling interval** of the journeys that do not need to run every minute. Going from 1 to 2 minutes halves the load of a journey. In the example, running the ten short journeys every 2 minutes brings the load down to 17.1, and the number of containers down to 25.
- **Shorten long journeys, or split them in two.** A 150-second journey keeps a container busy for two and a half minutes at each run.
- **Split the zone.** Journeys that only need to run from a specific network can be moved to a smaller, dedicated zone with its own containers.
