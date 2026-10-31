# Deadlines come only from Feeds the user pastes; no campus login

Blink gets Deadlines only from calendar links (Feeds) that the user pastes in, and never signs in to Moodle/BRONE or any campus system, so marking a Deadline Done changes nothing outside Blink. This keeps the promise of no account, no tracking and everything on the user's PC, and avoids breaking when each campus runs its own setup.

## Considered Options

- **Sign in to the campus system** (login or token) to read assignments and whether they were handed in: rejected, it needs the student's credentials and fails on every campus that differs.
- **Two-way sync** (Done in Blink also marks it in the campus system): rejected for the same reasons, and a calendar link cannot be written back to.
