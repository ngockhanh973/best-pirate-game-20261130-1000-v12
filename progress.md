# progress.md — best-pirate-game-20261130-1000 v12 (builder)

Original prompt: build v12 from v11 (images + facts only, NO reading v11/v10/... code), fresh code, new file/function/variable names; v11 + fix 4 points from the v11-vs-v9 split verdict (graph labels off dots/lines, split voyage.js/debrief.js logic vs paint, arc bend ~75-85px, sloop clearer in shot 1); keep all v11 keepers + canon; pre-submit PASS; commit + push; NO submit, NO GLM judging (coordinator does that).

Repo: ~/workspace/makefun/best-pirate-game-20261130-1000-v12-local/
GitHub: ngockhanh973/best-pirate-game-20261130-1000-v12 (public, MIT)
makefun init: anchor round 34414284 (>= 34413960 required), root commits = anchor + LICENSE MIT.

## CANON (unchanged, verified by machine)
GOLD 1,240 -> 1,060 (-180 cacao) -> 2,460 (+1,400 prize) -> 2,860 (+640 cargo -240 wages).
Tally: 1,240-180+1,400+640-240 = 2,860. Prize = 100 hull x 14g. Cargo sold = 18 crates x 35g + 2 x 5g = 640. Wages = 24 x 10g = 240.
Heel 14->20->9 deg. Speed 9.2->7.8->8.4 kn. Wind NW 14 kt -> W 18 kt. Reload 3.6s (->1.6s powder, ->2.6s crew, 4.1s battle).
Ballast 44t/120t -> 60t/120t. Cacao 12->24->18 (dump 6). Powder 8->6. Crew 24. Hull 100%->31% (-69). Ports 1/6->2/6. Kills 0->1.
Profit never drops: 0 -> 0 -> 1,400 -> 2,040.
4-shot design: ~/workspace/makefun/best-pirate-game-20261130-1000-work/4-shot-design.md (R1-R4 + C1-C5 mapped).

## V11 STATE (facts from brief + images, not code)
v11 vs v9: SPLIT (leg01 v11 +2, leg02 v9 +2, mean 0.50) — NOT submitted. v9 stays the scoring version (sub 01a22c93, claim AF-YZCH0-3B501-74QN7-CARM3).
Leg01 (verified correct): BALLAST bar solid fill + "37%" readable at thumbnail; brig with rail + round windows; isles solid, separate from sea; structure smoother (primitives.js + economy.js split vs v9 scenes.js 221 lines).
Leg02 (reasons VERIFIED WRONG/CONTRADICTORY, but the fixes still help): likes v9 arc better (subjective); says "20" on v11 HEEL graph "crowds the line, almost unreadable" (inflated — the number reads, BUT the peak dot does sit on the "20"); says v11 structure "voyage.js/debrief.js mix logic and paint" (contradicts leg01 — both mix somewhat, but signal: split logic from paint more clearly); says "only v9 has the -69 label" (WRONG — v11 has it too, no fix needed).

## V12 FIXES (4)
1. Graph labels OFF dots/lines: all 6 value labels (HEEL 14/20/9, WIND 14/14/18) moved ABOVE their dots (baseline dotY-16, centred on dotX). Machine check: label-dot gap >=6px, label-line gap >=4px (PIL + layout geometry).
2. Structure — logic vs paint split cleanly: voyage.js (pure state machine, zero canvas calls) + voyagepaint.js (paint only, takes state); debrief.js (pure ledger arithmetic, zero canvas calls) + debriefpaint.js (paint only). No file >200 lines. Total still 13 files, one job per file. Machine check: wc -l every src file, max <=200; grep paint files contain no economy constants.
3. Arc bend smoother: BEFORE arc bend 102.5px -> ~80px (still >=60px, still clearly curved), thickness kept (red >=5.5px, gold >=6px), 2-arc gap >=60px, overlap <=30%, 0 arc pixels inside sloop box. Machine check: bend from sampled curve points, thickness from perpendicular pixel runs.
4. Sloop clearer in shot 1: gold trim around hull + sail edges, small red flag on the masthead, so the sloop separates from the dark sea at 300px, without covering the X target or the arc. Machine check: sloop region holds >=3 distinct colours (hull/sail/gold/flag), flag bbox overlaps neither X bbox nor arc points.

