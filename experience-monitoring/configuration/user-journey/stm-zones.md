---
id: stm-zones
title: Monitoring non-public user journeys
description: "Monitor user journeys on internal sites by creating a private STM zone, deploying a probe in your infrastructure and linking the zone to a journey."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

A private Synthetic Monitoring Zone (STM zone) allows you to monitor your user journeys on internal domains or networks specific to your organization.
To do this, a probe must be deployed inside your infrastructure. You can also use a probe to obtain personalized recommendations to optimize your website.
The probes are able to cache their results to cover for an eventual temporary network outage.

## Prerequisites

- A machine that can run containers, to host the probe. To size it, see [Hardware requirements for STM zone probes](stm-hardware.md). This machine must be able to access the application you wish to monitor and be allowed outgoing HTTPS connections to the Experience Monitoring platform. 
- A user journey configured on the internal application to monitor.

## Step 1: Create a new STM zone

1. From the **Global View**, open the site selector in the top-left corner and select your organization’s page.

![image](../../assets/configuration/user-journey/organization-page.png)

2. On your organization’s configuration page, click the **Synthetic Monitoring Zones** tab.

3. Click **+ New Synthetic Monitoring Zone**. Give the zone a meaningful name (e.g., Paris Office) then click **+ Create**.

Your new zone now appears in the list.

## Step 2: Obtain a probe token

While remaining inside the organization page, open the **Tokens** tab. Click **Create a token** and follow the steps to create a probe token.

Save your token. You will need it to create the probe in the next step.

## Step 3: Associate a probe to the STM zone

Click **Associate a probe** to the right of your zone. A window with the probe commands opens.
The probe image is public: you do not need to log in to the registry to download it.

## Step 4: Create and launch the probe

<Tabs groupId="cxmProbes" queryString>
<TabItem value="STM probe">

STM probes collect the standard performance metrics that Experience Monitoring uses.

1. To create and launch the STM probe, execute the STM probe command you obtained at [step 3](#step-3-associate-a-probe-to-the-stm-zone) with the probe token.

2. Refresh the page: once launched, the probe is automatically saved and appears to the right of the associated zone in the **Synthetic Monitoring Zones** list.

</TabItem>
<TabItem value="Recommendations probe">

Recommendation probes run once a day to make personalized suggestions on how to optimize your website.

1. To create and launch the recommendations probe, execute the recommendations probe command you obtained at [step 3](#step-3-associate-a-probe-to-the-stm-zone) with the probe token.

2. Refresh the page: once launched, the probe is automatically saved and appears to the right of the associated zone in the **Synthetic Monitoring Zones** list. Recommendation probes have a binoculars icon to distinguish them from STM probes.

Note that it takes up to 24 hours for the probe to gather enough data to start sending recommendations. 

</TabItem>
</Tabs>

## Step 5: Associate the zone with a user journey

1. Go to **Configuration** and select the **User Journeys** tab. 

2. On the journey you want to run from your private zone, click on the three dots on the right, then click on **Advanced**.

3. In the **Advanced configuration** window, scroll down to the **Synthetic Monitoring Zones** section. Your private zone appears under **Private Zones**. Select it and click **Save**.

> If the journey logs in with an MFA code, see [Logging in with an MFA code (TOTP)](create-a-scenario.md#logging-in-with-an-mfa-code-totp). The clock of the machine that hosts the probe must be synchronized (NTP).

After a short while, the probe will run its first check and your internal journey monitoring will be operational. You can analyze it just like a regular [user journey](../../how-to-articles/user-journey-screen.md).

If you are running into any issues, try our [user journey troubleshooting guide](../../performance-analysis/errors-and-unavailability-front-end.md).

## Update a probe

Internal probes are not updated automatically, and only the latest version is supported. Check the [internal probe release notes](../../stm-zones-release-notes.md) for the changes in each version, especially behaviour changes that may make an existing journey fail.

To check which version your probes run, see [Internal probe versions](stm-zones-versions.md).

Update the containers of a zone one after the other. With two STM containers, the zone keeps measuring while one of them is updated, without duplicate measurements. With a single STM container, the zone measures nothing during the update.

To update a probe container:

1. On the machine that hosts the probe, download the new version of the image. Use the image name that appears in the probe command, with the right tag:

   - `latest` for the latest version,
   - the new version number (for example `1.0.5`) if your probe is pinned to a version.

   ```shell
   docker pull <probe image>:<tag>
   ```

2. Stop the container, giving it enough time to finish the measurement in progress: at most the polling interval of your longest journey, in seconds. By default, Docker only gives a container 10 seconds to stop, and the measurement of a longer journey would be lost.

   ```shell
   docker stop -t <seconds> <container>
   ```

3. Remove the container:

   ```shell
   docker rm <container>
   ```

4. Execute the probe command again with your probe token, as in [step 4](#step-4-create-and-launch-the-probe), using the tag of the new version.
5. Repeat these steps for each container of the zone, including the recommendations probe (the container started with `--run-mode recommendations`). You can update the recommendations probe at any time: the audits that are due run when it restarts.
6. Check that the update worked: in the **Synthetic Monitoring Zones** tab, the **Version** column shows the new version, and the probe appears as active.

> If the result cache of the probe is not stored on a volume, removing the container also removes the results that were not sent to the platform yet. This has no impact if the platform can be reached. See [Which folders does the probe write to?](stm-probe-faq.md#which-folders-does-the-probe-write-to).

Once all the containers of the zone are updated, you can optionally remove the previous image from the machine to free up disk space, for example:

```shell
docker image rm <probe image>:<previous version>
```
