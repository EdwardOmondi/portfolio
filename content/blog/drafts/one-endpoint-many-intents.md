---
title: "One Endpoint, Many Intents: Routing an API by module:entity:operation"
description: Why my recent Spring Boot products expose a single POST endpoint, and how the list of intents also drives Keycloak roles, idempotency and audit logging.
date: 2026-11-24
image: /images/projects/kwaru.jpg
minRead: 6
author:
  name: Edward Omondi
  avatar:
    src: /images/edward-profile.png
    alt: Edward Omondi
---

Most REST APIs grow one controller method at a time. Fifty endpoints later, authorisation rules are scattered across annotations, audit logging is whatever each developer remembered to add, and the frontend has fifty URL strings to keep in sync.

In my recent products, Cardly (gift cards and loyalty) and Kwaru (stock and POS for hardware yards), I've taken a different approach: **one endpoint, and every request says what it intends to do.**

## The shape

There's a single JSON endpoint, `POST /`. Every request looks like this:

```json
{
  "intent": "finance:sale:create",
  "data": { "...": "..." },
  "idempotencyKey": "6f1c…"
}
```

An intent is `module:entity:operation`:

- **Modules:** `account`, `inventory`, `finance`, `communication`, `report`, `audit`
- **Operations:** `create`, `update`, `delete`, `search`, `find`

The request handler parses the intent and hands it to that module's **facade**, which switches on entity and operation and calls a focused service. Modules never call each other's internals directly. Cross-module effects travel as events over an embedded Artemis queue.

## One list to rule them all

The key file is `Intents.java`: a map of module → entity → allowed operations.

```java
public static final Map<Module, Map<String, Set<Operation>>> ALL = Map.of(
    Module.account, Map.of(
        Organisation.ENTITY, Set.of(create, update, delete, find),
        StaffAccount.ENTITY, Set.of(create, update, delete, search, find)
    ),
    // ...
);
```

That one list is the source for:

- **Which intents exist.** Anything not in the map is rejected before it reaches a module.
- **Keycloak realm roles.** Each intent maps to a role named `module_operation_entity`, for example `finance_update_sale`. **The backend creates any missing realm roles on startup**, so adding an intent adds its role automatically.
- **The frontend.** A TypeScript mirror of the list lets pages declare what they need, e.g. `<AppPage :intents="['finance:sale:create']">`, and navigation hides what the user can't do.

Adding a feature means adding it to `Intents.java`, the module's switch and the frontend mirror. Permissions, role creation and gating come with it.

## Roles that make sense to humans

Nobody wants to tick forty checkboxes per staff member. On top of the fine-grained roles sit **role templates**: Owner, Manager, Storekeeper, Cashier and Accountant. Each is just a named set of intents. The person who creates an organisation gets everything, and everyone else is assigned a template, which can then be tweaked.

## Everything goes through one door

Because every request takes the same path, cross-cutting concerns live in exactly one place.

**Authorisation.** Before anything else, the handler checks that the caller's token holds the role for this intent, and that the caller is staff of the organisation the request targets. Every search is scoped to the organisation.

**Idempotency.** For `create` and `update`, an idempotency key is required. The handler *claims* the key before doing any work:

- If a previous request with this key finished, return the **cached response**.
- If one is **still in progress**, refuse with a clear error.
- Otherwise, process the request and store the response against the key.

A cashier double-tapping "Complete sale" on a flaky connection gets one sale.

**Audit.** Every request, *including refused ones*, is recorded with the user, intent and IP address. "Who voided this sale?" and "who tried to?" are both one query away.

## The trade-offs

This isn't free, and it isn't for every API:

- **HTTP semantics are gone.** No `GET` caching, and every call is a `POST`. For internal product APIs behind auth, I haven't missed it. For a public API, I'd use REST.
- **Tooling expects REST.** OpenAPI generators and API explorers don't know what to do with one endpoint. A typed client, generated from the intent list, fills the gap.
- **Logs need the intent.** "POST / 200" tells you nothing, so the intent goes in every log line.

## Why I keep using it

For small teams shipping multi-tenant business software, the payoff is consistency. Security, idempotency and audit can't be forgotten on one endpoint, because there's only one. And the list of what the system can do is a single file anyone can read.
