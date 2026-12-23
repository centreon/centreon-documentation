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

- A machine that can access the application you wish to monitor for hosting the probe. This machine should have at least 2 dedicated logical cores with 3 GHz and 4 GB of RAM (ideally 8 GB). These values are the standard for a single user journey but can be fine-tuned to fit your needs.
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

Click **Associate a probe** to the right of your zone. A window opens, showing the `docker run` commands you will need at [step 4](#step-4-create-and-launch-the-probe).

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

To update a probe:

1. On your organization page, in the **Synthetic Monitoring Zones** tab, click **Associate a probe** to the right of your zone. The window that opens shows the `docker run` command of the probe.
2. On the machine that hosts the probe, download the latest version of the image. Use the image name that appears in the `docker run` command:

   ```shell
   docker pull <probe image>
   ```

   If you do not specify a tag, Docker downloads `latest`, which is the latest published version. To target a specific version, add its number as a tag (e.g., `<probe image>:1.0.6`), and use the same tag in the `docker run` command.

3. Stop and remove the container of the current probe.
4. Create the probe again: execute the `docker run` command with your probe token, as in [step 4](#step-4-create-and-launch-the-probe). The probe starts with the version you downloaded.
5. Check that the probe runs the new version: see [How do I know my probe's version?](stm-zones-versions.md#how-do-i-know-my-probes-version)
