---
title: Cardly - Gift Card & Loyalty Platform
description: >-
  SaaS platform for businesses to issue digital gift cards and run punch-card or points loyalty programmes,
  with a customer portal for redemption. Generates PDF gift cards with QR codes, supports scan-to-punch
  loyalty and promotion campaigns, and takes payments through Stripe and M-Pesa with idempotent webhooks.
image: /images/projects/cardly.jpg
url: https://cardly.gift
role: Co-founder & architect — designed, built, deployed and maintain the full stack.
status: live
tags: ["Nuxt", "Spring Boot", "PostgreSQL", "Keycloak", "Artemis", "Stripe", "M-Pesa"]
date: "2025-08-01"
featured: true
---

## The problem

Small and mid-sized businesses wanted to sell digital gift cards and run loyalty programmes without enterprise pricing or
paper punch cards.

## What I built

As co-founder and architect I designed, built, deployed and maintain the whole platform:

- **Business dashboard** — issue gift cards, configure loyalty types, run promotion campaigns, view reports by date range
- **Customer portal** — wallet of gift cards and loyalty cards
- **Scan-to-punch** loyalty and points programmes
- **PDF gift cards with QR codes**, generated server-side

## Highlights

- A single API endpoint that routes every request by intent (`module:entity:operation`) through facade and service layers
- Payments through Stripe and M-Pesa, with idempotent webhooks; the M-Pesa callback only accepts Safaricom's IP ranges
- Subscription plans with an expiry scheduler
- Background jobs on ActiveMQ Artemis

## Architecture

- **Web:** Nuxt 4, Vue 3, Pinia, Tailwind 4, shadcn-vue
- **Backend:** Spring Boot 3.5 (Java 21), PostgreSQL, Artemis, PDFBox + ZXing
- **Auth:** Keycloak 26 with a custom Cardly theme

## Outcome

Live at cardly.gift.
