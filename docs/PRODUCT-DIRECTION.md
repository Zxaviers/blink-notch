# Blink: product direction after v0.3.0

Decided with you on 2026-11-01 in a grilling session. Words follow [`CONTEXT.md`](../CONTEXT.md). This is a list of decisions, not a plan of work; it replaces the audience line of `GENERAL-NOTCH-PLAN.md` ("you and friends first").

## What Blink is

| Topic | Decision |
|---|---|
| Core user | A student whose deadlines are in Moodle/BRONE, on a Windows laptop, who forgets deadlines. Later, more general. |
| Promise | A notch tied to the campus deadline system. That is what other notch programs lack. Music, Shelf and Controls are why people stay; they are not equal to Deadlines. |
| Going more general | Whenever you decide, with no condition. Any source that publishes an .ics link already works today. |
| Campus link | Through a Feed only (ADR 0001): no login to a campus system, and Done stays inside Blink. |
| Reminder Widget | Blink is its successor on Windows. Reminder Widget stays alive for Android only; the two READMEs point at each other. |

## How success is seen

No counter, in the app or on the website. Each week, copy the numbers from GitHub (Insights, then Traffic, which only keeps 14 days) and the release download counts into the table below. There is no target number yet.

| Date | Installer downloads | Repo views / unique | Notes |
|---|---|---|---|
| 2026-10-31 | 14 | 32 / 4 | Only the site and github.com send visitors; the 54 unique clones are mostly robots and CI. |

## v0.4

Release when the install test below is done and what it found is fixed; there is no fixed date.

| In v0.4 | Note |
|---|---|
| **Install test**: three friends who have never seen Blink set it up from scratch while you only watch. Write down the minutes until the first Deadline shows and the step where each one stops. | Not scheduled yet. Everything else here waits on it. The procedure and the notes table are in [`INSTALL-TEST.md`](INSTALL-TEST.md). |
| Fixes from that test | Setup help per Feed kind, a button to the BRONE page and link checks already exist (`src/lib/i18n.js`); the test decides what is still missing. |
| Real update from a real release | Never tried; needs a second release. |
| Plugin interface and extra peeks | Allowed in v0.4, after the items above. |
| Windows 10 test | Allowed, and the first thing to move to v0.5 if time is short. README only says "should work". |

Sources that must work: BRONE and Google Calendar. Another campus only if someone sends a real Feed to test with.

## Trust

Apply for free code signing for open source (SignPath) now; it takes time to approve. You send the application as Zxaviers; the form can be prepared first. Until it is approved, the SmartScreen note stays in the README and the Instagram caption.

## Not decided yet

- A target number for "it works" (see How success is seen).
- When the install test happens.
