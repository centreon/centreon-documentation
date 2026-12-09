---
id: stm-probe-faq
title: STM probe FAQ
description: "Answers to common questions about the internal probe of private STM zones: network flows, user and permissions, disk writes, stop and restart, logs, and data sent to the platform."
---

This page answers the questions that teams usually ask before deploying the internal probe of a [private STM zone](stm-zones.md). To size the probe containers, see [Hardware requirements for STM zone probes](stm-hardware.md).

## Which network flows does the probe need?

The probe only opens outgoing connections. It needs no incoming connection.

The machine that hosts the probe must be able to reach:

- The Experience Monitoring platform: `exp.mycentreon.com`, in HTTPS on port 443. This is the default address since version 1.0.4 of the probe.
- Your DNS servers, to resolve the addresses of the platform and of the monitored applications.
- The applications that your journeys monitor.
- `ghcr.io`, to download the probe image when you install or update the probe. The image is public: you do not need to log in to the registry.

## Which user does the probe run as, and which permissions does it need?

- The probe does not run as root: it runs as the `probe` user, with UID and GID 1000. It also works with an arbitrary UID.
- It requires no Linux capability.
- The default size of `/dev/shm` is enough.

## Which folders does the probe write to?

The probe writes to three locations. Each of them can be configured:

| Location         | Default       | Setting                            | Content                                                                                   |
| ---------------- | ------------- | ---------------------------------- | ----------------------------------------------------------------------------------------- |
| Result cache     | Under `/app`  | `--cache-dir` or `PROBE_CACHE_DIR` | Results that could not be sent to the platform yet.                                       |
| Temporary folder | `/tmp`        | `TMPDIR`                           | The browser profile of each run: a few hundred MB at most, deleted at the end of the run. |
| Home directory   | `/home/probe` | `HOME`                             | Home directory of the `probe` user.                                                       |

The rest of the file system can be read-only.

The result cache is limited to 500 MB and 50,000 files. When it reaches a limit, the oldest results are deleted. You can change these limits with `--max-cache-bytes` (or `PROBE_MAX_CACHE_BYTES`) and `--cache-max-files` (or `PROBE_CACHE_MAX_FILES`).

Non-persistent storage is enough for the cache. To cover the rare case where the container is moved while the platform cannot be reached, use persistent storage, one per container.

## What happens when the probe stops or restarts?

- When it is asked to stop, the probe finishes the measurement in progress, sends the result, and does not start a new one. The time that your container platform gives the probe to stop must cover your longest journey, with a margin. A run cannot last longer than the polling interval of the journey (see [User journey timeout](../../performance-analysis/errors-and-unavailability-front-end.md#user-journey-timeout)): this is the maximum stop time you need to allow.
- The probe starts in a few seconds.
- The STM runs that were due while the probe was stopped are not made up for: the graph shows a gap, not an error. With a single STM container, the zone measures nothing while the container is stopped.
- For the recommendations probe, the audits that are due run once when the probe restarts.
- Several STM containers can run at the same time, for example during an update, without duplicate measurements: each measurement is given to one container only.
- The probe never stops on its own, including when the platform cannot be reached.

To update the probe without losing measurements, see [Update a probe](stm-zones.md#update-a-probe).

## Where are the probe's logs?

- The probe writes its logs to the standard output, in text format. You can set the log level with `--log-level` (`debug`, `info` or `error`).
- The probe writes its version in its logs at start-up and at the start of each journey.
- Since version 1.0.5, the logs show the names of journeys and variables, never their values, and the values marked as secret are masked.
- The status of each probe (active or stopped) is visible in the **Synthetic Monitoring Zones** tab of your organization page.
- The probe's logs can be downloaded from the incident view.

## Which data does the probe send to the platform?

The probe sends the following data to the Experience Monitoring platform:

- the results of the measurements,
- the screenshots,
- its logs,
- the network recordings (HAR files).

Since version 1.0.5, the values marked as secret are masked in everything the probe sends, except the screenshots.
