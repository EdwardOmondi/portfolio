---
title: SMSTele (Ujumbe SMS) - Bulk & Premium SMS Platform
description: >-
  Carrier-grade bulk SMS platform delivering to Safaricom, Airtel and Telkom through a queue-driven
  pipeline of message-driven workers. Customers integrate via a signed push API with API keys and IP
  whitelisting, test in a developer sandbox, top up via M-Pesa and run Excel uploads, campaigns and
  scheduled sends. Also ran the migration to Keycloak 26 with custom Java tooling to notify and re-role users.
image: /images/projects/ujumbe-sms.jpg
client: Mobi4Tech (via Technovation)
role: Built the new admin, client and sandbox Nuxt apps, contributed to the backend, and ran the Keycloak migration.
status: live
tags: ["Jakarta EE", "WildFly", "Artemis", "PostgreSQL", "Keycloak", "Nuxt", "M-Pesa"]
date: "2022-08-01"
---

## The problem

A bulk and premium SMS provider needed to deliver high volumes reliably across all three Kenyan mobile networks, give
integrating customers a safe API and sandbox, and replace an ageing set of customer-facing apps.

## What I built

- The new **admin**, **client** and **developer sandbox** Nuxt apps, rebuilt from scratch against the backend's endpoints
- Contributions to the Jakarta EE backend
- The **migration to Keycloak 26**: separate admin, client and sandbox realms, a custom login theme, and two Java CLI tools —
  one that sends every migrated user a single verify-email/reset-password message through a custom email theme, and one
  that creates realm roles and bulk-assigns them, skipping and reporting users it can't find

## Highlights

- Queue-driven delivery pipeline: ActiveMQ Artemis queues feed message-driven workers that push to Safaricom, Airtel and Telkom
- Signed push API for integrated customers, protected by API keys and IP whitelisting
- Developer sandbox realm for testing integrations safely
- Excel bulk uploads, campaigns and scheduled sends; M-Pesa wallet top-ups
- Failed Safaricom pushes are retried later with a fresh token

## Architecture

- **Backend:** Java, Jakarta EE 11 on WildFly, Hibernate, PostgreSQL 16, ActiveMQ Artemis
- **Web:** Nuxt 4 (admin, client, sandbox)
- **Auth:** Keycloak 26 with three realms and custom FTL themes

## Outcome

The platform is live in production; the new frontends and the Keycloak migration were rolled out in 2026.
