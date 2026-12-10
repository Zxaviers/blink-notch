# Blink: SignPath Foundation application pack

Prepared 2026-12-10 from the conditions on signpath.org/terms (a page that marks itself as a draft). **Nothing here has been submitted.** The apply form at signpath.org/apply did not load its fields when read by a tool, so read the live form and fix this pack where it differs. Only the maintainer can submit it (account, terms, MFA codes).

## Answers for the form

| Question | Answer |
|---|---|
| Project name | Blink |
| Repository | https://github.com/Zxaviers/blink-notch (public) |
| Website | https://zxaviers.github.io/blink-notch/ |
| License | MIT (OSI-approved, no dual licensing, no proprietary component) |
| What it does | A small notch at the top of the Windows screen that shows the next deadline from a calendar link (Moodle/BRONE, Google Calendar, any .ics), the song that is playing, a file shelf and quick controls. Windows only, written in Rust. |
| Binaries to sign | `blink.exe`, `blink-settings.exe`, then the NSIS installer `Blink-setup.exe` (installer last, because it embeds the two programs) |
| Released in the form to be signed | Yes: v0.3.0 (2026-10-25), built by `.github/workflows/release.yml` from the repo; SHA-256 published in `SHA256SUMS.txt` and `latest.json` |
| Maintainer | Zxaviers (single maintainer) |
| Privacy | `docs/PRIVACY.md`: no account, no analytics; the program contacts the internet only for what the user turns on (their own calendar links, Open-Meteo weather for the chosen city, LRCLIB lyrics, an update check on button press) |
| Uninstall | The installer registers an uninstaller (checked 2026-10-26: installs per user, shows in Installed apps, uninstalls cleanly) |
| Product name and version on binaries | Already embedded and equal in both programs (checked on the 0.3.0 build: Product "Blink" / "Blink Settings", version 0.3.0, company Zxaviers) |

## Check against the conditions

| Condition | State |
|---|---|
| OSI license, no proprietary parts | Met (MIT). Third-party crates are open source; the Microsoft Edge WebView2 Runtime used by the settings window is a system component, say so on the form. |
| No malware / not a hacking tool | Met. |
| Actively maintained | Last pushed commit 2026-10-26; two commits and the feed-error fixes are still local. Push them before applying so the repo shows recent activity. |
| Already released in the form to be signed | Met (v0.3.0). |
| Functionality documented on the download page | Met (README and site). |
| Verifiable reputation (executables) | **Unclear, probably the weak spot.** The terms do not define it. Facts to give: public repo, MIT, release with checksums, CI that passes. Downloads were 14 on 2026-10-31. |
| Built from source in a verifiable way, manual approval per release | Met in principle (GitHub Actions builds the release); the SignPath step and the approval policy are set up after acceptance. |
| MFA on SignPath and GitHub for every team member | **Maintainer to confirm** that GitHub two-factor is on for Zxaviers. |
| Roles: Authors, Reviewers, Approvers | Zxaviers fills all three (no other committers). State that plainly. |
| Code signing policy on the home page and download pages, with the attribution line, team roles and a privacy statement | **Not done yet, and the live form changes the advice.** The form's optional "Download URL" says that page "must mention that the project uses the SignPath Foundation for code signing". Publishing the final text before approval would claim signing that does not exist, so either leave Download URL empty and add the page after approval, or publish wording that says plainly that signing is applied for and not yet granted. Your call. |
| NSIS installer and Rust programs supported | Not stated on the pages that were read. Ask on the form or by email. |
| Turnaround | Not stated anywhere. |

## Draft "Code signing policy" (publish only after approval)

Put it as a section on the README and the site's download area, or as `docs/CODE-SIGNING-POLICY.md` linked from both, with the heading "Code signing policy". Use SignPath's exact attribution wording and links from signpath.org/terms when it goes live; the version below is a placeholder.

> **Code signing policy**
>
> Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).
>
> - Blink is signed only from builds made by the GitHub Actions workflow in this repository, from this repository's source.
> - Team roles: Authors, Reviewers and Approvers: [Zxaviers](https://github.com/Zxaviers) (sole maintainer).
> - Every signing request is approved manually by the Approver.
> - Privacy: see [PRIVACY.md](PRIVACY.md). Blink has no account and no analytics, and contacts the internet only for features the user turns on.

## After approval

1. Add the SignPath GitHub Action to `release.yml` where the comment marks it: sign `blink.exe` and `blink-settings.exe`, make the installer, sign it.
2. Check with `signtool verify /pa /v`.
3. Publish the policy text above, remove the "not code-signed yet" lines from `README.md` and `site/index.html` (two places), and update `docs/RELEASE.md`.
4. SmartScreen reputation still builds with downloads; the warning fades over weeks even when signed.
