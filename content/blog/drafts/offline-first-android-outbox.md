---
title: "Offline-First Reports on Android: An Outbox with Room and WorkManager"
description: How I built an Android app that lets users write reports with attachments while offline and sends them reliably later, without ever submitting the same report twice.
date: 2026-11-24
image: /images/projects/dtic-ebmm.jpg
minRead: 7
author:
  name: Edward Omondi
  avatar:
    src: /images/edward-profile.png
    alt: Edward Omondi
---

I'm building the Android companion to a government trade-reporting platform. Its users are exporters: people at ports, border posts and warehouses, often on poor connections. They need to report a problem *when it happens*, with photos and documents attached, whether or not there's signal.

So the core requirement was simple to state: **writing a report must never depend on the network, and a queued report must be sent exactly once.** Here's the design.

## The shape: Room is the source of truth

The app follows the architecture of Google's *Now in Android* sample. Repositories expose `Flow`s from Room, and the network only *writes into* Room. The UI never waits on an HTTP call to show data.

Lookups, the user's profile and their cases are cached, so they can be read offline. One product decision kept the scope sane: **only new reports are queued offline.** Replies and resolution checks are online-only in v1. That one decision saved weeks of conflict-resolution work.

## Drafts move through an outbox state machine

Every report is a `ReportDraft` row with an `OutboxState`:

```text
DRAFT → QUEUED → SENDING → SENT
             ↑        │
             └────────┘  (recoverable error)
```

When the user taps **Send**, the repository doesn't send anything. It calls `queue()`, which marks the draft `QUEUED`, then asks the `OutboxScheduler` to schedule work. The user sees "Queued, will send when online" straight away.

## WorkManager does the waiting

`OutboxScheduler` enqueues a **unique, expedited** WorkManager job named `submit-report-{id}`:

- **Constraint:** network connectivity required
- **Backoff:** exponential, starting at 30 seconds
- **Uniqueness:** one job per report, so tapping Send twice can't create two senders

The worker calls `send(id)`, which runs under a `Mutex`. Even if WorkManager and an app-start recovery pass overlap, only one send of a given report runs at a time.

## Attachments: upload once, remember forever

Reports carry photos and PDFs, and a big upload over a weak connection is the step most likely to fail halfway. So:

- Attachments are **copied into app storage** when they're added, so the original file can disappear without breaking the draft.
- They upload **one at a time**, and each attachment row records its `uploadState` and the server's file path.
- On retry, `uploadIfNeeded()` skips anything already `UPLOADED`.

A report with five photos that fails on the fifth only re-uploads the fifth.

## The hard part: "did it actually go through?"

The worst case for any outbox: the app submits the report, the server creates the case, and **the response never comes back**. The connection dropped. Retry naively and the exporter has now reported the same barrier twice, which creates real work for real officials.

The backend doesn't support idempotency keys for this endpoint yet. So the app protects itself:

1. Before submitting, it records `submit_attempted_at` on the draft.
2. On a retry, if that timestamp is set, it **searches the user's own cases** for one created after that moment that matches the draft.
3. If it finds one, it marks the draft `SENT` and links it, with no second submit.

Every report also carries a UUID `clientReference`. The backend ignores it today, but it's ready for when the API can deduplicate on its own.

## Recovering from being killed

Android can kill the app at any moment, including mid-send. A `SyncWorker` runs at app start and:

- moves anything stuck in `SENDING` back to `QUEUED` (`recoverInterruptedSends()`)
- reschedules the queue
- prunes old `SENT` drafts and their stored attachments
- refreshes lookups, profile and cases

That makes the whole pipeline crash-safe. The state in Room is always enough to work out what to do next.

## Auth that survives offline

The app signs in with AppAuth (OIDC with PKCE) against Keycloak. The auth state has to persist across restarts so the queue can send in the background, so it's stored **encrypted with Tink**, not in plain SharedPreferences. When the refresh token has truly expired, the worker stops retrying and the report waits safely in `QUEUED` until the user signs in again.

## Takeaways

- **Make the local database the source of truth** and treat the network as a sync detail.
- **Narrow what works offline.** "Only new reports" turned an unbounded problem into a bounded one.
- **Persist intent before acting.** Writing `submit_attempted_at` *before* the call is what makes duplicate detection possible.
- **Plan for being killed.** If the app can always recover from what's in the database, you don't need to trust the process to stay alive.
