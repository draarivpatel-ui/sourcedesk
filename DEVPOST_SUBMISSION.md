# SourceDesk Devpost submission

This file is the single source of truth for the SourceDesk Devpost page. Every number here was produced by the command printed beside it on 2026-12-03. Re-run the commands before posting if the code changes.

The live demo is at <https://aariv.xyz/sourcedesk/>. The page sends `noindex, nofollow`, which tells search engines not to index it.

## Tagline

SourceDesk puts you on an evening newsroom verification desk, where you read laterally across four instruments before you stamp six fictional dispatches.

## The problem

A viral claim travels faster than its correction, and the people sharing it rarely stop to check who is behind it. SourceDesk trains the habit of checking. You are the evening standards editor, six dispatches arrive on the wire, and each one has to be checked before it is amplified. The page asks who registered the site, where the image first appeared, what the primary source says and how the wording pushes you to share. Stamping a story without reading any evidence costs points.

## Four capabilities

- **Four lateral-reading instruments on six fictional dispatches.** A domain and WHOIS registry, a media and chart forensics bench, a primary source cross-check and an urgency scanner. Every dispatch has two high-signal probes. A correct stamp earns 60 points, both high-signal probes earn 25, and finding them with three probes or fewer earns a 10 point efficiency bonus. A stamp made with no probe inspected loses 25 points.
- **A 30 second judge demo.** The hero button runs a fresh simulated shift through the real scoring engine, inspecting both high-signal probes and filing the correct fixture verdict on each dispatch while a polite live proof card reports the computed verdict, score, accuracy and simulated civic reach.
- **A calibration lab that replays editor strategies.** Five strategies run through the same scoring engine the game uses, from blind guessing to evidence-efficient reading. A payoff matrix shows all 16 probe combinations on all 6 dispatches, 96 cells, each with its exact score. A free checklist scores any pasted headline from 0 to 100 on five red flags, and five presets load ready-made examples.
- **Exports that verify themselves.** The desk brief export carries a SHA-256 digest over every decision and score. A one-click demo verifies the intact brief, then changes one field and shows the edited brief rejected.

## Built with

Plain HTML, CSS and JavaScript with zero runtime dependencies and no build step. The Web Audio API synthesizes the desk sounds. SVG draws the charts and diagrams. Three typeface families are self-hosted, Instrument Serif, JetBrains Mono and Space Grotesk, all under the SIL Open Font License. The tests use the Node.js built-in test runner, which is a development tool only.

## Verified numbers

| Claim | Value | Command |
| --- | --- | --- |
| Node tests passing | 399 of 399, 0 failing | `npm test` |
| Bot playtest matrix | 592,704 combinations, status `VERIFIED` | `npm run verify:matrix` |
| Dispatches, probe subsets, stamps, streak tiers, claim profiles | 6, 16, 3, 6 and 343 | `npm run verify:matrix` prints the dimensions |
| Editor strategies replayed | 5 | Command A |
| Blind guesser | 106 points, 3 of 6 correct, 6 blind penalties | Command A |
| Evidence-efficient editor | 585 points, 6 of 6 correct | Command A |
| Highest total the scoring rules allow | 585 | Command B |
| Score for the first dispatch in the demo | 95 points, from 60 accuracy, 25 evidence and 10 efficiency | Command C |
| Payoff matrix cells | 96, from 6 dispatches times 16 probe combinations | Command D |
| Custom-claim presets and in-page self-tests | 5 presets, 16 of 16 self-tests passing | Command D |
| Files the first screen requests | 11 files, 389,570 bytes on disk | Command E |
| Hero illustration | 134,832 bytes as WebP, 1,022,103 bytes as the original JPEG | Command F |

Command A, the five strategies.

```sh
node --input-type=module -e "const engine = await import('./js/sourcedesk-engine.js'); await import('./js/calibration-lab.js'); const lab = globalThis.SDLab.createLab(engine); for (const s of lab.strategies()) { const r = lab.runStrategy(s.id); console.log(s.id, r.totalScore, r.correctCount + ' of ' + r.dispatchCount + ' correct', r.blindPenaltyCount + ' blind penalties'); }"
```