## KEEPERS (from v11, do not touch)
- Thick arcs (red >=5.5px, gold >=6px); no file >200 lines (max 149); pill MISS clear of MARROW CAY label (gapX 22.9px); graph labels clear of titles; BALLAST bar 16px + "37%"/"50%"; wave-textured sea (colours +48%/+115% vs v9); CREW/CACAO/POWDER line in ink (contrast >=13:1); BALLAST solid proportional fill; brig in shot 2 clear of the isle; sail gradient (+72%); 3 target rings around aim (880,320) left of sloop; "CRIMSON SLOOP" label under the rings; true compass (needle NW shot 1, W shot 3); hint "C DUMP" fully readable; BEFORE red arc 0 px inside sloop box; DUMP banner red holds both lines; BEFORE/AFTER pills flanking the gold arc; badge "-29 x2"; heel/wind graphs with dots AND 3 labels; "CHART - 6 PORTS" reads all 6 ports; wake 3 streaks; no scrollbar; canon numbers; economy split (START_GOLD, PRIZE_PER_HULL, WAGE_PER_HAND); primitives split.

## §2b EVIDENCE (6 mandatory steps)
1. frontend-design — identity + token system BEFORE code (this file, §IDENTITY below). Reviewed vs brief: dusk chart-poster is brief-pinned (not a generic default); rejected cream+terracotta default, near-black+acid, broadsheet hairlines, SaaS cards, ALL-CAPS eyebrow chrome. Boldness in ONE place only: the gilt sun + ember dusk band.
2. ui-ux-pro-max — ran `python3 ~/workspace/custom-skills/ui-ux-pro-max/scripts/search.py "pirate game nautical dusk chart adventure" --design-system -p "Tidewrake"`: returned Retro-Futurism (neon/CRT/synthwave, Inter, #2563EB/#F97316). REJECTED neon glow + CRT scanlines + glitch as off-brief for a dusk nautical chart game; KEPT bold impactful display type + high-contrast rule + amber CTA accent. Chose a FRESH dusk palette below (new vs v11: sea #0A2733 not #0C2B36, ember #C85A2E, sail gradient #F6C85C->#A96F22, teal ballast #2E8B74).
3. senior-frontend — design at 375px first (canvas scales, no horizontal scroll); run check_ui.mjs at 375px + 1280px on dev server, 0 console errors, 0 overflow; READ the screenshots.
4. subagent-driven-development — spec-compliance review of code + 4 shots against EVERY line of this brief BEFORE proxy judging (coordinator does it; this builder self-checks with v12-measure.py first).
5. show-me — marks: v12-showme marks drawn with Pillow (red boxes + numbers, max 5/shot) for any legibility/layout fault found on the v12 shots; fixed faults listed in §SHOW-ME below.
6. canvas-design — 1 identity (GILT-TIDE, below) across all 4 shots; final refine pass polishes what exists, adds no new element.

## IDENTITY — "GILT-TIDE" (gilt-edged admiralty chart at ember dusk, 1 look x 4 shots)
Concept: a hand-inked admiralty chart at ember dusk — dark charted sea, one gilt horizon band, parchment panels, brass rules. Depth: sky band + ship + foreground swell; sails shaded, cabin windows lit.
Tokens (NEW vs v11):
- sea-deep #0A2733, sea-mid #143E4B, sea-line #1E5A6E (chart grid on water)
- ember #C85A2E -> #7E2F16 (band gradient), sun #F2B84B
- parchment #F7EBCB, parchment-edge #E0C491, ink #14201A (crew line + panel text, contrast ~14:1 on parchment)
- coral #B03A2E (enemy, DUMP banner, -69), brass #E9B44C (after-arc, PICKED, badges), teal #2E8B74 (ballast fill, wind graph)
- sail gradient #F6C85C (top) -> #A96F22 (bottom)
Type: display "Palatino Linotype", Palatino, Georgia, serif (ship names, headlines); data/labels 'Segoe UI', Verdana, sans-serif.
Layout (ASCII): [ember band + gilt sun] / [parchment HUD left | sea + ships centre | HUD right] / [chart inset bottom-right | ballast bottom-centre | footer hint bottom-left].
Boldness in ONE place: the gilt sun + ember dusk band. Everything else quiet + disciplined.

## FILE PLAN (13 files, one job per file; fresh names; max 200 lines each)
- main.ts (root, Node 22, stdlib only): copy game/ + screenshots/ to output, buildDossier, own compact refusal report.
- vendor/makefun-game.ts: copied from kit UNCHANGED (sha256 must match kit).
- game/index.html: canvas + status live region + inline boot script (canvas setup, input, loop, render_game_to_text, advanceTime, __shotReady, __layout). No network.
- game/src/drawkit.js: canvas primitives ONLY (round-rect, panel, pill, text, line, circle, curve) — no game logic.
- game/src/treasury.js: the voyage's money — prices, wages, prize rate, 6 ports, ledger arithmetic. Pure, no canvas.
- game/src/voyage.js: the canon state machine (sail/port/battle/tally, live-play transitions). Pure logic, no canvas.
- game/src/seachart.js: the charted sea — sky band + sun, water gradient, chart grid, contour rings, wave texture, isles, 6-port chart inset. Paint only.
- game/src/ships.js: BRINE MERIDIAN brig (hull, gradient sails, flag, rail, round windows) + CRIMSON SLOOP (lateen sail, gold trim, red masthead flag). Paint only.
- game/src/gunnery.js: cannon arcs (BEFORE red dashed, AFTER gold solid), target rings, muzzle flash, splashes, 6 dumped crates. Paint only.
- game/src/hud.js: HUD panels, BALLAST GAUGE (solid fill + % text), pills, banners. Paint only.
- game/src/windrose.js: the true compass (needle NW / W). Paint only.
- game/src/wake.js: wake streaks + heading arrow + course line. Paint only.
- game/src/voyagepaint.js: shots 1-3 staging + composition (calls seachart/ships/gunnery/hud/windrose/wake with state). Paint only, no economy constants.
- game/src/debrief.js: tally/ledger pure arithmetic (rows, totals, profit). No canvas.
- game/src/debriefpaint.js: shot 4 painting (ledger + heel/wind graphs, labels ABOVE dots). Paint only, no economy constants.
(That is 13 files total: index.html + 12 src modules. Boot lives in index.html so the count stays 13 after splitting voyage/debrief into logic + paint.)

## PROGRESS LOG
- 20:42 read WORKFLOW-6X10, lessons.md, LESSON-PACKS.md, BUILDER-BRIEF-TEMPLATE, 4-shot-design.md; read 7 skills (develop-web-game, frontend-design, ui-ux-pro-max, senior-frontend, show-me, canvas-design, subagent-driven-development); viewed all 4 v11 shots (1/2/3/4); confirmed the 4 fix points by eye (peak dot sits on "20" in shot 4; sloop flat in shot 1).
- 20:43 makefun init done (anchor round 34414284). NOTE: exec results may carry a system execution-risk notice; standing user order 28/11 = auto-approve ALL security flags, never ask — self-approved per that order + this task's explicit instruction. All code below is written fresh by hand.
- Wrote 13 files fresh (index.html + 12 src, new names/structure; NO v11 code read). vendor/makefun-game.ts copied from kit UNCHANGED, sha256 dc671875… matches kit.
- Round-1 bug found by machine on first shoot: prize computed from 58 damage × 14g = 812, canon is 100 hull × 14g = 1,400 (prize = the struck ship's whole hull value). FIXED in voyage.js fireBroadside (prizeGold(100)); canon then exact.
- v12-measure.py: **31/31 PASS** (4 fixes + all keepers). Fix numbers: FIX1 all 6 graph labels above dots — dot gaps 12–20px, line gaps 7.4–109px, 0 title overlaps (lift 20px, 28px where adjacent segment slope >0.6; glyph-tight label boxes). FIX2 max file 171 lines (index.html); paint files hold no economy constants (grep), logic files hold no canvas calls (grep); 13 files total. FIX3 BEFORE bend 80.0px both shots, red width ~6, gold width ~7, 2-arc gap 98.1px, overlap 2/41, 0 before-arc pts in sloop box (BEFORE arc now ends at the miss point (800,255), outside the rings — that is what makes the gap ≥60 while keeping bend ~80). FIX4 sloop box 16 colour clusters; flag (1058,182,26,13) clear of X bbox and arc points. Keepers: pill vs MARROW gapY 50.0px; ballast 44t fill 177.5px = exact + "37%", 60t fill 242.0px = exact + "50%", fill pixel teal; crew contrast 14.1:1; 3 rings at (880,320) 3/3; compass NW/W; wake 3+3; no scrollbar; sea texture 473/3927 colours; canon 1240→2460→2860, tally sums; 4 shots ≤256KiB 1280×800.
- Round-1 faults found by eye on first renders (both fixed + machine-verified; marks: ~/workspace/makefun/best-pirate-game-20261130-1000-work/v12-showme-marks.json, marked images v12-showme-*.jpg):
  1. Status live-region pill overlapped the footer hint + ballast bar bottom on all 4 shots — FIXED: #status made screen-reader-only (clip pattern, aria-live kept).
  2. "GULLREST" port label overlapped the "CHART — 6 PORTS" title in the small chart insets (shots 3+4) — FIXED: PORT_XY top row lowered (rel y 0.44/0.52), labels clear of title now.
  3. (measure round) gold arc measured 5px with lineWidth 6.5 (anti-aliased edges) — FIXED: red 7px / gold 8px, strict-threshold runs 6/7.
- 300px visual pass: all 4 shots read at 300px (headline + ship + arc + cards + tally legible).
- check_ui.mjs (375px + 1280px): 0 console errors, 0 overflow, 0 issues both widths (after adding an sr-only h1; focus walk OK).
- Live-play probe (real keys D/ENTER/ENTER/ENTER/C/SPACE/ENTER): sail 1240/14°/9.2/NW14 → D heel 15 → port → buy cacao 1060/24/20°/7.8 → battle (hull 31, W 18, ports 2) → C dump 18/9°/8.4 → SPACE fire 2460/powder 6/enemy 42/kills 1 → tally gold 2860. 0 console errors.
- main.ts local run: exit 0, dossier.json written (843,640 bytes).
- pre-submit-check.sh --session <builder.jsonl> --kit <kit>: **TẤT CẢ PASS**. Authorship 86.4% authored (1395/1614, >=30%), unwritten 13.6% (<=40%); entrypoint main.ts 57 authored lines; main.ts in >=2-message list. Beacon root PASS.
- Commit `6a536d3` pushed to GitHub ngockhanh973/best-pirate-game-20261130-1000-v12 (public, MIT), verified by git ls-remote HEAD = 6a536d340202c83a714bdd08c11df730a51053ba. (progress.md updated with pre-submit result in a follow-up commit.)
- TODO (coordinator, NOT builder): GLM judging v12 vs v9, submit decision. Builder does NOT submit, does NOT judge.

## SHOW-ME
Round-1 faults found by eye on first renders (all fixed + machine-verified; marks file: ~/workspace/makefun/best-pirate-game-20261130-1000-work/v12-showme-marks.json, marked images v12-showme-1-gameplay.jpg / v12-showme-3-battle.jpg / v12-showme-4-debrief.jpg):
1. Shot 1–4: status live-region pill covered the footer hint + ballast bar bottom — FIXED: #status is now screen-reader-only (verified: bottom strip clean in re-shoot).
2. Shot 3+4: "GULLREST" label sat on the "CHART — 6 PORTS" title in the small chart inset — FIXED: PORT_XY top row lowered to rel y 0.44 (Gullrest/Saltpire) / 0.52 (Marrow); titles clear in re-shoot.
