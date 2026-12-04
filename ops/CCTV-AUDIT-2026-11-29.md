# CCTV audit — 29 November 2026, release 1.27.4

Task: choose a public camera, understand what this browser can read, and inspect its pixels through a lens. The map is first, selected camera/action second, machine result third. Grid: quiet wide map + narrow introduction on desktop; ordered single column on phones.

## Records and analysis

The retained runtime log snapshot covers 2026-10-04T16:36:41Z to 2026-11-29T14:19:07Z: 7,583 successful catalogue refresh events, 242 failed events, 96.907% success among 7,825 logged attempts. Adopted catalogue counts range from 131 to 4,062 across the full history, including the previously repaired collapse. Daily denominators and input SHA-256 fingerprints are in `evidence/cctv-1.27.4/catalogue-log-analysis.json`. Reproduce with `scripts/analyze-catalogue-logs.py`; first/last days are partial. Logs span development iterations, restarts and interruptions; this ratio is not a wall-clock availability SLA, independent statistical trials, camera uptime, object-detection accuracy or evidence of teaching outcomes.

The server does not retain CCTV frames or census detections. Browser-local teaching data and deliberately submitted colour answers are separate evidence. There is no historical image dataset here to analyze. No private camera, webcam permission, live census, training run or camera-owner load test was used in this audit. Browser checks block camera media and use a controlled unavailable-upstream fixture for error states.

## Found and repaired

- Readiness stayed `ok:true` whenever a saved catalogue was nonempty, including stale upstream data. Added independent `catalogue.freshness` with age of the older timestamp and fresh/stale/unknown states; `ok` keeps its readiness meaning. Missing/invalid/future dates cannot certify freshness. Map age advances every minute and explicitly distinguishes catalogue age from picture age.
- Repeated failed-frame requests could hit the same owner on every retry. Added a bounded 30-second refusal cache per id + URL, while preserving healthy siblings and host-level breakers.
- Owner 429 responses did not immediately rest the host. Honor seconds/date Retry-After across ids, preserve the longest concurrent rest, default to three minutes when guidance is absent/invalid.
- Cached and in-flight results were keyed only by id. A changed source URL could deliver old pixels. Validate URL identity, keep replacement in-flight work, and prevent obsolete pulls from publishing current health/cache state.
- `h:0` failures never expired, excluding recovered cameras from normal sampling for weeks. Expire observations after ten minutes and invalidate serialized catalogue on expiry.
- Map selection/action followed the legend and an inflated 7.5em reserved readout. Moved selection to the map exit, removed reserved empty height and reduced map allocation enough for the action. Kept zoom, legend, full-screen and complete directory.
- The bench followed the entire directory and explanatory chapter. Moved it directly after the map; added explicit Find a camera / Try the lenses / Census paths. No directory rows or lessons removed.
- A refused camera left “Opening camera…” in the specimen bar when no prior picture existed. Show the refusal there; preserve an existing picture and its identity when available. A regression test exercises the actual specimen implementation.
- The bench's implicit grid track could expand around an unbroken camera status. Give it an explicit `minmax(0, 1fr)` track and constrain its instruction measure to the available width. No overflow clipping or smaller type.
- Release module stamps must stay consistent with the shared HTML entry. Unified the module graph at 1.27.4; mixed URLs otherwise instantiate shared menu handlers twice.

## Viewport evidence

Before/after JPEGs and geometry JSON are in `evidence/cctv-1.27.4/`. English and Thai have 44px top chrome, no fixed bottom chrome: 5.2% at390×844, 4.9% at1024×900 and1440×900. Chinese adds the declared English-fallback notice: approximately88px combined (10.4%/9.8%). Initial post-interaction phone overflow was found and repaired at the bench grid; final verification is recorded separately below. Chinese translation remains incomplete.

- 390: unselected readout moved from y861–966 to y675–744 in the initial revision. Selected EN action ends y827, TH y842; Chinese fallback added a translation notice and initially ended y871. Final mobile map is another31px shorter to preserve that action. Bench moves from y12647 to approximately y1567 before final mobile adjustment. Scrolling now reaches the actual lens instrument; later directory/explanation scrolling earns exploration rather than blocking the result.
- 1024: selected readout moves from below y901 to y702; tested selection/action ends y858. Bench moves from y6040 to approximately y844. Map remains dominant; quick paths and age occupy the introduction's natural exit.
- 1440: selected readout moves from below y901 to y702; prompt ends y749. Bench moves from y5392 to approximately y858. Related next actions now share the map/intro composition.

Checked map selection, no-match filtering/reset, keyboard focus (solid visible outline), phone menu/Escape, and controlled unavailable-source bench state. No page errors in the nine language/width cases. Fullscreen/zoom preservation and final adjusted screenshots are recorded in the final verification artifact. Independent reviewer: cctv_review; it found the in-flight URL race, cooldown shortening race and Chinese first-screen clipping, all repaired before release. A build alone is not the visual evidence.

## Remaining gaps

- Aggregate catalogue events cannot establish image freshness, camera uptime, model precision/recall or learner understanding. A prospective, consented, labelled evaluation is still needed for those questions; no new surveillance archive was added.
- Historical logs have gaps and version changes; do not turn their attempt counts into causal claims. Small catalogue count changes can reflect source aggregation and must be compared with upstream metadata before recovery.
- This release audits the CCTV path, not every room in Vision. Chinese translation remains incomplete and long camera names may require earned scrolling. No claim of an exhaustive whole-system bug-free state.

## Final verification

Final selected-action bottoms (EN/TH/ZH) are795.8/810.4/839.6px at390×844,846.1/828.6/889.9px at1024×900,829.2/831.3/873.0px at1440×900. Desktop map allocation is504px; phone map308.1px. All nine states retain a visible focus outline and report no page errors or document horizontal overflow. `verified-states.json` records zoom/fullscreen entry and Escape exit at each width, the genuinely open phone menu, and correct refusal headings after failure. The source-count table retains its existing horizontal scroll wrapper on phones; its cells extending past the wrapper are not document overflow. `phone-error.json` and the recaptured `verified-error-390.jpg` show the failed bench at358px wide with its controls intact. No camera pixels were captured.

The initial full gate exposed an unnecessary local override of the shared manual component. Removed that override; the explicit bench grid track alone fixes the intrinsic-width expansion. The shared manual remains in the house stylesheet. Final release-gate and release-tree measurements are recorded in AWAY-STATUS.

Scoped design instruments: colour census carries ivory/indigo/gray at both sizes (desktop27.65/2.77/1.63%; phone15.75/0.68/5.90%). The machine has not answered in this idle map state, so jasper is not inflated to meet a colour quota. Linter REVIEW17/4points: functional-symbol and dark-map hits; no mobile overflow, zero stretched phone boxes. Its single desktop stretch example is an equal-width lens selector in the five-way instrument navigation, not a separate statistic tile. These are reviewed heuristics, not an aggregate all-site clearance. Raw instrument outputs are retained.
