---
title: Salon Booking & POS
description: >-
  Booking and point-of-sale SaaS for children's hair salons with a parent booking portal. Bookings are held
  while a deposit is paid, stylist rows are locked to prevent double-booking, and deposit rules handle
  refunds and forfeits for late cancellations and no-shows. Paystack webhooks are HMAC-verified and
  idempotent, and provider secrets are encrypted at rest.
status: in-progress
tags: ["Spring Boot", "PostgreSQL", "Keycloak", "Artemis", "Paystack", "Nuxt"]
date: "2026-10-01"
---

## What it does

A booking and point-of-sale SaaS for children's hair salons, with a portal where parents book appointments.

## Highlights

- Bookings are held for 15 minutes while a deposit is paid; a row lock on the stylist prevents double booking
- Deposit rules for refunds and forfeits on late cancellations and no-shows
- Paystack webhooks verified with HMAC-SHA512 and processed idempotently; requests carry idempotency keys
- Payment-provider secrets encrypted at rest with AES-GCM
- Modules communicate through events on an Artemis queue
- Documented with a full spec, twelve decision records and phase-by-phase build notes

## Status

The backend is in progress; the Nuxt frontend is next.
