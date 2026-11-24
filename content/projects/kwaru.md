---
title: Kwaru - Hardware & Timber Stock and POS
description: >-
  Stock, sales and money management for hardware and timber businesses, with self-serve sign-up for new
  organisations. Covers FIFO stock batches, inter-location transfers and stock takes, a POS with credit
  sales and customer balances, SMS/email receipts, role templates from owner to cashier, and import of a
  client's existing Excel workbook. Went live in under a week.
image: /images/projects/kwaru.jpg
url: https://kwaru.finsoma.com
role: Designed, built and deployed solo — Spring Boot modular monolith, Nuxt SPA, Keycloak theme.
status: live
tags: ["Spring Boot", "Nuxt", "PostgreSQL", "Keycloak", "Artemis", "Playwright"]
date: "2026-11-01"
featured: true
---

## The problem

Hardware and timber yards in Kenya typically run stock, credit and cash on paper and spreadsheets. The first client ran
everything out of an Excel workbook and needed to know what was in each store, who owed what, and how much they made.

## What I built

Designed, built and deployed Kwaru solo — from first commit to production in under a week, with development continuing since.

- **Stock you can trust:** FIFO stock batches, transfers between locations, stock takes and adjustments
- **A quick till:** POS with cash, M-Pesa, bank and cheque, voidable sales, and receipts by SMS or email
- **Customers on credit:** credit limits, repayments and running balances
- **Know your numbers:** daily figures, profit and loss, and stock value per shop
- **Excel import** of the client's existing catalogue, sales history and stock take
- **Self-serve sign-up** — any business can create its own organisation

## Architecture

- **Backend:** Spring Boot 4 (Java 25) modular monolith, PostgreSQL 17 with a schema per module, embedded Artemis for
  cross-module events
- **Auth:** Keycloak with a custom Kwaru theme; realm roles are generated automatically from the API's list of intents,
  and role templates (Owner, Manager, Storekeeper, Cashier, Accountant) map onto them
- **Web:** Nuxt 4 static SPA with Nuxt UI, tested with Vitest and Playwright
- **Ops:** Apache + systemd on a DigitalOcean droplet; deploys roll back automatically if the new version fails its health check

## Outcome

Live in production and in daily use, with an activity log per organisation recording every change.
