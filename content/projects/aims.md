---
title: Aims - Smart Lock Property Management
description: >-
  Full-stack Angular / Spring Boot web application connected to a Raspberry Pi (Python) controller for
  solenoid smart locks. Enables short-term rental hosts to remotely manage access to their Airbnb, lodging,
  and hotel units.
image: /images/projects/aims.jpg
url: https://aims.homes
role: Co-founder & managing director — built the web platform and the IoT lock controller.
status: live
tags: ["Angular", "Spring Boot", "Java", "PostgreSQL", "Raspberry Pi", "Python", "IoT"]
date: "2022-05-01"
featured: true
---

## The problem

Short-term rental hosts lose time and money handing over physical keys. Aims lets them grant and revoke access to a unit
remotely, per booking.

## What I built

As co-founder I built both halves of the system:

- **Web platform** — an Angular frontend and Spring Boot API where hosts manage properties, units, bookings and access
- **Lock controller** — a Raspberry Pi running Python that drives solenoid locks and talks to the API over REST

## Highlights

- Unit access control tied to bookings
- Payment integration and inventory management for hosts
- Hardware and software designed together — drawing on a Mechatronics Engineering background

## Architecture

- **Web:** Angular
- **Backend:** Spring Boot (Java), PostgreSQL
- **Edge:** Raspberry Pi + Python controlling solenoid locks

## Outcome

Live at aims.homes, used by hosts managing Airbnb, lodging and hotel units in Kenya.
