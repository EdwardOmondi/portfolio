---
title: Sarit Belong - Mall Loyalty & Membership Platform
description: >-
  Loyalty and membership platform for one of Nairobi's major shopping centres, covering customer
  accounts, an e-purse, vouchers, promotions, parking and delivery/pickup slot booking. Four Nuxt portals
  (admin, outlet, customer, security gate) sit on a modular Jakarta EE backend alongside native mobile apps,
  with M-Pesa payments, QR-based event parking and embedded Superset reporting.
image: /images/projects/sarit-belong.jpg
client: Sarit Centre (via Technovation)
role: Built the four Nuxt web portals (admin, outlet, customer, security gate) against the team’s Jakarta EE backend.
status: live
tags: ["Nuxt", "Jakarta EE", "WildFly", "Keycloak", "M-Pesa", "Superset"]
date: "2026-05-01"
featured: true
---

## The problem

A major Nairobi shopping centre wanted one loyalty and membership programme spanning shoppers, tenants and the centre's
own operations — rewards, stored value, vouchers, parking, events and deliveries — instead of disconnected tools.

## What I built

I built all four web portals on top of the team's modular Jakarta EE backend:

- **Admin** — programme configuration, promotions, segments, vouchers and reporting
- **Outlet** — the merchant-facing portal for tenants
- **Customer** — membership, e-purse, gift registry and public event pages
- **Security gate** — a QR check-in app for gate staff

Every request from the Nuxt server is signed with an RSA key before it reaches the backend.

## Highlights

- Role-based permissions down to individual operations and entities
- Event parking via QR: pay the event rate now, or later through an SMS link
- Delivery and pickup slot booking
- E-purse and vouchers funded through M-Pesa STK push
- Embedded Superset reports for the centre's management

## Architecture

- **Web:** four Nuxt 4 apps with server-side request signing
- **Backend:** Java 21, Jakarta EE 10 on WildFly, ~17 modules (account, e-purse, finance, M-Pesa, parking, promotion,
  voucher, delivery, segment, report, scheduler…)
- **Auth:** Keycloak with user federation and a custom theme
- **Mobile:** native Android app alongside the web portals

## Outcome

Live on the centre's production domains and under very active development.
