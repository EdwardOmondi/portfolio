---
title: Built Art Studios - Portfolio & Lead Generation Site
description: >-
  Mobile-first portfolio and lead-generation site for a Nairobi architecture, interiors and construction
  studio, built to turn social traffic into qualified enquiries. Features a multi-step project
  questionnaire with photo uploads, branded share cards generated at build time, a build-failing SEO
  check, and a Keycloak-protected admin console for leads.
image: /images/projects/built-art-studios.jpg
url: https://builtartstudios.com
status: live
tags: ["Nuxt", "Nuxt Content", "SQLite", "Keycloak", "SEO"]
date: "2026-11-01"
---

## What it does

A mobile-first portfolio and lead-generation site for a Nairobi architecture, interiors and construction studio, designed
to turn Instagram and TikTok visitors into qualified enquiries.

## Highlights

- A multi-step "Start a project" questionnaire with photo uploads; browser and API share one validation schema
- Twenty project case studies filterable by service, with redirects for renamed projects
- A build-time module that draws branded 1200×630 share cards
- A build step that fails if any page has placeholders, missing meta tags or invalid structured data
- A Keycloak-protected admin console for leads, with a custom login theme

## Architecture

Nuxt 4 with Nuxt Content and Nuxt Image, Nitro node server, SQLite for leads, nodemailer, Keycloak.
