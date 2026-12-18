---
id: errors-and-unavailability-front-end
title: Understanding errors & unavailability
description: "Troubleshoot user journey incidents with failure screenshots and HAR files, and find causes and fixes for common errors such as timeouts or missing text."
---

## Troubleshooting user journey incidents

When a probe detects a failure during a user journey run, Experience Monitoring records an incident.
This page explains how to investigate incidents using screenshots, and describes the most common error types you may encounter.

## Viewing the incident screenshot

When a probe detects an incident, it attempts to capture a screenshot of the page
at the moment of failure. This is usually the fastest way to understand what went wrong.

To view the screenshot:

1. On the **User Journey** configuration page, look for the red-colored step. This is the step where the probe failed.
2. Click on the "!" red icon.

A window will open showing the page the probe encountered during the failure.

![image](../assets/configuration/user-journey/failed-step.png)

It is possible to have more incorrect steps but, because the probe stops at the first issue encountered, these will not be shown until the previous failing steps are fixed.

It is possible to have an error and no screenshot.
The probe cannot capture a screenshot when the server returns no content at all.
This most commonly occurs during a step timed out error, where there is simply nothing to capture.

Additionally, the HAR for all steps can be found under the incident screenshot to help your developers understand where the incident originated.

## Error reference

### Expected string not found

Each step can be configured with an expected word or phrase that should appear on the page to confirm the correct page loaded.
This error means that string could not be found.

Possible causes and fixes:

- The page content has changed: the string no longer exists on the page.
  Update the expected string to match current page content.
- The page no longer exists: the journey was redirected elsewhere (for example, a removed product page). 
  Update the journey to point to a valid page and set a new expected string.
- The page did not fully load: less common, but the string may have been
  present in content that hadn't loaded yet when the probe checked.

### User journey timeout

The entire journey took longer than its measurement interval allows. 
For example, a journey set to run every 3 minutes must complete all its steps within those 3 minutes.

The individual steps may be working correctly but there simply wasn't enough time to complete them all.
You can try:

- Increasing the measurement interval to give the journey more time.
- Reducing the number or complexity of steps.
- Investigating whether any individual steps are running slower than expected (see [Step timeout](#step-timeout)) 

### Step timeout

One step took longer than its allowed timeout and was marked as failed.

Possible causes and fixes:

- Slow page load: the page itself is taking too long to respond.
  Investigate server or network performance.
- Timeout set too short: the timeout for this step may be too short for the content it loads.
  Increase the step timeout in the step's [advanced settings](../configuration/user-journey/create-a-scenario.md#user-journey-configuration).
- Misconfigured verification: if the step is looking for an element that doesn't exist, it will wait until it times out on every run.
  Review the step's expected string or element selector.

### Invalid return code

Every web page returns a status code when it loads.
The expected code is 200 (success). This error means the probe received a different code, such as but not limited to:

- `404` — page not found
- `503` — service unavailable

What to do:

- If the page no longer exists (for example, a removed product), update the journey to use a valid URL.
- If the page should exist but is returning an error, the issue lies with the server or application and requires further investigation.

### Unable to resolve host

The probe could not translate the site's domain name into an IP address.
This points to a DNS issue. 
The DNS server either failed to respond or returned no result for the domain.

What to do:

Check whether the domain resolves correctly from outside your network.
If the issue is intermittent, it may indicate DNS instability. 
If it is persistent, verify your DNS configuration and that the domain is still active.

### MFA code (TOTP) rejected

This error concerns journeys that log in with a [TOTP variable](../configuration/user-journey/create-a-scenario.md#logging-in-with-an-mfa-code-totp): the identity provider rejected the code entered by the probe, or the code you entered when enrolling the authenticator app.

| Cause | Explanation | What to do |
| --- | --- | --- |
| Code expired while being entered | The code may have expired before your provider validated it. | During enrollment: enter the code displayed by your app as soon as it appears. During runs: check the probe's clock (internal probes). |
| Code already used | Your provider may accept a given code only once. | Wait for the next code (30 or 60 s), then try again. |
| Key copied incorrectly | The key you entered may not match the one from your provider. | Copy the full key again from your provider into the variable's **Default value** field (if the variable is already saved, the new entry replaces the old key). If your provider no longer displays it, enroll the authenticator app again to get a new key. |
| Different settings | Your provider may use a different length or period. | Check the settings displayed below the variable: length (6 or 8 digits) and validity period (30 or 60 s). |

During runs, a rejected code makes the step that follows the code entry fail (the element expected after login is missing). The same causes apply, as well as the probe's clock (see [Prerequisites and limitations](../configuration/user-journey/create-a-scenario.md#prerequisites-and-limitations)).

### Rootless containers exit once the user session exits

This issue only concerns [STM zones](../configuration/user-journey/stm-zones.md)

All containers exit when the user logs out

Set the lingering mode through loginctl to prevent user processes from being killed when the user session ends.

```shell
loginctl enable-linger $UID
```

### Other STM zone issues

These issues only concern [STM zones](../configuration/user-journey/stm-zones.md).

| Symptom | Cause | Fix |
| --- | --- | --- |
| Gaps in the graph of a journey that runs from a private zone | The zone does not have enough STM containers for its load. | Add containers or increase the polling interval of the journeys. See [Capacity planning](../configuration/user-journey/stm-hardware.md#capacity-planning). |
| A gap in the measurements at each restart or update of the probe | The zone has a single STM container, or the container is not given enough time to stop to finish the journey in progress. | Run two STM containers, and allow a stop time that covers your longest journey. See [Update a probe](../configuration/user-journey/stm-zones.md#update-a-probe). |
| Unusually low performance scores in a private zone | The **CPU/Memory power** value of the audit report is below 1000: the machine is too slow for Lighthouse. | Do not set `--cpus` below 1 for the recommendations probe, use a fast core that is not shared, and do not run it next to STM containers. See [Computing for a recommendations probe](../configuration/user-journey/stm-hardware.md#computing-for-a-recommendations-probe). |
| A journey is audited twice a day | The zone has two recommendations containers. | Run only one recommendations container per zone. |
| The probe appears as stopped in the application | The container is stopped, or the outgoing connection to the platform is blocked. | Check the container and its logs, and check that outgoing HTTPS connections to `exp.mycentreon.com` are allowed. See the [STM probe FAQ](../configuration/user-journey/stm-probe-faq.md). |