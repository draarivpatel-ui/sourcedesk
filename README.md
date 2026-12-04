# SourceDesk: Civic Lateral-Reading & Media Verification Game

**Live Deployment:** [https://aariv.xyz/sourcedesk/](https://aariv.xyz/sourcedesk/)  
**Track:** Civic Verification Hackathon 2026 ("Level up your gameplay, level up the world. Build a game for social good")

## Overview

**SourceDesk** is an interactive civic media-literacy and lateral-reading desk game that trains students and community members to verify viral claims before sharing them. Built around the Stanford History Education Group (Civic Online Reasoning) lateral-reading methodology, players step into the role of an evening standards editor investigating six fictional but realistic public-interest training dispatches:

1. **SD-2026-01 (`dispatch-01-flood-release`):** Viral emergency nighttime dam release claim using a cropped August 2017 reservoir photograph (`MISLEADING CONTEXT`).
2. **SD-2026-02 (`dispatch-02-miracle-study`):** "300% clinical memory boost" energy drink headline derived from an unblinded `n=11` manufacturer-funded poster (`MISLEADING CONTEXT`).
3. **SD-2026-03 (`dispatch-03-aid-portal`):** Urgent disaster utility grant SMS pointing to a 36-hour-old `.org` typosquat harvesting Social Security and bank routing numbers (`FABRICATED / IMPOSTER`).
4. **SD-2026-04 (`dispatch-04-nws-heat-bulletin`):** Fictional National Weather Service excessive heat warning corroborated across embedded `.gov` ASOS fixture telemetry and municipal cooling center directives (`VERIFIED BULLETIN`).
5. **SD-2026-05 (`dispatch-05-cherry-picked-chart`):** Viral bar graph claiming a 90% overnight drop in city particulate pollution by truncating the vertical Y-axis from `88.0` to `92.0` (`MISLEADING CONTEXT`).
6. **SD-2026-06 (`dispatch-06-synthetic-audio`):** Forwarded commuter voice memo alleging an immediate rail shutdown, exhibiting simulated band-limited audio warning signs and zero embedded GTFS agency corroboration (`FABRICATED / IMPOSTER`).

## Simulation Boundary

All six dispatches are fictional embedded training cases. Agency readings, share counts, civic impact metrics, archive comparisons, forensic diagrams and transit or weather feeds are fixtures inside the page, not live query results or measured real-world impact. The acoustic spectrogram panel is an educational warning-sign diagram, not a working voice-clone detector. Bandwidth alone is not proof of cloning because natural recordings can also be band-limited. The lesson is to use warning signs as a prompt to check primary sources, not as a verdict by themselves.

## Core Gameplay & Educational Mechanics

- **4 Interactive Lateral-Reading Instruments (`[1]` to `[4]`):**
  - `[1]` **Domain & WHOIS Registry:** Inspects embedded domain registration fixtures for registration age, `.gov` vs `.org`/`.xyz` TLD authority, and undisclosed corporate ownership.
  - `[2]` **Media & Chart Forensics:** Compares simulated cropped vs archival wire frames, truncated vs zero-baseline chart axes, and band-limited audio warning diagrams.
  - `[3]` **Primary Source Cross-Check:** Compares claims with embedded training fixtures modeled on USGS river gauges, NOAA ASOS weather stations, EPA AirNow monitors, GTFS transit feeds, and clinical trial sample sizes (`n=11`). The page does not query those live services.
  - `[4]` **Urgency & Framing Scanner:** Detects deletion paranoia, midnight countdown coercion, and anti-verification priming.
- **Evidence Efficiency Scoring & Blind-Stamp Penalty:**
  - Players earn base accuracy points (`+60`), lateral evidence points (`+25` for uncovering both high-signal probes), an **Evidence Efficiency Bonus** (`+10`) for identifying the two highest-signal probes before stamping, and streak bonuses (`+1` to `+5`).
  - Stamping a dispatch without inspecting any lateral evidence triggers a `-25` blind-guess penalty.
- **30-Second Judge Demo Proof Card:**
  - A hero control runs a fresh simulated shift through the real scoring engine in about 30 seconds, inspecting both high-signal probes and filing the correct fixture verdict on each dispatch while an `aria-live="polite"` proof card reports the computed score, accuracy, rating and simulated civic reach.
- **Custom Claim & Headline Risk Checklist:**
  - Students can paste any real-world headline or forwarded message and toggle five lateral-reading red flags to compute a live Credibility Risk Score (`0-100`) and remediation checklist.
  - This checklist never verifies facts, queries live sources, or proves a claim true. A clean or empty checklist returns `UNVERIFIED / CHECKLIST ONLY`, never a factual verified stamp.
- **Calibration & Scoring Lab (`js/calibration-lab.js`):**
  - **5-Editor Strategy Comparator:** deterministic replays of `blind-guesser`, `single-probe-skimmer`, `evidence-efficient`, `exhaustive-four-probe`, and `contrarian-flip` through the real scoring engine, reporting exact total score, accuracy, blind-stamp penalties, efficiency bonuses, average probes per dispatch, and streak trajectory (`evidence-efficient` scores `585`, strictly dominating blind guessing at `106`).
  - **6 x 16 Probe-Signal Payoff Matrix:** an interactive SVG heatmap of every `2^4` probe-inspection subset across all six dispatches, proving the two highest-signal probes maximize score-per-probe efficiency (`47.5`) versus blind stamping (`35` at zero probes) and exhaustive four-probing (`22.5` per probe).
  - **5 Custom-Claim Stress Presets:** one-click typosquat SMS, truncated Y-axis chart, unblinded `n=11` study, simulated `.gov` heat-alert training example, and synthetic audio memo profiles scored through the real risk engine (`0-100`).
  - **SHA-256 Audited Desk Brief Exporter:** pure-JS FIPS 180-4 hashing stamps one canonical digest across the on-page fingerprint, JSON export, formula-safe CSV provenance header, and Markdown footer, with an interactive tamper-verification demo.
  - **`#sd=` URL-Hash Bookmark Codec:** strict, fail-closed round-trip of the active editor strategy, dispatch, probe subset bitmask, and claim preset; `__proto__` and constructor keys are blocked via `Object.prototype.hasOwnProperty` checks.
  - **In-Page Self-Test Runner:** 16 deterministic self-tests covering SHA-256 known-answer vectors, scoring invariants, dominance checks, CSV escaping, tamper detection, and codec round-trips.
- **Synthesized Web Audio & Printable Field Guide:**
  - Uses the browser Web Audio API to synthesize tactile mechanical relay and stamp acoustics (with a one-click mute toggle) and formats into a printable Lateral Reading Field Guide via `Cmd/Ctrl + P`.

## Demo Script

No demo video has been recorded yet. The narration and the timed click script are ready for a recording of about two and a half minutes.

- `video/narration.txt` holds the narration, one paragraph per beat.
- `video/steps.json` holds the scrolls, cursor moves and clicks for each beat. It replays at 1920 by 1080 with every target hit and no console error (43 of 43 steps in a headless Chrome replay on 2026-12-03). Its times are estimates until the narration audio exists.

The script has nine beats.

1. The problem and your role on the evening verification desk.
2. The first dispatch on the wire, with 18,400 simulated shares an hour.
3. Media forensics finds a real photograph that was recycled from 2017.
4. The primary source cross-check contradicts the claim.
5. Stamping Misleading Context. The desk awards 60 points for accuracy, 25 for evidence and 10 for finding the two high-signal probes first.
6. The calibration lab replays five editor strategies. Blind guessing finishes at 106 points and the evidence-efficient editor at 585, the highest total the scoring rules allow.
7. The payoff matrix maps 16 probe combinations across 6 dispatches, 96 cells.
8. The desk brief export and the tamper check.
9. What runs in the browser and what the bot playtest matrix checks.

## Automated Bot Playtest Matrix & Verification

Playtesting and scoring balance verification were conducted via an automated bot simulation harness across **592,704** simulated clue-inspection and decision combinations (`scripts/verify-playtest-matrix.js`), not human subjects. The matrix exhaustively evaluates:

- `6` civic verification dispatches
- `16` lateral-reading probe-inspection subsets (two to the fourth power)
- `3` editorial stamp verdicts (`VERIFIED_BULLETIN`, `MISLEADING_CONTEXT`, `FABRICATED_IMPOSTER`)
- `6` active streak tiers (`0` through `5`)
- `343` custom claim checklist and headline urgency profiles (seven to the third power)

Run the verification suite locally:

```bash
npm test
npm run verify:matrix
```

`npm test` runs **401** Node tests across six suites (`tests/sourcedesk.test.js`, `tests/dom-smoke.test.js`, `tests/calibration-lab.test.js`, `tests/revamp-regression.test.js`, `tests/batch5-security.test.js`, `tests/social-card.test.js`), covering the scoring engine, static DOM/accessibility hygiene, and the full Calibration Lab surface: every strategy replay, all 96 payoff-matrix cells, all claim presets, SHA-256 known-answer vectors, canonical JSON, CSV formula-injection escaping, export digest parity, tamper verification, `#sd=` round-trips, and hostile-input rejection (`NaN`, `Infinity`, `-0`, out-of-range masks, unknown dispatch ids, XSS strings, `__proto__`). `npm run verify:matrix` exhaustively confirms scoring invariants across the full 592,704-combination automated bot playtest space.

## AI Tool Assistance Disclosure

In accordance with Civic Verification Hackathon Rule 2, this project was developed with AI coding and illustration tool assistance for software engineering, test generation, and the isometric newsroom desk hero illustration (`img/newsroom-desk-hero.jpg`, which the page serves as the smaller `img/newsroom-desk-hero.webp`). All verification logic, educational dispatches, and scoring invariants are deterministically tested via `tests/sourcedesk.test.js`.
