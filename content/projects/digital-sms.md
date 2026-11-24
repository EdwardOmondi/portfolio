---
title: Digital SMS - Bulk Messaging Platform
description: >-
  Bulk SMS SaaS that turns an uploaded Excel sheet of contacts and messages into a campaign, tracking every
  message from pending to sent. Built around swappable SMS providers (OpenPhone/Quo, then Twilio) with
  Stripe subscription billing and Keycloak-managed accounts.
url: http://digitalsms.investor1properties.com
client: Investor1 Properties
role: Built the Spring Boot backend, Nuxt frontend, Keycloak theme and deployment kit.
status: live
tags: ["Spring Boot", "Nuxt", "PostgreSQL", "Keycloak", "Twilio", "Stripe"]
date: "2025-08-01"
---

## What it does

Users upload an Excel sheet of contacts and messages; the platform turns it into a campaign and tracks every message from
pending to sent.

## What I built

The Spring Boot backend, the Nuxt frontend, a custom Keycloak theme, and a deploy and rollback kit for the client's server.

## Highlights

- SMS providers can be swapped — started on OpenPhone (now Quo), moved to Twilio
- Stripe Checkout subscriptions with trial and paid plans
- Self-service account management, including deletion, and provider-configuration checks
