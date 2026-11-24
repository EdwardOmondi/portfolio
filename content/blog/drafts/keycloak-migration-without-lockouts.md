---
title: Moving Users to a New Keycloak Without Locking Anyone Out
description: How we moved a production SMS platform's users to Keycloak 26 when their old passwords couldn't come with them, using two small Java CLIs, a custom email theme and a results log you can resume from.
date: 2026-11-24
image: /images/projects/ujumbe-sms.jpg
minRead: 7
author:
  name: Edward Omondi
  avatar:
    src: /images/edward-profile.png
    alt: Edward Omondi
---

When you move an identity provider, the hardest part isn't the new server. It's the people already using the old one.

This month we moved a production bulk-SMS platform to Keycloak 26, with separate realms for admins, customers and the developer sandbox. The new realms were clean, the themes were done, and the apps were pointed at them. One problem was left: **existing users' passwords couldn't come with them.** Every account would arrive in the new realm without a working credential.

Here's how we got every user back in, without a support-ticket flood and without anyone getting three confusing emails.

## The constraint: one email, two actions

Keycloak already has the pieces. You can put **required actions** on a user, such as `VERIFY_EMAIL` and `UPDATE_PASSWORD`, and send them an **"execute actions" email**. The link in that email walks the user through every pending action in one go.

So the plan for each user was:

1. Add `VERIFY_EMAIL` and `UPDATE_PASSWORD` and mark the email as unverified.
2. Send **one** execute-actions email with a link that stays valid for a week.

You don't want to click through that in the admin console for every user, and you can't afford to miss anyone. And a bash loop over `kcadm.sh` gives you nowhere to record who you've already emailed. So I wrote a small Java CLI on the Keycloak admin client.

## Make it safe to run twice

The most important design decision: **every run writes one CSV row per user, the moment that user is processed.** If the run dies halfway through (SMTP throttling, a network blip, someone pressing Ctrl+C), you run the same command again. Users already marked `SENT` are skipped. Only `--force` resends.

That one file earned its keep immediately: on the first run against the customer realm, about a quarter of the sends failed. The CSV said exactly who they were and why, and rerunning the same command only touches those users. It gave us three things:

- **Resumability.** A failed run costs you nothing.
- **An audit trail.** Support can see exactly when a given user was emailed.
- **Proof.** After the run, the CSV *is* the report.

The tool also skips users who should never get the email: service accounts, disabled users, and anyone without an email address. Each skip reason is counted and printed at the end, so "why didn't X get an email?" always has an answer.

## Dry run, then yourself, then everyone

The CLI enforces a rollout that you'd otherwise have to remember:

```bash
# 1. Who would be emailed, who would be skipped, nothing changes
java -jar kc-migration-notify.jar --url https://auth.example.com --realm customers --username admin --dry-run

# 2. Send it to yourself and read it on your phone
java -jar kc-migration-notify.jar ... --user you@example.com

# 3. Everyone, 500 ms apart to spare the SMTP server
java -jar kc-migration-notify.jar ... --redirect-client-id portal --redirect-uri https://app.example.com
```

It also runs **pre-flight checks** and refuses to start if any fail. Can the admin log in? Do they have `manage-users` and `view-realm`? Does the realm exist? **Is SMTP actually configured on the realm?** That last check matters most. Without it, a run "succeeds" against a realm that silently can't send email.

## The email has to say why

A generic "Update your password" email from a domain users have never heard of looks exactly like phishing. The wording had to explain itself: *we've upgraded our platform, here's why you're being asked to do this.*

Keycloak picks email wording from the realm's **email theme**, so I wrote a small `migration-email` theme. Then I hit a catch: **Keycloak can't choose a theme for a single email.** The execute-actions email always uses whatever theme the realm is set to.

The tool works around this. With `--email-theme migration-email`, it:

1. Checks that the theme is actually deployed on the server, and stops if it isn't.
2. Switches the realm's email theme for the duration of the run.
3. Restores the original theme when the run ends, including after errors and Ctrl+C.

That last part is a `try/finally` plus a shutdown hook. While the run is going, *every* email the realm sends uses the migration theme, so the switch has to be as short as possible and has to reliably switch back.

## Roles are a second, separate job

The new realms also needed roles that didn't exist in the old system. I kept that out of the notifier and wrote a second small CLI, `kc-role-assign`, with three modes:

| Mode | Flags | What it does |
| --- | --- | --- |
| Roles only | `--role` | Creates any roles that don't exist yet |
| Roles + users | `--role` + `--users` / `--users-file` | Creates missing roles, then grants them |
| Users only | `--users` + `--all-roles` | Grants every realm role except the built-in defaults |

By default it only **adds** roles. With `--sync`, it also takes away directly assigned roles that weren't passed, which you want when you need the realm to match a spreadsheet exactly. Users it can't find are skipped and reported, not treated as fatal. It's the same pattern again: dry run first, and a CSV of what happened.

## What I'd tell myself before starting

- **Write the results log before you write the loop.** Resumability is the feature that turns a scary one-shot script into a routine operation.
- **Pre-flight checks are cheaper than apologies.** Fail before the first email, not after the hundredth.
- **Treat the email as part of the product.** Clear wording and a recognisable sender did more to cut support load than anything in the code.
- **Keep tools small and single-purpose.** One CLI notifies, one assigns roles. Each is easy to reason about at 11 p.m. on migration night.
