# Cloud Ops: Basic Training — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer, Easier reading everywhere. Objectives (the owner's doc,
read 14 December 2026): Network+ (V9) "Cloud concepts: ... deployment models (public, private, hybrid), service models (SaaS,
IaaS, PaaS)"; A+ Core 1 (V15) "Cloud models: learning about IaaS, SaaS, and PaaS."

## What this is

A dashboard (`index.html`) and seven drills, one page each, sharing `css/styles.css`, `js/data.js` (the terms, layers, questions
and scenarios) and `js/common.js` (the Return To Command bar, the page notes and footer, progress in `cloudops_progress`).
The program's Easier reading is `cwp-easier-reading.js`. GitHub Pages serves `main`. See README.md for the drills.

## AAA, footer, keyboard and the blitz's clock (14 December 2026)

The owner, 14 December 2026: "Yes, start on the single study sites". Before, nearly every line failed: 446 of 528 first-view
runs, desk and phone (the soft lettering was 72% white, 4.6-6.1:1; white was 6.9:1 on the gradient's light end; chips and cards were
lightened by white overlays).
- **Colours** (`css/styles.css`): the gradient's light end deeper (#1d3a88, same royal blues); cards, chips and panels a shade
  darker than the page instead of lighter; the soft lettering solid (#dfe5f5); the purple deeper (#5b21b6), the lavender lighter
  (#c4b5fd), the red lighter (#fca5a5) with its dark lettering. Nothing faded: the stamp, matched cards and answered chips at full
  strength; a button or TRUE/FALSE that can't be pressed is solid silver with a dashed edge. The rotated stamp sits on its own dark
  backing (its double rule ran through the words). Three drills' colours lighter on the dashboard (blue #93c5fd, earth #e3c9a8,
  fire #feb594): their codes on the tiles were 5.4-6.9:1. (`color-mix()` was tried first: computed colours come back as
  `color(srgb ...)`, which the contrast checker doesn't read.)
- **Footer**: the page notes (where the chart data comes from, the wider disclaimer naming NIST and cloud providers) are an
  `<aside class="site-notes">`; the program footer follows, full width (`js/common.js` adds both on the drills).
- **The blitz** waits for Start: its 60-second clock ran from the moment the page opened, before the instructions could be read
  (WCAG 2.2.1). The round itself is unchanged.
- **The exam**: each answer is a button (they were boxes a keyboard could not reach, so the exam could not be taken without a
  mouse). Right and wrong are told in marks and words (a tick or a cross, "Correct answer", "Your answer") as well as colour; a
  match made elsewhere gets a tick.

## Checks: `verify/` (need Playwright and Chromium; not needed to run the site)

`verify/all.sh` runs them all and exits non-zero on any failure: the same tools as the sim sites (see CySA-Sims' and
Network-Sims' CLAUDE.md), plus `clouddrive.mjs`: the blitz waits for Start, runs and times out; an exam answer reached and
answered from the keyboard; right and wrong in words; AAA in the states only play reaches (an answered question, the blitz before,
during and after, memory cards turned and matched, a match made, a layer placed). The original pages fail 12 of its checks.
