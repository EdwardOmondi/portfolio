---
title: Ahadi - Pledge & Fundraising Platform
description: >-
  Multi-tenant fundraising platform that lets churches and organisations run campaigns, register pledges,
  collect donations via M-Pesa STK push and reach supporters with SMS outreach. One deployment serves
  multiple brands, switching identity by domain, with per-organisation payment and SMS credentials,
  role-based access and a full audit log.
image: /images/projects/ahadi.jpg
url: https://ahadi.finsoma.com
client: Redeemed Gospel Church Churuma
role: Designed, built and deployed end-to-end — Spring Boot API, Nuxt web app and VPS hosting.
status: live
tags: ["Spring Boot", "Nuxt", "PostgreSQL", "M-Pesa", "SMS", "Multi-tenant"]
date: "2026-04-01"
featured: true
---

## The problem

Churches and community groups run fundraising campaigns on promises — pledges — that are hard to track to completion.
Treasurers chase spreadsheets and members rarely know where they stand.

## What I built

Designed, built and deployed the platform end to end: a Spring Boot API, a Nuxt web app with public donate and pledge
pages, and the VPS hosting.

## Highlights

- **Multi-tenant and multi-brand:** one deployment shows different branding depending on the domain that serves it
- Each organisation stores its own M-Pesa and SMS credentials
- M-Pesa STK push donations, transfers and cancellations
- SMS contacts, groups and templates for supporter outreach
- Role-based access, an audit log, soft deletes and scheduled campaign-status jobs

## Architecture

Spring Boot 4 (Java 21), PostgreSQL, JWT auth with HttpOnly refresh cookies, Nuxt 4 with Nuxt UI, M-Pesa Daraja.
