# Changelog

Versions follow `major.minor.patch`. The newest is first.

## 0.3.2: battery level, due dates and a 12-hour clock

**New**
- **Battery level:** a laptop's ring now shows the exact percentage. Settings, Display, "Battery level" chooses the number inside the ring (the default), the number and % beside it, or the ring only. A small green bolt shows while it charges.
- **Due dates:** each deadline in the list shows the day and time it is due under its countdown ("Fri 23:59"), and the next deadline's caption says when it is due.
- **12-hour clock:** Settings, Display, "Clock" writes times as "9:05 PM" in the pill, the open notch and on deadlines.
- **Tray icon:** hovering it shows the next deadline and how long is left ("CS101 · 3h 14m").
- Clicking the big countdown of the next deadline opens its course page, as the arrow on a row already did.

**Changed**
- When one peek follows another (a deadline and then a charger notice), the notch no longer shrinks back to the pill between them; they cross-fade.

## 0.3.1: clearer when a feed does not work

**Fixed**
- When your feed is set up but Blink cannot read it, the notch now says "Can't reach your feed" instead of "All clear", which was misleading.
- A calendar link the campus system no longer accepts (the server answers 404 or 410, as well as 401 or 403) is treated as a refused link, with a message that says to export a new one.

**Changed**
- Setup messages say what to do: when the PC looks offline, when a link was refused or expired, and what a calendar link should look like.
- The setup steps say that marking a deadline Done only changes Blink, and that Google Classroom deadlines come through Google Calendar.
- Setup and the settings window say "Blink" everywhere (a few places still said "Deadline Notch").

## 0.3.0: the first public version

A native Windows notch, rebuilt from the earlier WebView2 prototype.

**New**
- A new app icon.
- **Shelf:** drop files on the notch and drag them out onto another app; paste copied files, screenshots and text with the + (or `Ctrl+Alt+V` with the notch closed); an option takes every picture you copy.
- **Deadlines:** click a course to show only that course; make a project from a deadline; snooze a deadline's reminders, and resume them early.
- **Music:** bars that move with the real sound, a colour taken from the cover, and the real cover (not the player's logo) in the new-song peek.
- **Controls:** with SteelSeries Sonar as the sound output, the volume, the wheel and mute move Sonar's master; a change made with Sonar's own shortcuts shows a peek.
- **Gestures:** the wheel on the closed notch (volume; with Ctrl, brightness), middle click (play/pause), Shift+wheel or a swipe (turn pages); each can be switched off. The notch opens on the page you left.
- **Look:** palettes, accents and pill shapes.
- **Updates:** "Check for updates" in Settings, General (nothing is checked unless you press it).
- A short tour on first run; English and Indonesian.

**Fixed**
- The notch could stay open after files were dragged out of it, or after Windows lost a mouse-up or mouse-leave: it now looks at the real pointer and lets go.
- Dragging a file out of the shelf into Explorer was refused; it works, and offers a copy.
- The × on a shelf row opened the file instead of taking it off the shelf.
- A copy made while Blink watched the clipboard could fail in the program that copied.

**Removed**
- The AI-agents page and `blinkctl.exe`.

## 0.2.0

The native rebuild: the notch, the deadlines, the clock and weather, the controls, the music page with lyrics, the projects page, and the installer.

## 0.1

The WebView2 prototype (deadlines only).
