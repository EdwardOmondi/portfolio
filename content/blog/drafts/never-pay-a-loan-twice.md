---
title: "Never Pay a Loan Twice: Designing Safe Bank Disbursements"
description: Bank transfer APIs time out, callbacks arrive late, and "already exists" can mean anything. Here is how the lending platform I work on is designed to pay each approved loan out exactly once.
date: 2026-11-24
image: /images/blog/building-rest-apis-spring-boot.jpg
minRead: 8
author:
  name: Edward Omondi
  avatar:
    src: /images/edward-profile.png
    alt: Edward Omondi
---

In most software a duplicate request is an annoyance. In lending, it means **money leaves the building twice**, often to someone who has no reason to give it back.

I'm part of a team building a loan-management platform for a microfinance lender. Approved loans are paid out through a bank's funds-transfer API, and one goal sits at the top of the design spec: *an approved loan is paid out once, and activated only on confirmed success.*

This post walks through how we're designing for that. I work on the admin web app, but the disbursement design affects every screen I build, because the UI has to tell the truth about money in flight.

## Why the naive version is dangerous

The naive version looks like this:

```text
approve loan → POST /funds-transfer → if 200: mark loan active
```

Every arrow can fail in a way that leaves you not knowing what happened:

- The HTTP call **times out**. Did the bank receive it? Maybe.
- The bank returns an error you've never seen. Did the transfer go through? Unknown.
- The process **crashes** between "bank said OK" and "save loan as active".
- The bank's **callback** confirming the transfer arrives late, twice, or contradicts the earlier answer.

If any of these triggers an automatic retry with a new request, you can pay twice.

## Principle 1: "Unknown" is a real state

The most important decision is to stop pretending every response is either success or failure. The response classifier maps every documented bank response to a status, and **anything it doesn't recognise becomes `Unknown`**, including the deceptively friendly "already exists".

`Unknown` is not a failure. A failure means *the money definitely did not move*, so a fresh attempt is safe. `Unknown` means *it might have*, so the system must never start a new transfer on its own.

## Principle 2: one reference, decided before the call

Each disbursement attempt gets a **unique 12-character reference** from a database sequence, assigned *before* the HTTP call is made. The worker moves the attempt from `PREPARED` to `SUBMITTING` and **commits that to the database before calling the bank**.

If the process crashes mid-call, the restart finds an attempt in `SUBMITTING` with a known reference. Automatic retry is allowed **only for `Unknown`, and only with the same reference**, so the bank can recognise it as the same instruction rather than a new one.

A genuinely new attempt, with a new reference, only happens after a definite `REJECTED` or `FAILED`, and only when a checker explicitly asks for it.

## Principle 3: the database enforces the invariant

Application code has bugs. So the invariant "one successful disbursement per loan" is enforced by **partial unique indexes** in PostgreSQL as well. Even if two workers raced and both believed they should pay, the second write would fail at the database.

This is also why the plan calls for replacing `hbm2ddl=update` with a real migration tool. You can't manage partial unique indexes, grants and triggers reliably through Hibernate's auto-update, and the double-payment defence depends on them.

## Principle 4: activate on the callback, in one transaction

The loan isn't activated when the bank's API replies. It's activated when the bank's **callback confirms the transfer**:

1. The callback is stored raw first, even if processing later fails, behind an IP allow-list, a secret path and TLS.
2. It's cross-checked against the attempt: reference, amount and destination.
3. Then, **in one transaction**, the attempt's status, the loan's activation, the ledger journal and an outbox event are all written together.

The outbox matters. Downstream effects such as notifications go through an `outbox_event` table and are relayed to the message queue *after* commit. A crash can't produce an SMS saying "your loan has been paid" for a transaction that rolled back.

## Principle 5: some things need two humans

Not everything should be automated. The design is explicit about where people are required:

- **Release** needs a maker and a *different* checker, with MFA and a pre-disbursement checklist that **fails closed**.
- An attempt still `Unknown` after its SLA is **not** retried or failed because of its age. It's flagged, and two people resolve it with bank-statement evidence.
- A **late or contradictory callback** raises a critical exception. Nothing changes automatically.

There's also an audited **kill switch** that pauses outbound transfers while leaving inbound payments running.

## Principle 6: reconcile every day

Even with all of this, you assume something will slip through. A daily reconciliation compares the bank statement with the book: opening balance, inflows, outflows, unmatched items and closing balance. Finance signs it off, and an alert fires when they haven't.

## What this means for the UI

From the admin app's side, these principles show up as honesty:

- A loan in flight is shown as **submitting** or **unknown**, never optimistically as paid.
- The "retry" action only exists for states where retrying is safe.
- Maker-checker screens make it impossible for the same person to prepare and release.

The broader lesson applies well beyond banking: **when an external system can leave you unsure, make "I don't know" a first-class state, and let a human resolve it.**