Command B, the highest total. It stamps every dispatch correctly after both high-signal probes and lets the streak grow from zero.

```sh
node --input-type=module -e "const engine = await import('./js/sourcedesk-engine.js'); let streak = 0, total = 0; for (const d of engine.DISPATCHES) { const r = engine.calculateRoundScore({ dispatch: d, selectedStamp: d.correctStamp, inspectedProbes: d.keyProbes, currentStreak: streak }); total += r.roundScore; streak = r.nextStreak; } console.log('highest possible total', total);"
```

Command C, the first dispatch as the demo plays it.

```sh
node --input-type=module -e "const engine = await import('./js/sourcedesk-engine.js'); const d = engine.DISPATCHES[0]; const r = engine.calculateRoundScore({ dispatch: d, selectedStamp: 'MISLEADING_CONTEXT', inspectedProbes: ['forensics', 'primary'], currentStreak: 0 }); console.log(d.code, 'round', r.roundScore, 'accuracy', r.accuracyPoints, 'evidence', r.evidencePoints, 'efficiency', r.efficiencyBonus);"
```

Command D, the payoff matrix, the presets and the self-tests.

```sh
node --input-type=module -e "const engine = await import('./js/sourcedesk-engine.js'); await import('./js/calibration-lab.js'); const lab = globalThis.SDLab.createLab(engine); const m = lab.payoffMatrix(); console.log('rows', m.rows.length, 'cells', m.rows.reduce((a, r) => a + r.cells.length, 0)); const t = lab.runSelfTests(); console.log('presets', lab.claimPresets().length, 'self-tests passing', t.filter(r => r.pass).length, 'of', t.length);"
```

Command E, the first screen. It requests the page, the stylesheet, five scripts, three font files and the WebP hero.

```sh
wc -c index.html styles.css js/*.js fonts/jetbrains-mono-700.woff2 fonts/space-grotesk-700.woff2 fonts/instrument-serif-400.woff2 img/newsroom-desk-hero.webp
```

Command F, the hero in both formats.

```sh
wc -c img/newsroom-desk-hero.webp img/newsroom-desk-hero.jpg
```

At commit `12abcca` the same screen requested 16 files that totaled 1,406,303 bytes on disk. Those were the page, the stylesheet, the five scripts, seven font files and the JPEG hero. This command lists the size of every file at that commit.

```sh
git ls-tree -r -l 12abcca -- index.html styles.css js fonts img/newsroom-desk-hero.jpg
```

## Screenshots

| File | Shows |
| --- | --- |
| `img/og-image.png` | The 1200 by 630 link preview, which is the first screen with the headline, the simulation boundary notice, the four shift tiles, the hero illustration and the first dispatch |

## What this is not

- All six dispatches are fictional training cases. Agency readings, share counts, impact metrics, archive comparisons and diagrams are fixtures inside the page, not live query results or measured real-world impact.
- The four instruments are scripted lookups over those fixtures. The page does not query a live WHOIS service, archive, agency or weather feed.
- The acoustic spectrogram is an educational warning-sign diagram, not a working voice-clone detector.
- The custom claim checklist never verifies facts. A clean or empty checklist returns `UNVERIFIED / CHECKLIST ONLY`.
- Playtesting was an automated bot matrix. No human playtesting, pilot, partner or classroom testing is claimed.
- Space Grotesk and JetBrains Mono are each served at a single weight, so bold text in those two families is not a true bold.

## Demo video

No demo video has been recorded or published, so do not link one on the Devpost page until it exists. `video/narration.txt` and `video/steps.json` hold the narration and the click script for a recording of about two and a half minutes, and the Demo Script section of `README.md` lists the nine beats. The click script replays at 1920 by 1080 with every target hit and no console error (43 of 43 steps in a headless Chrome replay on 2026-12-03). Its times are estimates until the narration audio exists.

## AI tool assistance disclosure

This project was developed with AI coding and illustration tool assistance for software engineering, test generation and the isometric newsroom desk hero illustration. Every number on this page comes from a command printed beside it.
