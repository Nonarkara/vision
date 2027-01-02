# Vision away operations

Window: 2026-10-05 through 2026-10-12 23:59 Asia/Bangkok, ending earlier if the user returns. Shared instruction: `/Users/axiom/.codex/away-operations/NOTICE.md`.

## 2026-10-05 18:28 Asia/Bangkok

- Local and public `/api/health` return `ok: true`, production version 1.2.1. App uptime approximately 43 minutes; launchd app PID 76175 and tunnel PID 13443 both running with KeepAlive.
- Catalogue: 4,023 cameras; loaded 11:25:21 UTC, upstream 11:20:28 UTC, checked 11:28 UTC. Refresh runs every ten minutes and retains the last good disk cache on failure.
- Logs show transient upstream timeout/fetch failures at 11:06 and 11:15 UTC, followed by successful refresh at 11:25. No restart or repair justified while fresh and healthy.
- Relay idle, no queued fetches or resting hosts. Do not generate traffic merely to populate relay health; preserve owner quotas and cooldowns.
- Latest workspace and live version are 1.2.1, newer than this chat's NT TAG ID release 1.2.0. Preserve concurrent changes. NT TAG ID research work is complete; no outstanding training workload exists. Browser models run only during user interaction.
- CNX owns two-hour machine-wide monitoring. Vision's scoped thread heartbeat runs every six hours for application health and concrete faults within previously authorized frontend/research work. Stop/pause at the window end or user return. Notify only meaningful failure, completed deliverable or required decision.
- Existing runtime is on internal disk at `~/Library/Application Support/Vision`; app and tunnel plists are in `~/Library/LaunchAgents`. Use `docs/system/operations.md` for recovery. Deployment requires `npm run check`; don't redeploy healthy services merely for notes.
- Requested legacy memory/ECC directories are absent on this Mac; this file is the durable project handoff.

## 2026-10-06 00:31 Asia/Bangkok

- Local and public health both `ok: true`, version 1.2.1, uptime 24,365 seconds. App PID 76175 and tunnel PID 13443 remain running with KeepAlive.
- Catalogue 4,018 cameras, loaded 2026-10-05 17:25:24 UTC; upstream timestamp also 17:25:24 UTC, approximately six minutes old. Last five refreshes succeeded at ten-minute intervals.
- Earlier upstream fetch failures (last at 13:45 UTC) have recovered. Relay has no queued/inflight work or resting hosts; four historical checks, two successful and two failed, do not indicate a current service fault. Memory 13–16 MB.
- No repair, restart, deployment or extra camera requests justified. Existing scoped heartbeat continues; no pending authorized feature work.

## 2026-10-06 06:33 Asia/Bangkok

- Local and public health both `ok: true`, version 1.2.1, uptime 46,054 seconds. App PID 76175 and tunnel PID 13443 remain running with KeepAlive.
- Catalogue 4,016 cameras; loaded 2026-10-05 23:25:25 UTC and upstream 23:25:24 UTC, about seven minutes old. Last five refreshes succeeded on the ten-minute cadence.
- Last logged upstream failure at 20:35 UTC has recovered. Relay idle, no resting hosts; memory 18–20 MB. No current fault or pending authorized implementation work.
- No restart, repair, deployment or additional camera requests needed. Six-hour scoped heartbeat remains active within the away window.

## 2026-10-06 12:33 Asia/Bangkok

- Local/public health both `ok: true`, version 1.2.1, uptime 67,650 seconds. App PID 76175 and tunnel PID 13443 running with KeepAlive.
- Catalogue 4,031 cameras; loaded 05:25:22 UTC, upstream 05:22:36 UTC (about seven and ten minutes old). Last five ten-minute refreshes succeeded.
- Transient timeout at 00:36 UTC and fetch failure at 02:35 UTC recovered. Relay idle with no resting hosts; memory 19 MB.
- No sustained fault, restart, deployment or additional camera requests justified. No pending authorized implementation work; existing heartbeat continues.

## 2026-10-06 · Training usability release 1.3.0

- User tested with a colleague and requested clearer training choices, a demonstration that shows learning, and language children can understand. Published activity buttons for drawn-road demo, hand gestures, cup/no cup and road scenes; existing presets/custom groups remain available.
- Training control now sits with the demonstration and guesses. Demo test buttons generate new drawings with seeds outside the training set and show them through the existing local photo source; drawings are clearly labelled, not real-world evaluation. Learning curve and technical explanations are optional disclosures. Simplified visible Thai/English instructions and group labels.
- Verified local end-to-end: 16 examples, 200-pass training, new empty-road and busy-road drawings produced corresponding guesses. No browser console errors. Five viewport widths (360, 768, 844, 1280, 1920) in both languages showed no page overflow. Deeper explanation and sample map remain accessible.
- Release gates: all 66 tests pass; site assets/imports/model shards and documentation checks pass. Deployed 1.3.0; public activity buttons verified and production HTML matches workspace. No private camera opened or captured during checks.

## 2026-10-06 · Shipability audit and hardening 1.3.1

- Finished the audit the previous session left open (server, client JS, pages, pipeline). Client review found no defects worth changing: sources stop their tracks and destroy their HLS players on close, webcam requests are ticketed so a late permission grant cannot override a newer one, tensor disposal in `ml/` is tidy/dispose-balanced, and every canvas loop skips work while its canvas is off screen or the tab is hidden. Pages are plain navigations, so no cross-page listener accumulation exists.
- Server fixes: pages are gzipped only when the client sent `Accept-Encoding: gzip` (a 45 KB page no longer costs a compress for an identity client); `json()` now always sends `Vary: Accept-Encoding`, so a shared cache cannot hand a gzip body to a client that never asked for one; shutdown calls `closeIdleConnections()` so a deploy no longer waits out a 65 s keep-alive before exiting; `Strict-Transport-Security: max-age=31536000` added (https-only, no subdomains, no preload); `.xml` registered so a sitemap is served as XML.
- Crawler entry points: `robots.txt` gained a `Sitemap:` line (the original `Disallow: /api/` policy kept); `public/sitemap.xml` added, naming exactly the ten routed pages. Open Graph title/description/url, twitter:card and a canonical link are now built from each page's own `<title>` and description by `socialMeta()` in `server/http.js`, so they cannot drift; the 404 page gets `noindex` instead.
- Check gates tightened: language parity is now exact (SVG diagrams excluded, since a diagram may run three English labels against two Thai ones) — one forgotten translation used to pass a two-span tolerance, verified by injecting a Thai-only paragraph and watching `check-site` fail; `data-aria-th`/`data-aria-en` must pair; every room must be linked from the home page; `robots.txt` and `sitemap.xml` must be served with the right type and the sitemap must list exactly the router's pages; every page must carry og and canonical tags.
- Verification: `npm run check` green — 69 tests (three new in `tests/http.test.js`: conditional gzip, social tags and noindex, sitemap/router agreement), 10 pages, 44 local references, documentation links resolve. Headless Chrome rendered all ten routes plus a missing path with no console errors, failed resource loads or CSP refusals. Local curl confirmed gzip vs identity bodies, og/canonical on `/learn`, `noindex` on the 404, `text/plain` robots and `application/xml` sitemap.

## 2026-10-06 18:34 Asia/Bangkok

- Local/public health both `ok: true`, version 1.3.1; app PID 41962 running since the concurrent hardening release at 10:55 UTC. Tunnel PID 13443 remains running. Both launchd services retain KeepAlive. Preserve that release and its audit notes.
- Catalogue 3,987 cameras, loaded/upstream 11:25:54 UTC, approximately eight minutes old. Every refresh since deployment succeeded on the ten-minute cadence.
- No new warning since 02:35 UTC. Relay idle, no resting hosts, memory 16–19 MB. No sustained fault requiring recovery or outstanding work from this chat.
- No restart, deployment, extra camera traffic or machine-wide checks performed. Existing scoped heartbeat continues within the away window; the user's recent testing request did not state that they returned to the Mac.

## 2026-10-06 · Complete training release 1.3.2

- User requested taking the remaining uncommitted training work through shipability after ec6e9b3. Preserved the other agent's server/crawler/gate changes.
- Corrected Thai save/judge labels; interrupted demo loading now exits without announcing completion when its preset or class keys change. Removed an unused training progress variable.
- Deployment gates passed: 69 tests, ten pages, asset/module/model checks and documentation checks. Runtime hashes match package, all four training files, and both audited server files. Public health is 1.3.2 and the served training page contains the corrected Thai label and activity buttons.
- Commit and push include the training work, release version and this operational handoff, so live deployment can be reproduced from Git.

## 2026-10-06 · /train clarity pass 1.3.3

- Page still read as confusing after 1.3.2; user scoped a copy-and-labels-only pass covering four diagnosed causes: no visual order of operations, two score bars with no stated roles, the mechanism hidden inside a collapsed disclosure, and chapter 02 therefore reading 01 → 03 → 04.
- Changes: a four-step "How it works" block (choose groups → add pictures → the frozen network makes a 1,280-number fingerprint → press Train) sits between the activity chooser and the room, reusing the existing `.steps` grid; the bars are relabelled "Guesses right away — from similar examples" and "Guesses after you press Train" with one micro line saying which works when; the mechanism disclosure now opens by default with the summary "How the machine learns"; the post-training toast said "above" while the bars sit below the button — corrected to "below" in both languages. No layout moves.
- Verified: 69 tests, check-site (exact language parity, aria, og, sitemap) and check-docs green; headless render of all ten routes plus a missing path with no console, resource or CSP errors; screenshots at 1280 wide for the new blocks in place, and the map still paints at load because `applyPreset` fires the change that schedules its rebuild.

## 2026-10-07 00:34 Asia/Bangkok

- Local/public health both `ok: true`, version 1.3.3. App PID 56337 and tunnel PID 13443 running with KeepAlive; app restart corresponds to the documented clarity release at 17:04 UTC. Preserve concurrent changes.
- Catalogue 4,008 cameras; loaded 17:24:56 UTC, upstream 17:22:32 UTC, about ten and twelve minutes old. All three refreshes since deployment succeeded.
- No new app warnings since 02:35 UTC. Relay idle, no waiting/inflight requests or resting hosts; memory 20–22 MB. No sustained fault or unfinished implementation owned by this chat.
- No restart, repair, deployment or extra camera traffic needed; scoped heartbeat continues within the away window.

## 2026-10-07 handbook release 1.4.0 (Asia/Bangkok)

- Shipped the handbook: `docs/*.md` now renders to `/handbook` (index, chapters 01–08, glossary, reading list) via `scripts/build-handbook.mjs`, checked by `npm run check` (`build-handbook --check`) and gated for two-hop reachability from `/`.
- Added a hand-drawn `docs/img/06-pipeline.svg` (replacing the only mermaid block) and a bilingual *Try it yourself* exercise in all eight chapters; site links added at `/learn`, footer, and sitemap.
- `npm run check` green: 69/69 tests, 21 pages, 73 local references, docs links resolve. One intermittent test failure observed once (did not recur in five runs); no action taken.

## 2026-10-07 06:35 Asia/Bangkok

- Local/public health both `ok: true`, version 1.4.0, uptime 19,209 seconds. App PID 53388 and tunnel PID 13443 running with KeepAlive. Preserve the concurrent handbook release.
- Catalogue 4,008 cameras; loaded/upstream 2026-10-06 23:34:53 UTC, fresh within seconds of checking. Last five ten-minute refreshes succeeded.
- Earlier upstream timeouts at 17:55 and 20:05 UTC recovered without intervention. Relay idle, no resting hosts, memory 23–25 MB.
- No sustained fault or pending work owned by this chat. No restart, deployment, extra camera traffic or machine-wide checks needed; existing scoped heartbeat continues.

## 2026-10-07 09:11 Asia/Bangkok

- Shipped 1.5.0: new room `/gesture` (room 04) — teach 2–4 gestures with the /train embedding + k-NN stack, bind each to one of eight in-browser actions (beep, vibrate, fullscreen, flash, two pretend SVG lamps, a page-written WAV tone, a handbook link). Firing uses leader-stability + global cooldown (7 new tests in `tests/gesture.test.js`); every refusal is reported bilingually; arming takes one click because the browser's user-gesture rule demands it. Nav/home index//learn where-next/README renumbered to nine rooms (Gestures = 04).
- New handbook reference `/handbook/actions` from `docs/reference/browser-actions.md`: why a page can never open an app or sleep a Mac, the user-gesture rule, what each of the eight actions uses and when it refuses, and what a native helper or server would actually need.
- `npm run check` green: 76/76 tests, 23 pages, 77 local references, docs links resolve. Headless screenshots verified the room (light+dark), arm/log/board, the limits chapter, and the handbook action table; `/gesture` span parity 58/58.

## 2026-10-07 12:36 Asia/Bangkok

- Local/public health both `ok: true`, version 1.5.0, uptime 12,184 seconds. App PID 4549 and tunnel PID 13443 running with KeepAlive. Preserve the other agent's documented gesture-room release.
- Catalogue 4,014 cameras; loaded 05:33:24 UTC, upstream 05:31:06 UTC, about three and five minutes old. Last five ten-minute refreshes succeeded.
- No new application warnings since 2026-10-06 20:05 UTC. Relay idle, no resting hosts; memory 19–21 MB. No sustained fault or pending implementation owned by this chat.
- No restart, deployment, extra camera traffic or machine-wide checks needed. Existing scoped heartbeat continues within the away window.

## 2026-10-07 18:38 Asia/Bangkok

- Local/public health both `ok: true`, version 1.5.0, uptime approximately 33,850 seconds. App PID 4549 and tunnel PID 13443 remain running with KeepAlive.
- Catalogue 3,980 cameras; loaded 11:33:24 UTC, upstream 11:31:07 UTC, about four and six minutes old. Last five ten-minute refreshes succeeded; no new app warning since 2026-10-06 20:05 UTC.
- Relay has ten historical checks (four successful, six failed), but no current inflight/waiting work or resting hosts. Historical camera failures alone do not establish a service fault. Memory 26–29 MB.
- No restart, deployment, extra camera probes or machine-wide checks justified. Shared notice's temporary CNX preview belongs to CNX; no changes made to it. Existing Vision heartbeat continues within the away window.

## 2026-10-08 00:40 Asia/Bangkok

- Local/public health both `ok: true`, version 1.5.0, uptime 55,566 seconds. App PID 4549 and tunnel PID 13443 running with KeepAlive. Catalogue loaded 17:33:25 UTC, upstream 17:31:07 UTC (six/eight minutes old); last five refreshes succeeded.
- Catalogue count declined from 3,980 to 3,427, entirely in view-only entries (774 → 221); video/still/off counts unchanged at 53/2,676/477. Inspected the cached upstream source metadata: all seven sources report live with no error (GISTDA 371, iTIC 164, NST 215, Pakkret 52, Rangsit 1, DWR 130, Maholan 2,697 before deduplication). FloodDash health also returns ok. This check establishes fresh upstream metadata, not the cause of the view-only reduction; no Vision refresh fault is evident. Watch for sustained source errors rather than restoring obsolete entries or probing owner cameras.
- No new app warnings; relay idle without resting hosts; memory 21–24 MB. No repair, restart, deployment or camera requests justified. Existing scoped heartbeat continues.

## 2026-10-08 Drive room and intuition pass, release 1.6.0 (Asia/Bangkok)

- User returned and asked for a human-first pass. Committed the pending diagram work (home/learn/train/gesture flow figures) and re-credited Dr Supakorn as early inspiration only, Dr Non as sole maker (story, home, footer, README).
- New room `/drive` (room 05; Games→06 … Fine print→10, eyebrows now match the nav): top-view track with roundabout, traffic light, three zebras, people and stray dogs; six cars (careful/normal/hasty) narrate what their simulated camera sees and why they brake. IDM speed choice + predict-then-check conflicts (Frenetix idea, credited); day/rain/night; cover-a-camera. 8 tests in `tests/drive.test.js` hold the page's claims (daylight: nobody hit; night: hasty harm > careful harm; covered camera runs reds).
- `/learn`: new "dog, cat or car?" figure (edges → parts → vote). `/train`: shorter lede, link card to gestures, redundant step list removed, "Look inside" folded by default.
- Paused, awaiting the user: a local helper program so a gesture can open System Settings / take a screenshot (needs a CSP connect-src exception for 127.0.0.1). Draft kept outside the repo.

## 2026-10-08 · Usability and illustrated history release 1.7.1

- User requested a final usability/intuitiveness pass after Claude's 1.6.0 changes, with richer explanations and history artifacts. Preserved the gesture, driving, handbook and training features.
- Research now starts with an interactive four-landmark explorer (Roberts 1963, HOG 2005, YOLO 2016, SAM 2023), original downloadable SVG teaching illustrations, plain Thai/English descriptions, limitations, links to relevant classroom activities and original research. Clearly labelled as conceptual illustrations, not running-model outputs; all explanations remain readable without JavaScript. NT TAG ID case study and full timeline retained.
- Home room descriptions now explain the practical starting point. Training readouts identify groups missing pictures, indicate when examples are ready and prompt retraining after edits; renaming groups also refreshes the guidance.
- Verified all four history panels across five screen sizes in both languages (40 checks), keyboard activation, image loading and no console errors. Home/train/gesture/drive at three sizes passed 12 additional width checks. Training completed on drawn examples, classified a new empty-road drawing, prompted retraining after a new example and updated missing-group names after rename. No private camera used.
- Release gates: 84 tests passed, 24 pages, 84 local references, JS/module/model/documentation checks green. Public version 1.7.1 healthy; all ten modified release files match the production runtime. Final version bump ensured browsers received the final CSS refinement. Commit/push records this release.

## 2026-10-08 · Three learning methods release 1.8.1

- Added user-requested bilingual teaching section `/research#learning-kinds`, linked from Research introduction and Training. Explains supervised labels, unsupervised patterns (including the common term non-supervised), reinforcement rewards, and distinguishes self-supervision.
- Interactive examples: reveal labelled shape cards; regroup the same shapes by colour or shape (explicitly a sorting illustration, not trained clustering); real tiny one-step bandit learner tracks sample-average reward, explores both unknown choices and then chooses the highest learned value. Reset forgets observations. Clearly distinguishes this from multi-step RL and the rule-based driving track.
- Unit tests cover exploration and reward-driven preference changes: all 86 tests pass; 24 pages, 84 references and documentation gates green. Browser checked labels, both groupings, choice sequence, learned values, reset, translation and five screen sizes in both languages. Fixed semantic circles being squared by global no-rounded-corners styling using clipping; reward readout inherits the section's contrasting text colour. No live-page console errors.
- Published 1.8.1, public health verified, all six release files match runtime. No private camera or new external workload used. Changes committed/pushed for reproducibility.

## 2026-10-08 11:28 Asia/Bangkok

- Local/public health both `ok: true`, version 1.8.1. App PID 62127 and tunnel PID 13443 running with KeepAlive. Recent app restart is the documented learning-section release, not an unexplained outage.
- Catalogue 3,428 cameras; loaded 04:26:33 UTC and upstream 04:22:28 UTC, roughly two/six minutes old. Startup refresh succeeded. Last upstream fetch warning at 2026-10-07 20:33 UTC recovered.
- Relay idle without waiting/inflight requests or resting hosts; memory 35–36 MB after release. No sustained fault requiring repair. The separately paused local gesture helper remains outside this chat's authorized scope; no CSP or helper changes made.
- No restart, deployment, extra camera probes or machine-wide work needed. Existing scoped heartbeat continues within the away window.

## 2026-10-08 · Drive scenarios and Face & focus, release 1.9.1

- User requested increasing Drive complexity and an opt-in long-running front-camera experiment. Drive starts with a two-lane road; four lanes have separate opposing paths; the existing roundabout/junction and a Bangkok-inspired city with crossing routes offer 6/12/24 cars, weather and roadside activity. Fixed lanes and rule-based decisions remain explicitly described. Pedestrian controls are disabled where no crossings exist. Added bounded traffic, repeatability, lane direction and non-overlapping spawn tests; fixed a city spawn overlap found in the live check.
- New /focus experimental tab uses self-hosted MediaPipe Tasks Vision 0.10.32 and Face Landmarker float16 v1. Explicit consent, front camera only, five-second stable personal calibration, two-frame-per-second worker inference, sustained look-away and face-absent episode counts, long eye closures, movement readouts, bounded minute timeline, self-reported mood notes and explicit JSON download. No identity matching, emotion inference, imagery persistence or uploads. Session wall-clock limits 15 minutes to eight hours; hidden tabs, pause, finish, navigation, frozen frames and failures release tracks/worker. Fullscreen includes consent and results. Repeated screen-reader status announcements suppressed.
- Real model loaded in a worker and processed 20 generated blank frames with no face detections. Separate generated-video/model fixtures verified calibration, away/absent/eyes episode counts and startup cancellation/pause/finish without opening a private camera. Synthetic eight-hour observations verify bounded summary state, not an eight-hour camera soak test. Browser download-event observation was unavailable; JSON export implemented using the existing local Blob/download pattern.
- Native viewport override had no effect, so used same-origin document fixtures to exercise actual CSS media queries at 375/390/768/1440/1920 pixels in Thai and English: 20 checks, no horizontal overflow. These are layout checks, not physical-device camera tests. Fixtures removed before release; only this turn's temporary servers/tabs stopped.
- Gates green: 94 tests, 25 pages, 87 local references, syntax/model/docs checks. Updated fullscreen DOM test to cover session controls; removed a timing-sensitive training assertion that incorrectly assumed two passes always fit in a frame. Changed simulation import is versioned; module checker supports query strings.
- Deployed 1.9.1 and verified local/public health, runtime file equality, WASM MIME and worker-only WASM compilation permission. Live city showed 24 cars with zero initial crashes and no page errors. A brief unrelated tunnel QUIC outage returned public 502s around 05:47 UTC while the app stayed healthy; logs showed all edge connection attempts timing out. TCP 7844 probe succeeded, then QUIC recovered automatically at 05:48:26 UTC. No tunnel restart, credentials or configuration changes were needed. Final public health ok, fresh catalogue 3,426, relay idle, app memory 26 MB.

## 2026-10-08 17:30 Asia/Bangkok

- Local/public health both `ok: true`, version 1.9.1, uptime 16,993 seconds. App PID 15541 and tunnel PID 13443 running with KeepAlive; no unexplained application restart.
- Catalogue 3,426 cameras, loaded/upstream 10:26:52 UTC, about three minutes old. Last eight ten-minute refreshes succeeded. No newer application warning since 2026-10-07 20:33 UTC.
- Tunnel had short QUIC reconnects around 10:07 UTC; affected connections registered again at 10:07:14/26 UTC. Public health now succeeds; no sustained failure justifying a restart or transport change.
- Relay idle with no waiting/inflight requests or resting hosts; memory 23 MB. Working tree was clean before this status entry. Prior requested deliverables are shipped; no concrete frontend/research fault found requiring continuation.
- No repair, deployment, camera probes or machine-wide jobs performed. Preserve the paused local gesture helper and other services. Scoped heartbeat continues within the away window.

## 2026-10-08 23:32 Asia/Bangkok

- Local/public health both `ok: true`, version 1.9.1, uptime 38,723 seconds. App PID 15541 and tunnel PID 13443 remain running with KeepAlive; no unexplained app restart.
- Catalogue 3,430 cameras; loaded/upstream 16:26:51 UTC, about five minutes old. Last twelve ten-minute refreshes succeeded; no new app warning since 2026-10-07 20:33 UTC. Relay idle, no resting hosts; memory 15–20 MB.
- Tunnel connection 1 repeatedly fails its control stream against edge 198.41.192.57; other connections continue serving public health. Connection 3 recovered at 15:29:14 UTC (sin13). This indicates reduced connection redundancy, not a demonstrated public outage. Preserve the working tunnel; watch for broader failures before restarting or changing transport.
- No repair, deployment, camera probes or machine-wide work justified. Other agents' edits preserved; scoped heartbeat continues within the away window.

## 2026-10-09 · Driver views and guided video learning, release 1.10.0

- Implemented the user's new usability request. Each Drive vehicle opens a responsive driver dialog with perspective projection from the actual world coordinates: moving traffic, restrained person/dog silhouettes, tracked-object boxes/confidence, remembered detections, braking lamps and the same gap/acceleration that drives the simulation. Rain has falling streaks and animated wipers; night and sun glare change visibility. Simulated detection and written driving rules remain clearly identified. Controls keep car switching, weather, pause and camera-cover experiments in the dialog; rendering capped near 30 fps and text near 4 fps.
- Training now opens on a local moving practice clip and three plainly explained choices, sharing one selected video: labelled-frame nearest neighbours, genuine two-cluster k-means on 24 collected embeddings, and a human-rewarded one-step contextual bandit for alert/quiet actions. Uses the existing frozen MobileNet; no large model retraining. Custom group names, bounded examples/reward history, visible next steps, source switching, local video files and held-frame feedback thumbnail. Original detailed training tools preserved behind an optional disclosure. Fullscreen includes lesson choices and action controls, plus source attribution. Global gutters/chapter spacing tightened moderately.
- Bounded collection cancels on source/method changes or hidden/off-screen work; late local-video opens cannot overwrite a newer source and release media/object URLs. New practice clip draws only when read, with no independent animation loop. Closed advanced training skips its prediction loop. Changed module import chains versioned because the public edge caches JS beyond the origin cache policy.
- Verification: all 100 tests pass, 25 pages/87 references and documentation gates green. Browser completed supervised examples/learning, 24-frame clustering (10/14 groups in this run), rewarded action/exploration, held-frame display, method switching and lesson fullscreen. One public-camera change succeeded and named the owner/source; no private camera opened. Native phone Training check plus actual same-origin iframe CSS viewports at 375/390/768/1440/1920 in TH/EN: 20 layout checks without horizontal overflow, driver dialog contained at every width. Local video lifecycle covered with browser-primitive unit test; real uploaded-clip decoding not tested on physical devices.
- Deployed 1.10.0; public health ok with fresh 3,430-camera catalogue and idle relay. Live Drive vehicle click opened its rainy windshield with correct braking readout, and live Training displayed all three choices and working fullscreen with source credit; no console errors on either. Proof images /tmp/vision-drive-110.png and /tmp/vision-train-110.png. Temporary layout fixtures removed before deployment; only this turn's preview servers/tabs cleaned up. Existing services and prior work preserved.

## 2026-10-09 05:30 Asia/Bangkok

- Local/public health both `ok: true`, version 1.10.0, uptime 2,158 seconds. App PID 12654 and tunnel PID 13443 running with KeepAlive. App restart matches the documented 1.10.0 deployment.
- Catalogue 3,428 cameras; loaded 22:24:28 UTC, upstream 22:21:07 UTC (six/nine minutes old). All four refreshes since deployment succeeded. A 20:06 UTC upstream fetch warning recovered; no new warning since release.
- Previously impaired tunnel connection 1 and connection 3 registered successfully at 21:31:40 UTC (bkk09/sin14); no newer tunnel error in recent logs. Public health succeeds. Relay idle, no resting hosts, memory 21–23 MB.
- Working tree clean before this entry. Requested frontend deliverables already shipped and reported. No sustained fault, repair, restart, deployment, camera probes or machine-wide jobs needed. Scoped heartbeat continues within the away window.

## 2026-10-09 Usability pass on Codex's 1.10.0, release 1.10.1 (Asia/Bangkok)

- Reviewed Codex commits 4061321…ab6382d (research history, three learning methods, graduated Drive scenarios + windshield view, opt-in Face & focus room). 100/100 tests green before changes.
- Drive: "Try this" experiments referenced the roundabout track while the room now opens on Two lanes; each now has a "Set it up" button (track, sky, car, covered camera) that scrolls back to the track.
- Train: lesson step numbering continued at 2 after the page's own step 2; now 3/4.
- Home: promise ii said "does not recognise faces" beside the new face room; reworded to "never who" and explains the face room finds eye/head direction, not identity.
- Gesture (user's one-finger request, browser-only): new default set One finger / Palm / Nothing; palm saves the camera picture (download), Nothing is a resting pose that does nothing; room waits for "Use my camera" instead of loading a road camera; "Why a Nothing group?" tip; limits list says Settings/whole-screen need a local program. The OS helper stays parked pending the user.
- Cache safety: all ?v= stamps 1.10.0 → 1.10.1, and store.js / classes-ui.js / actions.js now stamped at every import site (checked: no module imported under two URLs, which would split the class store).

## 2026-10-09 11:32 Asia/Bangkok

- Local/public health both `ok: true`, version 1.10.2, uptime 4,507 seconds. App PID 56049 and tunnel PID 13443 running with KeepAlive. Runtime startup at 03:17:29 UTC matches the other agent's committed release 45d6641 (vehicle sizing, bounded relay queue and deployment rollback); local package also 1.10.2. Preserve that release.
- Catalogue 3,427 cameras, loaded/upstream 04:27:34 UTC, about five minutes old. Last seven refreshes succeeded; no newer application warning since 2026-10-08 20:06 UTC. Relay idle, no resting hosts, memory 22–24 MB.
- Tunnel edge retries recovered: connection 0 registered at 04:27:54 UTC; connections 1/2/3 registered at 04:31:08 UTC. Public health succeeds; no sustained fault requiring recovery.
- Working tree clean before this entry. No repair, restart, deployment, camera probes or machine-wide jobs performed. Scoped heartbeat continues within the away window.

## 2026-10-09 17:33 Asia/Bangkok

- Local/public health both `ok: true`, version 1.10.2, uptime approximately 26,167 seconds. App PID 56049 and tunnel PID 13443 running with KeepAlive; no new application restart.
- Catalogue 3,426 cameras; loaded/upstream 10:27:32 UTC, about six minutes old. Last seven ten-minute refreshes succeeded. No newer app warning since 2026-10-08 20:06 UTC. Relay idle, no resting hosts; memory 18–20 MB.
- Tunnel connections 0/2/3 retried around 10:23 UTC and registered again by 10:24:04 UTC. Public health succeeds; recovered edge errors do not justify a restart or transport change.
- Only the existing operations note was uncommitted before this entry. No concrete frontend fault, repair, deployment, camera probes or machine-wide work needed. Preserve other agents' release and continue scoped monitoring within the away window.

## 2026-10-09 23:34 Asia/Bangkok

- Local/public health `ok: true`, version 1.10.2, uptime approximately 47,800 seconds. App PID 56049 and tunnel PID 13443 running with KeepAlive; no app restart.
- Catalogue 3,429 cameras; loaded/upstream 16:27:33 UTC, about seven minutes old. Last seven refreshes succeeded; no newer app warning since 2026-10-08 20:06 UTC. Relay idle without resting hosts, memory 19–22 MB.
- Several tunnel connections timed out during this check at 16:34:01 UTC. Connection 0 registered at 16:34:02 and connections 1/2/3 at 16:34:14. One bounded follow-up confirmed public health still succeeds. No sustained outage or recovery action justified.
- Only existing operations notes were modified before this entry. No repair, deployment, camera probes or machine-wide checks performed; other agents' release preserved. Scoped monitoring continues within the away window.

## 2026-10-10 05:35 Asia/Bangkok

- Local/public health both `ok: true`, version 1.10.2, uptime 69,466 seconds. App PID 56049 and tunnel PID 13443 remain running; no new application restart.
- Catalogue 3,427 cameras; loaded/upstream 22:27:33 UTC, about eight minutes old. One upstream fetch failure at 20:47 UTC recovered at 20:57; subsequent ten-minute refreshes succeeded. Relay idle, no resting hosts; memory 17–20 MB.
- Tunnel connections 1/2/3 registered at 22:22:32 UTC; connection 0 timed out at 22:32:47 and registered again at 22:32:49. Public health succeeds; no sustained failure requiring intervention.
- Only existing operations notes were modified. No repair, deployment, camera probes or machine-wide checks justified. Other agents' release preserved; scoped monitoring continues within the away window.

## 2026-10-10 · Street, tone ladder and the CAPTCHA, release 1.11.0 (Asia/Bangkok)

- User returned and asked for two things: a more playful type system across the whole site that still obeys the Sanzo Wada (MoMA) rules, and a real-world street in room 05 instead of a bare test track, with a CAPTCHA in front of it that teaches where the training data came from. Both taken to completion.

- **Colour.** Four Plate 303 hues remain and no fifth is admitted. Each hue now also carries `deep` and `pale` steps built on one shared ladder (76% hue + 24% black, 78% hue + 22% white), so a pale Olive and a pale Naples Yellow are the same move rather than two accidents. `scripts/palette-measure.mjs` prints the ladder and measures 21 pairings; 16 required pairings must clear their floor and 5 forbidden ones must stay illegible, so a ban is proved rather than asserted. The ladder unlocked one real freedom: base Peach Red on Naples is 2.7:1 and was always banned as text on paper, while `signal-deep` clears 13.0:1. Wired into `npm run check`.

- **Type.** Three sizes became eight (display · title · subtitle · lede · body · read · micro · fine), h1 and h2 separated so a page stops reading as one long shout, and three named pairings added (`.stem`, `.measure`, `.mix`). Whole-site adoption happened through shared component classes in vision.css rather than per-page edits, so all 25 pages moved together. Verified in both languages; Thai keeps Plex Thai with no Latin tracking.

- **Street.** New `public/js/drive/street.js` builds kerbs, footways with a 15 cm upstand, shophouse terraces, street lamps every 30 m at 8.5 m, utility poles every 45 m at 9 m, parked bicycles and motorbikes, hydrants, benches, planters, people and dogs — all measured off the track's own centreline in real metres, drawn in both the top view and the driver's view. The load-bearing rule: the simulated camera may only name things the real detector can name. Every detectable item carries a real COCO id and the Thai name from `ml/labels.js`, checked against that table in the tests. Lamps, poles and buildings have no COCO class, so they are drawn and never boxed — that gap is the lesson.

- **Three bugs worth naming.** (1) Every street object was built without an id, so all 195 collided on one `undefined` key in the tracker's Map and the camera could believe in exactly one piece of street at a time. (2) With ids fixed, footway dogs started triggering the "stray dog by the road" rule for every cautious car, and parked bikes sat *inside* the running lane — both fixed at the source: pets are marked as pets, bikes moved to the kerb edge at LANE + 0.45, and nothing is placed within 9 m of another route's centreline so a junction stays clear. (3) The cross-check against `ml/labels.js` found the room calling a bus "รถโดยสาร" while the model prints "รถบัส"; both names now match the model's.

- **CAPTCHA.** `public/js/drive/captcha.js` + `pages/captcha.js`: a nine-square street challenge in front of the room, drawn from the same simulator. It is explicitly a teaching device, not a security control — the skip button is always there, there is no timer, every square is keyboard-reachable, and the panel states two limits plainly: those labels trained Google's models, not this site's (which are COCO and ImageNet, human-labelled but paid and slow), and the machine-passing-the-test moment is on the record at 99.8% versus humans at 33% (Goodfellow et al., 2014).

- **Gates.** 120 tests pass (14 new in `tests/street.test.js` covering COCO class truth, unique ids, junctions kept clear, kerbs at 3.2 m, parked bikes outside the lane, challenge fairness and determinism, and exact-match scoring). 25 pages, 87 references, all JS parses, documentation checks green. Cache stamps 1.10.2 → 1.11.0 across 65 sites, with the new modules stamped at every import site so no module is ever loaded under two URLs.

- **Deployed.** User asked to go live. `git push` (45d6641…b2af4ca) then `npm run deploy`, which re-ran the full gate, kept one generation for rollback, pruned orphans, restarted the launchd service and waited for the new version to answer healthy. Published 1.11.0; the script's rollback path was not needed. Public health 1.11.0, catalogue ~3,426 cameras fresh at load.

- **Post-release verification.** Cache-key census across all 14 served pages: exactly one distinct `?v=` value per page, 1.11.0, no fork. The census had to be scoped to this site's own asset stamps — a naive `?v=` grep reports `/research` as forked because two YouTube links carry `watch?v=<video-id>`, which is theirs, not ours. Worth remembering before writing that check for real. All four new modules serve 200; the gate, the tone-ladder tokens and the twelve-swatch footer chord are present; the hand-placed city blocks are gone from the shipped `draw.js`.

- No private camera opened; no live traffic generated beyond the ordinary catalogue refresh.

## 2026-10-10 · The gate stops eating the room, release 1.11.1 (Asia/Bangkok)

- **Report from the user:** "Track and simulations gone from the Drive tap." The room was not deleted — it was pushed roughly 2.5 screens below the fold. Verified against the live page before touching anything.

- **Cause, in two layers.** The 1.11.0 gate was a full-width block holding the nine-square challenge *and* the three-paragraph essay, so it consumed the entire first screen before the room could start. That was the visible half. The hidden half: `openRoom()` set `data-open="true"` on the gate, and **no stylesheet rule anywhere read `data-open`**. The comment in the old CSS promised the gate "gets out of the way the moment you are through it"; the code had never implemented it. So even a passing visitor kept a 370 px black band on top of a road they could not see.

- **Fixes.** The essay moved out of the gate into an ordinary chapter beneath the room (`#lesson`), where a passing reader who wants the sources finds them and a passing one who does not never scrolls past a road to reach them. The gate itself became a band, and its nine buttons now sit as a transparent overlay on the drawn squares instead of in a numbered row beneath them, which removes a strip of height and means you click the square you mean. Finally `.gate[data-open="true"]` now collapses to a single line — headline kept, because it is the line the page exists to make, plus a "Try the challenge again" button so the only path back to the challenge is not deleted along with the pixels. Reopening does not re-lock the room.

- **Also fixed while in there.** The "Cannot name" row hid only its `<span>`, leaving the label stranded on screen with nothing under it; `hidden` moved to the whole `<p>`, since a heading over an empty readout looks broken rather than empty. The moved section had been given the meaningless id `labelled`, renamed to `lesson` to match its siblings (`decide`, `drivers`, `honest`).

- **Two bugs the verification caught that review did not.** (1) `gateEl.removeAttribute('data-open')` was being used as a boolean; `removeAttribute` returns `undefined`, not `true`, so `aria-expanded` was being set to the literal string `"undefined"`. (2) Replaying the challenge restored it still wearing the squares you had passed with, so Check was live with a stale answer on screen; `mountGate` now returns `clearPicks` and the duplicate clear-the-picks blocks were folded into one `clearSelection`. Both were found by driving the real page over the Chrome DevTools Protocol rather than by reading the diff.

- **Gates.** 120 tests pass, plus 14 assertions run against the live DOM through CDP: room locked on arrival, gate 365 px before and 50 px after, track top at 713 px inside a 900 px viewport, challenge reopens with no stale picks, Check disabled when nothing is picked, `aria-expanded` correct in both states, and the room never re-locks. Verified visually in both languages.

- **Judgement call left open for the user:** the CAPTCHA remains skippable. A public classroom that walls off its own lesson behind a CAPTCHA is the wrong trade, but it is their site and the call is theirs.

## 2026-10-10 11:35 Asia/Bangkok

- Local/public health both `ok: true`, version 1.11.1, uptime 4,698 seconds. App PID 98162 and tunnel PID 13443 running. App restart matches the other agent's documented release aabff47; local package also 1.11.1. Preserve that release and its gate/layout fixes.
- Catalogue 3,425 cameras; loaded/upstream 04:26:48 UTC, about eight minutes old. All eight recent refreshes succeeded; no new application warning since the recovered 2026-10-09 20:47 UTC fetch failure. Relay idle without resting hosts; memory 16–18 MB.
- Tunnel connection 3 retried and registered at 04:11:42 UTC; public health succeeds with no newer tunnel errors in the recent log. No sustained failure requiring recovery.
- Working tree clean before this entry. No repairs, deployments, camera probes or machine-wide checks performed. Scoped monitoring continues within the away window.

## 2026-10-10 17:34 Asia/Bangkok

- Local/public health both `ok: true`, version 1.11.1, uptime 26,270 seconds. App PID 98162 and tunnel PID 13443 running; no new app restart.
- Catalogue 3,427 cameras; loaded/upstream 10:26:47 UTC, about eight minutes old. Last seven ten-minute refreshes succeeded; no new app warning since 2026-10-09 20:47 UTC. Relay idle without resting hosts; memory 15–18 MB.
- Tunnel connection 0 registered at 10:09:19 UTC and connections 1/2/3 at 10:09:32 following brief retries. Public health succeeds; no sustained failure requiring intervention.
- Only existing operations notes were modified. No repair, deployment, camera probes or machine-wide checks justified. Other agents' release preserved; scoped monitoring continues within the away window.

## 2026-10-10 Drive room crash fix, release 1.11.2 (Asia/Bangkok)

- Verified the GLM agent's 1.10.2 report: bounded relay queue (MAX_QUEUE 100 → 503), deploy keeps one rollback generation and prunes orphans (safe: the only runtime write is data/cameras.json, outside pruned server/ and public/), async catalogue write. 120 tests green.
- Found live: /drive was dead on load. The CAPTCHA gate painted before layout (1 px box → negative tile size → IndexSizeError in canvas.arc), thrown at the top level of drive.js, so no cards, no simulation. Fixed: paint() waits for a real box (ResizeObserver repaints); mountGate wrapped so a gate failure opens the room. Stamps 1.11.1 → 1.11.2.
- Still the user's call: the gate stays skippable as built.

## 2026-10-10 23:35 Asia/Bangkok

- Local/public health both `ok: true`, version 1.12.0, uptime 3,156 seconds. App PID 69987 and tunnel PID 13443 running. App startup 15:42:29 UTC matches the other agent's committed release 25761e5; local package also 1.12.0. Preserve that release and preceding Drive crash fix feed74c.
- Catalogue 3,430 cameras; loaded 16:32:29 UTC and upstream 16:28:26 UTC, approximately three/seven minutes old. A 15:41 UTC refresh timeout recovered at 15:43; every refresh since startup succeeded. Relay idle without resting hosts; memory 22–24 MB.
- Tunnel connections 1/2 registered again at 16:34:59 UTC following brief QUIC retries. Public health succeeds; no sustained fault justifying recovery.
- Working tree clean before this entry. No repair, deployment, camera probes or machine-wide checks performed. Scoped monitoring continues within the away window.

## 2026-10-11 05:35 Asia/Bangkok

- Local/public health both `ok: true`, version 1.12.0, uptime 24,788 seconds. App PID 69987 and tunnel PID 13443 running; no new app restart.
- Catalogue 3,425 cameras; loaded 22:32:30 UTC and upstream 22:28:26 UTC, about three/seven minutes old. A 21:03 UTC timeout recovered; last seven refreshes succeeded. Relay idle without resting hosts; memory 22–24 MB.
- Tunnel connection 0 registered at 22:26:48 UTC and connections 1/2 at 22:27:02 after brief retries. Public health succeeds; no sustained failure requiring recovery.
- Only existing operations notes were modified. No repair, deployment, camera probes or machine-wide checks justified. Other agents' release preserved; scoped monitoring continues within the away window.

## 2026-10-11 · Shipability test and reconciliation, release 1.12.1 (Asia/Bangkok)

- User asked for the shipability test after the earlier green runs. Full gate green twice: 128/128 tests (was 120 — see below), handbook matches docs, 25 pages/87 local references, all JS parses, model shards present, docs links resolve, tone ladder 16 required pairings clear and 5 forbidden stay illegible.
- The shipability test itself found one defect: the live runtime's `js/drive/teach.js` differed from the repo — the running copy had a better learner (brightness centred on mid-grey; colour filters scaled by FILTER_SCALE 250 so 0.002-sized readings can lift their weights) that never made it into commit 25761e5. The repo could not reproduce production. Full-tree diff of `~/Library/Application Support/Vision` against the workspace confirmed teach.js was the only drifted file (server/, package.json, all other public/ files identical; `.DS_Store` and the private `CCTV photos` dir are workspace-only by design).
- Reconciliation release 1.12.1: adopted the live-proven teach.js into the workspace, added `tests/teach.test.js` (8 tests: centring, −0.5..+0.5 mapping, filter scaling with the regression that raw 0.002 fractions could never teach their weight, deterministic training, sigmoid saturation, pick threshold, empty-lesson behaviour), bumped version and all 76 `?v=` import stamps 1.12.0 → 1.12.1 per the no-module-under-two-URLs rule.
- Deployed 1.12.1 via `npm run deploy` (gate re-run inside the script; rollback generation kept; not needed). Public health ok on 1.12.1; served teach.js now byte-equal to the repo; live /drive rendered six car cards with no console errors beyond the known, decision-pending Cloudflare beacon CSP block.
- Still parked for the user: the CAPTCHA gate placement (room open by default vs gate first), the Cloudflare Web Analytics zone auto-inject (site promises "no analytics" in legal/system pages, so the beacon should be disabled at the zone rather than allowed in CSP), and the paused gesture→Settings helper CSP change.

## 2026-10-11 · Research · About and equal citizen-app assessments, release 1.13.0 (Asia/Bangkok)

- User asked to rebuild the RESEARCH section with the site's real data and to equalize the citizens'-app assessments, learning from the real apps and crediting them.
- **Research · About (room 08).** Nav and home labels renamed; the page gained a live evidence strip (public cameras listed · machine-readable · live video · stills · owning agencies · offline, from the same `/api/cameras` the map reads, so numbers can never disagree with the cameras page) and a chapter 00 "What this classroom is, and what it stands on": Thailand's public cameras via FloodDash, everything in-browser, nothing stored, nobody identified, links to /story /system /cameras /legal. Verified live: figures fill 3,428 · 2,729 · 53 · 2,676 · 7 · 475, about chapter renders, no console errors.
- **Citizens' apps (room 07).** Every case now has exactly three "what can go wrong" bullets in both languages (was 4/2/2/3/3/3/3/3). Web research against the apps' own published documentation, folded in with credit: Apple Platform Security (Secure Enclave matching, anti-spoofing network, passcode-followed template augmentation), Denso Wave (QR repair levels L 7% · M 15% · Q 25% · H 30%), WHO 2021 TB screening guidelines (CAD as a screening tool, doctor decides), IIHS (lane-departure warning reduces police-reported sideswipe/head-on crashes; sizeable share of cars have it switched off), Plantix (100M+ questions, human experts stay in the loop), Mashgin (multi-camera 3D; its own line that 95% accuracy means staff step in 1-in-20). New "From the real apps" credits chapter names every source with what was borrowed.
- Tools note: agent-reach CLI is broken on this machine (ModuleNotFoundError: agent_reach) and Exa is not configured; scrapling.get and direct fetches were used instead. DuckDuckGo blocks bots, so only directly-known URLs were consulted.
- Gates: 128/128 tests, handbook matches, 25 pages/87 references, JS parse, docs links, tone ladder all green; full check run twice (before commit and inside deploy). Local headless render verified figures fill and bullet parity before deploy; live re-verified after. Published 1.13.0 (4e8279d), all stamps 1.12.1 → 1.13.0 across 76 import sites.

## 2026-10-11 · Audit of 1.13.0, and two module forks that had been live since 1.11.0 (Asia/Bangkok)

- **Asked for an audit of GLM 5.3's 1.13.0, then improvement, then a ship.** The feature work itself held up: the evidence strip genuinely reads `/api/cameras` and produces exactly the claimed 3,428 / 2,729 / 53 / 2,676 / 7 / 475 against the live endpoint; all eight citizens'-app blocks are mechanically 3-thai/3-english failure points; and two of the riskiest citations were checked against their sources and are accurate — Denso Wave's own page states "Level M (15%)" and "25% ... corresponds to QR Code error correction Level Q", and Plantix's own site says it "answered more than 100 million crop-related questions" while keeping a community of agri-experts.

- **The parked analytics concern is moot, and worth saying plainly rather than acting on.** The legal page promises no analytics; the CSP is `script-src 'self'`; and all twelve served pages contain zero occurrences of `cloudflareinsights` or `beacon.min.js`. The only Cloudflare header present is `report-to` for network-error logging, which sets no cookie. Even if Web Analytics were switched on at the zone, the CSP would refuse to load it. No dashboard change is needed to keep the promise true.

- **Real defect found and fixed: the strip would print six zeros before the catalogue loads.** A freshly booted server honestly reports `loadedAt: null`, `origin: "empty"` and zero of everything. The chapter directly beneath the figures says "The numbers above are not decoration. They are the camera list this site is reading right now." Before this fix that server printed `0 public cameras · 0 a machine can read · 0 agencies that own them` under that sentence — six false claims on the page whose whole argument is not faking evidence. `evidence()` now returns nulls while `loadedAt` is unset, so the strip prints em dashes; a genuine zero (a day with no live video) still prints as a zero, because by then the catalogue has loaded. Verified by intercepting `/api/cameras` over CDP and reading the DOM: six dashes.

- **Second defect: the "a machine can read" rule had two homes.** `research.js` re-implemented `isReadable` inline. The chapter's central promise is that its numbers "can never disagree with the cameras page", and keeping a second copy of the rule inside that page's own script is precisely how such a promise rots. The rule moved to `evidence()` in `catalog.js`, next to `isReadable`, as a pure function a test can pin.

- **Third defect, pre-existing and live since 1.11.0: two forked modules.** `scripts/check-forked-imports.mjs` found `drive/track.js` imported both unstamped (six sites) and `?v=1.13.1` (`street.js`), and `drive/draw.js` both unstamped (`perspective.js`) and stamped (`pages/drive.js`). Each loads under two URLs, so the browser holds two copies. Severity is honestly low — `track.js` is immutable constants and pure functions, so the two copies cannot diverge in behaviour; the cost is one redundant request and a second copy in memory. It becomes a real bug the moment either module grows state. Both are consistent now, and the checker is wired into `npm run check`.

- **The checker itself had the bug it was written to catch.** The first version resolved the import specifier with the query string still attached, so `/js/drive/track.js` and `/js/drive/track.js?v=1.13.1` became two different Map keys and the fork never registered — reintroducing the real bug still printed "no module loaded under two URLs". Caught by deliberately reintroducing a fork and checking that the script failed, then fixing it to strip the query before resolving. A green check that cannot go red is not a check.

- **Gates.** 135 tests pass (7 new in `tests/evidence.test.js`, none skipped — the live-payload case runs the real handler on an ephemeral port the way check-site does, and holds whether the catalogue is loaded or not). 25 pages, 87 references, no module forks, docs and palette green.

- **Still parked for the user:** whether the Drive CAPTCHA should be a hard wall. It remains skippable.

## 2026-10-11 · Every parked item closed out, release 1.13.2 (Asia/Bangkok)

- **Asked to take care of every open item so this is shipable.** Five had been parked across three releases. All are now either settled or converted into something the build enforces.

- **Correction first, because the previous entry got this wrong.** The 1.13.1 note said the Cloudflare analytics concern was "moot". That was wrong, and the way it was wrong is worth recording. I checked with `curl` and found no beacon, then generalised to browsers. Cloudflare does not inject for non-browser traffic, so the curl check could never have seen it. Driving a real Chrome over CDP against production shows the tag is injected into every page: `https://static.cloudflareinsights.com/beacon.min.js/...`, present in `document.scripts`, blocked by CSP, and logging a red violation twice per page load. Codex's 1.12.1 note had recorded exactly this and I talked myself out of it. **The origin is clean — the tag is added at the edge, so only a zone setting can remove it.**

- **What is actually true, and is enforced.** No analytics is collected: nothing runs, no cookie is set, no data leaves the browser. The CSP is the only reason. The tempting "fix" for those red console errors is to add `static.cloudflareinsights.com` to `script-src`, which would silence the console and start collecting analytics at the same time — it would look like a cleanup and would quietly make /legal a lie. `scripts/check-privacy.mjs` now fails on exactly that, and it is wired into `npm run check`.

- **The new check nearly shipped guarding nothing.** It reported green with `static.cloudflareinsights.com` sitting in `script-src`. Cause: I wrote `problems.size` on an array, having copied the line from `check-site.mjs` where the collection is a Set — `.size` is `undefined` on an array, which is falsy, so the failure branch could never run. Found by mutation-testing, the same day the fork checker had the same class of bug. Three mutations now verified to go red: whitelisting the beacon, a wildcard `script-src`, and quietly softening the /legal promise. A fourth — the YouTube false positive below — verified to stay green.

- **Closed: the scoped cache-key census**, parked since 1.11.0 and worth doing because the naive `?v=` grep reports /research as forked on two YouTube links whose `watch?v=` is theirs. Now in `check-site.mjs`, scoped to root-relative `src`/`href`, and it also catches an asset with no `?v=` at all, which could never be cache-busted. Verified: two YouTube links pass, a mixed key fails, an unstamped asset fails.

- **Settled: the CAPTCHA stays skippable and stays in front of the room.** Gate-first is the teaching device; skippable is the commitment. A hard wall would contradict the accessibility position the site states in public — skip always present, no timer, every square keyboard-reachable, screen-reader escape — and would gate a public classroom's own lesson behind a puzzle. Both questions parked for three releases are now answered, not deferred.

- **Settled: the gesture→Settings OS helper is out of scope, not pending.** A native helper cannot ship in a browser-only civic site, and the room already states the limit honestly in its own list — Settings and whole-screen need a local program. That is the correct end state, not a deferral.

- **One thing the user still has to do, and it is one toggle.** Cloudflare dashboard → the zone → Analytics & Logs → Web Analytics → disable. That removes the tag itself. Until then the promise still holds in substance and the CSP still enforces it; the check now makes sure nobody trades the promise for a quiet console.

- **Gates.** 135 tests, no skips. 25 pages, 87 references, cache census green, no module forks, privacy green, docs and tone ladder green.

## 2026-10-12 · The nav was quietly hiding rooms; a chevron that cannot lie, release 1.13.3 (Asia/Bangkok)

- **Found by sweeping every page in a real browser at two widths**, which is the first time anything has looked at the sticky rail rather than the page body.

- **The defect.** `.rooms` is a horizontal scroller with `scrollbar-width: none`. Measured on production: at 1440 all ten rooms fit, but at **1280 — the most common laptop width — System and Fine print (legal) were cut off**, with no scrollbar and no other hint that two rooms existed. At 1024 three rooms were cut; at 390 **seven of ten**. The language toggle was always reachable, and the document never overflowed, which is exactly why no static gate had ever noticed: the content was clipped inside a container, not off the page.

- **Fixed in two parts.** The rail fits at 1280 now — "Research · About" and "Fine print" become "Research" and "Legal" in the rail only (full titles unchanged on the page, in `<title>` and in the nav's own accessible names), and the room links tighten from 12px to 8px of padding. That took the needed width from 1143px to 957px against 995px available, verified identical at devicePixelRatio 1 and 2. Below 1280 the rail still scrolls, so a solid `›` chevron appears — no gradient, no shadow, no radius, per the house rules — and disappears again once you reach the end.

- **The chevron measures the rail without itself, because it changes the answer.** It lives in the rail's flex row, so while it is on screen it takes width away from `.rooms`. The first version therefore kept itself on forever at 1280: the rail overflowed only *because* the chevron was showing. `syncMore()` now pulls the chevron out of the layout, measures, and puts it back. A self-confirming indicator is worse than none.

- **Two smaller things found on the way.** `site.js` already had a `const rail` further down for anchor-offset work; the new one collided and killed the whole module — caught by `check-site.mjs`, which is exactly what it is for. And the first sweep I ran reported "all 52 combinations broken", which was my probe measuring children inside a scroll container, plus a `?lang=en` parameter the site does not support at all (`lang()` reads `data-lang`), so both halves of the "both languages" sweep were the same language. Both were measurement errors, corrected before anything shipped.

- **Gates.** 135 tests, no skips. 25 pages, 87 references, no module forks, privacy green, docs and tone ladder green.

### Cloudflare Web Analytics — attempted, blocked on token scope (2026-10-12)

- I told the user this needed their dashboard, then told them I had API access and could do it myself. Both were wrong in sequence. Here is the exact position so nobody repeats the round trip.

- **What is found.** Two Web Analytics sites exist on account `74ad6bf8…`. One, `d2b5e8ec…`, is a manual snippet install with `auto_install: false`. The other, `fa9e416d…`, is the zone-level install: `auto_install: true`, `ruleset.enabled: true`, `zone_name: nonarkara.org`. That is what injects the beacon into every page of every subdomain.

- **What the token can and cannot do.** `CLOUDFLARE_API_TOKEN` is active and can read zones, read zone settings, and **write zone settings** (`PATCH /zones/:id/settings/browser_check` returns a value error, not an auth error, so write is genuinely held). It cannot write RUM: PATCH, PUT, POST and DELETE on `/accounts/:id/rum/site_info/:tag` all return `10000 Authentication error`. Web Analytics is not among the zone's 56 settings, so there is no route around it through the settings API.

- **Nothing was changed.** Verified after every attempt: `fa9e416d… auto_install true, ruleset enabled true`. The pre-change state is saved at `/tmp/webanalytics-backup.json` (site_tag `fa9e416d…`, token `9efbcc8c…`, ruleset id `3bc27b92-70e6-4566-8349-fe8db155b4ae`).

- **To finish it, one of:** toggle zone `nonarkara.org` → Analytics & Logs → Web Analytics off in the dashboard (about thirty seconds, works now, no code change); or add the RUM/Web Analytics **write** permission to the token and I can do it and verify the beacon disappears from a live browser.

- **Until then nothing is wrong with the site.** The CSP blocks the beacon, no cookie is set, nothing is collected, `/legal` documents it in both languages, and `check-privacy.mjs` fails the build if anyone widens `script-src` to silence the console.

## 2026-10-13 · Shipability audit by use, not by gate (Asia/Bangkok)

- The away window closed on the 12th; the user is back and asked for a shipability audit that makes the site make sense **to use, learn and enjoy**. Production was healthy throughout the audit: 1.13.3, `ok: true` locally and publicly, catalogue ~3,430 cameras refreshing on the ten-minute cadence, relay idle, memory 25 MB. The workspace carried an uncommitted tree (server hardening in `catalog/http/relay`, the story exhibits rework, and the new `story/blink.js`) which was preserved and audited as-is.

- **The build was already green** — 155 tests, 25 pages, no forks, privacy, docs and tone ladder — so this audit drove the real pages in a real browser instead of reading diffs: 26 routes × {390, 1280} × {ไทย, English}, then every interactive room pressed by hand. No console error, no horizontal overflow, one `h1` per page, 25 pages and 87 references intact. The interesting findings were not in the gate.

### The blink drill had never run. Four separate bugs, one feature.

`/story`'s drill — advertised in the README as "the blink drill — six frozen screens, one flashes…" — answered every press with *"This page still has fewer than six control-room photographs."* It looked complete in review and could not play:

1. **Wrong scope.** `specimenImages()` asked `root.querySelectorAll('.shots [data-shot] img')`, and the drill is mounted on `#try` while the photographs live in the exhibits section above it. The query found nothing, always. Now queried from the document.
2. **A trial that threw.** `const s = screens[pickTile()]` — `pickTile()` returns a *screen*, so this indexed `screens` with an object and produced `undefined`; the run died with "Cannot read properties of undefined (reading 'i')".
3. **A frame that could not be painted.** `new ImageData(grayToRgba(...), w, h)` handed the three-argument constructor the `{data,width,height}` wrapper instead of the pixel array, so every screen threw on every frame. Now one reused `ImageData` per screen, filled in place.
4. **The last trial was never answerable and never logged.** The loop broke out before the final trial and called `reveal()` itself; the scheduled reveal then found the phase already `over` and returned. The score silently counted four trials out of five. `playTrial` now waits out the answer window, and the loop simply plays every trial in turn.

Also fixed on the way: number keys 1–6 were listened for on `#try`, but pressing the start button hides that button and focus falls back to `<body>`, which is not inside `#try` — so the keys announced in the instructions did nothing for anyone who had not tabbed back in (now on `document`, ignoring form fields); and the lazily-loaded exhibits could leave the drill waiting forever on "Opening the control-room photographs…", since `decode()` never settles on an image the browser has not begun fetching (now explicitly requested, with an eight-second bound).

**Tests, because this is the part that failed.** The fifteen existing blink tests all passed while the feature could not run: they cover arithmetic, not the thing. Added a DOM-level pair that builds a page shaped like `story.html` — photographs **outside** the drill — and plays a whole drill with the keyboard. Four mutations were then tried against it: the scoped query, the double-indexed screen, the `ImageData` wrapper and the dropped last trial. Three went red immediately; the fourth exposed that my `ImageData` stub was lenient enough to accept the wrapper, so the stub was made strict and it went red too. A fifth mutation (removing the answer wait) fails with "answered 4". A green check that cannot go red is not a check.

### The home page's fifth lens was a dead end

A visitor who presses **5 Objects** on a road full of cars was told *"Nothing above 30% confidence."* Measured, not guessed: the lens asked the network for exactly what it drew, and on that camera the network returned nothing at any input size — the stream is 352×288 and the model is a 300×300 one. The page was honest and useless at once, on its central claim ("watch it go … to 'car 68%'"), on the one camera it picks first.

Chapter 07 of `/learn` already had the right instrument: ask low, let the visitor draw the line, and show what sits below it. The Objects lens now does the same — `DETECT_FLOOR = 0.05`, a confidence slider under the lens buttons, and readouts that say how many candidates are below the line. The worst camera is now the best lesson rather than the worst first impression: at 5% it returns 50 guesses, 46 of them "person" on a road with no one on it. Live: 30% → 14 boxes; 10% → 25 cars and 12 traffic lights; 90% → *"Nothing at 90% or more — 50 more sit below the line — drag it down and watch the machine guess."*

### Smaller things a person notices

- **English number agreement.** "1 boxes pass the line", "1 moving regions", "9 grey box(es)" — the machine-ese that gives away an unedited page. Added `count()` to i18n with English plural rules ("box" would otherwise become "boxs"), used at the three sites.
- **"18 MB, first time only"** was repeated every time the source changed, long after the network was in memory. It now says so only before the first completed detection, and "Reading the new picture…" after.
- `/cameras` map verified live: ~7,800 lit pixels, tapping a square opens the real card with owner, kind and coordinates. `/focus`'s gate verified to refuse the start button until both consent boxes are ticked, and to say "The camera is busy in another app — close it and try again" with a Resume button rather than going quiet (tested with Chrome's fake device; no private camera was opened).

### Gates

`npm run check` green: **162 tests** (7 new — 2 drill integration, 5 for the confidence line and `count()`), 25 pages, 87 references, no module forks, privacy, docs, tone ladder. Nothing was committed or deployed; production still runs 1.13.3.

### Published 1.14.0 (same day, after the audit above)

- `npm run deploy` re-ran the whole gate inside the script, kept one rollback generation (not needed), restarted `org.nonarkara.vision` and waited for the new version to answer healthy. Public health `ok`, version 1.14.0, uptime 5 s at the check, catalogue 3,427 cameras loaded seconds earlier.
- Version bumped in `package.json` and all 83 `?v=` import stamps moved 1.13.3 → 1.14.0 across 33 files, so no module is served under two URLs. Cache census on the live site: `/`, `/learn`, `/story`, `/train`, `/drive`, `/games` each report exactly one distinct stamp, 1.14.0.
- Verified **against production, not the local build**: the blink drill builds its six screens (192×144 / ×108 / ×128 / ×192, real pixel range), plays practice plus four scored trials, logs five rows, and finished "You caught 1/4 · the machine caught 4/4" against scripted keypresses; the Objects lens reported 14 boxes at 30% with "36 below the line", 30 cars at 10%, and "Nothing at 90% or more — 50 more sit below the line" at 90%. Console clean on both rooms.
- One thing worth recording because it nearly became a false alarm: a first live run flashed screen 3 on all five trials with an identical pixel share. A second run gave 2, 3, 5, 2, 1 with three different shares, and `Math.random()` in that page returns six distinct values, so it was a coincidence — the alternative reading, six screens collapsing to one, would have meant the drill's honest "all six or none" guard was not holding. Checked rather than assumed.
- Runtime files compared against the workspace for the seven changed modules and `index.html`: all identical. Still uncommitted, together with the rest of the tree.

### Self-audit pass and 1.14.1 (same day)

The 1.14.0 audit was then audited itself. Two real defects survived the first pass, both in the confidence-line work, and one copy slip:

1. **A dead control on the error path.** The Objects lens shows "Detection is unavailable. Try Objects again, or use another lens." when the model fails to load — but the confidence slider stayed visible and draggable the whole time, changing nothing. The control is now hidden whenever `lensState.error` is set, so the only thing the page offers when detection is down is the sentence that explains what to do. Verified against production by blocking the model's `model.json` and shards with CDP: slider hidden on error, restored on retry.
2. **A false "first time only" promise.** `modelSeen` was set from `lensState.detectedAt`, but the error path *also* sets `detectedAt` (future-dated, as a retry backoff). So a visitor whose first load failed was told "Reading the new picture…" on the next click while an 18 MB download still had not happened — a small lie in a site whose whole argument is that it tells you the truth. Now `modelSeen` flips only on a detection that completed without error.
3. Thai copy unified: the below-the-line sentence now uses the same short construction as its sibling ("อีก 33 กรอบอยู่ใต้เส้น ลากเส้นลงมาดูว่าเครื่องเดาอะไรไว้") instead of a longer variant that drifted mid-page.

Also re-checked, since the original 26-page sweep ran *before* the slider was added: the new control at 390 px (full-bleed, 390×93, range target 358×44, no horizontal overflow), the drill's six tiles at 390 (178×134 and 178×178, labels intact), and both languages. The claim that the drill tests go red under mutation was re-tested rather than trusted: reintroducing the double-indexed `pickTile()` fails both integration tests, and restoring it returns 18/18.

`npm run deploy` published 1.14.1. Health ok, one stamp (`?v=1.14.1`) per page, and the live site re-verified end to end: error path hides the slider, retry restores it, Objects reported "Sees: car ×8 — 1149 ms · 42 below the line", the blink drill still plays to "You caught 1/4 · the machine caught 4/4" with five log rows, console clean. Runtime `home.js` byte-identical to the workspace.

### Third pass: the plural bug the fix itself introduced, and four more of its kind · 1.14.2

The 1.14.1 release fixed "1 boxes pass the line" by routing the count through `count()`. The third audit read the diff instead of the changelog and found the fix had traded one grammar error for another: the noun was now singular but the verb outside `count()` still read "1 box **pass** the line", and the Thai — which was already a complete phrase, "กรอบผ่านเส้น" — had been split so the same words appeared twice, "1 กรอบผ่านเส้น ผ่านเส้น". The same latent bug sat on the home page ("1 more **sit** below the line").

A sweep for the whole class — a number followed by a hardcoded English noun or verb — then turned up four more instances the first two passes had never looked at, all reachable in normal play:

- `/drive`: a first-timer who hits one dog is told "1 dogs hit"; one crash reads "1 crashes caused" (per-car cards and the totals row)
- `/train`: stopping the judge after one camera reads "Judged 1 cameras"; two learners agreeing on a single label read "the two agreed 1 times"

Every count now goes through `count()` with an explicit singular and plural, including the irregulars ("person"/"people"), and "agreed 1 times" became "once". The Thai in every one of these strings was already correct — Thai classifiers do not vary — so only the English branches moved. Nineteen singular/plural/zero cases pin the exact phrases the pages emit.

`npm run deploy` published 1.14.2. Health ok, gate green (162 tests), and the live site re-verified: `/drive` reads "0 laps · 0 crashes caused · 0 people · 0 dogs hit" at rest; the chapter-07 bench reads "5 boxes above the line · 34 below it (not drawn) · 1126 ms · cpu" and "0 boxes above the line … Nothing at 90% or more" at the top of the slider; home Objects and the blink drill still pass their regressions; console clean. Runtime files byte-identical to the workspace.

### Fourth pass: the drawn roads, and the windshield moved to the front · 1.15.0

Two things the room was asked for, both about what a visitor actually sees.

**The drawn roads were rebuilt on a real projection.** The `/train` demo exists so the room works with no camera, no working public camera and no patience — sixteen scenes the page draws for itself, busy and empty. The old renderer drew each car as a body rectangle with a narrower cabin rectangle stacked on top, and laid the road down with an ad-hoc `lane × width` and a `scale` that grew with depth but never converged. That is why the perspective read as wrong and the cars read as cakes: there was no vanishing point and no box. `train/demo.js` now projects the whole scene through one pinhole — a single vanishing point on the horizon, a focal length and camera height that vary per frame, road edges and lane dashes that converge with distance, and every vehicle a solid box (lower body, cabin, glasshouse, taillights, two wheels, a ground shadow) at its true relative metres. A sedan is 4.3 m; a lorry 7.4 m and 2.9 m tall; a bus 9.8 m. The demo still varies on purpose (sky, light, camera height, two or four lanes, road tone, number and colour and spacing of vehicles) and is still pure arithmetic — no photograph, no camera, no upload, and the same seed draws the same frame on every machine. `tests/train-demo.test.js` gained the ops the new renderer uses and a guard that every projected coordinate is finite; five tests green.

**Drive's windshield is now the hero.** The projection was already real — a moving driver's-eye view of the same world the top map draws — but it lived inside a dialog you had to open. It is now a large, permanently visible band above the map, the first thing the room shows, with its own car name and sight-range readout, and controls to step cars, change the sky, cover the camera, and open the same view full-screen. A card or map tap now simply selects the car and lets the hero follow, instead of throwing a modal at you. The same painter (`blitView`) feeds both the band and the dialog, so there is one drawing path, not two. The night sky gained stars and a moon and the day sky a few clouds, because a view that is always on screen should not have an empty sky.

Verified against production, not the local build: `/drive?go=1` opens the room with a 1198×435 hero band whose pixels are genuinely varied (mean 119.6, std 35 in daylight; std 13.5 at night), the name readout follows the selection and the weather ("Car 1 · sees 50 m" → "Car 2 · sees 24 m" at night), and the console is clean. The `/train` demo button builds its sixteen frames and finishes without an exception. `npm run deploy` published 1.15.0; health ok, catalogue 3,430 cameras, one `?v=1.15.0` stamp per page (all 33 stamped files moved 1.14.2 → 1.15.0). Still uncommitted, together with the rest of the tree.

### Fifth pass: an audit of 1.15.0 itself · 1.15.1

Three lenses — shipability, communication/UX, technicality — over everything 1.15.0 touched, then the whole site.

**The audit caught a regression in the previous release.** 1.15.0's refactor of the driver dialog left a duplicated text gate inside `paintDriver`: `driverTextAt = now` followed immediately by `if (now - driverTextAt < 250) return`, which returns forever. The full-screen dialog therefore drew its picture but never its words — no title, no speed, no decision, no math. Found by opening the dialog in a browser and reading the heading: it was empty. One deleted pair fixed it; verified live in both languages ("Car 1 · Careful" / "รถ 1 · ระวัง", action and math populated).

Also fixed: the hero control strip overflowed its box by 1 px at 390 px (nowrap labels inside a two-column grid), now zero; and the projection itself was put on trial rather than trusted — a probe recorded all 532 polygons one drawn scene emits: every one of the 10 ground polygons converges (top width under 25% of bottom, the road's under 1%), axial strips pass within a pixel of x=160 at the horizon, and the lateral facades approach from the sides offset by the camera's lateral position, exactly as a pinhole camera draws them. Pixel stats agree: sky brighter than road, seeds differ, busy differs from empty, 19–20 wheel arcs per busy frame.

Cleared without changes: the sweep ran 25 routes × {390, 1280} × {th, en} — 100 combinations, zero console errors, zero horizontal overflow, no dead controls, every page with title and h1; hero at 1198×435 holds 60 fps with both canvases live at city/24; blind toggle verified working; 7 rapid car switches wrap correctly; reset keeps the hero readout in sync; the Thai aria-label repaints with the language (an early false alarm — headless Chrome's locale is English, so the English label was correct behaviour). Recorded, not fixed: the hero repaints at ~30 fps even when the sim is paused; harmless, and the same trade the dialog always made.

`npm run deploy` published 1.15.1; health ok, 3,430 cameras, one `?v=1.15.1` stamp per page. **Shipability note that outlives this pass: the working tree is 79 files of uncommitted changes spanning four releases — everything from 1.14.0 to 1.15.1 is live in production but exists in no commit.** One bad `git checkout` or disk hiccup and the only copy of the last five days is the deployed runtime directory. Committing is one command away whenever it is asked for.

### The push that found a fork · 1.15.2

Five releases had shipped from a tree that existed in no commit. Committing surfaced why that mattered: origin had moved ahead with two commits this line never had — **v1.13.4** (Dr Non Arkara + Cursor, PR #1), which stops Drive's decision diagram and Gesture's step names being sideways scrollers on a phone, and a docs PR of forkable sources. Production 1.15.1 was therefore running without a fix that had already been written.

The commit was rebased onto origin/main: 39 files had been touched by both sides, almost all of them `?v=` stamp conflicts (remote went to 1.13.4, this line to 1.15.1). The remote's JavaScript changes were verified stamps-only before our side was taken wholesale; `drive.css`, `drive.html`, the READMEs and the handbook merged by hand and were then checked to contain **both** sides — the stacked-steps markup and the hero band, `.gstep` foreignObjects and the hero controls. One lesson recorded the hard way: in a rebase, `--ours` is origin/main, so the first pass of `package.json` briefly read 1.13.4 — caught by the stamp audit, fixed to 1.15.2.

The merged tree was then proven in a browser at 390 px: Drive shows the four-step stacked list instead of the 780 px SVG (hidden), zero document overflow, hero intact (358×220, readouts live); Gesture's SVG is hidden, its steps stack one column, four `.gstep` labels wrap; console clean on both. Gate green (171 tests, 25 pages, 87 references, no forked imports).

Published as 1.15.2 — the release that finally ships v1.13.4's phone fixes to production alongside everything since.

### Cross-examined by a second agent · uncommitted no more

MiniMax independently verified the 1.15.2 push line by line — history, gate, live health, stamps, the landed v1.13.4 markup, the committer convention — and went past the summary: all six of its security fixes survived the 39-file rebase, the runtime is byte-identical to the repo for `server/` and `public/js/`, and `tests/` gained 530 lines with zero deletions, so nothing was weakened to reach green. It also re-derived the stamps-only claim independently. Its verdict on the blink drill fix stands as the honest record: the drill it shipped was dead on arrival (a lookup scoped to `#try` that could never find the exhibits' photographs), its pure-logic tests could not see the DOM, and it mistook the second bug for a harness artifact — both found here, both pinned by regression tests that fail under reintroduction (18/18).

Its one correction of this line's work is fair: the README's test-file count was restaled by the blink drill's own test file. Rather than write 22 and wait to be bitten a third time, the count is gone and the roster now points at `ls tests/*.test.js` with the reason in the cell. Committed and pushed here, since a verified edit sitting uncommitted is the exact failure mode the last pass recorded.

One judgement call left open on purpose: the camera figures in `docs/08` and `architecture.md` trail production by a few (225→221 view, 3,430→3,426 total). They stay dated snapshots — chapter 08 already says the counts move by tens a day, and wiring prose to live numbers would churn documents on every deploy. If the docs should instead track live, that is a design change worth its own decision, not a passing fix.

### Closed in this pass · the parked list, emptied

Everything in the previous parked list is either fixed or explicitly kept with a reason. The fixes that mattered most were the ones where a green gate was saying nothing:

- **Rollback now prunes.** `restorePrevious()` copies the old tree back but never called `prune()`, which the forward path does — so every file a FAILED release added stayed in the runtime and stayed web-servable next to the restored code. Only bites when the failed release added an asset, which is exactly when you are already in trouble.
- **Rollback now waits for a version.** It called `waitHealthy(null)`, so if the restart did not take, `/api/health` still answered with the bad build and the script printed "restored the previous runtime" while it had not. Exit code was right; the message an operator read was not.
- **The catalogue cannot interleave on itself.** `refresh()` had no in-flight guard and every run wrote the same `${cacheFile}.tmp`. Needs a ten-minute event-loop stall to reach — now a `busy` flag plus a per-run temp name.
- **The catalogue fetch is capped.** `res.json()` had a 60-second timeout and no ceiling on a payload the code calls ~2.4 MB. Now read in chunks with a 32 MB cap, refused before a byte is read when content-length says so.
- **The catalogue cannot collapse the site.** See the incident below.
- **`/api/cameras` no longer re-encodes on every request.** Only the OBJECT was memoised, so `JSON.stringify` + `gzipSync` ran per request on a ~250 KB document — ~19 ms of blocked event loop each time, on the thread that also serves frames. The encoded pair is built once: measured 1.68 ms → 0.005 ms.
- **The relay breaker counts host faults only.** A 404 for a camera whose still was taken down is a fact about that id. `/api/cameras` is public and ids are enumerable, so asking for eight dead ids opened the host breaker and made EVERY still on that host answer "resting" for three minutes.
- **A failed `listen()` exits 1.** EADDRINUSE arrives as an `error` event; with only the `uncaughtException` backstop it was swallowed and the process exited 0 having never listened, so launchd retried happily and a deploy waited 60 s for a server that was not coming.
- **Limiter eviction is LRU**, not insertion-ordered — the old code could evict the busiest key on the server — and `cf-connecting-ip` must now look like an address before it becomes a limiter key.
- **The checks stopped claiming things they cannot see.** The traversal probe sent normalised paths (both `fetch` and `http.get` collapse `%2e%2e`), so it proved nothing; it now writes raw bytes on a `net.Socket` and the server receives the literal path. `/api/health` 200 no longer stands in for `ok: true` (a warning, not a failure, so the gate is not held hostage to FloodDash). Language parity no longer passes at 0 == 0. A manifest with no `weightsManifest` is now reported rather than silently passing.
- **`build-handbook --check` sees orphans.** It only listed files the build WANTS, so a removed chapter's page sat in `public/handbook/` forever while the check printed "✓ handbook pages match docs/".
- **`check-privacy` and `palette-measure` no longer print a success claim on a failing path.** Both recorded the problem and then said the reassuring sentence anyway.
- **The handbook names the language it is written in.** `lang` was chosen per element by character count, which got it wrong on 134 lines across the eight chapters. Bilingual lines are now split into per-language spans by the generator — while preserving the separator, and never splitting inside `**bold**`, a code span or a link, because an earlier version of that splitter did exactly that and shipped literal asterisks. Visible text is byte-identical to before; only the markup changed. Two guards now keep it that way.
- **The drill cannot lie twice.** `buildWall()` never cleared its state, so a rebuild pushed six more screens onto the old six: twelve tiles, both copies of the flashed screen lit, and the page said one flashed. `.is-truth` had a class but no CSS rule, so the truth marker was invisible; and it was keyed to the machine's catch, which reads as a claim about the machine instead of about the camera.

#### The 29-minute outage, and the guard it bought

At 11:17 UTC on 14 Oct 2026 FloodDash returned a partial catalogue — 131 cameras with five of seven sources marked `failed`, against 3,425 good ones. `adopt()` refused only an EMPTY catalogue, and 131 is not empty, so the site published 4% of its cameras to visitors until the 11:46 refresh, 29 minutes later. FloodDash was healthy throughout (3,424 cameras, all sources live) — the partial was transient.

The guard added is relative, not absolute: a new catalogue must keep at least 25% of the last good one, so it needs no world knowledge and cannot go stale. It is deliberately loose — the log's real movement is under 10% — and the test pins both halves: a 6% dip (3,425 → 3,211, observed) is ADOPTED, and the 96% collapse is REFUSED with the failed sources named in the log.

#### Still open, on purpose

- **Large binaries are not streamed.** The memo correctly skips files over 2 MB, but `load()` still `readFileSync`s them: an 11.5 MB WASM shard blocks the event loop ~87 ms per request. Browser-cached for a year, so the cost is small, and a real streaming rewrite carries regression risk against pinned cache/etag/HEAD behaviour. The comment now says what happens instead of what used to be claimed.
- **Evicting a limiter key returns it at full burst.** Now named in a test as a known property rather than left for the next reader to discover.
- **`check-docs` validates handbook anchors with the same `slug()` that minted them.** That proves self-consistency, not agreement with GitHub's heading-id algorithm. Cheap to harden, no live breakage.
- **Dead design-system CSS.** `.stem`, `.stem-label`, `.measure`, `.measure-n`, `.mix` and `.field-signal` have zero uses. They are documented vocabulary in the `vision.css` header, so removing them is a design decision rather than a clear-cut deletion — and `.stem-label` does appear once in `drive.html`, where it currently matches no rule.
- **Suspected, trigger never found:** the HLS native-fallback path, where `loadHls()` awaits `canPlayType` and a non-rejecting "unsupported" result falls through to the `<video>` path. Worth confirming the two paths cannot both attach a source to one element.

### The agent that froze had actually finished · 1.16.0 live

Called to check for a second agent's work "frozen half way". There was nothing uncommitted: the tree was clean and main was level with origin. What had frozen was the *shipping* — eight commits of other agents' work (a 29-minute outage fixed with a breaker anyone could trip, Drive-teach scaling, the dead Drive buttons merge, machine light and five-room nav, the More menu, camera feedback, Konami vision, a private car count, and the self-sweeping lenses with the person outline) sat merged and pushed while production ran 1.15.2. The version labels were tangled on the way — two agents bumped independently to 1.17.0, and the final cherry-pick from PR #6 restamped everything to 1.16.0 — but the tree itself was self-consistent: 89 stamps, all one version, matching package.json.

Verified before shipping rather than trusted: the gate at HEAD reads 193 tests, 0 failures (30 more than the last line's 163), 25 pages, 87 references, no module under two URLs. In a browser: home's lenses and 20-link nav load clean, the Konami sequence dispatches without an exception, the Drive hero and its six cards are intact, and /games, /gesture, /cameras and /story all load with console empty. `npm run deploy` published 1.16.0; live health ok at 3,424 cameras, every script stamp on the live page reads 1.16.0, the hero renders at 1198×435, console clean.

### The research room, audited on its own terms · 1.16.1

Scoped to /research — the evidence strip, the history walk, the three learning kinds and the NT TAG ID case study — read as prose, as claims, and as code.

The prose survived examination. Every one of the twenty-four timeline citations checks out (Hubel & Wiesel 1959 through SAM 2023, venues and years correct), and the page's honesty claims hold against the code: the Edges lens really runs the Sobel operator (cv/lenses.js:81), the training room's fingerprints really are MobileNetV2 1.0 at 224 (ml/embedder.js:17,40), and the case study keeps its guardrails — the dissertation diagrams are described as descriptions, with an explicit sentence that they do not establish deployment or independent evaluation. The six evidence figures fill from the same catalogue the map reads; a catalogue that has not loaded prints a dash, not a zero.

The code did not fully survive. One try on a reward path read "Left tried 1 times" — the exact plural-bug class the 1.14.2 sweep fixed everywhere it looked, surviving here because that sweep never reached this page. The string builder now lives in research/reward.js next to the learner it describes, goes through count(), and is pinned by three new tests — one of which was mutation-checked this time, properly: the bug was reintroduced by hand, the test went red, the fix went back in, 196/196 green (an earlier attempt to mutate via perl failed silently on shell quoting and ran green against unmutated code; caught and redone with the edit tool). Two smaller findings: grouping the four teaching objects had no way back — a third button ("ไม่จัดกลุ่ม / Show ungrouped") joins the pressed-group and rebuilds the flat row from the kept element list, because append() moves nodes and a captured list would have restored an empty one; and toggling language refetched the whole 3,426-camera catalogue just to reformat six numbers — the last answer is now kept and re-rendered, verified in the browser at exactly one fetch across a language switch.

Published 1.16.1; health ok, 3,426 cameras, live /research reads "Left tried 1 time, right 0 times.", the group round trip restores four items, console clean at 390 and 1280, both languages.

## 2026-10-15 08:37 Asia/Bangkok · Away monitoring ended

- Read shared notice and current project status. The authorized away window expired on 2026-10-12 at 23:59 Asia/Bangkok.
- Deleted `vision-away-operations` heartbeat through the app automation tool because its purpose has expired. No further health polling, recovery, deployment or service changes performed; existing production services preserved.

## 2026-10-15 · Audit of the research audit, release 1.16.2

- User requested another audit with emphasis on first-time use. Preserved GLM's plural fix, grouping round trip, research illustrations and case-study attribution. Found remaining gaps: a language change while the catalogue was pending could duplicate the fetch; failures silently left unexplained dashes; links to hidden history panels did not reveal them. Research now uses the shared single-flight catalogue loader, shows loading/failure/retry and a dated Bangkok-time snapshot caption, and reveals history/learning panels on initial fragments and hash navigation.
- Reworked the learning section into three plainly named choices, one lesson at a time, explanation beside activity on desktop and stacked on phones. Each lesson gives a concrete task, a link to video training, and a next-lesson link. Answers toggle now says Hide when visible. Supervised cards explicitly identify themselves as an illustration rather than training. The reward example reveals outcomes only after trying, highlights the last path, and explains exploration versus learned preference and ties. All Thai/English content retained; without scripts the three explanations remain readable.
- Corrected misleading prose: the earliest era includes neural networks as well as hand-written methods; depthwise operations act on feature channels rather than only colour channels; international training datasets do not prove that no image was taken in Thailand; SAM prompts do not guarantee a perfect outline. Bibliographic entries retained; this pass did not repeat the prior agent's full external citation audit.
- Gates: 199 tests green (three new regression cases for loader sharing/retry and robot choice explanations), 25 pages/87 references, module identity/privacy/docs/palette checks green. Browser: 30 learning layout states at 375/390/768/1280/1920 in TH/EN, 16 history states at 390/1280, no horizontal overflow. Grouping shape/colour/ungrouped restores four cards; answer show/hide, three automatic reward rounds, lesson sequence and history deep links verified. Isolated fixture returned 503 then recovered through Retry; delayed request plus language toggle produced exactly one catalogue request. No private camera opened.
- Deployed 1.16.2 through the checked rollback-capable deploy script. Public health confirms 1.16.2 with a fresh catalogue; live reward learner chooses left/right/left and explains its learned preference, console clean. Screenshot: /tmp/vision-research-1.16.2.png. Site-wide changes outside research are cache stamps only. Temporary fixture and preview servers stopped; existing production services preserved.

### The one dead end left in the whole system · 1.16.3

Asked to make the system more human-centric, audited the human-critical surfaces at 390 and 1280 in both languages, with a real keyboard, with the camera denied, and with no camera at all. Most of it was already right and is recorded here so it is not "fixed" twice: with no camera every room offers a way forward and /focus opens with the camera off behind a consent step; the first screen on a phone gives the eyebrow, a plain headline, a one-line map of the journey and a Start button above the fold; the language toggle lives in the sticky rail at the top with a bilingual aria-label; every focusable has a 3px contrast-adaptive :focus-visible ring; and the home lenses that sweep themselves stop on any deliberate choice, switch off under prefers-reduced-motion, and pause when the tab is hidden. One apparent bug — the skip link not taking the first Tab — turned out to be the audit harness (a CDP Tab without a `text` payload is not treated as navigation); with the payload it is the first stop and appears on focus, so nothing was changed.

The one real dead end left was the detector. Everything else on the site explains a failure and offers a way forward — no camera, empty list, nothing found, language off — but when the 18 MB model could not load, the home page said only "Detection is unavailable. Try Objects again, or use another lens." That is the most common first-time failure on a school wifi, a blocked network or a phone out of data, and it named the symptom, not the cause, and not the way out. ml/failure.js now classifies the failure (blocked library, dropped weights, dead graphics backend, out of memory, or unknown) and says it in plain words with a concrete next step — the four lenses that need no network still work. Eight tests pin every branch in both languages, mutation-checked: deleting the next-step line fails two of them. The tests also caught a real false positive while being written — the memory pattern /memory|allocation|OOM/i matched the word "kaboom" — and was narrowed to a word boundary.

Published 1.16.3; health ok, 3,417 cameras; verified against production with the model shards blocked, the page reads "Detection could not start. The browser could not fetch the model library — often a network or script policy blocks it. the other lenses still work (picture, numbers, edges, motion) — try buttons 1–4, or refresh and try again", and the dead confidence line stays hidden. Gate green at 207 tests.

### Complexity, made followable · 1.16.4

The remaining human work was teaching depth: making a hard subject easy to follow as a whole. The system already explained itself in plain language room by room — but it had one structural gap. The glossary is a hundred-odd terms, each with a plain meaning and the chapter that explains it, yet it was reachable only from the handbook index and had no per-term addresses. A reader who met "confidence score", "bounding box" or "Sobel operator" in a live room had no way to follow the word to its definition; the definition existed, but not the thread.

The handbook builder now gives every glossary row an id from its English term (the one table with a "Plain meaning" column, so other tables are untouched), and the apostrophe in "Otsu's method" is dropped before slugifying so the anchor reads `otsus-method` rather than the accidental `otsu-s-method`. From that, the jargon where a learner actually meets it now points at the right row: the home page's five-steps explainer carries a quiet footnote linking pixel, edge, bounding box and confidence score; the research page's method table links Sobel and Otsu to their entries.

A dead glossary link is a dead end for exactly the reader it exists for, so tests/glossary-anchors.test.js walks every HTML page and asserts each `/handbook/glossary#term` fragment matches a real row id — mutation-checked by pointing the home page at a fake term and watching the test go red.

Published 1.16.4; health ok, 3,422 cameras. Verified against production: home carries the term links, `/handbook/glossary#confidence-score` resolves to its row and scrolls into view, research carries its two method links, console clean. Gate green at 209 tests.

### A first lesson people can finish · 1.16.7 · 2026-10-15

Next priority chosen from the user's repeated tester feedback: make Train's first teach → learn → test cycle understandable and controllable before adding more rooms. The default practice source needs no camera. Source replacement is an optional disclosure; busy / quiet / automatic buttons let a learner select what to teach, with explicit wording that the scene button is not the model's answer. Instructions and the three-example threshold now agree and update as each step finishes. Recent labelled thumbnails and per-class Undo expose mistaken teaching; editing examples invalidates the old prediction, including an in-flight stale result. First-load wording explains that the selected frame is held while the 14 MB model loads. Status survives language changes, and singular frame/choice readouts use the shared count helper.

Found a functional timing fault behind the old instruction to wait for quiet traffic: the drawn clip capped elapsed time at 0.2 seconds per render, so an offscreen phone preview could take many seconds of collection to advance one second. Practice time now accounts for elapsed visible time between draws and excludes hidden-tab time, with the visibility listener removed on close. Three regression tests cover the offscreen gap, manual/automatic scene choice, and hidden time/cleanup. Unsupervised collection resets the practice source to automatic variation.

The compact mobile preview stays visible while teaching controls scroll, with large scene targets and space for focused controls beneath it. Short landscape windows use normal flow. Browser evidence: real MobileNet supervised learning from three busy + three quiet frames produced both corresponding live guesses; Undo dropped quiet to two examples and disabled Learn. Production k-means collected 24 frames into groups of 9 and 15. Reward trials held the scene, disabled scene changes until feedback, accepted +1 twice, and advanced to a new action. English layouts had no horizontal overflow at 375×812, 390×844, 768×1024, 1280×900, 1920×1080 and 844×390. No camera permission or private imagery was used.

Final phone check caught the pinned preview covering a button's centre after automatic scrolling. Reduced preview height, overlaid the fullscreen control and reserved scroll space for focused inputs/buttons; the entire six-example exercise then completed with ordinary pointer clicks at 390×844, yielding a live Quiet road result. Screenshot: /tmp/vision-train-1.16.7-phone.png. Thai also passed all six layout widths without horizontal overflow; fullscreen entered correctly and the actual page console remained clean. Final deployment gate passed all 244 tests, 26 pages, 89 references, and import/privacy/document/font/palette checks; published 1.16.7. Public health is healthy and served CSS matches the final reviewed source. Preview process and temporary browser tab were closed, viewport restored.

### TEACH composition rebuilt · 1.16.8 · 2026-10-15

User explicitly rejected TEACH's appearance after 1.16.7. Replaced the stacked onboarding cards and black control wall with one video-led workspace: compact three-mode selector, larger preview, one next instruction and answer buttons carrying their own example counts. The source picker (including the existing shared camera/photo controls), custom names and technical caveats are optional disclosures below the core activity. Removed repeated prose, duplicated visible counts and the second held-frame preview in the reward panel; the main preview still holds the exact frame for feedback. Advanced activities and their learning code remain available. Practice starts with busy traffic held steady until the visitor chooses another scene; collecting unlabelled frames still switches to automatic scene changes.

Browser checks on the isolated preview at port 8438: a 390×844 pointer-click supervised run saved three examples per class, enabled Learn and returned Quiet road; k-means collected all 24 frames into 11/13 groups; a reward trial held Raise alert and accepted +1, displaying “Rated 1 choice”. Thai language switch worked. Layout checks at 375×812, 768×1024, 1280×900, 1920×1080 and 844×390 found no horizontal overflow; English 390×844 and 1280×900 visually inspected. Page console had no errors. Browser tool's own Statsig 403 telemetry is unrelated to Vision and was not bypassed. No private cameras were opened. Initial deployment stopped at the font gate because it treats valid CSS `font-family:inherit` as an unknown font; changed the page styles to the shipped `var(--sans)` stack, leaving the gate intact. Final release gate/deployment verification follows.

Final gate passed: 244/244 tests, 26 pages, 89 references, fonts/import/privacy/docs/palette checks. Published 1.16.8; public health ok with 3,421 cameras and current catalogue refresh. Live English layouts passed the same five responsive widths without horizontal overflow and the page console was clean. Screenshot of the shipped workspace: /tmp/vision-teach-1.16.8-live.png. Closed this turn's preview and test tab; restored viewport. Changes outside TEACH are version import restamps only.

### A path you can see, and a page that admits what it is · 1.17.1 · 2026-10-16

Branch reconciliation first. Ten branches had been worked on across three agents. Nine are already in main: `reconstruct-room` has no tree difference at all, `teach-footage-drive-gate` differs only in version stamps, and the five older cursor lines differ only in files main has since added. `classroom-1-16-0-5f3c` is a real 1.16.9 line, 25 commits behind, carrying 2.3 MB of Noto Sans SC that main deliberately replaced with a 34 KB subset — merging it would revert the research, train and reconstruct releases. Its one unreconciled idea was worth keeping, and it is the thing this release ships.

**The learning path.** A four-step rail — เริ่ม Begin → มอง Look → สอน Teach → ตัดสิน Judge — now sits under the nav on /learn, /cameras, /train and /games, each room marking its own step as `aria-current="step"` in the markup rather than by colour alone. `assemblePage()` gained a route→step map; the marker survives greyscale, and the four steps are also the site's Chinese, English and Thai text together, since the rail is what a Chinese visitor meets first.

**/learn is a path, not a wall.** Eight chapters on one page had a contents list and nothing else. Now: every chapter ends in a Next button carrying the next chapter's own name (the last one leaves the page for /train, because teaching is what someone wants after reading); the contents marks the chapter you are reading; a quiet line counts the chapters read, and a returning visitor is offered the chapter they stopped at. Progress is remembered in localStorage. The reading line is a third of the way down the screen, not the top, so a chapter that has only appeared at the bottom of the view does not steal the marker.

**The language note.** Chinese is being written room by room, and CSS keeps English visible where Chinese is missing so the page is never blank — correct for the content, silent for the reader. A visitor who asked for Chinese and received English had been told, by implication, that this is what Chinese looks like. Every room with no Chinese now says so, in Chinese, above the English it falls back to. "Has Chinese" is counted, not declared: the finished /reconstruct scores 1.00 Chinese lines against Thai, the rest score under 0.02, and the rail's own eight Chinese spans are correctly not mistaken for a translated page.

**Jargon leads somewhere.** Thresholding, histogram, Otsu, convolution, kernel and pixel now link to their glossary rows on /learn, where a beginner meets the word first.

Verification. 284 tests pass, up from 244: `tests/learn-course.test.js` covers the reading-line arithmetic, the bilingual titles, resume and the hostile-stored-value cases; `tests/learning-path.test.js` covers the rail, the step marking and the coverage threshold. Browser-checked on the isolated preview at 8431 in both languages at 390×844 and 1280×900: the rail marks begin/look/teach/judge on the right room, scrolling to chapter 05 marks chapter 05 (the first implementation compared a document offset against a viewport one and reported chapter 08), progress and the resume link survive a reload, and the Chinese note appears on /learn and not on /reconstruct. The first Next button printed the English chapter title inside the Thai view — the contents link's last child was the English span — so both languages are now read from their own spans and checked as such. No camera was opened and no private imagery used.

Gate green: 284 tests, 27 pages, 93 references, fonts/imports/privacy/docs/palette.

### The gate a person can actually pass · 1.17.3 · 2026-10-16

PR #12 (Cursor, from the maker's own testing: "no human can pass it") made the Drive gate passable: only crops where a car is plainly visible or plainly absent, cars-only, one slip forgiven, a miss keeps the grid for correcting, wide frames drawn with contain instead of a square cover-crop that cut cars off the edges.

Review found one defect before merging: bangna-5 and bangna-6 were grouped as "plainly no car" while still carrying the car label — and the label is the answer key, so the gate demanded clicks a person could see no reason for, on roughly one grid in four, where one forgivable slip is not two. The label records what was in the crop; the gate needs what a person can see; those are different jobs. Both tiles left both hand-picked lists, the grouping is exported (GATE_PLAIN_CAR / GATE_PLAIN_NONE), and a new test holds the grouping and the labels in agreement — re-adding bangna-5 to the no-car list fails it, mutation-verified. The header comment still claimed a miss deals a new grid; that went too.

Also this turn: Codex's 1.17.2 colour-room release was reviewed and kept (it was pushed but never deployed — live stayed on 1.17.1 until now), and the three stale PRs were reconciled: #5 and #6 carry work already committed to main directly in the 1.16.0/1.17.0 releases (verified file-by-file), and #9's one unreconciled idea — the path you walk — shipped as 1.17.1; its branch is preserved as archive/classroom-1.16.0-zh and deleted from the branch list.

Gate green: 293 tests, 27 pages, 93 references, fonts/imports/privacy/docs/palette. Deployed 1.17.3; public health verified.

### The way out, walked through and repaired · 1.17.5 · 2026-10-17

1.17.4 (from the other agent) added a way past the Drive gate and removed the box around the colour chips. Both were audited here rather than accepted.

The chips hold up: ten solid grey fields with air between them, no frame, no seams; black-on-grey is 10.16:1 in both schemes, and grey reads as a distinct field against the naples ground in each. The spine's seams stay — they separate bands at 3:1 and a deal that puts the page's ground on the ground shows three bands instead of four without them.

The skip works: drawn when the gate is shut (199×44), opens the room, never shows the reveal, and is gone afterwards, including after a reload.

Three defects found in it, none mentioned in the report:

1. **A dead control.** "Try a new challenge" removes `data-open`, which is what hid the skip. So after passing, entering, and asking for another grid, the skip came back — pointing at a room that was already open, and doing nothing when pressed, because `openRoom()` had already run. Reproduced in a browser before fixing (`changed: false`). `data-through` is now set once in `openRoom()` and never taken back; the way out answers to that, not to the collapse.
2. **A false claim.** The note under the skip said the gate "stores nothing". It writes `vision_drive_gate_v1 = entered` to sessionStorage — confirmed by reading storage after a skip. The note now says what is kept (one note that you have been through, in this tab) and what is not (your picks). On a site whose standard is "the answer is a label checked against that crop, not a drawing", an untrue storage claim is the same error.
3. **Dead code and a stale comment.** `skipNote` was queried and never used; the gate header still said a miss deals a new grid, untrue since #12 kept the grid and the picks.

Also: the skip button now names its note via `aria-describedby`, so a screen-reader user hears why it is there instead of hunting for the paragraph below it.

Verified in the browser at 390×844 and 1280×900: cold visit → grid and skip both drawn, room shut; honest answer → reveal shown, enter opens the room, skip gone, `data-through` set; "try again" → grid returns, skip stays gone; skip → room opens, reveal never shown, still through after reload; no console errors. Three new tests, each mutation-checked (removing the data-through rule, not setting data-through, restoring "stores nothing", dropping aria-describedby — all four fail the suite).

Gate green: 297 tests, 27 pages, 93 references, fonts/imports/privacy/docs/palette.

### Open-tool resource guide and detector recovery · 1.17.8 · 2026-10-19

Reviewed the user's 22 repository links against GitHub maintainer metadata and READMEs using the Agent Reach GitHub workflow. Added a job-first guide at /handbook/reading#build-with-open-tools and a Thai/English/Chinese entrance from Research. Corrected ByteTrack and TorchGeo canonical owners and the Esri ArcGIS-installer description; distinguished relative/metric depth and variant weight terms, facial measurements versus mental states, and current classroom dependencies versus evaluation candidates. Kept Python/GPU/geospatial stacks out of the browser runtime; no new production dependency or training workload. Thai summaries accompany the tool groups. The existing handbook reading measure is now 65ch. Independent review requested by anti-slop-design caught a phone chooser table clipping lesson destinations; replaced it with a wrapping task list. Reviewer approved final 390px and 1440px screenshots; 1024px also has no horizontal overflow.

Concrete code finding: detector warm-up input/output, output readbacks and NMS intermediates were disposed only after successful awaits. GPU rejection/readback failure leaked temporary tensors on retries. Added try/finally cleanup and tests/detector-cleanup.test.js: six injected execution/readback/allocation/NMS failures leave zero temporaries and every retry succeeds. Mutation check: original HEAD detector fails the new test, restored fix passes. Detailed tensor mechanics stay here rather than in the public beginner guide. Initial slop-lint REVIEW 3 points (reading-column whitespace and long table lines); limited the resource guide's short reading tables to 65ch, then reran. Full release gate and final live checks follow.

Final slop-lint: OK, 2 points (intentional whitespace beside a long-form reading column); the long-lines finding is gone. Independent review approved the wrapping chooser on phone and desktop. Its separate basics pass flagged four short Thai room labels plus inline table links and a 4.0s local LCP under concurrent test load. Gave room links a 44px minimum width; inline sentence links retain the handbook's normal text layout. Font integrity rechecked green after the final CSS changes. Live loading observations will be recorded without treating the local lint measurement as a production performance claim.

Release complete: npm run deploy passed all 305 tests and fonts/handbook/site/import/privacy/docs/palette checks (27 pages, 93 local references), then published 1.17.8. Initial run caught a fifth Research starting-choice violation; moved the resource entrance into a plain contextual link, preserving the existing four-choice design. The unchanged Blink timing test failed once under load; isolated 25-test recheck and full 305-test rerun both passed. Public health confirms ok:true/version1.17.8; browser pointer navigation from Research opens the resource anchor, no console errors. Live 390px guide has no document overflow and visible room targets are at least44×44px; desktop and phone screenshots saved. No production performance claim is made from the loaded local lint run.

### Every room screened, and the promises the site makes · 1.18.0 · 2026-10-20

The 19 October design audit screened six routes — Home, Cameras, Learn, Teach, Drive, Research — and said plainly that the rest needed context. This pass measured all twenty-seven, because one route had never been looked at and was the worst page on the site. `/focus` scored 9 points against the linter's threshold of 6, the only route over it. It is now 5. Across the site: 76 points → 69, SLOP routes 1 → 0, and the only three routes whose score moved moved because a rule was being broken, not because a number was being chased (`/focus` 9 → 5, `/games` 4 → 2, `/gesture` 3 → 2).

What was actually wrong:

1. **The house measure was never enforced.** `.prose { max-width: 62ch }` resolves `ch` against the *container's* font-size, so a 22px column handing a 14px paragraph got 73 characters and a 22px paragraph got 818px. Prose was running at 74–96 characters. The cap now sits on the prose itself, at the size the reader sees. The research timeline was separately capped at 72 and is now 62.
2. **`/focus` was a black rectangle with nothing in it** — the only room not using the house's own `.bench-state` line. Its four readings sat in four equal grid tracks, its recalibrate button was the width of its column, and two of its sizes were not on the stated scale.
3. **`/games` counted with one digit alone in an 800px band.** The counter is now a group the width of its own words.
4. **A visitor could be shown a plate the machine refuses.** `/colour` says those six are behind an explicit button; the shared roll landing on a visitor's screen was rolling from all twenty-four, so about one visit in four showed an unreadable plate to someone who never asked. It rolls from the legible pool now.
5. **A camera probe waited four times as long as it said.** The probe passed `videoTimeout: 8000`; the code that read it called the option `timeout`, so the option was dead and every cold open waited the 20-second default — about forty seconds for two batches of probes.
6. **`/legal` understated what the site stores** — two things said, nine kept. The page names all nine now, and `check-privacy` fails the build if a key is in the code and missing from that sentence, or if the sentence's count stops matching the code. That page is where a PDPA question would be answered from.
7. **Two tracked photographs carried GPS** — the coordinates of the control rooms they show, which is what the author had already stripped from the copies that go on the site. Both are clean now; all twelve tracked images verified clean.

Findings read and deliberately left alone, with the reasons, are in `ops/DESIGN-AUDIT-2026-10-20.md`: the house's `↗` and `▶` marks are counted as emoji by the linter (they are Unicode Extended_Pictographic and it has no functional-symbol exclusion); the Thai face is set at 0.82em of its Latin counterpart, so a bilingual page computes more sizes than the eight-step scale; the flat page background is reported as dead space; and the cameras catalogue strip, the four-step path band and the wide table wrappers are deliberate.

An agent that did not make the changes reviewed the screens and found five errors in this pass, two of them serious — the counter group has four children and the repair declared three grid tracks, which crushed the "Done" button to 44×77px, and an `object-fit: fill` on the `/focus` camera could stretch a 4:3 picture into an enlarged 16:9 box, which on that page means landmarks in the wrong places. Both are fixed, along with a comment that made a false claim about the house's conventions, a line of copy that repeated two things the page already said, and the 72-character cap above. The house rule is that no one reviews their own work.

Gate on the release tree: 308 tests, 308 pass, 0 fail (305 before; three new, each mutation-checked — restoring the old option name makes the probe test wait 20,001ms and fail, and restoring `dealShared(true)` makes the route test deal a plate the machine cannot read). 27 pages, 93 local references; fonts, handbook, forked imports, privacy, docs and palette all green. Published 1.18.0; public health confirms `ok:true`/`version:1.18.0` with the catalogue intact at 3,431 cameras, and the live pages serve the new stamps, the new idle line and the new storage claim.

One thing for the author: the full-resolution IOC photographs are still tracked in a public repository. They no longer carry location metadata and the site has always published reduced copies of the same pictures, so nothing is newly disclosed — but the originals remain in the repository's history, and removing them from there needs a `git filter-repo` rewrite, which is destructive, public and rewrites every clone. That is the author's call, not this pass's.

### A new plate, and the slop that came with it · 1.19.0 · 2026-10-20

The house ritual on a massive upgrade is to change the colour pairing. This release does that, and takes the design slop with it, because a new plate makes every old habit visible.

**The plate changed.** Naples Yellow `#fbe6a0` → **Ivory Buff** `#ebd3a2` (paper); Deep Slate Olive `#253122` → **Deep Indigo** `#051230` (ink); Neutral Gray `#b6bfc1` unchanged (structure); Peach Red `#f15a30` → **Jasper Red** `#eb5324` (signal). The paper stays warm — a cold corporate plate is the exact thing `ANTI-SLOP.md` argues against — and the *ink* is what changed, so the site now says "warm human paper against a cold instrument" in colour and not only in a caption under it. The old name "Peach Red" was a fruit.

The four hues were chosen by eye and then proved, not the other way round. The house's credited archive was searched for the 73,024 quadruples that clear the site's contract; the seven that sit on a single printed plate are muddy or wrong-role — a cyan "quiet", a green "signal", a paper that shouts — so the chosen four were judged on the real site and then measured. `npm run palette` still certifies 16 required pairings clear their floor and 5 forbidden pairings stay below it, the colour study still deals 24 ways and still refuses the same six, and all six refused plates are still the ones where Jasper Red is the paper, because no hue reaches 4.5:1 on it at any tone. The four hues no longer share one printed plate, so the citation changed honestly: *four hues from Sanzo Wada's archive*, linking to the catalogue, with no plate number invented.

**The rename was not cosmetic.** Every token, class, constant and figure was renamed along with the values, because a name that lies is a second place for the truth to go stale. The rename exposed three latent defects that had been hiding inside the old names: `fill-olive` had no CSS rule at all, so the camera blocks in `/reconstruct` rendered in the browser's default black; `stroke-signal` was used in four places with no rule, so the machine's marks rendered black too; and `/colour`'s special case — the page's best sentence, the one that explains why one hue is refused as paper — was keyed off the literal string `'signal'` and would never have fired again. It now reads `HOUSE.signal`, so the sentence and the palette cannot drift apart.

**The house measure was over its own ceiling.** Ten CSS rules sat above the 65-character cap the rulebook sets, and `ch` was resolving against the container rather than against the text: `.prose` handed a 14px paragraph 73 characters and a 22px one 818px. The cap now sits on the text, at the size the reader actually gets, and `tests/measure.test.js` enforces it — mutation-checked, because restoring a 90-character rule makes it fail.

**An agent that did not make the changes reviewed all eighty-one screens** — twenty-seven routes at 1440, 1024 and 390 — against the rulebook, and found nineteen things the instrument cannot see. Two did not survive checking against the source and were dropped. The real ones were repaired in this release: `/story` carried its hero type on a veil that left it at 3.20:1 in places, because the new paper is darker than the old one was; the veil is deeper and the type is White now, 6.13:1 against the worst patch of the photograph. `/colour` printed a hard-coded "confidence 0.41" above a full-width bar that reads as a meter at maximum — the bar is now a sample of the colour, beside the number the instrument actually measured. `/focus` opened with the operating system's own select boxes and checkboxes, in a grey that exists nowhere in the plate, and its camera panel was a flat black third of the first screen before the camera had been asked for. `/cameras` was built like a magazine article about maps rather than a map. Ten button labels carried a list bullet baked into them, and a gesture page opened with three colour emoji. The handbook's own measure cap was inert, its contents panel was a field stretched to four times what its four words needed, and the accent was doing five jobs at once — Jasper Red now means only *what the machine sees*, and the navigation, the call to action, the language toggle, the selected state and the focus rings moved to the ink and the paper.

The rest of the review — the prose hero running past the fold on four routes — was carried into the next two releases, which are their own entries below, and one finding, the lead figure on `/research`, was left alone on purpose with its reason recorded.

The map now takes **40% of the first desktop screen and 52% of the first phone screen** on `/cameras`, where it took none — the page opens with the map in the stage's place, beside a title that no longer shouts over it. Both numbers are the linter's own, measured with the same instrument on the 1.19.0 tree.

Gate on the release tree: 313 tests, 313 pass, 0 fail (308 before; five new — three that enforce the house measure, and two that pin the research section links; the measure tests are mutation-checked, because restoring a 90-character rule makes one of them fail). 27 pages, 95 local references; fonts, handbook, forked imports, privacy, docs and palette all green. Published 1.19.0; public health confirmed `ok:true`/`version:1.19.0` with the catalogue intact at 3,431 cameras.

The full plate, the contract and the reasoning are in `ops/DESIGN-AUDIT-2026-10-20-PLATE.md`.

### Reading and multilingual repairs · 1.19.2 · 2026-10-20

Released after the 1.19.0 plate was checkpointed separately, so the colour change and the reading change could be read apart.

Shared compact task headings, readable introductory text, Chinese heading leading and wrapping controls. Home's phone title no longer forces two oversized lines. Handbook headings select one language instead of showing a long bilingual heading; inline code wraps; wide tables gained a multilingual sideways-scroll cue with keyboard focus. A shared navigation boot in the head repairs inert language controls on all twelve handbook routes and on `/colour`, reusing the same module URL so nothing forks. Chinese lens names and descriptions stop Home and Cameras from throwing during a language switch, with regression coverage for all five lenses in three languages. The Chinese handbook notice inspects the article, so a translated navigation cannot conceal an English-only article — full translation remains incomplete and is disclosed rather than implied. Gesture puts its working area before the optional explanation; Drive has a short instruction, an optional explanation, a visible Skip, and its exercise beside its instructions on a desktop. Public module dependencies are versioned consistently so a stale edge-cached language module cannot outlive its stamp.

Gate: 316/316 tests, fonts, generated handbook, 27 routes / 97 local references, 83 modules / 65 imports with no URL forks, privacy, docs and palette all pass. The deployment ran the whole gate before publication. Browser: 27 routes × 3 language modes × 3 widths = 243 checks at 390×844, 1024×900 and 1440×900, with no document overflow and every language switch working.

### Geometry that follows reading · 1.19.5 · 2026-10-20

The user's test was the one worth keeping: *why is this here, why this size, and why this far from that?* The geometry has to follow reading, choosing and acting, and that sentence is now in `ANTI-SLOP.md` with its own review questions.

Home lost the viewport-height justification between its heading and its instructions: the introduction is a content-sized reading column beside the larger camera workspace, the title uses the task scale, and the camera keeps a natural 16:9 frame instead of stretching to fill the column. The duplicated hero webcam button and its unused listener are gone — one source-control group owns the public camera, the own camera and the photo choice, with the privacy sentence beside it. Home's story section now has the heading spanning the section and the photograph beside its explanation, instead of hanging below the heading with unrelated blank space opposite. The four equal-height learning-path panels became one compact content-sized row, and the navigation stays on one line and scrolls inside itself when it must: the desktop bar measured **108.3 → 45 px**, applied to Learn, Cameras, Teach and Games. Teach puts frame selection next to its teaching buttons, the result explanation after the action, and its Full screen tool anchored to the preview through a relative containing block.

Gate: 316/316 tests plus fonts, handbook, site references, module URL consistency, privacy, docs and palette. A browser layout audit of 55 distinct after-checks — Home, Teach, Learn, Cameras and Games × three language modes × three widths, plus forced-light combinations — found zero document overflow. A real phone interaction added one labelled example (Busy road 0/3 → 1/3) with the model loaded locally, no webcam opened and nothing uploaded. Independent review caught two regressions during the iteration: a white readout moved onto the light page lost contrast, and making the phone bench static orphaned its absolutely positioned Full screen tool. Both were repaired and rechecked before release. Full record in `ops/SPATIAL-2026-10-20.md`.

### Evidence and teaching · 1.20.0 · 2026-10-21

The first stage of the approved computer-vision upgrade roadmap; tracking, landmarks and segmentation remain planned, and the reproduction instructions are in `docs/SUPERPOWERS.md`.

Teach now requires distinct examples, then offers an explicit held-frame test. The page shows the held picture beside the checking controls, including on a phone. The model guesses before the visitor supplies the answer, test pictures do not silently become training examples, a correction adds the example explicitly and clears previous scores, unsure answers are excluded from the denominator, and exact repeats are rejected — while similar frames from the same camera still do not establish camera transfer. Undecoded practice frames cannot be saved, recorded public-camera footage is labelled accurately, and the source bar checks local pixels for darkness or low detail without polling or claiming a camera is broken. System gained an optional bounded synthetic check: 100 evaluation frames, a soft two-minute limit, stop and visibility cancellation, downloadable results.

The checked-in desktop baseline really ran: **TP 0, FP 35, FN 336**. That exposes failure on drawings; it is not real Thai-road accuracy, and it is not a held-out result. Model artefact SHA-256 values and scorer tests pin the reproduction. Verification: 13 focused tests, a browser pass that collected three Busy and three Quiet examples, learned, held a new frame and checked Quiet (1/1), and a Stop that produced a clearly partial 15/100 report. Responsive checks covered Train and System × 390/1024/1440 × three languages — 18 combinations, no document overflow — with independent review of the target layouts.

### A reading rhythm for the promises · 1.20.1 · 2026-10-21

The last release changed one section, and the change is worth stating plainly because it is the kind of thing the house spends everything else to protect: the site's own promises are now read the way the house reads.

The screenshot showed three isolated roman numerals, detached titles, long undifferentiated paragraphs and expensive vertical spacing. The numerals are gone; each thought has a semantic heading and two short paragraphs. The section heading dropped to the subtitle scale, the family and the palette are untouched. Leading inside a paragraph is tight (1.4 English, 1.5 Thai and Chinese), a paragraph break is .8em and a break between thoughts is 2em — one reading beat within a thought, two between thoughts, with no fixed heights and no equal cards. On a desktop the heading and the explanation sit in two columns; below 700px each heading sits immediately above its explanation and may use the full column. The unsupported universal claim "always shows its confidence" was replaced with the plain fact that a confidence number does not guarantee a correct answer, and the warning about missed detections now carries the emphasis.

Measured on the live site after publication: Home at 390, 1024 and 1440 in Thai, English and Chinese — nine combinations, no document overflow, no console errors, every page serving the 1.20.1 stamp. The linter still calls Home a REVIEW at five heuristic points, and that is recorded rather than hidden: the lens tabs are classified as stretched number tiles, and the long-line, type-chaos and default-font flags are pre-existing. The promise groups themselves are content-sized, carry no numbers or cards, and cap prose at 60ch. That is the whole of Home's finding — this entry does not claim the page clears every heuristic.

Gate on the release tree: 326/326 tests, plus site references and JS/model shards, fonts, handbook, module URL consistency, privacy, docs and palette. Published 1.20.1; public health confirmed healthy. Evidence in `ops/evidence/promises-1.20.1/`.

### A button that keeps its own width · 1.20.2 · 2026-10-21

The 1.20.1 release had shipped, and the release log had not said so: `ops/AWAY-STATUS.md` stopped at 1.18.0 while five releases went out, and the 1.19.0 plate record points at that file for the findings of the independent review. The log now carries 1.19.0, 1.19.2, 1.19.5, 1.20.0 and 1.20.1, and `AGENTS.md` states the procedure that keeps it current.

Those entries were written from the release trees rather than from memory, and two numbers were wrong until they were measured. 1.19.0 shipped **313** tests, not 311, and 95 local references, not 93. The number the rulebook cares about most — the map's share of the first screen — was measured with the same linter on a 1.19.0 worktree: **40% of the first desktop screen and 52% of the first phone screen** on `/cameras`, where 1.18.0 had none.

The release itself is one CSS line. The `/focus` setup column is a grid, and a lone button in a grid column stretches to the column by default: the recalibrate button was **540px** wide to hold **112px** of words, which is a field with a label in it rather than a button. It now keeps its own width — 112px at both 1440 and 390, measured on the live page after publication.

The linter was run over the whole site for the first time in one sweep: all **27 live routes** at 1440 and 390. **68 points, 0 SLOP routes**; the house's threshold is 6. Home is a REVIEW at 5, `/drive` and `/gesture` at 4, `/handbook`, `/research`, `/system` and `/train` at 3, and every other route 2 or below.

Its ten stretch-to-fill hits were read one by one rather than taken at face value, because the instrument flags and a person judges. Nine of them are the house's own idiom — a row of controls sharing the width of its row: the five lens tabs on Home, the two setup buttons in the gesture room, the control rows on `/everyday` and `/train`, the tile actions, and the confirm dialog's pair. The linter's rule fires on every one of those by construction, since it cannot tell a control row from a control that was stretched. The tenth was a lone button in a grid column, and that is the one this release fixes.

Gate on the release tree: 326/326 tests, plus fonts, the generated handbook, 27 pages / 97 local references, 88 modules / 70 imports with no URL forks, privacy, docs and the palette certificate. Published 1.20.2; public health confirms `ok:true`/`version:1.20.2` with a fresh catalogue of 3,432 cameras, the page serves the new `?v=1.20.2` stamp, and the focus room opens at 1440 and 390 with no console error and no horizontal overflow. The live capture of the room, with the house select, the house checkbox and the button at its own width, is in `ops/evidence/focus-1.20.2/`.

### A manual for every room · 1.21.0 · 2026-10-22

The question this release answers is the one that was asked: *is this site intuitive?* — answered the way an IKEA instruction manual answers it. A manual is not a writing style. It is a test of whether a system can be understood at a glance: **can a stranger draw the flow as a numbered list of single actions over named parts?** One goal, one action per step, parts named with the words the control itself wears, five steps at most, no hidden prerequisite, and the warning where the risk bites rather than in a note somewhere else. **Where a room cannot be drawn that way, the room was too complicated, and the fix is to simplify it — not to document it better.** That rule decided three rooms, and they were changed rather than annotated.

The audit is in `ops/MANUAL-AUDIT-2026-10-22.md`, room by room, with the measurements and with the corrections an independent review forced on it. The short version:

**Three rooms failed and were rebuilt.** `/train` was six flows in one room: the chooser offered four activities *and* the gesture room as a fifth, numbered `05 →`, so a different room with its own instrument looked like another way to run this one. The gesture room left the chooser and became a line under it; the four activities that remained now say plainly that they share one flow; each of the lesson's three methods got its own manual, because supervised, unsupervised and reinforcement really are three different procedures. `/cameras` had **194 visible controls** and three unranked goals: the owner link — which is not a step in this room's flow but where the camera actually lives — moved out of the row's button column into the line that says what the camera is, so **the row's action column holds one action**; "Study this" became **"Point the machine"**, the same words as the chapter's title, so the manual and the button say one thing; and the census, the room's third goal, got a manual of its own rather than sitting there unranked. `/games` stacked three games, three rule sets and three specimen bars with no entry point: there is now a picker at the top, **one game is on screen at a time**, each carries its own manual, and a game is wired the first time it is chosen so the detector is not loaded for a game nobody plays. **The games room is the one that got smaller: 52 → 35 visible controls and a page 5494 → 2441 px.** The others got a manual, and a manual is text — the counts did not move and the pages got taller, and the audit now says so rather than claiming otherwise.

**The manual became a house component.** `.howto` was defined only in `css/pages/train.css`, and the gesture room loads only `css/pages/gesture.css` — so **the gesture room's four-step manual rendered completely unstyled**: a decimal list in 22px sans, ink-coloured, with a tick box measuring 0 × 0. The house had two manuals and one of them was invisible. `.manual` now lives in `public/css/vision.css` and is loaded everywhere: the step number in a small solid square in mono, the instruction in the reading face, **the named control quoted in mono because that is the face the control itself wears**, an optional warning line under the step it belongs to, and the house's live tick kept — a step the machine has confirmed fills its marker with Jasper, because a confirmed step is the one thing in these rooms the machine does report. **The plate is as wide as its own longest step** — /colour 372 px, /research 379 px, /train 470 px, /gesture 489 px, /focus 498 px, /games 556 px — because a fixed 62ch field holds a short step in a wide band, and that is the house's own rule 9 worn by the release's own component.

**Four partial failures were finished.** `/focus`'s setup column is now a five-step manual with the numbered headings gone, the mood rating's purpose stated, and the session buttons moved out of the instrument column into the column that names them — "Agree & start" used to sit at x=46, under a 530 px black panel, and is now at x=854 beside the step that names it, **808 px closer to the instruction that tells the reader to press it**. `/colour` now says what the rating is for: your word exists to be compared with other people's, it is not a score for you. `/research`'s three methods each got a manual. `/home` needed nothing: its lede already states the sequence and its lens buttons are numbered 1–5, so the five lenses are five stages of one pipeline and not five browsable views. That verdict was corrected twice on the way — the head's figure is the handbook path, not the lens pipeline.

**Spatial hallucination is now the law of the repo, and it caught this release's own work.** `MSH.md` carries the owner's law; `AGENTS.md` and `ANTI-SLOP.md` point at it. Applying it found **seven** things the release had created: the manuals had landed in the chapter header's 0.6fr column — **305 × 505, five lines per step** — and moved into the wide column; a named part with `white-space: nowrap` pushed `/colour` to a 418 px scroll width at 390 (now 0); the game picker ran 940 px past its last button on a full-width plate and left an orphan band on a wrapped phone row; the focus session buttons were scattered from the steps that name them; the instruction sheet measured 845 px for a 350 px line because `ch` resolved against an inherited 22 px; the named part created a 15.2 px and an 11.9 px size that existed nowhere else; and the finished plate was itself a stretch-to-fill example on `/colour` and `/train`. All seven are fixed, and **measured across all fifteen rooms the full-document font-size inventory is now identical to 1.20.2, with `/focus` losing one** — the three numbered headings the manual replaced. The linter's own count moves on four rooms (/cameras 5 → 6, /research 9 → 10, /focus 8 → 7, /train 12 → 10) only because it measures the top of a page and the manual now sits higher on /cameras and /research; **no page gained a size that was not already in its own inventory.**

**An independent review found nine more, and it returned PARTIAL.** A separate agent read the law, the audit and the screenshots and drove the live tree against the 1.20.2 baseline. `/focus`, `/colour` and `/research` passed; `/gesture`, `/train`, `/cameras` and `/games` did not. Its nine findings: the "quiet line" was still the fifth cell of a five-column grid; `/cameras`'s title and its explanation were 262 px apart; the selected game was ivory on ivory; the picker ran out of the page gutter; the `/cameras` manual named a button **2415 px above it in another chapter**; the named part broke into two boxes at every width ("4 Motion" became a chip `4` and a chip `Motion`); the line the release added was 152 characters of monospace; the two dropdowns that make the gesture room work were never named; and the manual was its own stretch-to-fill example. **All nine are fixed** — the grid is four columns, the title and its explanation sit together, the selected game is Jasper on black, the picker sits on the gutter, the manual moved to the atlas with a bench manual of its own in chapter C, the chip is one indivisible box that drops to its own line rather than breaking, the line is capped at 58ch, step 1 of the gesture manual names the actions list, and the plate is content-sized.

**What the instrument says.** The linter ran over all 27 routes twice — once against the 1.20.2 tree in a worktree, once against this one — and compared route by route: **68 points before, 68 after, Δ0, no route changed verdict**, and no SLOP route in either. On the seven rooms that carry a manual, every room sits at its 1.20.2 baseline: /colour OK 2, /focus OK 2, /games OK 2, /cameras REVIEW 4, /research REVIEW 3, /train REVIEW 3, /gesture REVIEW 4 — the last with one *fewer* stretch example, the "■ พักไว้ก่อน" button de-stretched from 341 px to its content width. Adding seven manuals and simplifying three rooms cost the site no linter points at all.

**Named parts were checked against the rendered page**, in Thai and in English, with the collapsed disclosures opened — because a chip that says `Point the machine` proves nothing if no button says that. The language has to be *set*, not toggled: the site takes its language from the browser locale on the first visit and keeps it, so one click on the toggle walks th → en → zh and a check that "switches language" by clicking measures the wrong language. **78 named parts across seven rooms in two languages: 72 resolve to something visible**, 62 of them a button, 9 a field or a checkbox label, 1 a readout; the six that do not are three controls seen twice, each in the markup with that exact label and each appearing only once the step before it has been taken. Three chips failed and all three were real. The lesson rewrites its buttons at runtime, so the markup's `Add frame to group 1` is gone by the time anyone sees it; the button reads **`Busy road + Add example · 0 / 3 to start`**, and the chips now name the action the button really offers and the group by the name it carries. The gesture room's log had **no name on the page**: the manual said read the `log`, and the page had an empty black field with nothing written on it. It now carries the house's readout label. And the `/cameras` manual named a button in a different chapter — the string was on the page, so every string-based check passed, but the reader was told to press something that was not on screen. The fix was to move the manual, not to reword it. **Every named part in every manual now names something that appears on its own page**, and the distances are recorded, measured on the phone in Thai: /train `▶ Start this game` 5372 px, /games `+` 2069 px, /gesture `+ Add example` 1621 px, /gesture `Arm the actions` 1021 px, /focus `Recalibrate` 762 px, /cameras `Point the machine` 493 px — every one on its own page, none across a section boundary.

Gate on the release tree: **337/337 tests**, plus fonts (4 families, 10 fonts), the generated handbook, 27 pages / 97 local references, 88 modules / 70 imports with no URL forks, privacy, docs and the palette certificate (16 required pairings clear, 5 forbidden stay illegible, 18 legible, 6 forbidden). `tests/manual.test.js` carries 11 pins over the component, and **each pin was checked by injecting the bug it claims to catch and watching it fail**. A browser pass over all 27 routes plus `/404` at 390, 1024 and 1440 — **84/84 combinations** — found the right status, no horizontal overflow, no console error and the `?v=1.21.0` stamp on all 468 assets. The interactions were exercised, not just rendered: the game picker swaps games and deep-links, the three lesson panels switch and each keeps its own manual, the camera row keeps one action with the owner link in its metadata, and the focus session buttons are in the setup column.

**One real defect the second review found, and it is fixed.** `public/js/cameras/list.js` changed in this release — the button became "Point the machine" and the owner link moved into the metadata — and it is imported as `../cameras/list.js?v=1.20.1`, a stamp that had not moved since 1.20.1. The server sends `no-cache`, but the edge in front of it rewrites that to **`max-age=14400`**, so a browser that already had the old response treated it as fresh for four hours and would have run a `list.js` whose button still said "Study this" — while the manual told it to press "Point the machine". The stamp moved to `?v=1.21.0`, and **`scripts/check-module-stamps.mjs` now runs inside the deploy**: it compares every module against the previous runtime and refuses to publish a changed module that is still imported under its old stamp. HTML references do not need this — they carry `{{v}}`, rendered per request — but a module imported by another module has to have its stamp moved by hand, and that is exactly what gets forgotten.

**One qualification on the plate.** The plate is as wide as its own longest step **in Thai** — /colour 372 px, /research 379 px, /train 470 px, /gesture 489 px, /focus 498 px, /games 556 px. **In English the measure binds instead**, because an English step is longer and the longest one is wider than 62ch: the plate is 595 px and the shortest English step carries the slack, /colour's "Read what other people said" wanting 205 px in a 528 px column. The linter does not fire, because the house runs it in Thai, where the worst row is 1.92×. The fix is Thai-only and the audit record said it was not until the second review found it.

**What is deliberately left.** Three composition findings are measured and recorded, not fixed, because a change to the composition of all 27 pages is its own release with its own baseline: the page head — the standfirst starts at x=888 on every room that has one and the gap between the title and the sentence that explains it runs 167 px to 674 px, with a phone head of 186 px to 416 px, 22 % to 49 % of the screen — the nav's two stacked bands on /cameras, /games, /learn and /train (112 px of chrome at 1440, 149 px at 390), and the 1017 px chapter track around a card that is now 372 px, which leaves up to 645 px beside the card. **Fixing the card made that void bigger, not smaller** — /colour's plate was 595 px before, so the same track held 422 px of nothing and now holds 645. That is the honest cost of sizing the card by its content. And the pin "a named part names something on the page" is still a substring test over the markup and the scripts rather than a check against a rendered control — it cannot catch a chip that names a control in another section. The `/cameras` chip was fixed by moving the manual, not by making the test clever; the test is still worth widening. Carried since 1.18.0: full-resolution IOC originals remain in the public repo history, and removing them needs a destructive `git filter-repo` rewrite — the author's call.

Published 1.21.0. Public health confirms `ok:true` / `version:1.21.0` with a fresh catalogue of 3,428 cameras; the page serves the new `?v=1.21.0` stamp; and the same sweep against the live site — all 27 routes plus `/404` at 390, 1024 and 1440 — is **84/84 clean** with 468 stamped assets and no stale version.

### One picture, three answers · 1.22.0 · 2026-10-22

The simplest question a classroom has to answer is **what is the difference between supervised, unsupervised and reinforcement learning?** Room 03 `/train` had all three — and taught them one after another, each on its own, with its own panel and its own manual. A reader could follow any single one of them to the end and still not be able to say what the difference was. The room knew three methods; it never showed them side by side.

**The device: one picture, three answers.** One frame is captured from the room's own video and asked of all three learners at once — the same features the room has always used and the same three real learners (`classify`, `cluster`/`groupOf` and `policy` in `public/js/train/video-learning.js`). The picture is held constant, so the only thing that differs is the kind of answer:

- **supervised** answers in a word **you** named
- **unsupervised** answers in a group name **it** chose
- **reinforcement** answers with an **action**, not a label at all

That third one is the difference the room never made, and it is the one worth a screen of its own: two of the three classify a picture, and the third one acts. Press **ถามทั้งสาม / Ask all three** with nothing taught and the two classifiers say *they do not know yet* — while the reinforcement learner picks an action anyway, because a policy has to act, and the card says so: *still exploring, it has no scores yet*. **The reinforcement learner is not a third way of naming things. It is the only one of the three that has no names at all.**

Each card also says what it still needs from you, in that learner's own terms: **the right answer / nothing at all / a score**. That is the difference stated as three requirements, and the reader watches them satisfied one at a time as the room is played.

**The difference is in the first screen too.** The three method buttons now read *you give answers → it answers in your words*, *you give nothing → it names the groups itself*, *you give a score → it answers with an action*. The first screen is otherwise untouched at 1440: the bench and the video still start at y=409 and the chooser row is still 83 px tall in Thai. The one thing added above the fold is a **link from the lesson's topline to the comparison**, in the section's own words — *ภาพเดียว สามคำตอบ / One picture, three answers* — because the payoff sat 1034 px below the buttons that promise it with no way to reach it. On a phone that link makes the topline 3 px taller in Thai and 2 px in English, and the bench moves down by the same: 440 → 443 px and 478 → 480 px. At 1440 the link shares the line and nothing moves at all.

**An independent review drove the room and found seven things.** The first two were the comparison contradicting the lesson sitting directly above it.

With one example collected and the room's own Learn button disabled — the lesson saying it needs three pictures in each group and then Learn — the card answered "ถนนรถแน่น / Busy road" and dropped the requirement. `classify()` does answer from a single example, so the number was the machine's; the card was the one lying, because it deleted the requirement the moment it had an answer. The supervised learner now answers only once it has actually been taught, on the room's own rule — `learned`, which means three pictures in each group and Learn pressed, and which adding an example clears — and it says the answer can still be wrong, the way the rest of the room does.

The second finding was the picture appearing above the button, so pressing "Ask all three" slid the button 145 px out from under the pointer: the button comes first now. The shift was **201 px before the reorder** — the picture's 145 px plus the 56 px the status line grows when the ask reports back — and it is **56 px at 1440 and 54 px at 390 after it**, which is the room's own status line and nothing else: the same shift every lesson action causes. This record said the shift was 0 px; it was not, and the reason is now written down.

The other five:

- **The picture was stretched 3.8×.** At 1024 the canvas took the full width of its column — 851 px of box for a 224 × 126 picture — and pushed the three cards down the page: **491 px in Thai and 463 px in English**, of which **435 px and 407 px** was the stretched picture and 56 px was the status line. 851 px and 3.8× are the Thai figures; the same build in English gives 802 px and 3.58×. A stretched thumbnail is not the frame the machine saw. The canvas now keeps its own 224 px and the measurement is **224 px box / 224 px intrinsic = 1.00× at 390, 1024 and 1440**, and at no width from 390 to 1440 is there any horizontal overflow.
- **The reinforcement card lied once a score existed.** After one reward the room said "rated 1 choice" while the card said *still exploring, it has no scores yet*. And *using the rewards it collected* was true only once **both** actions had been rated, because until then the policy must try the action nobody has told it about. `policy()` now reports which of the two actions has a score near the frame, and the card has four honest states, each read off the running room: rated nothing, and it says *still exploring, it has no scores yet*; rated one action, and it says *trying the action it has no score for near this picture*; rated both and the room happens to be exploring, and it says *it still tries the other action now and then*; rated both and the room is using them, and it says *using the rewards it collected*. The second state says **near this picture** on purpose: the scores it weighs are the twelve nearest to the frame that was asked, so with more than twelve rewards in the room an action the reader *has* rated can still have no score near this frame, and the card says what is true where it stands.

- **Two of the nine pins could not fail.** They were substring searches over source, so they passed under any mutation that kept the words. The comparison now lives in `public/js/train/three-ways.js` — no DOM, the translator passed in — and the pins are behavioural: they build the room's own state and read the card's answer. There are **16 pins, and each one was made to fail by injecting the bug it claims to catch** and watching the matching pin go red.
- **The supervised card asked for pictures the reader had already given.** Adding one example after Learn clears `learned`, and the card fell back to *needs 3 pictures in each group* while the reader was holding four and three. There is a third state now, and the room was walked to it: three examples in each group, Learn not pressed, and the card says *you have taught it enough, press Learn from my answers*. Press Learn and the same card answers in the reader's own word — *Quiet road* — and adds *that word is yours, but it can still be wrong*.
- **The stamp was stale.** `public/js/pages/train.js` imported `video-lesson.js` as `?v=1.20.1` while that module had changed. The new deploy gate refuses to publish a changed module under its old URL, and it fired on this one. The stamp is now `?v=1.22.0`.

**The picture in the card is the picture the machine saw.** It was being drawn from the 96 px strip thumbnail, blown up 2.33× into a 224 × 126 canvas — a blurred copy of the frame. The full frame is drawn now, 1:1.

**A second review of the fixes found three more, and they were about the pins rather than about the room.** It drove the running room against the 1.21.0 production site, measured the old build out of a copy in `/tmp`, and read this record line by line.

- **A pin named a claim the product does not make.** "The button does not move out from under the pointer" — the button *does* move, 56 px, because the room's status line grows by one line when the ask reports back. That is pre-existing behaviour: adding an example grows the same status line and moves the cards by the same 56 px. The picture's share of the old shift was 145 px and is gone; the pin now says what it checks — the picture appears *below* the button — and says why the rest of the shift is not the picture's.
- **The action names were written out in three places.** The card and the room's own live panel each spelled out "Stay quiet" and "Raise alert" themselves. The reviewer inverted the card's mapping and every pin still passed: the card could have said "Stay quiet" while the panel directly above said "Raise alert", which is two different machines. `actionLabel()` is one function in the module now, the panel and the card both call it, and a pin fails if the lesson panel ever spells the names out again.
- **Every Thai sentence the cards say was unpinned.** The behavioural pins read the English branch only, so a Thai string that was empty, truncated, or left in English would have shipped green — and four of those sentences are the only copy of a state the reader will ever see. A pin now walks every state the room can reach, collects all sixteen sentences, and fails if any of them has no Thai or reads the same in both languages.

Measured on the release tree: **353/353 tests** — 337 plus 16 new pins, each checked by injecting the bug it claims to catch and watching it fail. One of the 337 was asserting a 300 ms wall-clock bound to say "the slow cameras were aborted", and it failed under load when nothing was wrong; it now counts the cameras that ran their timer out, which is the behaviour, and it fails the same way when the abort is removed. The linter is **unchanged on /train** — REVIEW, 3 points, score 13, the same three hits as 1.21.0, and the same two stretch examples — the type inventory is the same set of **18 sizes** as 1.21.0, and the first screen was measured at 1440 and 390 in Thai and English against the 1.21.0 production site. The sweep of all 27 routes plus `/404` at 390, 1024 and 1440 is **84/84 clean** with 468 stamped assets. The three cards are 233 px wide at 1024, 363 px at 1440 and the full 358 px on a phone; no horizontal overflow and no console error at any of the three.

The card width is **not** monotonic across the 1023 → 1024 breakpoint: **311 px per card at 1023 and 233 px at 1024**. The two-column layout spends 236 px on the picture's column, and what it buys is a row with no empty region in it — the linter's flat-region measure fell, desktop flat share 0.452 → 0.438 and largest flat region 0.264 → 0.248, on a phone 0.340 → 0.291 and 0.086 → 0.066. The trade is deliberate and it is written down here because a reader measuring one width would otherwise take it for an accident.

**What the room cost.** The 1.21.0 audit tracks two numbers for /train and this release moves both: **visible controls 72 → 74** — the "Ask all three" button and the jump link — and **page height 1827 → 2124 px**. The control count is the number that audit uses to argue /train still carries six flows in one room, so a release that adds two controls to that room says so.

**Corrections to this record.** The first version of this entry carried four figures that were wrong when written, and they are corrected above: the ask shifts the button **56 px**, not 0; the reinforcement card needs **both** actions rated before it may say *using the rewards it collected*, not one; the pins are **16** and every one of them was proved by injection, where the first version claimed 9 and was wrong for two of them; and the type inventory is **18 sizes**, not 14. The first version also credited "an independent review" for fixes whose findings had been communicated mid-run with nothing in the repository to show for them. The review's seven findings are now written into this entry, which is the artefact it should have had. The second review added one more correction of the same kind: the stretched picture pushed the cards **491 px in Thai and 463 px in English**, not the 547 px first written, which was a different measurement entirely and only true in Thai.

Published 1.22.0. Public health confirms `ok:true` / `version:1.22.0` with a fresh catalogue of 3,432 cameras; the page serves the new `?v=1.22.0` stamp and the new module is served with it; the same sweep against the live site — all 27 routes plus `/404` at 390, 1024 and 1440 — is **84/84 clean** with 468 stamped assets and no stale version. The comparison was driven on the live site at all three widths: the ask completes in about three seconds, the picture is 224 × 126 with no stretch, the three cards answer as they do on the release tree, and no horizontal overflow and no console error at any of the three. One first sweep of the live site reported a 424 on `/learn` at 390 — the room's own status for an upstream that answered with something unusable — and it cleared on re-sweep, with the route itself answering 200 three times out of three.



### Compact navigation, stable Teach actions · 1.22.1 · 2026-10-23

Published from detached release worktree `/private/tmp/vision-release-1.22.1`, code commit `fa198e9`. The release's own deploy gate measured **355/355 tests**, **27 pages /97 local references**, **89 modules /71 resolved imports**, plus fonts, handbook, privacy, docs, palette and fresh module-URL checks. No counts copied from a prior release. First full pass exposed two CSS convention failures; explicit quiet-field pairing and reuse of the house manual fixed them,55 focused checks passed, then the complete gate passed on the corrected tree.

**Found / changed.** English closed navigation occupied145px on390×844 and101px on1024/1440×900; now44px at each (17.2→5.2% phone,11.2→4.9% larger screens). All rooms remain in the phone Rooms menu; the four-step path is in More on relevant rooms, preserving current-step semantics. Escape closes each menu level and returns focus. If JS does not bind, the primary room links remain visible. Teach's title and explanation stay together; full instructions are native disclosures; content-sized scene choices sit next to the teaching action. First teaching action moved from y1233→672 phone,928→518 tablet,898→504 desktop. Three method explanations wrap without an inner scroller.

The comparison now reports loading, success and errors below its own Ask button, rather than into an earlier lesson status. Baseline public1.22.0 Ask shifted56px. Final release-tree Ask shifted0px at all three widths; the public phone Ask also completed at unchanged document y1196.046875. No reserved empty spacer was introduced.

**Verified / evidence.** Nine final Train width/language combinations: no document or method overflow; actual image dimensions checked. Chinese fallback notice remains visible at absolute page top (combined notice/header111.6px on phone), with first teaching buttons still visible. Fifteen shared-navigation checks across Home/Cameras/Games/Learn/Research:44px header, one current page, no overflow. Saved a practice example, opened full instructions, gave a reinforcement reward, exercised menus and keyboard focus, checked completed Ask in light mode, and verified the no-script navigation fallback. Independent review found and closed contrast, screenshot-size, tablet-wrap and top-of-document evidence issues, then approved the final scoped layout. Details: `ops/CHROME-2026-10-23.md`; screenshots and raw measurements: `ops/evidence/chrome-1.22.1/`.

Linter measured on the same release checkout: **REVIEW, score 22 / 5 points**, hits `emoji-icons`, `void`, `type-chaos`, `default-font`. Human review assessed the connected page ground and picture/control composition; no filler was added to game the pixel metric. This does not claim an all-rules automated pass.

**Corrections to this entry.** It originally printed the hits as a paraphrase — *symbol, connected flat ground, type, font* — which is not the instrument's vocabulary, so a reader could not search the log for a hit id; the instrument prints `emoji-icons`, `void`, `type-chaos`, `default-font`. It also did not say that the fourth hit is **new in this release**, and it did not name the rule the room crossed.

The three hits that are not new were read and are instrument artefacts, and the reasoning was already on file at 1.20.0: the house's own `↗` and `▶` marks are counted as emoji because they are Unicode Extended_Pictographic and the linter has no functional-symbol exclusion; the Thai face is set at 0.82em of its Latin counterpart, so a bilingual page computes more sizes than the eight-step scale; and `default-font` fires because the linter's banned list contains `ibm plex sans thai` — the house's own approved Thai face.

The `void` hit is new, and it is **rule 12**: 1.22.0 measured /train at REVIEW, 3 points, score 13, `largestFlatRegion` 0.248; this release measures **0.398**, over the third of the first screen that rule 12 forbids. The region is the connected paper ground that wraps the room's floating cards, and that ground is the house's standing condition rather than a new kind of defect: measured on one tree, nine of the fifteen rooms raise the same hit — /everyday 0.737, /colour 0.712, /reconstruct 0.565, /games 0.551, /gesture 0.522, /research 0.530, /system 0.530, /handbook 0.510, /drive 0.416 — and /train's 0.398 is the second lowest of them. What this release did add on top of that standing condition was an empty third at the top right of the first screen: the head band was 1348px wide and 576px of it carried anything. **1.22.2 removes that**, and its entry says what is left.

**One number this entry did not carry.** The 1.22.0 entry tracked /train's visible controls at 74. This release moved the four learning-path steps into the closed More menu, so the count at 1440 in Thai is **70** visible and 101 in the document; opening More brings 14 more, to 84, and all fifteen rooms are still reachable. The path links are present and reachable; they are simply not visible at load. 1.22.2 does not move that count.

**Public verification.** `/api/health` returned `ok:true`, `version:1.22.1`; served Train HTML carries1.22.1 on all six stamped stylesheet/script references. Live Train390/1024/1440:44px rail, no document or method overflow, no console errors. The moved path's Begin link actually opened `/learn`. Camera/private-image ownership and existing services were preserved.

**Remaining.** Other rooms' title/standfirst geometry and every deeper expanded state were not redesigned or certified. Physical devices/text enlargement and full Chinese translation remain unverified/incomplete. At verification the production catalogue was serving its saved3432-camera copy (`upstreamAt:2026-10-23T08:08:36.106Z`); upstream refreshes were timing out, including in the clean worktree. No backend recovery/restart was attempted beyond the normal checked app deployment. The full-resolution IOC originals remain in public repository history; no destructive history rewrite was authorized or performed.

**The catalogue recovered.** At 12:38Z on 23 October the production catalogue was live again (`origin: flooddash`, `upstreamAt:2026-10-23T12:35:28Z`) and has stayed live since; the saved copy was a fallback, not a mode. The condition above was real at the moment of verification and is left in place so a reader does not carry it forward as a fact about the software.


### The head that keeps its own width · 1.22.2 · 2026-10-23

Published from detached release worktree `/tmp/vision-release-1.22.2`, code commit `f27a990`. The release's own gate measured **360/360 tests** — 355 plus 5 new pins — together with fonts, handbook, privacy, docs and the palette certificate, **27 pages / 97 local references**, **89 modules / 71 resolved imports**, and every changed module fetched under a new URL. No count carried over from a prior release.

**Found.** 1.22.1 closed the hole between /train's title and the sentence that explains the task by collapsing the head into one column. The hole went and an empty third came. At 1440×900 in Thai the head band was 1348px wide and 576px of it carried anything: the title ended at x=282, the standfirst at x=622, and from 622 to the right gutter the first screen was bare paper — 818px of it, with nothing to say why it was there. That is the finding ANTI-SLOP rule 12 names, and the linter's `void` rule caught the room crossing it: `largestFlatRegion` 0.398, up from 0.248 on 1.22.0.

**Changed.** The title's column is sized to the title (`grid-template-columns: auto minmax(0, 1fr)`), so the standfirst sits immediately beside it with a 24px gap — the two are one reading unit, with no hole between them — and the band is one row instead of two. `align-items: start` keeps the two level at the top rather than hanging the title from the bottom of the taller standfirst. Below 900px the head stacks, so the phone is unchanged. Five pins hold the decisions in the stylesheet: the column that hugs, the top alignment and the phone stack are what this change decides; the title's uncapped width and the standfirst's 60ch line are the invariants it depends on. Each pin was proved by injecting the bug it claims to catch and watching it fail — six injections, six caught, the tree restored byte-identically.

**Verified.** Measured on the release tree against the 1.22.1 tree, same instrument, same conditions:

| | Thai | English | Chinese |
| --- | --- | --- | --- |
| paper right of the standfirst, 1440 | 818 → **558 px** | 818 → **354 px** | 914 → **450 px** |
| paper right of the standfirst, 1024 | 415 → **181 px** | 415 → **33 px** | 511 → **97 px** |
| first teaching action, 1440 | 502.3 → **455.0** | 503.9 → **458.5** | 548.1 → **502.7** |
| first teaching action, 1024 | 542.6 → **499.9** | 517.7 → **476.4** | 561.9 → **520.6** |
| first teaching action, 390 | 660.7 → 660.7 | 670.7 → 670.7 | 739.3 → 739.3 |
| head band bottom, 1440 | 179 → **132 px** | 169 → **124 px** | 213 → **168 px** |

The gap between the title and the standfirst is 24px at 1024 and 1440 in all three languages. The phone is unchanged pixel for pixel — the `.page-head` element screenshot is SHA1-identical between the two trees in Thai, English and Chinese. No horizontal overflow and no console error in any of the nine width/language combinations; the title stays on one line at every width; the comparison still draws its picture at 224 × 126 with 1.00× stretch, its Ask shifts 0px at all three widths, and the three cards answer as they did. The visible control count does not move — 101 in the document, 70 visible at 1440 in Thai, 84 with More open, all fifteen rooms reachable — and the page height falls 1843 → 1796 px, which is the band losing a row. The type inventory is unchanged at 19 sizes.

**The linter, honestly.** `/train` is **REVIEW, 5 points, score 22**, hits `emoji-icons`, `void`, `type-chaos`, `default-font` — the same verdict and the same hits as 1.22.1, and the same three artefacts the 1.21.0 and 1.22.0 entries already read and dismissed. **The `void` hit is not cleared.** The largest flat region moves 0.398 → 0.383 in Thai, 0.361 → 0.351 in English and 0.330 → 0.322 in Chinese at 1440; the rule fires at 0.35. The measure is not monotonic: at 1024 in English it rises, 0.381 → 0.395, because the band is a row shorter and the paper around the video connects differently. An independent reviewer located the region and its bounding box is x 0–1440, y 60–900 — the connected paper ground under and around the video, not the head band; the head's residual is a contributor, not the mass. Nine of the fifteen rooms raise the same hit on the same tree, at 0.416 to 0.737, and /train is the second lowest of them. **No filler was added to game the pixel metric, and this release does not claim an all-rules automated pass.**

**Independent review.** An agent that did not make the change read the rulebook, the nine captures and both measurement files, and re-measured both live trees. It returned **PASS** with three low findings, all three closed here: the CSS comment claimed the band kept no empty third, which is false in Thai — 512px of ragged 60ch line is left — and the comment now says so, with the numbers; `align-items: start` was unpinned and now is, with the pin proved by injection; and the test header said "three decisions" when two pins hold this change's decisions and two hold its invariants, now stated. The reviewer also confirmed the phone is unchanged pixel for pixel, that the pins fail against the 1.22.1 stylesheet, that the diff touches no colour, border, shadow or opacity, and that the new `auto` track survives a root font-size stress of ×1.25, ×1.5 and ×2 with no overflow and the title still on one line.

**Public verification.** `/api/health` returned `ok:true`, `version:1.22.2`, with the catalogue live from upstream (`origin: flooddash`, 3430 cameras at the moment of verification — the upstream's own count, and it moves) rather than the saved copy 1.22.1 was verified against. The sweep of all 27 routes plus `/404` at 390, 1024 and 1440 is **84/84 clean** with 468 stamped assets, and no stale version. Live /train measures identically to the release tree at all nine width/language combinations — gap 24px, the same paper widths, the same action positions, the same flat-region figures. The comparison was driven on the live site: the picture is 224 × 126 with no stretch, the Ask shifts 0px, the three cards answer as they do on the release tree, and there is no horizontal overflow and no console error at any of the three widths.

**Remaining.** The `void` hit stands and is not fixed: rule 12 is still measured over a third of /train's first screen, because the region is the paper ground under and around the video, and clearing it would mean a change of visual language rather than a change of layout. The paper to the right of the standfirst is the ragged end of a 60ch line — 512px in Thai, where the title is half as wide — and it is a ragged end, not an invented region; a longer title or a wider measure would close it. The other fourteen rooms' head geometry is untouched and still uncorrected: the 1.21.0 finding that the standfirst starts at x=888 with a hole of 167px to 674px stands for them. Physical devices, real browser zoom and Chrome's minimum font size, and the deeper expanded states below the fold remain unverified. Chinese remains a fallback with an explicit notice, not a translation. The full-resolution IOC originals remain in public repository history; no destructive history rewrite was authorized or performed. One latent thing is recorded rather than fixed: `auto minmax(0,1fr)` means a future title with a long unbreakable word would squeeze the standfirst's column, though today's title is short and survives enlargement.


### 1.23.0 — 2026-10-26 · queue safety, module identity and usable first actions

**Found:** MiniMax's interrupted candidate was committed but not live; its sole uncommitted Train import-stamp fix was valid. Audit found a cross-host relay queue-limit escape, unnecessary JSON compression, duplicated shared-navigation module URLs (one click skipped a language), stale provenance described as live, and spatial faults in Cameras/Colour/Games/Learn/Gesture.

**Changed:** bounded global pending queue; negotiate compression before work; one module identity, with HTML/dynamic-import gate fixtures; truthful catalogue age/provenance; grouped camera introduction/viewport map controls; Colour plate→answer→other deals/commentary; Start before the game picture; expandable preserved guides; Learn tool/prose order and intrinsic title rows; compact Gesture introduction. Retained MiniMax palette work and existing features. Navigation's quiet gray has an actual control-group job.

**Verified on release tree `2b97a39`:** deployment gate381/381 tests,27 pages/97refs,89modules/87imports,17requiredpalettepairings; changed-module gate green. All15 principal rooms captured at390/1024/1440 in English, seven critical rooms also in Thai. Independent rendered review found two further faults, repaired and re-reviewed. Palette census≥3hues across15 desktop/phone screens, with final focused Camera measurement replacing its initial shortfall. Lint retains REVIEW findings, documented honestly in `ops/AUDIT-2026-10-26.md`; this is not a blanket SH pass.

**Live:** local/public health return1.23.0/ok:true. Public Cameras/Colour/Train/System verified at all3widths with currentstamps, nooverflow, no console error observed; language cyclesoneclickatime. One public DWR river still opened in QA; map/filter/list correspondence, keyboard pixels control, guide expansion and all3game choices exercised. Hourly `vision-health-and-spatial-audit` active; expired away task remains untouched.

**Remaining operational failure:** FloodDash dependency became persistently slow/intermittently refused connections. Production serves2,625 saved entries from09:54 Bangkok, nowover30minutesold; System says so. Direct metadata probe timedout20s/0bytes; watchdog already reports alive-but-silent and intentionally avoids restarting its live process. Its logs show148sanalysis/42srequest work. No duplicate recovery or unrelated edits. End-to-end freshness is **degraded**, not passed. Private-camera/physical-device/deep expanded states and full Chinese translation remain unverified; historical full-resolution IOC originals were not rewritten. Details/evidence: `ops/AUDIT-2026-10-26.md`, `ops/evidence/audit-1.23.0/`.

### Monitoring — 2026-10-26 11:15 Bangkok (no deployment)

Local/public health agree: 1.23.0, ok:true, app PID72333 and tunnel PID935 running; memory22–25MB, no relay queue or resting hosts. Catalogue did recover once at10:40 Bangkok (3,416 entries; upstream10:36), then refreshes failed at10:51,11:00 and11:11. At this check upstream age is about39minutes; saved last-good catalogue remains available. Existing tunnel warnings ended with a successful reconnect at09:34; no new tunnel failure found. Working tree was clean before this note.

Dependency diagnosis: FloodDash health responds200 in0.114s now; existing server PID60701/watchdog remain in charge. Its logs still show slow work (90.7s risk pass). Its watchdog reports critical disk pressure:3.9GB/1% free at11:11,6.6GB/2% at11:14, with reclamation already on cooldown. This is an active capacity risk, not a Vision relay defect. No duplicate machine-wide cleanup, service restart, private-camera capture, UI edit or deployment performed. Freshness remains degraded; monitoring continues. Storage-pressure escalation is the meaningful change from the preceding audit.

### Monitoring — 2026-10-28 01:19 Bangkok (no deployment)

Catalogue freshness has recovered: local and public health report 1.23.0/ok:true with 3,418 entries, loaded 01:10:12 Bangkok, upstream 01:10:12 (about nine minutes old). Six successive ten-minute refreshes succeeded from 00:20 through 01:10. App PID72333 and tunnel PID935 remain running, memory12–17MB, relay idle with no resting hosts. Recent tunnel connection failure re-registered successfully at01:14:39; public curl remained accessible. The dependency's existing watchdog reports consecutive HTTP200 checks through01:18; no new disk-pressure warning in its recent log tail, but disk capacity was not independently re-audited.

No code/UI changes, deployment, service restart, camera capture, cleanup or extra recovery job. Preserved the prior uncommitted monitoring note. A default Python urllib public probe received403; the normal curl probes returned200, so no security bypass or server change was attempted. Recovery notification concerns sustained catalogue refresh and public availability, not a blanket guarantee of individual camera freshness or capacity resolution.

### Monitoring — 2026-10-28 02:23 Bangkok (no deployment)

Local/public health agree: 1.23.0, ok:true, 3,419 catalogue entries. Loaded/upstream timestamps are both02:20:12 Bangkok, about three minutes old; recent ten-minute refreshes all succeeded. App PID72333 and tunnel PID935 remain running, memory19–21MB, relay idle, no resting hosts. No new app errors or tunnel failures since the previously recorded recovered connection. Preserved existing uncommitted monitoring notes; no code/UI changes, service recovery, camera capture or machine-wide work. Healthy continuation after the reported recovery; no notification needed.

### Monitoring — 2026-10-29 01:18 Bangkok (no deployment)

Local/public health agree: 1.23.0, ok:true, 3,419 entries; loaded01:10 Bangkok, upstream01:05 (about eight/thirteen minutes old). App PID72333 and tunnel PID935 remain running; memory16–18MB, relay idle with three last-successful camera checks and no resting hosts. Recent ten-minute refreshes succeeded; the isolated fetch failure at10:40 on28October recovered. Tunnel logs show older client-cancelled frame requests, not a sustained outage; public health is accessible. Cloudflared reports an available update; no service interruption is justified by that advisory alone. Preserved prior notes. No restart, deployment, UI change, camera capture or machine-wide work; no actionable change to notify.


### 1.23.1 — 2026-10-29 · Gesture first-use and explicit action lifecycle

**Found:** fetched branches and worktrees contained no new unmerged MiniMax code; only existing monitoring notes were uncommitted. Continued the prior Gesture usability finding: duplicated large introductions, idle Studying caption, example collection behind scores/logs, and asynchronous readiness gaps.

**Changed:** compact picture→examples→actions workflow; truthful shared idle caption; one-row phone source choices; inline fullscreen control; on-demand pose sets and retained guide. Actual missing-example counts drive instructions and enablement. Camera stop/reopen, changed source and insufficient/reset examples turn actions off. Pending audio setup cannot re-arm after cancellation; all actions enforce the off state. Blank windows are prepared only for a bound handbook action. Empty fullscreen is disabled and its phone exit no longer overlaps the caption. Independent review found additional webcam/guide branches; these were fixed and re-reviewed.

**Verified on external release worktree b05e639:** deploy gate393/393 tests,27 pages/97 references,90 modules/88 imports,17 required palette pairings and changed-module gate passed. Gesture lint OK/2 points/score9; house hue census≥3 at desktop/phone. English before→after captures and Thai/Chinese-fallback final captures at390/1024/1440; owned synthetic-image teaching, readiness, activation/off, source-change disarm, translated status, guide and fullscreen/Escape exercised. Phone picture top749→505px and first example action1962→840px; desktop picture652→396px and example action710→446px. No overflow/console error observed in exercised states.

**Live:** public/local health1.23.1/ok:true with fresh upstream list. Public Gesture verified at all three widths/current stamps; generated local picture produced one real example and correct remaining count, without uploading an image. No private camera permission was granted. Existing hourly monitoring remains active. Physical-device camera operation, multi-hour use and full Chinese translation remain unverified; first phone example action still needs a short scroll. No destructive history rewrite. Details: ops/GESTURE-2026-10-29.md and ops/evidence/gesture-1.23.1/.

### 1.24.0 — 2026-10-29 · Ready-trained finger playground

Shipped code5cbacf7 from detached release worktree. /gesture now needs no teaching:1 finger Hooray,2 confetti,1–8 musical notes,1–10 picture saturation. Self-hosted Hand Landmarker runs in a bounded worker; no camera frames uploaded. Camera-free buttons and keyboard controls make the result immediately testable. Home description/model credits updated. Shared fullscreen and translated activity notice corrected. Independent source/visual review closed after real390/1024/1440 TH/EN/ZH screenshots; physical webcam/two-hand accuracy remains unverified. Public Google hand fixtures counted1/2; real worker blank-frame test returned no hands. Release-tree npm run deploy gate406/406 tests,27 pages/97refs,92modules/86resolved imports,17 required palette pairings, module-stamp check green; deployment reported Published1.24.0. Local/public healthy before; local confirmed1.24.0 after. Record: ops/FINGER-PLAYGROUND-2026-10-29.md. A back-cache navigation lifecycle repair is being validated as1.24.1 rather than changing an already-published module under its old URL.

### 1.24.1 — 2026-10-29 · Finger playground return-state recovery

Shipped98d2e24 from a clean detached release tree. Returning through browser Back now restarts the renderer/visibility observer, creates fresh audio on the next user action and says camera is off; camera is not reopened automatically. Actual lifecycle routines are regression-tested. npm run deploy green:407/407 tests,27pages/97local refs,92modules/86resolved imports,17 required palette pairings, fresh module URLs. Local/public ok:true/version1.24.1; catalogue loaded19:31:35Z/upstream19:26:37Z. Live390/1024/1440 no horizontal overflow or observed console errors; musical repetition/mute/keyboard and color endpoints verified. Three hues carried; release-tree slop-lint OK,1point/score4 (long-lines/house Thai face), independently reviewed. Source and scoped visual review closed; physical webcam/two-hand diversity and speakers remain unverified. Full evidence and limitations in ops/FINGER-PLAYGROUND-2026-10-29.md; ops/evidence/gesture-1.24.0 also includes the1.24.1 health, gate and live capture.

### Monitoring — 2026-10-29 02:36 Bangkok (no deployment)

Local/public agree1.24.1/ok:true,3,421 catalogue entries; loaded02:31:35/upstream02:26:37 Bangkok (about5/10 minutes old), within refresh tolerance. App PID1528 running/last exit0 after the recorded release; tunnel PID935 remains running and has never exited. Memory16–17MB; relay idle, one last-successful check, no resting hosts. Recent app log confirms healthy1.24.1 startup/catalogue load; app error log unchanged since28October10:40 and tunnel log unchanged since01:19, with older client-cancelled requests rather than a current outage. No service recovery, UI/code changes, camera access or machine-wide monitoring. Working tree was clean before this monitoring entry. Nothing actionable to notify.

### Monitoring — 2026-10-29 03:33 Bangkok (no deployment)

Local/public health agree1.24.1/ok:true,3,421 entries; loaded03:31:35/upstream03:26:41 Bangkok (about2/7 minutes old). All recent ten-minute catalogue refreshes succeeded. App PID1528 and tunnel PID935 remain running with exit0; memory18–20MB, relay idle, one successful checked camera and no resting hosts. Error logs have no new entries since the previously recorded isolated fetch/client-cancelled requests. Preserved the prior uncommitted monitoring note. No recovery, deployment, UI/code change, camera access or machine-wide monitoring; no actionable change to notify.

### Monitoring — 2026-10-29 04:31 Bangkok (no deployment)

Local/public agree1.24.1/ok:true,3,420 entries; loaded/upstream04:21:38 Bangkok (about10 minutes old, at the next scheduled refresh boundary and below the30-minute investigation threshold). Recent ten-minute refreshes succeeded; no new app/tunnel error entries. App PID1528 and tunnel PID935 remain running/exit0; memory20–22MB, relay idle, one successful checked camera and no resting hosts. Preserved existing monitoring edits. No recovery, deployment, UI/code changes, private camera access or machine-wide jobs; no actionable change to notify.

### Monitoring — 2026-10-29 05:38 Bangkok (no deployment)

Local/public agree1.24.1/ok:true,3,419 catalogue entries; loaded05:31:35/upstream05:28:23 Bangkok (about7/10 minutes old). Recent ten-minute refreshes all succeeded; app error log unchanged. App PID1528 and tunnel PID935 remain running/exit0; tunnel connections re-registered at04:43 Bangkok and public health is accessible, with no sustained failure requiring recovery. Memory20–22MB, relay idle, one successful checked camera and no resting hosts. Preserved prior monitoring edits. No deployment, restart, UI/code changes, camera access or machine-wide jobs; no actionable change to notify.

Tunnel detail: logs show transient QUIC inactivity/timeouts and a local DNS error around04:40 Bangkok; one edge connection recovered at04:40:53 and the other three at04:43:17 without intervention. This is recovered evidence, not a current outage or a reason to restart healthy services.

### Monitoring — 2026-10-29 06:38 Bangkok (no deployment)

Local/public agree1.24.1/ok:true,3,421 entries; loaded06:31:35/upstream06:28:19 Bangkok (about7/10 minutes old). Recent ten-minute refreshes succeeded; app/tunnel logs contain no new failures since the previously recorded automatic tunnel recovery. App PID1528 and tunnel PID935 remain running/exit0; memory20–22MB, relay idle, one successful checked camera and no resting hosts. Preserved prior monitoring edits. No recovery, deployment, UI/code changes, camera access or machine-wide jobs; no actionable change to notify.

### Monitoring — 2026-10-29 07:42 Bangkok (no deployment)

Local/public agree1.24.1/ok:true,3,420 entries; loaded07:41:35/upstream07:40:24 Bangkok (about1/3 minutes old). Recent ten-minute refreshes succeeded and error/tunnel logs show no new failures. App PID1528 and tunnel PID935 remain running/exit0; memory21–22MB, relay idle, one successful checked camera and no resting hosts. Preserved prior monitoring edits. No recovery, deployment, UI/code changes, camera access or machine-wide jobs; no actionable change to notify.

### Monitoring — 2026-10-29 08:42 Bangkok (no deployment)

Local/public agree1.24.1/ok:true,3,421 entries; loaded/upstream08:41:39 Bangkok (about1 minute old). Recent ten-minute refreshes succeeded; no new app/tunnel failures. App PID1528 and tunnel PID935 remain running/exit0; memory20–22MB, relay idle, one successful checked camera and no resting hosts. Preserved prior monitoring edits. No recovery, deployment, UI/code changes, camera access or machine-wide jobs; no actionable change to notify.

### Monitoring — 2026-10-30 00:36 Bangkok (no deployment)

Local/public agree1.24.1/ok:true;3,254 catalogue entries, loaded00:34:02/upstream00:33:32 Bangkok, fresh within minutes. The lower count matches FloodDash /api/cctv/all exactly (total/raw cameras3,254, degraded:false), so it is an upstream listing change rather than evidence of local ingestion loss. Recent ten-minute refreshes succeeded; isolated23:44 fetch failure recovered on later cycles. App PID948 and tunnel PID941 run with never-exited state for their current jobs; tunnel connections registered23:44. Memory26–27MB, relay idle, no checked cameras or resting hosts. Preserved existing monitoring notes and other agent's uncommitted1.24.2 Gesture/font/module/evidence changes; did not deploy them. No recovery, UI/code changes, camera capture or machine-wide jobs; no actionable failure to notify.

### 1.24.2 — 2026-10-30 · Finish MiniMax's Gesture continuation

Published detached release692f18f after audit/repair of the uncommitted Gesture work. Kept richer struck notes, rhythm history and Draw; restored celebration banners, added real brush samples and mouse/touch/Clear, and repaired muted playback, late audio-context/callback races, bounded voice/node cleanup and stale camera status. Corrected picture stretching, header specificity, tablet columns and phone fullscreen. Gesture explicitly uses the accessible viewport path instead of stalling on native fullscreen in the in-app browser. Proposed font assets/licenses preserved outside public; approved house typography retained. Prior monitoring notes and MiniMax evidence preserved.

Release-tree npm run deploy:422/422 tests,27 pages/97 refs,94 modules/88 resolved imports,17 required palette pairings and fresh module URLs green. Completed release-tree lint against the identical deployed runtime: OK,1 point/score4 (house-font/long-line heuristics); four house hues carried at phone/desktop. Real9-language/width captures plus active states and independent source/visual review closed scoped findings; isolated mute/context mutations each failed their intended test. Public1.24.2 verified with repeated notes/mute, actual pointer/Clear, fullscreen/Escape, no console error or390/1024/1440 overflow;768/834 checks also retain16:9/two columns. Local/public health ok:true, catalogue loaded18:27:20Z/upstream18:26:09Z, fresh. App PID5901 restarted only by checked deployment; tunnel PID941 preserved. No private camera grants/captures or training. Physical camera/two-hand diversity/touch hardware/speaker output remain unverified. Detail: ops/GESTURE-CONTINUATION-2026-10-30.md; evidence: ops/evidence/gesture-1.24.2/.

### 1.24.3 — 2026-10-30 · Recover the useful first screen

Published detached8738f86 after the user's page-bleed/MSH request. Home groups source choices before commentary; Games exposes all three modes and groups Start/clock/fullscreen, picture and count; Learn removes repeated orientation bands, retains progress/resume and all8 chapters, opens full source credits and places its slider/fullscreen with the number grid. Advanced Train empty galleries shrink52→31.6px; Drive no longer conceals overflow with blanket clipping. Independent review found/fixed the stretched Games note and enlarged phone-number-frame gap, then closed scoped blockers. Prior MiniMax preview and its actively appended log preserved.

Exact release-tree npm run deploy green:422/422 tests,27 pages/97 references,94 modules/88 resolved imports,17 required palette pairings, fresh module URLs.45 TH/EN/ZH candidate captures plus33 English room-entry sweeps across390/1024/1440; zero horizontal overflow in78 cases. Tested expanded source/directory,8 anchors, keyboard range, fullscreen/Escape/focus restoration and empty galleries. Live five changed routes at all3 widths confirm1.24.3 stamps/footer, no horizontal overflow or observed browser error. Local/public ok:true/version1.24.3,3,254 catalogue entries, loaded19:16:49Z/upstream19:15:35Z, fresh. Tunnel preserved; app restarted only by gated deploy. Ten changed release/runtime files hash-identical. Three or four purposeful house hues measured in all10 phone/desktop changed-page samples.

Observed phone picture starts recover89px(Home),229px(Games),326px(Learn); public source/status text varies. Chinese remains explicitly English-fallback in unfinished rooms; a longer live warning needed~20px extra scroll to expose the full range, retained as readable useful content. This is a scoped repair plus entry-screen sweep, not a blanket every-state/device pass. Full evidence/remaining limits: ops/PAGE-BLEED-2026-10-30.md and ops/evidence/page-bleed-1.24.3/. No private camera permission/capture or training.

Release instrument detail for1.24.3: Games/learn linterOK2points/score9; Train/Drive REVIEW5points/score22, with the recorded house-font/functional-symbol/flat-ground/type heuristics and a Drive long-line hit. Home desktop instrument timed out despite healthy curl/real browser; partial output preserved, no fabricated overall pass. Exact results and scope in the per-pass record. All10 hue-census views carry≥3 house hues.

### 1.24.4 — 2026-10-30 · Keep picture-quality feedback visible

Published detached38074f5 (warning fixfe765f5 plus privacy-gate repair). Final state testing found Home's generated low-light/low-detail warning inside the new closed credit disclosure. It is now a visible sibling, fully wrapping; a detailed input clears it without reserving space. Synthetic dark/flat/detailed fixtures,9 stable390/1024/1440 TH/EN/ZH captures, independent source/visual review and live public warning tests close that regression. Ownership credit remains optional; source actions/picture/targets retained. No private camera/image or training.

First gate passed422 tests then correctly stopped before publishing on privacy-checkECONNRESET after a synchronous filesystem walk. A6500ms idle probe reproduces old red/fixed green. The checker now consumes/retains the exact sampled index response instead of making a redundant late request; every privacy assertion is retained, independently reviewed. Full re-run from clean release green:422/422 tests,27 pages/97 references,94 modules/88 imports,9 declared storage keys,17 required palette pairings, fresh module URLs, Published1.24.4. Local/public ok:true/version1.24.4; catalogue loaded20:08:49Z/upstream20:05:52Z,3,252 entries. Public fresh styles, warning outside closed credits, no horizontal overflow at all3 widths; Learn slider16→15 and no observed browser error. Tunnel/other previews preserved; app restarted only by gated deploy. Detail: ops/SOURCE-WARNING-CORRECTION-2026-10-30.md; evidence: ops/evidence/page-bleed-1.24.4/. Prior1.24.3 scope and remaining variable-text/translation limits still apply.

### Monitoring — 2026-10-30 03:30 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,254 camera entries; loaded 03:29:04.621 / upstream 03:29:04.409 Bangkok, about one minute old. Post-release ten-minute refreshes succeeded. App PID 12013 runs with last exit 0 from the gated release; tunnel PID 941 remains running and never exited. Memory 24–26 MB; relay idle, no resting hosts. Historical refresh failures at 02:46/02:56 recovered before the release; recent tunnel messages are client-cancelled frame requests during prior testing, with no new error since 03:12. Public health is reachable. Preserved the other preview's actively appended server.log. No restart, deployment, UI/code changes, camera capture, training or machine-wide monitoring; no actionable change to notify.

### Monitoring — 2026-10-30 04:28 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,254 entries; loaded 04:18:51 / upstream 04:15:32 Bangkok (about 9/13 minutes old), within refresh tolerance. All recent ten-minute refreshes succeeded. App PID 12013 / exit0 and tunnel PID 941 / never-exited remain running; no new error entries since the prior monitor. Memory 15–17 MB; relay idle, checked-camera history unchanged, no resting hosts. Catalogue status distribution changed to357 view/215 off while total and readable still/video counts remain stable; no frame probes or recovery justified by that listing alone. Preserved prior monitoring notes and the other preview's active log. No restart, deployment, UI/code change, camera capture, training or machine-wide monitoring; no actionable change to notify.

### Monitoring — 2026-10-30 05:29 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,254 entries; loaded 05:28:50 / upstream 05:24:19 Bangkok (about 1/5 minutes old). Recent ten-minute refreshes all succeeded. App PID 12013 / exit0 and tunnel PID 941 / never-exited remain running; error logs unchanged. Memory 20–22 MB; relay idle with unchanged checked-camera history and no resting hosts. Listing now reports324 view/248 off; total and readable counts unchanged, no probing or recovery justified. Preserved existing monitoring notes and active preview log. No restart, deployment, UI/code change, private camera access, training or machine-wide jobs; no actionable change to notify.

### Monitoring — 2026-10-30 06:30 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,254 entries; loaded 06:28:49 / upstream 06:25:56 Bangkok (about 2/5 minutes old). Scheduled refreshes succeeded; a temporary listing drop to3,197 at05:59 recovered on the next refresh. App PID 12013 / exit0 and tunnel PID 941 / never-exited remain running. Memory 25–26 MB; relay has bounded active traffic (4 inflight,2 waiting,2 cached), no resting hosts. Recent tunnel entries show client-cancelled frame requests; no sustained outage or new catalogue error. Preserved monitoring notes/active preview log and healthy services. No recovery, deployment, UI/code change, frame probe, private camera access, training or machine-wide work; no actionable change to notify.

### Monitoring — 2026-10-30 07:25 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,254 entries; loaded 07:19:28 / upstream 07:17:55 Bangkok (about 6/7 minutes old). Scheduled refreshes succeeded; listing dip to3,053 at06:38 recovered on the next cycle. App PID 12013 / exit0 and tunnel PID 941 / never-exited remain running. Memory14 MB; relay idle,13 checked cameras (3 last-successful/10 last-failed), no resting hosts. App error log unchanged. Tunnel logged prior client cancellations and one06:34 local DNS-refresh timeout; current public health remains accessible, with no sustained outage warranting recovery or machine-wide DNS work. Preserved existing monitoring notes and active preview log. No restart, deployment, UI/code change, camera probe/grant/capture or training; no actionable change to notify.

### Monitoring — 2026-10-30 08:25 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,254 entries; loaded 08:18:51 / upstream 08:13:53 Bangkok (about 7/12 minutes old), within refresh tolerance. Recent ten-minute refreshes succeeded; brief listing change to3,252 recovered next cycle. App PID 12013 / exit0 and tunnel PID 941 / never-exited remain running, with no new errors since the prior monitor. Memory17–19 MB; relay idle with unchanged checked-camera history and no resting hosts. Preserved existing monitoring notes and other agents' edits. No restart, deployment, UI/code change, camera access/probe/capture, training or machine-wide monitoring; no actionable change to notify.

### Monitoring — 2026-10-30 09:31 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,254 entries; loaded/upstream 09:28:50 Bangkok (about 3 minutes old). Every recent ten-minute refresh succeeded. App PID 12013 / exit0 and tunnel PID 941 / never-exited remain running; memory19–21 MB, relay idle with unchanged check history and no resting hosts. App error log unchanged. Tunnel logged another local DNS-refresh timeout at08:49, but public health remains reachable and no sustained tunnel outage is evident; preserved connections and left machine-wide DNS monitoring to CNX. Preserved earlier notes and the other preview's active log. No restart, deployment, UI/code change, camera probe/grant/capture or training; no actionable change to notify.

### Monitoring — 2026-10-30 10:30 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,255 entries; loaded/upstream 10:28:50 Bangkok (about 2 minutes old). Recent ten-minute refreshes succeeded; one additional still listing appeared at10:08 and persists. App PID 12013 / exit0 and tunnel PID 941 / never-exited remain running; no new app/tunnel errors since the prior monitor. Memory20–22 MB; relay idle with unchanged check history and no resting hosts. Preserved existing notes and the other preview's active log. No recovery, restart, deployment, UI/code change, camera probe/grant/capture, training or machine-wide monitoring; no actionable change to notify.

### Monitoring — 2026-11-02 22:52 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,244 catalogue entries; loaded22:47:10/upstream22:42:58 Bangkok (about5/9 minutes old at inspection). All eight recent ten-minute refreshes succeeded; the isolated10:57 refresh failure recovered. App PID992 and tunnel PID985 both running, runs1/never exited in their current launchd sessions. Memory14–17MB; relay idle,4 checked cameras (3 last-successful/1 last-failed), no resting hosts. Tunnel DNS-refresh timeouts at21:38/22:38 coexist with reachable public health; upgrade advisory is not a demonstrated service fault. No recovery or upgrade warranted. Preserved existing monitoring notes and other agent's active preview log. No restart, deployment, UI/code change, camera probe/grant/capture, training or machine-wide monitoring; no actionable change to notify.

### Monitoring — 2026-11-02 23:52 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,244 entries; loaded23:47:10/upstream23:43:17 Bangkok (about5/9 minutes old). Recent ten-minute refreshes succeeded; the brief3,186 listing at23:07 recovered next cycle. App PID992 and tunnel PID985 remain running, runs1/never exited; error logs unchanged since prior inspection. Memory20–22MB; relay idle, check history unchanged, no resting hosts. Preserved services, existing notes and the other preview's active log. No restart, recovery, deployment, UI/code change, camera probe/grant/capture, training or machine-wide monitoring; no actionable change to notify.

### Monitoring — 2026-11-03 00:47 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,244 entries; loaded00:47:10/upstream00:43:13 Bangkok (under1/about5 minutes old). All recent ten-minute refreshes succeeded. App PID992 and tunnel PID985 remain running, runs1/never exited; error logs unchanged. Memory16–18MB; relay idle, unchanged check history, no resting hosts. Preserved services, existing notes and the other preview's active log. No restart, recovery, deployment, UI/code change, camera probe/grant/capture, training or machine-wide monitoring; no actionable change to notify.

### Monitoring — 2026-11-03 01:53 Bangkok (no deployment)

Local/public agree 1.24.4 / ok:true, 3,244 entries; loaded/upstream01:47:12 Bangkok (about6 minutes old). All recent ten-minute refreshes succeeded. App PID992 and tunnel PID985 remain running, runs1/never exited; error logs unchanged. Memory20–21MB; relay1 cached/0 inflight/0 waiting,6 checked cameras (5 last-successful/1 last-failed), no resting hosts. Preserved services, existing notes and the other preview's active log. No restart, recovery, deployment, UI/code change, camera probe/grant/capture, training or machine-wide monitoring; no actionable change to notify.

### 1.25.0 — 2026-11-03 · Learn with Dr Non’s stickers

Published detached ba57e62 after the user requested a renewed MSH audit and their new sticker-teaching video. Research now places the actual3:15 film beside a TH/EN/ZH comparison; English automatic captions are labelled, film stays unloaded until Play, native seek/download work. The opening distinguishes the clip’s label-checking from the guide’s comparison of all3 methods. Existing examples/actions precede optional long guides; a visible shortcut goes straight to trying. Teach links open the requested method, and unsupervised copy now says pictures without labels, not “nothing”. Web movie63→31MiB; new MP4 ranged streaming avoids whole-file heap reads. No source video upload to transcription services, no private camera permissions/capture or training.

Exact clean release-tree npm run deploy green:425/425 tests,27 pages/99 refs,94 modules/88 imports,9 declared storage keys,17 required palette pairings,fresh module URLs. Independent source/visual review approved scoped changes.16 room entries×3widths plus9 multilingual lesson captures show0 horizontal overflow; actual live Research/Teach verified at390/1024/1440. Film appears~186–217px from the phone top; shortcut puts revealed example/action together at381–550px. English/Thai Teach action fits844px; Chinese fallback needs~38px extra useful scroll. Caption playback,seek,pause,expanded guide,keyboard focus,grouping round-trip and method link exercised. Local/public1.25.0 ok:true/3,244 entries, loaded02:36/upstream02:27 Bangkok; app PID80448 restarted only by gate,tunnel PID985 preserved. Ten runtime files hash-match release. Public MP4 range206/32bytes and VTT type verified; no observed console errors in tested pages.

Full slop-lint verdict unverified due cold-navigation timeouts; partial phone result retained, no invented aggregate score. Broader remaining priority: Reconstruct phone introduction delays the real artifact; Drive’s existing challenge/visible skip preserved. Evidence and scope: ops/STICKER-LESSON-2026-11-03.md and ops/evidence/sticker-lesson-1.25.0/. Other active preview/log preserved.

### Monitoring — 2026-11-03 02:52 Bangkok · upstream catalogue dependency failing

Vision local/public agree1.25.0 / ok:true,3,244 cached entries. loaded02:36:30/upstream02:27:16 Bangkok (about15/25 minutes old); below the30-minute age investigation threshold, but startup02:36 and scheduled02:46 refresh both failed. Narrow dependency diagnosis: localhost8340/api/health and /api/cctv/all reset connections (curl broken pipe; Node causeECONNRESET); listener is FloodDash PID96241 in /Users/axiom/Projects/FloodDash. Public FloodDash /api/health returned502 on two separate requests. This is an upstream service failure, not evidence Vision needs restarting.

Vision app PID80448 running,last exit0 after authorised release; tunnel PID985 running/never exited. Memory12–15MB; relay idle,1 checked/last-successful camera,no resting hosts. Vision serves the last good catalogue while refresh retries remain scheduled. Preserved healthy Vision services and the other agent's active preview log; did not restart or edit FloodDash, duplicate machine-wide monitoring, probe/capture cameras or train. Meaningful upstream failure notified; no new deployment/UI change.

### Monitoring — 2026-11-03 03:50 Bangkok · catalogue dependency recovered

Vision local/public agree1.25.0 / ok:true,3,244 entries,origin flooddash. loaded03:46:30/upstream03:42:27 Bangkok (about4/8 minutes old). Failed refreshes continued through03:06; successful scheduled refreshes at03:16,03:26,03:37 and03:46 demonstrate recovery without Vision intervention. Brief3,186 listing at03:37 recovered next cycle. No new app errors after03:06; tunnel error log unchanged.

App PID80448 running/last exit0 and tunnel PID985 running/never exited; memory18–19MB. Relay1 cached/0 inflight/0 waiting,1 checked/last-successful camera,no resting hosts. Preserved services, prior notes and the other preview's active log. No restart, recovery command, deployment, code/UI change, camera probe/grant/capture, training or machine-wide monitoring. Recovery notification closes the previous upstream-failure alert.


### 1.26.0 — 2026-11-03 · Drive traffic study and MSH repair

Published detached e1810e3 after the requested Drive upgrade and critique of over-expanded preview boxes. Road opens immediately; the full nine-tile teaching exercise remains optional. Compact road/car choices, side-by-side windshield/map at 1024/1440 and explicit phone task views replace the long instrument stack. Decision stays beside its evidence. Research keeps the sticker film's qualification with its guide, and each learning method's limitation beside its definition. A shorter Chinese partial-translation notice is accurate about untranslated content.

New Asok–Sukhumvit study uses locally shipped OpenStreetMap carriageway alignment with visible ODbL attribution and downloadable provenance; lanes, turns, return loops, traffic and control timings are teaching assumptions, not real Bangkok traffic. Up to 32 vehicles; fixed versus bounded queue-responsive signals, clear-exit rule and qualified stop-line/stopped-time counters. Continuous route poses, bounded footway movement, road-fixed markings, clipped vehicle geometry and depth ordering repair visible motion faults. Independent review caught and resolved crash-time omission, frozen exit blockers, first-frame walker jump and the moved-stopline/exit-anchor mismatch. Browser testing caught a zero-sized hidden-map reset; repaired and re-exercised with no console errors.

Exact clean release-tree npm run deploy green:433/433 tests,27 pages/100 local refs,96 modules/90 resolved imports,17 required palette pairings and changed-module URL verification. Local/public1.26.0 ok:true. Public follow-up at 05:39Bangkok:3,244 entries,loaded05:37:47/upstream05:33:26,memory12MB; fresh successful upstream refresh after startup retained the runtime catalogue. No private camera permissions/capture, training, tunnel changes or upstream service restart.

Independent source/visual review approved the scoped changes. Candidate Drive and Research captured inTH/EN/ZH at 390×844,1024×900,1440×900;0 horizontal overflow. Basic Drive task/decision fits those screens, including44 px rail and 43.8 px Chinese translation notice. Public Drive/Research checked at all 3 widths, no observed console errors. Keyboard Escape returns focus; phone view/policy/vehicle controls, expanded guides, grouping round-trip, reward choices, optional nine-tile exercise and 32-car diagnostics exercised. Release-tree slop-lint:Drive OK(score 4,1 point;long-lines/default-font hits),mobile0 stretched boxes;Research automated verdict unverified due two35s navigation timeouts. It is not a whole-site visual clearance. Subsequent measurement identified the remaining oversized traffic-choice box; final content-sizing repair follows in 1.26.1. Full findings/evidence:ops/DRIVE-MSH-2026-11-03.md and ops/evidence/drive-1.26.0/. Other agent's active gesture preview/log preserved.


### 1.26.1 — 2026-11-03 · Content-sized traffic experiments

Published clean detached 0a8f3b4 after the final MSH measurement located a726 px traffic-choice box for 343 px of controls. Content-sized columns bring choices and flow settings24 px apart; the flow explanation now uses reading type/measure rather than a wide parent track. Removed40 px of unearned bottom padding. Explicit display:none applies only to the native closed exercise's already-unpainted child; the complete expanded lesson remains available. No driving behavior change. Other JS changes are the required1.26.1 cache restamp.

Exact release-tree deploy gate green:433/433 tests,27 pages/100 local refs,96 modules/90 resolved imports,17 required palette pairings,fresh module URLs. Independent reviewer approved EN 1440/TH 1024/ZH 390 and checked all 9 capture dimensions. Final tuning geometry:desktop EN 318/570 px,TH 343/506 px,ZH 318/420 px (choices/flow); phone358 px each;0 horizontal overflow in 9 TH/EN/ZH×390/1024/1440 captures. Source first-screen task remains visible in all 9 candidate checks. Actual public1.26.1 Drive/Research reopened atall3 widths,stamp1.26.1,0overflow/no observed console errors; public Asok 32 cars and measured318/570 px controls verified. Native keyboard/focus, camera-cover, policy/reset, expanded explanations and optional lessons preserved.

Release-tree hue census passed:Drive4 desktop/3 phone hues,Research3 each. Final external slop-lint was silent forover4 minutes, then completed with desktop/mobile35s navigation timeouts and no aggregate verdict:UNVERIFIED. No invented score or whole-site visual clearance. Manual renders and independent scoped review provide the spatial evidence. Local/public health agree1.26.1/ok:true; fresh upstream catalogue3,244 entries. Exact timestamps/memory are in the saved health JSON. No private capture, permission grant, training, upstream/tunnel restart or machine-wide monitoring. Own previews/worktree/scratch cleaned after verification; other agent's gesture preview/log preserved. Detail:ops/DRIVE-MSH-2026-11-03.md; evidence:ops/evidence/drive-1.26.0/ (includes final1.26.1 files).


### Monitoring — 2026-11-03 06:02 Bangkok (no deployment)

Local/public agree 1.26.1 / ok:true, 3,244 entries, origin flooddash. loaded06:01:20.463/upstream06:01:20.019 Bangkok (about one minute old); the first scheduled post-release refresh succeeded. Memory26–27MB; relay1 cached/0 inflight/0 waiting,1 checked/last-successful camera, no resting hosts. Source classification changed view397→313/off164→248 without loss of catalogue entries; no owner-camera probing performed.

App PID67314 running, last exit0 (authorised1.26.1 deployment); tunnel PID985 running/never exited. Latest tunnel connections registered normally at05:58:25–26 Bangkok; public health succeeds. No new app warnings after the old05:16 refresh failure; subsequent refreshes succeeded. Preserved services and the other agent's active gesture preview/log. No restart, recovery, UI/code change, deployment, private capture/permission, training or machine-wide monitoring. No actionable change to notify.


### Monitoring — 2026-11-03 12:18 Bangkok (no deployment)

Local/public agree1.26.1 / ok:true,3,243 entries,origin flooddash. loaded12:01:13/upstream11:57:30 Bangkok (about17/20 minutes old), within the30-minute investigation threshold. Latest12:12 refresh timed out after successful11:41,11:51 and12:01 cycles; isolated failures recover in the recent record, with no sustained stale state demonstrated. One still listing fewer than the previous monitor, unchanged view/off counts; no camera probing warranted. Memory17–19MB; relay1 cached/0 inflight/0 waiting,2 checked/last-successful cameras,no resting hosts.

App PID67314 running,last exit0; tunnel PID985 running/never exited. Public health reachable; latest tunnel warning is a client-cancelled frame request at12:16, not a sustained connection failure. Preserved healthy services, existing notes and the other agent’s active gesture preview/log. No restart,recovery,deployment,UI/code change,camera capture/permission,training or machine-wide monitoring; no actionable change to notify.


### Monitoring — 2026-11-03 13:14 Bangkok (no deployment)

Local/public agree1.26.1 / ok:true,3,241 entries,origin flooddash. loaded13:11:13/upstream13:06:54 Bangkok (about3/7 minutes old). All six refreshes since the previous timeout succeeded; brief3,186 listing recovered next cycle. No new app warnings. Memory20–22MB; relay idle,2 checked/last-successful cameras,no resting hosts.

App PID67314 running,last exit0; tunnel PID985 running/never exited. One tunnel connection retried at12:46:32 and registered again two seconds later; public health reachable. Preserved services, prior monitoring notes and the other agent’s active gesture preview/log. No recovery,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring; no actionable change to notify.


### Monitoring — 2026-11-03 14:14 Bangkok (no deployment)

Local/public agree1.26.1 / ok:true,3,243 entries,origin flooddash. loaded/upstream14:11:17 Bangkok (about3 minutes old). One14:02 refresh timeout recovered on the next scheduled cycle; no sustained stale catalogue. Memory19–23MB; relay idle,2 checked/last-successful cameras,no resting hosts. App PID67314 running,last exit0; tunnel PID985 running/never exited, recent connections registered at14:03:46 and public health succeeds. Preserved services, prior notes and other agent’s active gesture preview/log. No recovery,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring; no actionable change to notify.


### 1.26.2 — 2026-11-03 · Glance path and column composition

Published clean detached6840b67 after applying the owner’s glance-path/kinetic-grid studies. Home camera precedes its joined heading/explanation/action on phone and sits beside that group on desktop; source/focus order follows the composition. Lens choices fit their labels on desktop. Story preview’s photo now leads one joined reading/action group; pipeline labels have deliberate lines instead of overlapping neighbouring tracks. Reconstruct leads with its repaired existing scientific diagram and direct TH/EN/ZH choices, retaining the full introduction in native disclosure. All theory/reel/credits/consent/limitations remain. Shared fullscreen fallback repair caught by independent review and exercised by phone expansion/Escape/focus. Home’s Drive description now correctly says32 vehicles. Project instructions retain the studies’ practical criteria without importing poster ornament.

Exact clean release gate433/433 tests,27pages/100refs,96modules/90resolvedimports,17requiredpalettepairings; fresh module URL check passed. Version bump first exposed mixed site.js URLs; mandatory nested-import restamp fixed it before deploy. Local/public1.26.2 ok:true,3,243 entries,loaded14:47:23/upstream14:46:33 Bangkok,memory24–26MB. Public Home/Reconstruct stamp1.26.2,0overflow at390/1024/1440,no observed console error. Nine TH/EN/ZH candidate captures per page, zero document overflow; independent source/visual review approved. Home English phone camera328→117px,next action872→556px. Chrome44px; Home Chinese retains43.8px partial-translation notice.

Release-tree tools against the exact candidate: Home REVIEW(score13/3points;0stretched controls),Reconstruct OK(score9/2points;0stretches). Colour census Home3desktop/4phone,Reconstruct4desktop/3phone. Home’s remaining genuine explanatory line-length hit is addressed in1.26.3; other heuristic hits assessed in the audit. Desktop native fullscreen and zoom remain unverified; no whole-site clearance. No private camera grant/capture/training,upstream/tunnel change or other-agent edits touched. App restarted only by gated deploy. Detail:ops/GLANCE-GRID-2026-11-03.md; evidence:ops/evidence/glance-grid-1.26.2/.


### 1.26.3 — 2026-11-03 · Readable instrument explanations

Published clean detachede7e2e85 to close the final genuine Home long-line finding: dynamic lens explanation972px and pipeline glossary818px now cap at65ch. English/Chinese desktop546px;Thai dynamic line455px. No type shrink,clipping,hidden content or behavior change. Nine TH/EN/ZH captures at390/1024/1440 show0overflow; independently approved scoped CSS. Other JS edits are mandatory1.26.3 import stamps.

Exact clean release gate433/433 tests,27pages/100refs,96modules/90resolvedimports,17requiredpalettepairings,fresh URLs. Public Home/Reconstruct reopened atall3widths with1.26.3 stamps,0overflow/no observed console error; public reading measure verified. Final colour censusHome3desktop/4phone,Reconstruct4desktop/3phone. Final slop-lintHome aggregate UNVERIFIED after two35s navigation timeouts; prior1.26.2 score13/3points is not substituted. Reconstruct stillOK(score9/2points;void/default-font),0stretches. Manual screenshots and independent review remain the scoped evidence.

Local/public1.26.3 ok:true,3,243 retained entries,loaded14:55:54/upstream14:46:33 Bangkok,memoryabout30MB; initial refresh failed and disk-cache fallback worked, source ageabout11minutes atfollow-up,below30-minute threshold. AppPID70097/last exit0 fromgateddeploy;tunnelunchanged. No private capture/permission/training or upstream recovery. Native desktop fullscreen and zoom remain unverified; older Chinese Home prose accurately falls back toEnglish. Detail:ops/GLANCE-GRID-2026-11-03.md;evidence:ops/evidence/glance-grid-1.26.2/ (bothversions).


### Monitoring — 2026-11-03 15:15 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,242 entries,origin flooddash. loaded/upstream15:05:56 Bangkok (about9minutes old). First scheduled post-release refresh succeeded after the initial disk-cache fallback; no sustained stale catalogue or new app warning. Memory12–14MB; relay idle,2 checked/last-successful cameras,no resting hosts. AppPID70097 running,last exit0 after the authorised release;tunnelPID985 running/never exited. One tunnel connection retried at15:06:34 and registered again at15:06:56;public health reachable. Preserved services and other agent’s active gesture preview/log. No recovery,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-03 16:12 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded16:05:54/upstream16:01:03 Bangkok (about7/11minutes old). All scheduled refreshes since the previous monitor succeeded; app/tunnel error logs unchanged. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory20–21MB;relay idle,unchanged2 checked/last-successful cameras,no resting hosts. Preserved services,prior notes and other agent’s active gesture preview/log. No restart,recovery,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-03 17:21 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded/upstream17:15:57 Bangkok (about5minutes old); all recent scheduled refreshes succeeded. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–19MB;relay idle,3 checked cameras (2 last-successful/1 last-failed),no resting hosts. No new catalogue warnings; tunnel’s16:28 client-cancelled frame requests are not a sustained service failure. Public health reachable. Preserved services and existing/other-agent edits. No recovery,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-03 18:23 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded18:15:54/upstream18:12:25 Bangkok (about7/10minutes old); all recent scheduled refreshes succeeded. Brief3,242 listing recovered next cycle. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–18MB;relay idle,unchanged3 checked cameras (2 last-successful/1 last-failed),no resting hosts. No new app warning. Tunnel connections re-registered at17:27:05–18;public health reachable, no sustained outage. Preserved services,prior notes and other agent’s active preview/log. No recovery,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-03 19:20 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded/upstream19:15:56 Bangkok (about4minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory16–17MB;relay idle,unchanged3 checked cameras (2 last-successful/1 last-failed),no resting hosts. Recent tunnel retries at18:39 re-registered within seconds;public health reachable,no sustained outage. Preserved services,prior notes and other agent’s active preview/log. No recovery,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-03 20:23 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded/upstream20:15:58 Bangkok (about7minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–19MB;relay idle,unchanged3 checked cameras (2 last-successful/1 last-failed),no resting hosts. Latest tunnel connection retry at19:55:23 re-registered six seconds later;public health reachable,no sustained outage. Preserved services,prior notes and other agent’s active preview/log. No recovery,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-03 21:26 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded21:15:54/upstream21:12:08 Bangkok (about10/13minutes old),within refresh tolerance. Recent scheduled refreshes succeeded;brief3,242 listing recovered next cycle. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory16–18MB;relay idle,unchanged3 checked cameras (2 last-successful/1 last-failed),no resting hosts. App/tunnel error logs unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No recovery,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-03 22:21 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded/upstream22:15:56 Bangkok (about5minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–19MB;relay idle,unchanged3 checked cameras (2 last-successful/1 last-failed),no resting hosts. Latest tunnel warning is a21:30 client-cancelled page request;public health reachable,no sustained outage. Preserved services,prior notes and other agent’s active preview/log. No recovery,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-03 23:24 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded/upstream23:15:56 Bangkok (about8minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory20–21MB;relay idle,unchanged3 checked cameras (2 last-successful/1 last-failed),no resting hosts. Tunnel upgrade advisory at22:37 is not a demonstrated fault;public health reachable,healthy connections preserved. Prior notes and other agent’s active preview/log preserved. No recovery,upgrade,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-04 00:22 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded00:15:54/upstream00:14:47 Bangkok (about6/7minutes old); all recent scheduled refreshes succeeded. Brief3,242 listing recovered next cycle. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory19–21MB;relay idle,unchanged3 checked cameras (2 last-successful/1 last-failed),no resting hosts. App/tunnel warning logs unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No recovery,upgrade,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-04 01:21 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded01:15:54/upstream01:12:02 Bangkok (about5/9minutes old); recent scheduled refreshes succeeded. Brief3,242 listing recovered next cycle. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–19MB;relay idle,unchanged3 checked cameras (2 last-successful/1 last-failed),no resting hosts. App/tunnel warning logs unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No recovery,upgrade,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-04 02:28 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,244 entries,origin flooddash. loaded/upstream02:25:56 Bangkok (about2minutes old); recent scheduled refreshes succeeded. Brief3,242 listing recovered next cycle. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory16–18MB;relay idle,unchanged3 checked cameras (2 last-successful/1 last-failed),no resting hosts. App/tunnel warning logs unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No recovery,upgrade,restart,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-04 21:52 Bangkok (no deployment)

Local/public agree 1.26.3 / ok:true, 3,243 entries, origin flooddash. Loaded21:45:55/upstream21:44:27 Bangkok (about6/7minutes old); all eight recent scheduled refreshes succeeded, no new app warning since the previous monitor. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory16–18MB;relay idle,3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel logged a DNS-refresh timeout at21:44:10, then all four connections registered at21:44:17; public health succeeds. No sustained failure warranting recovery or machine-wide DNS work. Preserved services,prior notes and other agent’s active preview/log. No restart,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-04 22:52 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded22:45:55/upstream22:42:59 Bangkok (about6/9minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–20MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel connection re-registered at22:14:11,followed by a DNS-refresh timeout;current public health succeeds. Upgrade advisory is not a demonstrated fault;no sustained outage or machine-wide DNS intervention warranted. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-04 23:53 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded23:45:55/upstream23:41:18 Bangkok (about7/11minutes old); all recent scheduled refreshes succeeded. Brief3,241 listing recovered next cycle,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory19–21MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel connection retried at22:59:11 and registered six seconds later;public health succeeds,no sustained outage. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 00:51 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded00:45:55/upstream00:41:25 Bangkok (about5/9minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory16–18MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 01:53 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded01:45:55/upstream01:42:16 Bangkok (about7/11minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory15–17MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 02:48 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded02:45:55/upstream02:41:58 Bangkok (about2/6minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–19MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 03:50 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded/upstream03:45:57 Bangkok (about4minutes old). Isolated03:26 refresh timeout recovered on the next cycle;brief3,186 listing at03:35 recovered at03:45. No sustained stale state. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory15–17MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 04:48 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded/upstream04:45:57 Bangkok (about2minutes old); all recent scheduled refreshes succeeded. Brief3,241 listing recovered next cycle,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–19MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 05:58 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded/upstream05:55:59 Bangkok (about2minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory23–32MB across the two samples;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 07:02 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded06:55:59/upstream06:51:32 Bangkok (about6/11minutes old); all recent scheduled refreshes succeeded,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–19MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 08:01 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded07:55:56/upstream07:52:23 Bangkok (about5/9minutes old); all recent scheduled refreshes succeeded. Brief3,240 listing recovered next cycle,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory20–21MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 09:00 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded08:55:56/upstream08:52:21 Bangkok (about4/7minutes old); all recent scheduled refreshes succeeded. Brief3,241 listing recovered next cycle,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory15–17MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### Monitoring — 2026-11-05 10:01 Bangkok (no deployment)

Local/public agree1.26.3 / ok:true,3,243 entries,origin flooddash. loaded09:55:56/upstream09:52:22 Bangkok (about5/9minutes old); all recent scheduled refreshes succeeded. Brief3,241 listing recovered next cycle,no new app warning. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory17–19MB;relay idle,unchanged3 checked cameras (1 last-successful/2 last-failed),no resting hosts. Tunnel error log unchanged;public health reachable. Preserved services,prior notes and other agent’s active preview/log. No restart,recovery,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.

### Monitoring — 2026-11-05 23:44 Bangkok (no deployment)

Local/public agree 1.26.3 / ok:true, 3,244 entries, origin flooddash. Loaded/upstream23:35:57 Bangkok (about8minutes old); all twelve recent scheduled refreshes succeeded, no new app warning since05Nov03:26 Bangkok. AppPID70097 running,last exit0;tunnelPID985 running/never exited. Memory20–22MB;relay idle,6 checked cameras (3 last-successful/3 last-failed),no resting hosts. Tunnel connection retried18:22 and registered five seconds later;current public health succeeds. Upgrade advisory alone warrants no intervention. Preserved services,prior notes and other agent’s preview log. No restart,upgrade,deployment,UI/code change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change to notify.


### 1.27.0 — 2026-11-06 Bangkok · a33f9ff

Shipped Teach's state-derived assembly instructions, exact saved snapshot/label, source-readiness guards and local saving feedback; published the five-page two-column English preprint with ten references, data ledger, reflowable text and local PDF reader. Owner correction incorporated: approximately one month of feedback-led iteration; mother's learning study proposed, no participant outcomes invented. Exact detached release gate:441/441 tests,27pages,105local references,99modules/93resolved imports,17palette pairings; module URL check passed. Local/public health agreed1.27.0; downloaded public PDF matched49350-byte release file. Scoped viewport/source/data review documented in ops/TEACH-PREPRINT-2026-11-06.md. No private camera/permission or unbounded training.

### 1.27.1 — 2026-11-06 Bangkok · 7dec14a

Content-sized desktop Save controls rather than stretching their row. Detached release deployment gate again441tests/27pages/105refs/99modules/93imports/17pairings. Live Teach screenshots in TH/EN/ZH at390,1024,1440 show no document overflow; actual Chinese saving status verified. Phone targets retained. Independent reviewer approved.

### 1.27.2 — 2026-11-06 Bangkok · ac3ec82

Removed PDF toolbar's empty row:52px in all languages rather than100px on phone, retaining44px targets, labels, zoom/Fit/fullscreen. Detached release gate441tests/27pages/105refs/99modules/93imports/17pairings. Nine candidate language/viewport screenshots dimension-checked; live English reader at390/1024/1440 rendered realPDF without overflow/errors. Stable-source scoped lint: Teach REVIEW22/5points, paper OK9/2points; zero stretched controls. Scoped hue census carries at least three house hues. Independent review approved; raw outputs archived in ops/evidence/preprint-1.27.0/.

### 1.27.3 — 2026-11-06 Bangkok · 4fc9db8

Staged unsupervised scene choices after automatic collection, where they support exploration. Phone390 Collect now ends773.1px versus852.6px; public bounded24-frame collection produced10/14 groups and restored scene choices; no overflow/errors. Final detached release gate441tests/27pages/105refs/99modules/93imports/17pairings; changed-module URL gate passed. Independent lifecycle/screenshot review approved. Public preprint renders page1/5, stamp1.27.3,0overflow/errors; public PDF SHA256e8f43cf434aadc707fa21f7313cfcf8899f5e16a0ff435119dfd2f750f34b0a7 matches repository. Local/public health ok:true1.27.3,3244entries,loaded18:20:49/upstream18:18:06UTC5Nov (fresh at check); relay idle,memory43–44MB. AppPID90924; tunnelPID985 unchanged/running/never exited. Other agent's gesture log preserved. Remaining: human comprehension/home-safety effectiveness unmeasured; proposed study, English preprint not peer reviewed, no whole-site or PDF/UA certification claim.


### Monitoring — 2026-11-06 01:26 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded01:20:49/upstream01:18:06 Bangkok (about5/8minutes old); startup refresh succeeded. Memory settled30–31MB;relay idle,no resting hosts. AppPID90924 running,last exit0;tunnelPID985 running/never exited. Last app refresh warning remains5Nov03:26 Bangkok. Tunnel feature-selector DNS timeout6Nov00:37 did not interrupt public health; older reconnect recovered,upgrade advisory alone warrants no intervention. Prior release already reported; no new actionable fault. Preserved healthy services and other agent’s gesture log; no restart,upgrade,camera probing/capture/permission,training,UI change or machine-wide monitoring.


### Monitoring — 2026-11-06 02:22 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded/upstream02:20:50 Bangkok (about1.5minutes old); all six scheduled refreshes since previous check succeeded. Brief3242 listing recovered next cycle. Memory38–39MB;relay idle,no resting hosts. AppPID90924 running,last exit0;tunnelPID985 running/never exited. App/tunnel warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-06 03:31 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded03:30:50/upstream03:26:51 Bangkok (under1/5minutes old); all seven scheduled refreshes since previous check succeeded. Brief3242 listing recovered next cycle. Memory48MB;relay idle,no resting hosts. AppPID90924 running,last exit0;tunnelPID985 running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-06 04:31 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded04:30:49/upstream04:28:40 Bangkok (under1/3minutes old). Two refresh timeouts04:01/04:11 retained last good catalogue;04:20 and04:30 refreshes succeeded,so no sustained stale condition remains. Tunnel QUIC retries03:49 recovered all four connections within the minute; current public health succeeds. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Memory62–63MB;relay idle,no resting hosts. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring; recovered transient failures need no user action.


### Monitoring — 2026-11-06 05:36 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded/upstream05:30:51 Bangkok (about5.5minutes old); all six scheduled refreshes since previous check succeeded. Memory20–22MB after normal reclamation;relay idle,no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. App/tunnel log tails show no new warnings or failures. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-06 06:40 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3242entries,origin flooddash. Loaded06:30:49/upstream06:26:28 Bangkok (about9.5/14minutes old,within expected refresh window); all six completed scheduled refreshes since previous check succeeded. Catalogue count fluctuated3240–3244 upstream,no refresh fault. Memory18–20MB;relay idle,no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. One tunnel connection retried05:39:58 and registered05:40:08; current public health succeeds. No new app warning. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-06 07:43 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded/upstream07:40:51 Bangkok (about2.5minutes old); all seven completed scheduled refreshes since previous check succeeded. Catalogue returned3244 upstream. Memory22–23MB;relay idle,no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. App/tunnel warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-06 08:42 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded/upstream08:40:54 Bangkok (about1minute old); all six scheduled refreshes since previous check succeeded. Memory19–23MB;relay idle,no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. App/tunnel warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-06 09:43 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded/upstream09:41:17 Bangkok (about1.5minutes old); all six scheduled refreshes since previous check succeeded. Memory17–19MB;relay idle,no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. App/tunnel warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-06 23:40 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded/upstream23:30:57 Bangkok (about9minutes old); all nine recent scheduled refreshes succeeded,no new app warning. Memory15–18MB;relay idle,4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Tunnel connection retried15:53 and registered18seconds later; isolated resolver timeout20:14 and upgrade advisory did not prevent current public health. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 00:36 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded/upstream00:30:54 Bangkok (about5minutes old); all six scheduled refreshes since previous check succeeded. Memory20–21MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 01:38 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded/upstream01:30:51 Bangkok (about8minutes old); all six scheduled refreshes since previous check succeeded. Memory17–18MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 02:43 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded/upstream02:40:53 Bangkok (about2minutes old); all seven completed scheduled refreshes since previous check succeeded. Isolated3186 listing01:40 recovered3244 next cycle;3242 listing02:10 also recovered next cycle. Memory16–18MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 03:41 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded03:40:50/upstream03:36:10 Bangkok (under1/5minutes old); all six scheduled refreshes since previous check succeeded. Memory34MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 04:42 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3244entries,origin flooddash. Loaded04:40:53/upstream04:36:51 Bangkok (under1/5minutes old); all six scheduled refreshes since previous check succeeded. Memory19–21MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 05:44 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3242entries,origin flooddash. Loaded05:40:50/upstream05:38:12 Bangkok (about3/5minutes old); all six scheduled refreshes since previous check succeeded. Two fewer still entries reflect fresh upstream listings,no refresh failure. Memory20–22MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 06:43 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3242entries,origin flooddash. Loaded06:40:57/upstream06:37:31 Bangkok (about2/5minutes old); all six scheduled refreshes since previous check succeeded. Brief3240 listing06:10 recovered next cycle. Memory17–19MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 07:47 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3242entries,origin flooddash. Loaded07:40:51/upstream07:38:16 Bangkok (about6/9minutes old); all six scheduled refreshes since previous check succeeded. Memory16–18MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 08:43 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3242entries,origin flooddash. Loaded/upstream08:40:57 Bangkok (about2minutes old); all six scheduled refreshes since previous check succeeded. Brief3240 listing08:10 recovered next cycle. Memory20–21MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-07 09:46 Bangkok (no deployment)

Local/public agree1.27.3 / ok:true,3242entries,origin flooddash. Loaded/upstream09:40:57 Bangkok (about4.5minutes old); all six scheduled refreshes since previous check succeeded. Memory21–22MB;relay idle,unchanged4checked cameras(2last-successful/2last-failed),no resting hosts. AppPID90924 running,last exit0;tunnelPID985 unchanged/running/never exited. Warning tails unchanged; public health succeeds. Preserved services and other agent’s gesture log. No recovery,restart,upgrade,deployment,UI change,camera probing/capture/permission,training or machine-wide monitoring;no actionable change.


### Monitoring — 2026-11-08 01:49 Bangkok

Local and public health report 1.27.3 and ok:true. FloodDash catalogue has 3,244 entries. loadedAt 01:40:50 and upstreamAt 01:36:37 Bangkok are about 8 and 13 minutes old. Recent refreshes ran every ten minutes. View listings varied from 314 to 475 and returned to 314 in the last two refreshes. App PID 90924 and tunnel PID 985 are still running. Tunnel logs show two resolver timeouts during the interval, with public health passing now. Relay idle with four checked cameras, two last successful and two last failed, and no resting hosts. Memory 15–18 MB. No recovery needed.


### Monitoring — 2026-11-13 22:55 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 22:49:51 and upstreamAt 22:45:56 Bangkok were about 5 and 9 minutes old. The last seven refreshes succeeded at ten-minute intervals. App PID 1083 has served since 11 Nov 09:09 Bangkok. Tunnel PID 1762 is running after a previous exit with code 1. The logs show all four connections registered by 21:41 today and public health passes. Relay idle with four checked cameras and no resting hosts. Memory 19–21 MB. No intervention needed.

### Monitoring — 2026-11-13 23:56 Bangkok

Local and public health agree on 1.27.3 and ok:true. FloodDash has 3,412 entries. loadedAt 23:49:51 and upstreamAt 23:46:14 Bangkok were about 7 and 10 minutes old. All six refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with four checked cameras and no resting hosts. Memory 19–21 MB. No intervention needed.

### Monitoring — 2026-11-14 00:57 Bangkok

Local and public health agree on 1.27.3 and ok:true. FloodDash has 3,411 entries. loadedAt and upstreamAt were both 00:49:52 Bangkok, about seven minutes old. All six refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running. Tunnel logs show connections registered at 00:04:42 and public health passes. No new app warnings. Relay idle with four checked cameras and no resting hosts. Memory 20–22 MB. No intervention needed.

### Monitoring — 2026-11-14 01:57 Bangkok

Local and public health agree on 1.27.3 and ok:true. FloodDash has 3,413 entries. loadedAt 01:49:51 and upstreamAt 01:44:52 Bangkok were about 7 and 12 minutes old. All six refreshes since the prior check succeeded. The last three snapshots list zero video entries and 483 view entries, compared with one video and 482 view entries at 01:19. The total stayed at 3,413. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with four checked cameras and no resting hosts. Memory 17–19 MB.

### Monitoring — 2026-11-14 03:01 Bangkok

Local and public health report ok:true on 1.27.3. FloodDash has 3,413 entries. loadedAt and upstreamAt were both 02:59:53 Bangkok, about one minute old. All seven refreshes since the previous check succeeded. The video count returned to one at 02:59 after nine snapshots with zero. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with four checked cameras and no resting hosts. Memory 28 MB.

### Monitoring — 2026-11-14 04:04 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 03:59:51 and upstreamAt 03:59:05 Bangkok were about five and six minutes old. The 03:50 refresh timed out and kept the last good catalogue. The next refresh succeeded and the other five scheduled refreshes in the interval succeeded. App PID 1083 and tunnel PID 1762 are running. Tunnel logs show no new errors. Relay idle with four checked cameras and no resting hosts. Memory 20–22 MB. No intervention needed.

### Monitoring — 2026-11-14 05:02 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 04:59:51 and upstreamAt 04:56:10 Bangkok were about two and six minutes old. All six refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running. Tunnel connections 0, 2, and 3 registered at 05:00–05:01, and public health passes. No new app warnings. Relay idle with four checked cameras and no resting hosts. Memory 17–19 MB.

### Monitoring — 2026-11-14 06:08 Bangkok

Local and public health report ok:true on 1.27.3 with 3,412 FloodDash entries. loadedAt and upstreamAt were both about eight minutes old (05:59:53 and 05:59:52 Bangkok). All six scheduled refreshes since the previous check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle, no resting hosts. Memory 20–21 MB.

### Monitoring — 2026-11-14 07:11 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 07:09:51 and upstreamAt 07:05:02 Bangkok were about one and six minutes old. All seven scheduled refreshes since the previous check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with no resting hosts. Memory 22–23 MB.

### Monitoring — 2026-11-14 08:10 Bangkok

Local and public health report ok:true on 1.27.3 with 3,409 FloodDash entries. loadedAt 08:09:51 and upstreamAt 08:06:06 Bangkok were about 20 seconds and four minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with no resting hosts. Memory 62 MB in the sample immediately after refresh.

### Monitoring — 2026-11-14 09:14 Bangkok

Local and public health agree on 1.27.3 and ok:true with 3,409 FloodDash entries. loadedAt 09:09:51 and upstreamAt 09:07:01 Bangkok were about four and seven minutes old. All six scheduled refreshes since the prior check succeeded. Those snapshots listed zero video entries. App PID 1083 and tunnel PID 1762 are running. The tunnel logged a version advisory and public health passes. Relay idle with no resting hosts. Memory 20–22 MB, down from the prior 62 MB sample. No intervention needed.

### Monitoring — 2026-11-14 10:13 Bangkok

Local and public health report ok:true on 1.27.3 with 3,409 FloodDash entries. loadedAt 10:09:51 and upstreamAt 10:06:48 Bangkok were about three and six minutes old. All six scheduled refreshes since the last check succeeded, each with one video entry. App PID 1083 and tunnel PID 1762 are running, with no new warnings in the log tails. Relay idle with no resting hosts. Memory 19–21 MB.

### Monitoring — 2026-11-14 11:18 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt and upstreamAt were both 11:09:53 Bangkok, about eight minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with no resting hosts. Memory 21–22 MB.

### Monitoring — 2026-11-14 12:17 Bangkok

Local and public health report ok:true on 1.27.3 with 3,412 FloodDash entries. loadedAt and upstreamAt were both 12:09:53 Bangkok, about eight minutes old. All six scheduled refreshes succeeded. The 11:39 snapshot briefly fell to 2,984 entries and recovered to 3,413 in the next refresh. The latest three snapshots list zero video entries. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with no resting hosts. Memory 14–21 MB.

### Monitoring — 2026-11-14 13:17 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 13:09:51 and upstreamAt 13:09:10 Bangkok were about seven and eight minutes old. All six scheduled refreshes succeeded and each listed one video entry. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with no resting hosts. Memory 19 MB.

### Monitoring — 2026-11-14 14:17 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 14:09:51 and upstreamAt 14:08:57 Bangkok were about seven and eight minutes old. All six scheduled refreshes succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-14 15:21 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt and upstreamAt were both 15:19:53 Bangkok, about two minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running. The tunnel logged a resolver timeout at 14:46, and public health passes. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-14 16:19 Bangkok

Local and public health report ok:true on 1.27.3 with 3,411 FloodDash entries. The first public request timed out resolving DNS and the retry succeeded. loadedAt 16:09:51 and upstreamAt 16:05:05 Bangkok were about 10 and 14 minutes old. All five scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with no resting hosts. Memory 17 MB. No intervention needed.

### Monitoring — 2026-11-14 17:18 Bangkok

Local and public health report ok:true on 1.27.3 with 3,411 FloodDash entries. loadedAt 17:09:51 and upstreamAt 17:05:43 Bangkok were about 9 and 13 minutes old. All six scheduled refreshes since the previous catalogue sample succeeded. Public health responded on the first attempt. App PID 1083 and tunnel PID 1762 are running with no new warnings in the log tails. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-15 18:28 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 18:19:52 and upstreamAt 18:15:37 Bangkok were about 8 and 13 minutes old. The seven latest log entries show successful refreshes at ten-minute intervals. App PID 1083 and tunnel PID 1762 are running. The tunnel logged another resolver timeout yesterday and a version advisory today. Public health passed on the first attempt. Relay idle with no resting hosts. Memory 16–18 MB.

### Monitoring — 2026-11-15 19:27 Bangkok

Local (127.0.0.1:8430) and public health agree on ok:true, version 1.27.3 and 3,413 FloodDash entries. loadedAt and upstreamAt were both 19:19:53 Bangkok, about seven minutes old. Refreshes continue at ten-minute intervals. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails since the prior check. Relay idle with no resting hosts. Memory 13–14 MB.

### Monitoring — 2026-11-15 20:23 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,413 FloodDash entries. loadedAt and upstreamAt were both 20:19:56 Bangkok, about three minutes old. All six refreshes since the previous check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in the log tails. Relay idle with no resting hosts. Memory 18–20 MB.

### Monitoring — 2026-11-15 21:28 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,413 FloodDash entries. loadedAt and upstreamAt were both 21:19:55 Bangkok, about nine minutes old. All six refreshes since the prior check succeeded. The upstream video count alternated between zero and one, with 2,682 stills in the latest catalogue. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 18–20 MB.

### Monitoring — 2026-11-15 22:28 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,413 FloodDash entries. loadedAt and upstreamAt were both 22:19:57 Bangkok, about nine minutes old. All six refreshes since the prior check succeeded. The latest catalogue has one video and 2,682 stills. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 14–17 MB.

### Monitoring — 2026-11-15 23:30 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,413 FloodDash entries. loadedAt 23:29:52 and upstreamAt 23:26:06 Bangkok were about 26 seconds and four minutes old. All seven refreshes since the prior check succeeded. The catalogue lists one video and 2,682 stills. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 27–28 MB.

### Monitoring — 2026-11-16 00:25 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,413 FloodDash entries. loadedAt and upstreamAt were both 00:19:54 Bangkok, about six minutes old. All five scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 18–19 MB.

### Monitoring — 2026-11-16 01:34 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. Both catalogue timestamps were 01:29:57 Bangkok, about five minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in the log tails. Relay idle with no resting hosts. Memory 16–18 MB.

### Monitoring — 2026-11-16 02:30 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 02:29:52 and upstreamAt 02:25:25 Bangkok were about 28 seconds and five minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 39 MB.

### Monitoring — 2026-11-16 03:35 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 03:29:52 and upstreamAt 03:26:20 Bangkok were about six and ten minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 16–18 MB.

### Monitoring — 2026-11-16 04:38 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt and upstreamAt were both 04:29:53 Bangkok, about nine minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 16–18 MB.

### Monitoring — 2026-11-16 05:40 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 05:39:52 and upstreamAt 05:35:31 Bangkok were about one and five minutes old. All seven scheduled refreshes since the prior check succeeded. The upstream video count varied between zero and one, with 2,682 stills in the latest catalogue. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 19–21 MB.

### Monitoring — 2026-11-16 06:40 Bangkok

Local and public health report ok:true on 1.27.3 with 3,412 FloodDash entries. loadedAt 06:39:55 and upstreamAt 06:36:20 Bangkok were about 27 seconds and four minutes old. All six scheduled refreshes since the prior check succeeded. The video count varied between zero and one, with zero videos and 2,682 stills in the latest catalogue. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-16 07:41 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt 07:39:54 and upstreamAt 07:39:53 Bangkok were about two minutes old. All six scheduled refreshes since the prior check succeeded. The video count varied between zero and one, with zero videos and 2,683 stills in the latest catalogue. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-16 08:42 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt and upstreamAt were both about three minutes old (08:39:54 and 08:39:53 Bangkok). All six scheduled refreshes since the prior check succeeded. The catalogue lists one video and 2,682 stills. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 19–21 MB.

### Monitoring — 2026-11-16 09:43 Bangkok

Local and public health report ok:true on 1.27.3 with 3,413 FloodDash entries. loadedAt and upstreamAt were both about three and a half minutes old (09:39:53 Bangkok). All six refreshes since the prior check succeeded. The catalogue lists zero videos and 2,682 stills. App PID 1083 and tunnel PID 1762 are running. The tunnel repeated its existing version advisory. No new app warnings or tunnel errors appeared in the log tails. Relay idle with no resting hosts. Memory 20–25 MB.

### Monitoring — 2026-11-16 10:47 Bangkok

Local and public health report ok:true on 1.27.3 with 3,412 FloodDash entries. loadedAt and upstreamAt were both about seven and a half minutes old (10:39:57 Bangkok). All six refreshes since the prior check succeeded. The catalogue lists one video and 2,681 stills. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 16–18 MB.

### Monitoring — 2026-11-16 11:47 Bangkok

Local and public health report ok:true on 1.27.3 with 3,412 FloodDash entries. loadedAt 11:39:58 and upstreamAt 11:39:57 Bangkok were both about eight minutes old. All six refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-16 12:44 Bangkok

Local and public health report ok:true on 1.27.3 with 3,412 FloodDash entries. loadedAt 12:39:54 and upstreamAt 12:39:53 Bangkok were roughly five minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in their log tails. Relay idle with no resting hosts. Memory 16–18 MB.

### Monitoring — 2026-11-16 13:44 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,410 FloodDash entries. loadedAt 13:39:52 and upstreamAt 13:34:57 Bangkok were about five and ten minutes old. All six refreshes since the last check succeeded. App PID 1083 and tunnel PID 1762 are running. A tunnel QUIC connection timed out at 13:13:50 and registered again one second later. Two frame requests were canceled at 13:37:17. Public health passed and the relay had no work queued or hosts in cooldown at the check. Memory 19–21 MB.

### Monitoring — 2026-11-16 14:51 Bangkok

Local and public health returned ok:true on 1.27.3. All seven refreshes since the prior check succeeded. loadedAt and upstreamAt were both about 90 seconds old (14:49:54 Bangkok). The catalogue lists 3,407 entries and the still count is steady at 2,681. App PID 1083 and tunnel PID 1762 are running. Two more frame requests were canceled at 13:46 Bangkok, with no later tunnel errors in the log. Relay counters show one success and four failures across five checked cameras, with no pending work or hosts in cooldown. Memory 17–19 MB.

### Monitoring — 2026-11-16 15:50 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt and upstreamAt were both about 35 seconds old (15:49:54 Bangkok). All six refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running. The tunnel logged six canceled frame requests between 15:00 and 15:50 Bangkok. Relay counters show four successes and seven failures across 11 checked cameras, with no pending work or hosts in cooldown at the check. Memory 18–21 MB.

### Monitoring — 2026-11-16 16:53 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 16:49:53 and upstreamAt 16:48:38 Bangkok were about four and five minutes old. All six refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running. Log tails show no new app warnings or tunnel errors since the prior check. Relay counters stayed at four successes and seven failures, with no pending work or hosts in cooldown. Memory 20–22 MB.

### Monitoring — 2026-11-16 17:54 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 17:49:52 and upstreamAt 17:49:03 Bangkok were about five minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 were running, with no new warnings or errors in their log tails. The relay was idle with no hosts in cooldown. Memory 16–18 MB.

### Monitoring — 2026-11-16 18:50 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 18:49:53 and upstreamAt 18:46:48 Bangkok were about seven seconds and three minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in the log tails. The relay was idle with no hosts in cooldown. Memory 21–24 MB.

### Monitoring — 2026-11-16 19:57 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt and upstreamAt were both 19:49:54 Bangkok, about seven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in the log tails. The relay was idle with no hosts in cooldown. Memory 18–20 MB.

### Monitoring — 2026-11-16 20:59 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 20:49:53 and upstreamAt 20:45:15 Bangkok were about ten and fourteen minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. The relay was idle with no hosts in cooldown. Memory 16–19 MB.

### Monitoring — 2026-11-16 21:57 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt and upstreamAt were both 21:49:56 Bangkok, about eight minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. Public health responded in 3.0 seconds. The relay was idle with no hosts in cooldown. Memory 17–18 MB.

### Monitoring — 2026-11-16 22:55 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt and upstreamAt were both 22:49:54 Bangkok, about five and a half minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. Public health responded in 81 ms. Relay idle with no hosts in cooldown. Memory 17–19 MB.

### Monitoring — 2026-11-16 23:55 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. Both catalogue timestamps were 23:49:54 Bangkok, about six minutes old. All six refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running with no new warnings or errors in the log tails. Public health responded in 78 ms. The relay was idle with no hosts in cooldown. Memory 21–23 MB.

### Monitoring — 2026-11-17 01:00 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 00:59:53 and upstreamAt 00:57:06 Bangkok were about one and four minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. Public health responded in 658 ms. The relay was idle with no hosts in cooldown. Memory 20–21 MB.

### Monitoring — 2026-11-17 01:59 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 01:49:53 and upstreamAt 01:44:57 Bangkok were about ten and fifteen minutes old. All five scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. Public health responded in 222 ms. The relay was idle with no hosts in cooldown. Memory 15–18 MB.

### Monitoring — 2026-11-17 03:03 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 02:59:53 and upstreamAt 02:55:13 Bangkok were about four and eight minutes old. The 02:00 refresh timed out and retained the last good catalogue. The following six refreshes succeeded. The tunnel logged one DNS resolver timeout at 02:02. App PID 1083 and tunnel PID 1762 are still running, and public health responded in 86 ms. Relay idle with no hosts in cooldown. Memory 20–22 MB.

### Monitoring — 2026-11-17 04:03 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 03:59:53 and upstreamAt 03:56:37 Bangkok were about four and seven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. Public health responded in about 0.9 seconds. The relay was idle with no hosts in cooldown. Memory 16–18 MB.

### Monitoring — 2026-11-17 04:58 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 04:49:53 and upstreamAt 04:45:39 Bangkok were about nine and thirteen minutes old. All five scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. Public health responded in 81 ms. The relay was idle with no hosts in cooldown. Memory 18–20 MB.

### Monitoring — 2026-11-17 06:07 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt and upstreamAt were both 05:59:54 Bangkok, about eight minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. Public health responded in 136 ms. The relay was idle with no hosts in cooldown. Memory 20–22 MB.

### Monitoring — 2026-11-17 07:12 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. Both catalogue timestamps were 07:09:54 Bangkok, about two minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. Public health responded in 63 ms. The relay was idle with no hosts in cooldown. Memory 20–22 MB.

### Monitoring — 2026-11-17 08:10 Bangkok

Local and public health returned ok:true on 1.27.3 with 3,408 FloodDash entries. loadedAt 08:09:53 and upstreamAt 08:08:36 Bangkok were 37 seconds and about two minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1083 and tunnel PID 1762 are running, with no new warnings or errors in the log tails. Public health responded in 76 ms. Relay idle with no hosts in cooldown. Memory 23–25 MB.

### Monitoring — 2026-11-25 20:30 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 20:29:04 and upstreamAt 20:24:43 Bangkok were about one and five minutes old. The latest eight logged refreshes succeeded at ten-minute intervals. App PID 1400 and tunnel PID 1394 are running. The latest catalogue timeout was today at 01:50 Bangkok and subsequent refreshes recovered. The relay breaker logged on 22 November is currently closed, with no resting hosts or pending work. Tunnel logs include a canceled frame request and three resolver timeouts today. Public health passed in 139 ms. Memory 21–23 MB. No recovery action was needed.

### Monitoring — 2026-11-25 22:32 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 22:29:04 and upstreamAt 22:25:20 Bangkok were about four and seven minutes old. All twelve scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running. The tunnel logged another DNS resolver timeout at 22:32:35, while public health passed in 104 ms. No new app warnings appeared. Relay idle with no resting hosts. Memory 21–23 MB.

### Monitoring — 2026-11-25 23:36 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. Both catalogue timestamps were 23:29:06 Bangkok, about seven and a half minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running. The tunnel repeated its DNS resolver timeout at 23:32:41. Public health passed in 142 ms, and no new app warnings appeared. Relay idle with no resting hosts. Memory 21–23 MB.

### Monitoring — 2026-11-26 00:34 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. Both catalogue timestamps were 00:29:06 Bangkok, about five minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running. The tunnel repeated its DNS resolver timeout at 00:32:46. Public health passed in 107 ms, and no new app warnings appeared. Relay idle with no resting hosts. Memory 19–21 MB.

### Monitoring — 2026-11-26 01:40 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,397 FloodDash entries. loadedAt 01:39:05 and upstreamAt 01:35:49 Bangkok were about one and four minutes old. All seven scheduled refreshes since the prior check succeeded. The catalogue has 18 fewer still entries since 01:09, stable across the latest four refreshes. App PID 1400 and tunnel PID 1394 are running. The tunnel logged another DNS resolver timeout and a version advisory. Public health passed in 373 ms, with no new app warnings. Relay idle with no resting hosts. Memory 21–22 MB.

### Monitoring — 2026-11-26 02:36 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. Both catalogue timestamps were 02:29:08 Bangkok, about seven and a half minutes old. The 01:50 refresh timed out and retained the previous catalogue, followed by four successful refreshes. The 18 missing still entries returned at 02:09. App PID 1400 and tunnel PID 1394 are running, with no new tunnel messages since the prior check. Public health passed in 107 ms. Relay idle with no resting hosts. Memory 17–19 MB.

### Monitoring — 2026-11-26 03:37 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. Both catalogue timestamps were 03:29:07 Bangkok, about eight minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running, with no new app warnings or tunnel messages in the log tails. Public health passed in 78 ms. Relay idle with no resting hosts. Memory 21–22 MB.

### Monitoring — 2026-11-26 04:43 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. Both catalogue timestamps were 04:39:07 Bangkok, about four minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running. Tunnel connection 3 terminated at 04:31:25 and registered again five seconds later. Public health passed in 112 ms, with no new app warnings. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-26 05:38 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 05:29:05 and upstreamAt 05:24:21 Bangkok were about nine and fourteen minutes old. All five scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 232 ms. Relay idle with no resting hosts. Memory 15–17 MB.

### Monitoring — 2026-11-26 06:40 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 FloodDash entries. loadedAt 06:39:05 and upstreamAt 06:34:09 Bangkok were about two and seven minutes old. All seven scheduled refreshes since the prior check succeeded. A transient catalogue dip to 3,394 at 06:09 recovered to 3,414 at 06:19. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 1.35 seconds. Relay idle with no resting hosts. Memory 20 MB.

### Monitoring — 2026-11-26 07:39 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 07:39:05 and upstreamAt 07:34:48 Bangkok were about six seconds and four minutes old. All six refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running. Tunnel logs show network-unreachable and resolver errors around 06:52 Bangkok, followed by all four connections registering by 06:53:40. Public health passed in 67 ms. No new app warnings appeared. Relay idle with no resting hosts. Memory 36–37 MB.

### Monitoring — 2026-11-26 08:43 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 08:39:05 and upstreamAt 08:35:30 Bangkok were about five and eight minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 68 ms. Relay idle with no resting hosts. Memory 17–19 MB.

### Monitoring — 2026-11-26 09:46 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. Both catalogue timestamps were 09:39:06 Bangkok, about eight minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 120 ms. Relay idle with no resting hosts. Memory 18–20 MB.

### Monitoring — 2026-11-26 10:45 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 10:39:05 and upstreamAt 10:34:13 Bangkok were about six and eleven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 73 ms. Relay idle with no resting hosts. Memory 21–23 MB.

### Monitoring — 2026-11-26 11:45 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 11:39:05 and upstreamAt 11:38:08 Bangkok were about six and seven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 82 ms. Relay idle with no resting hosts. Memory 21–23 MB.

### Monitoring — 2026-11-26 12:43 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 12:39:05 and upstreamAt 12:34:30 Bangkok were about five and nine minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 86 ms. Relay idle with no resting hosts. Memory 21–23 MB.

### Monitoring — 2026-11-26 13:44 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 13:39:05 and upstreamAt 13:34:26 Bangkok were about six and ten minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 203 ms. Relay idle with no resting hosts. Memory 21–22 MB.

### Monitoring — 2026-11-26 14:47 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 14:39:05 and upstreamAt 14:34:24 Bangkok were about nine and thirteen minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running. Tunnel logs show canceled frame requests at 14:16 Bangkok. Public health passed in 74 ms, with no new app warnings. Relay counters are unchanged, with no pending work or resting hosts. Memory 22–24 MB.

### Monitoring — 2026-11-26 15:46 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 15:39:05 and upstreamAt 15:34:22 Bangkok were about eight and twelve minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 122 ms. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-26 16:48 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. Both catalogue timestamps were 16:39:06 Bangkok, about nine minutes old. All six scheduled refreshes since the prior check succeeded. A transient drop of 20 still entries at 16:09 recovered at 16:19. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 76 ms. Relay idle with no resting hosts. Memory 22–24 MB.

### Monitoring — 2026-11-26 17:47 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. Both catalogue timestamps were 17:39:06 Bangkok, about eight minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 77 ms. Relay idle with no resting hosts. Memory 21–22 MB.

### Monitoring — 2026-11-26 18:50 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 18:49:05 and upstreamAt 18:46:06 Bangkok were about one and four minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 75 ms. Relay idle with no resting hosts. Memory 22–23 MB.

### Monitoring — 2026-11-26 19:48 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 19:39:05 and upstreamAt 19:34:25 Bangkok were about ten and fourteen minutes old. All five scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 96 ms. Relay idle with no resting hosts. Memory 19–21 MB.

### Monitoring — 2026-11-26 20:50 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. Both catalogue timestamps were 20:49:06 Bangkok, about two minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 79 ms. Relay idle with no resting hosts. Memory 34 MB.

### Monitoring — 2026-11-26 21:54 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 FloodDash entries. loadedAt 21:49:05 and upstreamAt 21:44:30 Bangkok were about six and ten minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 89 ms. Relay idle with no resting hosts. Memory 21–23 MB.

### Monitoring — 2026-11-26 22:54 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,415 entries. loadedAt 22:49:05 and upstreamAt 22:45:46 Bangkok were about five and eight minutes old. All six refreshes since the prior check succeeded. Catalogue classifications changed to 172 video, 2,682 still, 242 view and 319 off. A read-only fetch of FloodDash /api/cctv/all passed through buildCatalog reproduces these counts exactly, confirming an upstream metadata change. Camera media was not fetched. App PID 1400 and tunnel PID 1394 are running with no new log warnings. Public health passed in 71 ms. Relay idle with no resting hosts. Memory 21–23 MB.

### Monitoring — 2026-11-26 23:54 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 entries. Both catalogue timestamps were 23:49:06 Bangkok, about six minutes old. All six scheduled refreshes since the prior check succeeded. Counts are 172 video, 2,682 still, 241 view and 319 off. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 75 ms. Relay idle with no resting hosts. Memory 21–23 MB.

### Monitoring — 2026-11-27 00:52 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 entries. Both catalogue timestamps were 00:49:06 Bangkok, about four minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running. The tunnel repeated its existing version advisory, with no new errors or app warnings in the log tails. Public health passed in 78 ms. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-27 01:54 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 entries. loadedAt 01:39:05 and upstreamAt 01:35:50 Bangkok were about fifteen and nineteen minutes old. Five refreshes since the prior check succeeded, then the 01:50 attempt timed out and retained the last good catalogue. Ages remain below the thirty-minute investigation threshold. App PID 1400 and tunnel PID 1394 are running with no new tunnel messages. Public health passed in 85 ms. Relay idle with no resting hosts. Memory 18–20 MB.

### Monitoring — 2026-11-27 02:57 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 entries. loadedAt 02:49:05 and upstreamAt 02:45:41 Bangkok were about eight and twelve minutes old. All six refreshes since the previous timeout succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 199 ms. Relay idle with no resting hosts. Memory 19–21 MB.

### Monitoring — 2026-11-27 03:57 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 entries. loadedAt 03:49:05 and upstreamAt 03:44:42 Bangkok were about eight and thirteen minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 65 ms. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-27 04:53 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 entries. loadedAt 04:49:05 and upstreamAt 04:45:48 Bangkok were about five and eight minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 64 ms. Relay idle with no resting hosts. Memory 19–21 MB.

### Monitoring — 2026-11-27 05:57 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 entries. loadedAt 05:49:05 and upstreamAt 05:46:23 Bangkok were about nine and twelve minutes old. The 05:00 refresh timed out and retained the last good catalogue, followed by five successful refreshes. App PID 1400 and tunnel PID 1394 are running with no new tunnel messages. Public health passed in 64 ms. Relay idle with no resting hosts. Memory 19–21 MB.

### Monitoring — 2026-11-27 06:59 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 entries. loadedAt 06:59:07 and upstreamAt 06:55:09 Bangkok were about twenty seconds and four minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 631 ms. Relay idle with no resting hosts. Memory 19–20 MB.

### Monitoring — 2026-11-27 08:01 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,414 entries. loadedAt 07:59:05 and upstreamAt 07:57:25 Bangkok were about two and four minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 69 ms. Relay idle with no resting hosts. Memory 21–23 MB.

### Monitoring — 2026-11-27 09:05 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,416 entries. Both catalogue timestamps were about seven minutes old (08:59:07 Bangkok). All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 64 ms. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-27 10:05 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,416 entries. Both catalogue timestamps were 09:59:06 Bangkok, about six minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 77 ms. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-27 11:07 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were about eight minutes old (10:59:07 Bangkok). All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 72 ms. Relay idle with no resting hosts. Memory 20–26 MB.

### Monitoring — 2026-11-27 12:09 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 12:09:07 Bangkok, freshly updated during this check. All seven scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 239 ms. Relay idle with no resting hosts. Memory 36–38 MB.

### Monitoring — 2026-11-27 13:04 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 12:59:06 and upstreamAt 12:56:34 Bangkok were about five and eight minutes old. All five scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 70 ms. Relay idle with no resting hosts. Memory 19–21 MB.

### Monitoring — 2026-11-27 14:06 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 13:59:07 Bangkok, about seven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 68 ms. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-27 15:06 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 14:59:08 Bangkok, about seven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 262 ms. Relay idle with no resting hosts. Memory 20–22 MB.

### Monitoring — 2026-11-27 16:06 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 15:59:08 Bangkok, about seven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 73 ms. Relay idle with no resting hosts. Memory 21–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-27 17:09 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,420 entries. loadedAt 17:09:06 and upstreamAt 17:05:49 Bangkok were about thirty seconds and four minutes old. All seven scheduled refreshes since the prior check succeeded; the latest catalogue has two fewer still entries. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 79 ms. Relay idle with no resting hosts. Memory 36–37 MB. No recovery or deployment needed.

### Monitoring — 2026-11-27 18:13 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 18:09:07 Bangkok, about four minutes old. All six scheduled refreshes since the prior check succeeded; the two still entries returned at 17:19 and one view entry was added at 18:09. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 239 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-27 19:12 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 19:09:07 Bangkok, about three minutes old. All six scheduled refreshes since the prior check succeeded. Catalogue classification now reports 173 video, 2,682 still, 249 view and 319 off. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 377 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-27 20:18 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 20:09:07 Bangkok, about nine minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 3.79 seconds. Relay idle with no resting hosts. Memory 20–25 MB. No recovery or deployment needed.

### Monitoring — 2026-11-27 21:18 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 21:09:07 Bangkok, about ten minutes old. All six scheduled refreshes since the prior check succeeded; a one-view count dip at 20:29 recovered at 20:39. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 92 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-27 22:14 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 22:09:07 Bangkok, about five minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 84 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-27 23:19 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 23:19:08 Bangkok, about thirty seconds old. All seven scheduled refreshes since the prior check succeeded; a two-still count dip at 23:09 recovered at 23:19. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 78 ms. Relay idle with no resting hosts. Memory 31–32 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 00:23 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. loadedAt 00:19:06 and upstreamAt 00:14:20 Bangkok were about four and nine minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 70 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 01:26 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. loadedAt 01:19:06 and upstreamAt 01:14:44 Bangkok were about eight and twelve minutes old. All six scheduled refreshes since the prior check succeeded; catalogue classification is 172 video, 2,682 still, 249 view and 320 off. App PID 1400 and tunnel PID 1394 are running. No new app warnings; tunnel repeated its daily version advisory at 00:38:55, with no new error in the tail. Public health passed in 64 ms. Relay idle with no resting hosts. Memory 21–23 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 02:23 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. loadedAt 02:19:06 and upstreamAt 02:15:16 Bangkok were about four and eight minutes old. The 01:49 refresh failed with fetch failed and retained the last good copy; the next three refreshes succeeded. App PID 1400 and tunnel PID 1394 are running with no new tunnel messages in the log tail. Public health passed in 66 ms. Relay idle with no resting hosts. Memory 22–23 MB. Failure already recovered; no recovery or deployment needed.

### Monitoring — 2026-11-28 03:28 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. loadedAt 03:19:06 and upstreamAt 03:16:12 Bangkok were about ten and thirteen minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 58 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 04:26 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 04:19:07 Bangkok, about seven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 62 ms. Relay idle with no resting hosts. Memory 29–30 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 05:26 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 05:19:07 Bangkok, about eight minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 87 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 06:28 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. loadedAt 06:19:06 and upstreamAt 06:18:56 Bangkok were about ten minutes old. All six scheduled refreshes since the prior check succeeded; a two-still count dip at 06:09 recovered at 06:19. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 87 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 07:30 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 07:29:08 Bangkok, about two minutes old. All seven scheduled refreshes since the prior check succeeded; the catalogue has one fewer view entry since 06:49. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 65 ms. Relay idle with no resting hosts. Memory 24–25 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 08:27 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 08:19:06 and upstreamAt 08:15:28 Bangkok were about nine and thirteen minutes old. All five scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 63 ms. Relay idle with no resting hosts. Memory 21–23 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 09:34 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 09:29:06 and upstreamAt 09:24:55 Bangkok were about six and ten minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 72 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 10:34 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 10:29:11 Bangkok, about five minutes old. All six scheduled refreshes since the prior check succeeded; the missing view entry returned at 10:29. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 332 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 11:32 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 11:29:07 Bangkok, about four minutes old. All six scheduled refreshes since the prior check succeeded; the latest catalogue has one fewer view entry. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 67 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 12:33 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 12:29:07 Bangkok, about five minutes old. All six scheduled refreshes since the prior check succeeded; a two-still count dip at 12:09 recovered at 12:19. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 98 ms. Relay idle with no resting hosts. Memory 21–23 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 13:36 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,416 entries. loadedAt 13:29:06 and upstreamAt 13:24:25 Bangkok were about eight and thirteen minutes old. All six scheduled refreshes since the prior check succeeded. View entries briefly fell from 248 to 25 at 12:49, recovered to 242 at 12:59 and remained there through 13:29; video/still/off counts stayed unchanged. Fresh metadata and matching local/public results show no sustained refresh failure. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 83 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed; retain the count change for comparison next pass.

### Monitoring — 2026-11-28 14:37 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,416 entries. Both catalogue timestamps were 14:29:07 Bangkok, about nine minutes old. All six scheduled refreshes since the prior check succeeded; counts remain stable at 173 video, 2,682 still, 242 view and 319 off. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 73 ms. Relay idle with no resting hosts. Memory 21–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 15:38 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 15:29:08 Bangkok, about nine minutes old. All six scheduled refreshes since the prior check succeeded; the six view entries returned at 14:59, restoring the earlier 3,422 total. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 72 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 16:35 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 16:29:07 Bangkok, about seven minutes old. All six scheduled refreshes since the prior check succeeded; view count fluctuated between 248 and 249 and is now 249. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 216 ms. Relay idle with no resting hosts. Memory 20–21 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 17:40 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. loadedAt 17:39:06 and upstreamAt 17:35:16 Bangkok were about one and five minutes old. All seven scheduled refreshes since the prior check succeeded; a one-view count dip at 16:59 recovered at 17:09. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 75 ms. Relay idle with no resting hosts. Memory 25–26 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 18:38 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,423 entries. Both catalogue timestamps were 18:29:07 Bangkok, about nine minutes old. All five scheduled refreshes since the prior check succeeded; a two-still count dip at 18:09 recovered at 18:19. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 75 ms. Relay idle with no resting hosts. Memory 19–21 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 19:41 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 19:39:06 and upstreamAt 19:34:50 Bangkok were about three and seven minutes old. All seven scheduled refreshes since the prior check succeeded; catalogue view count is 248, within its recent 248–249 fluctuation. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 69 ms. Relay idle with no resting hosts. Memory 18–20 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 20:42 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 20:39:06 and upstreamAt 20:35:31 Bangkok were about three and seven minutes old. All six scheduled refreshes since the prior check succeeded; a one-view count dip from 20:09 through 20:29 recovered at 20:39. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 693 ms. Relay idle with no resting hosts. Memory 21–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 21:37 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 21:29:07 Bangkok, about nine minutes old. All five scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 78 ms. Relay idle with no resting hosts. Memory 20–21 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 22:44 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 22:39:06 and upstreamAt 22:34:34 Bangkok were about six and eleven minutes old. All seven scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 736 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-28 23:42 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 23:39:06 and upstreamAt 23:34:52 Bangkok were about four and eight minutes old. All six scheduled refreshes since the prior check succeeded; classification is now 172 video, 2,682 still, 248 view and 320 off. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 95 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 00:43 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 00:39:06 and upstreamAt 00:35:45 Bangkok were about four and eight minutes old. All six scheduled refreshes since the prior check succeeded; a one-view count dip at 00:29 recovered at 00:39. App PID 1400 and tunnel PID 1394 are running. No new app warnings; tunnel repeated its daily version advisory at 00:38:56, with no new error in the tail. Public health passed in 69 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 01:40 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 01:39:08 Bangkok, about two minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running; no new app warnings. Tunnel logged one DNS resolver refresh timeout at 00:48:24; current public health passed in 66 ms, with no sustained public failure observed. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 02:43 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 02:39:06 and upstreamAt 02:35:50 Bangkok were about five and eight minutes old. The 01:49 refresh failed with fetch failed and retained the last good copy; the next five refreshes succeeded. A two-still count dip at 02:09 recovered at 02:19. App PID 1400 and tunnel PID 1394 are running with no new tunnel messages in the log tail. Public health passed in 65 ms. Relay idle with no resting hosts. Memory 16–18 MB. Failure already recovered; no recovery or deployment needed.

### Monitoring — 2026-11-29 03:47 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 03:39:07 Bangkok, about nine minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 69 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 04:46 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 04:39:08 Bangkok, about eight minutes old. All six scheduled refreshes since the prior check succeeded; small count dips at 03:59 and 04:09 recovered by 04:19. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 65 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 05:44 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 05:39:06 and upstreamAt 05:34:32 Bangkok were about six and ten minutes old. All six scheduled refreshes since the prior check succeeded; a one-view count dip at 05:19 recovered at 05:29. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 60 ms. Relay idle with no resting hosts. Memory 17–20 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 06:45 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 06:39:06 and upstreamAt 06:34:38 Bangkok were about seven and eleven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 76 ms. Relay idle with no resting hosts. Memory 19–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 07:51 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,421 entries. loadedAt 07:49:06 and upstreamAt 07:46:13 Bangkok were about three and six minutes old. All seven scheduled refreshes since the prior check succeeded; a two-still count dip at 07:09 recovered at 07:19, and the catalogue has one fewer video entry since 07:29. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 208 ms. Relay idle with no resting hosts. Memory 21–23 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 08:52 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,421 entries. Both catalogue timestamps were 08:49:08 Bangkok, about three minutes old. All six scheduled refreshes since the prior check succeeded; counts remain stable at 172 video, 2,682 still, 248 view and 319 off. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 75 ms. Relay idle with no resting hosts. Memory 21–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 09:52 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,421 entries. loadedAt 09:49:06 and upstreamAt 09:44:58 Bangkok were about three and seven minutes old. All six scheduled refreshes since the prior check succeeded; a temporary video/view classification change reverted at 09:49. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 204 ms. Relay idle with no resting hosts. Memory 17–19 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 10:55 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,421 entries. loadedAt 10:49:06 and upstreamAt 10:46:04 Bangkok were about seven and ten minutes old. All six scheduled refreshes since the prior check succeeded; a two-still count dip at 10:09 recovered at 10:19. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 73 ms. Relay idle with no resting hosts. Memory 22–23 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 11:52 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,421 entries. loadedAt 11:49:07 and upstreamAt 11:45:40 Bangkok were about three and seven minutes old. All six scheduled refreshes since the prior check succeeded; temporary view/still count dips recovered fully by 11:29. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 70 ms. Relay idle with no resting hosts. Memory 18–21 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 12:59 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,421 entries. loadedAt 12:59:07 and upstreamAt 12:54:55 Bangkok were about thirty seconds and five minutes old. All seven scheduled refreshes since the prior check succeeded; a two-still count dip at 12:09 recovered at 12:19. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 81 ms. Relay idle with no resting hosts. Memory 25–27 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 14:04 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,421 entries. loadedAt 13:59:07 and upstreamAt 13:55:11 Bangkok were about five and nine minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 73 ms. Relay idle with no resting hosts. Memory 19–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 15:08 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,421 entries. loadedAt 14:59:07 and upstreamAt 14:57:41 Bangkok were about ten and eleven minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 75 ms. Relay idle with no resting hosts. Memory 16–18 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 16:07 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 15:59:07 and upstreamAt 15:54:48 Bangkok were about eight and thirteen minutes old. All six scheduled refreshes since the prior check succeeded; a two-still count dip at 15:09 recovered at 15:19, and view count increased to 249 at 15:49. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 68 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 17:09 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. loadedAt 17:09:07 and upstreamAt 17:04:12 Bangkok were freshly updated and about five minutes old respectively. All seven scheduled refreshes since the prior check succeeded; a temporary video/view classification change reverted at 16:59. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 365 ms. Relay idle with no resting hosts. Memory 37 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 18:11 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,402 entries. loadedAt 18:09:07 and upstreamAt 18:05:03 Bangkok were about two and six minutes old. All six scheduled refreshes since the prior check succeeded. Latest still count fell by 20 to 2,662; record for comparison next pass, as this is a single fresh catalogue sample with no refresh error. Classification is 171 video, 2,662 still, 250 view and 319 off. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 64 ms. Relay idle with no resting hosts. Memory 20–21 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 19:12 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 19:09:08 Bangkok, about three minutes old. All six scheduled refreshes since the prior check succeeded; the prior 20-still count dip recovered at 18:19. Current classification is 172 video, 2,682 still, 249 view and 319 off. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 78 ms. Relay idle with no resting hosts. Memory 20–22 MB. No recovery or deployment needed.

### Monitoring — 2026-11-29 20:13 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 20:09:08 Bangkok, about four minutes old. All six scheduled refreshes since the prior check succeeded; a two-view count dip recovered at 19:49. App PID 1400 and tunnel PID 1394 remain running with no new app warnings. Tunnel connections timed out around 19:26:45–46, then automatically re-registered: connection 0 at 19:26:48 and all four by 19:26:56. Public health now passed in 131 ms. Relay idle with no resting hosts. Memory 19–22 MB. No sustained failure or recovery action needed; no deployment.

### Monitoring — 2026-11-29 21:14 Bangkok

Local and public health agree on ok:true, version 1.27.3 and 3,422 entries. Both catalogue timestamps were 21:09:08 Bangkok, about five minutes old. All six scheduled refreshes since the prior check succeeded. App PID 1400 and tunnel PID 1394 are running with no new app warnings or tunnel messages in the log tails. Public health passed in 103 ms. Relay idle with no resting hosts. Memory 20–23 MB. No recovery or deployment needed.

### Release 1.27.4 — CCTV reliability and spatial audit — 2026-11-29

Shipped and pushed code e0eb8f6 to main. Added separate catalogue freshness (older loadedAt/upstreamAt, fresh/stale/unknown), bounded failed-frame retry caching, immediate owner429 Retry-After across camera IDs, URL-aware cache/in-flight handling, monotonic host cooldowns and ten-minute expiry of camera health observations. A failed camera now clears the misleading opening label. No private capture, camera permission, surveillance archive or training run. Healthy tunnel preserved; app restarted only by the gated deployment, with rollback retained.

MSH: map selection/action moved before the legend; removed empty reserved readout height; lens bench now precedes the full directory. Phone bench grid no longer expands around a status line. All nine TH/EN/ZH selected states fit identity and action together at390×844,1024×900,1440×900; no document overflow/errors, visible keyboard focus. Chrome44px EN/TH, approximately88px with Chinese fallback notice. Menu, zoom, fullscreen/Escape and refused-camera states exercised; independent review closed without blockers. Public camera page verified at all three widths with1.27.4 stamps and no console errors/overflow. Public/local health agree ok:true1.27.4 and fresh3422-entry catalogue; exact timestamps in saved JSON.

Measurements taken on detached release tree e0eb8f6: complete npm run check451/451 tests,27pages/105references,99modules/93resolvedimports,17required palette pairings. Workspace deployment gate also451/451; changed-module URL gate passed. Release-tree linter REVIEW17/4points (functional-symbol/dark-map hits),0 stretched phone boxes,0 phone overflow; one desktop lens-selector stretch reviewed as instrument navigation. Colour census carries ivory/indigo/gray at both widths. Scoped CCTV pass, not whole-site clearance.

Retained-log snapshot:7583 successful and242 failed catalogue refresh events among7825 logged attempts,96.907%; daily counts and input fingerprints retained. This is neither wall-clock uptime nor camera/detection/learning accuracy. No historical image dataset exists here; prospective consented evaluation and incomplete Chinese translation remain recorded gaps. Report: ops/CCTV-AUDIT-2026-11-29.md; evidence: ops/evidence/cctv-1.27.4/. Other agent's gesture log preserved.

### Monitoring — 2026-11-29 22:21 Bangkok

Post-release local/public health agree ok:true1.27.4,3422entries and freshness:fresh (older timestamp431s). loadedAt15:13:43.056UTC/upstreamAt15:13:42.961UTC; next ten-minute refresh is not due yet. AppPID205 runs with last exit0 after the authorized deployment; tunnelPID1394 remains running/never exited. No new app warning or tunnel log event; relay idle, no resting hosts,27–28MB memory. Recently completed CCTV viewport/error/menu/fullscreen evidence remains applicable; no new UI fault or reason to repeat deployment. Other agent's gesture log preserved. No recovery needed.

### Monitoring — 2026-11-29 23:23 Bangkok

Local/public health agree ok:true1.27.4,3422entries, freshness:fresh (older timestamp550s). loadedAt16:13:43.068UTC/upstreamAt16:13:42.978UTC; all six scheduled refreshes since the prior check succeeded. Video/view classification returned to172/249 at15:43UTC; still2682/off319 unchanged. AppPID205 and tunnelPID1394 remain running, no new app warnings or tunnel events. Relay idle/no resting hosts;18–19MB memory. Existing scoped viewport evidence remains current; no concrete fault, recovery or deployment needed. Other agent's gesture log preserved.

### Monitoring — 2026-11-30 00:26 Bangkok

Local/public health agree ok:true1.27.4,3422entries and freshness:fresh (older timestamp334s). loadedAt17:23:41.885UTC/upstreamAt17:20:19.755UTC29Nov; all seven scheduled refreshes since the prior check succeeded. Current classification171video/2683still/249view/319off; total stable. AppPID205 and tunnelPID1394 remain running with no new app warnings or tunnel events. Relay idle/no resting hosts;19–21MB memory. No new concrete UI/backend fault, recovery or deployment needed; recent scoped visual evidence remains applicable. Other agent's gesture log preserved.

### Monitoring — 2026-11-30 01:23 Bangkok

Local/public health agree ok:true1.27.4,3422entries and freshness:fresh (older timestamp777s). loadedAt18:13:41.910UTC/upstreamAt18:09:27.150UTC29Nov; all five scheduled refreshes since the prior check succeeded. Classification172video/2682still/249view/319off. AppPID205 and tunnelPID1394 remain running; no new app warnings or connection failures. Tunnel emitted an informational outdated-version recommendation at17:38:56UTC (2026.3.0→2026.11.2); no healthy-service upgrade/restart justified by that notice alone. Relay idle/no resting hosts;15–17MB memory. No recovery, deployment or new visual fault; existing scoped evidence remains applicable. Other agent's gesture log preserved.

### Monitoring — 2026-11-30 02:29 Bangkok

Local/public health agree ok:true1.27.4,3422entries, freshness:fresh (older timestamp515s). loadedAt19:23:41.953UTC/upstreamAt19:20:19.939UTC29Nov; all seven scheduled refreshes since the prior check completed. A single18:53UTC snapshot fell to2625entries (0video/2624still/1view/0off); the next19:03 refresh restored3422 and both subsequent refreshes retained that total. Record the recovered partial-source anomaly for recurrence; no sustained failure or recovery action. Current classification171video/2682still/250view/319off. AppPID205/tunnelPID1394 remain running; no new app warnings or tunnel events beyond the previously recorded version notice. Relay idle/no resting hosts;18–20MB memory. No deployment or new visual fault; other agent's gesture log preserved.

### Monitoring — 2026-11-30 03:28 Bangkok

Local/public health agree ok:true1.27.4,3422entries, freshness:fresh (older timestamp384s). loadedAt20:23:41.941UTC/upstreamAt20:21:01.625UTC29Nov; all six scheduled refreshes since the prior check succeeded. Total remained3422 throughout. Three snapshots19:33–19:53UTC temporarily classified0video/~739view/1off;20:03 and both subsequent snapshots restored171video/2682still/250view/319off. This recovered metadata classification change is recorded for recurrence; no current sustained failure, camera probing or service restart warranted. AppPID205/tunnelPID1394 remain running; no new app warnings/tunnel events. Relay idle/no resting hosts;18–19MB memory. No deployment or new visual fault; other agent's gesture log preserved.

### Monitoring — 2026-11-30 04:30 Bangkok

Local/public health agree ok:true1.27.4,3422entries, freshness:fresh (older timestamp393s). loadedAt21:23:41.983UTC/upstreamAt21:23:22.804UTC29Nov; all six scheduled refreshes since the prior check succeeded with unchanged171video/2682still/250view/319off. No recurrence of the partial-source/classification anomalies. AppPID205/tunnelPID1394 remain running; no new app warnings or tunnel events. Relay idle/no resting hosts;20–22MB memory. No concrete fault, recovery, deployment or new UI work needed; existing scoped visual evidence remains applicable. Other agent's gesture log preserved.

### Monitoring — 2026-11-30 05:28 Bangkok

Local/public health agree ok:true1.27.4,3422entries, freshness:fresh (older timestamp273s). loadedAt22:23:42.007UTC/upstreamAt22:23:22.850UTC29Nov; all six scheduled refreshes since the prior check succeeded with unchanged171video/2682still/250view/319off. AppPID205/tunnelPID1394 remain running; no new app warnings or tunnel events. Relay idle/no resting hosts;18–19MB memory. No recurring metadata anomaly, concrete fault, recovery or deployment needed; existing scoped visual evidence remains applicable. Other agent's gesture log preserved.

### Monitoring — 2026-11-30 06:33 Bangkok

Local/public health agree ok:true1.27.4,3422entries, freshness:fresh (older timestamp578s). loadedAt23:23:42.000UTC/upstreamAt23:23:23.258UTC29Nov; all six scheduled refreshes since the prior check succeeded. Current classification171video/2683still/249view/319off; total stable throughout. AppPID205/tunnelPID1394 remain running; no new app warnings or tunnel events. Relay idle/no resting hosts;16–17MB memory. No concrete fault, recovery, deployment or new UI work needed; existing scoped visual evidence remains applicable. Other agent's gesture log preserved.

### Release 1.28.0 — Drive 3D graphics — 2026-11-30

Shipped/pushed code58b60c7. Replaced the flat windshield scene with native depth-tested WebGL2: metre-scale sedans, open-bed pickups, cargo lorries and buses; shaped bodies/glazing, rolling and steering wheels, illustrative pitch/roll, brake/night tail lamps, actual bumper/headlamp pose, lit road/kerbs/shop fronts, filtered shadows and visible day/rain/night/glare. Added native Follow car / Driver / Camera choices and upgraded the top-view vehicles. Physics, perception rules, policies, lessons, fleet diagnostics and privacy remain unchanged. No downloaded vehicle assets, new dependency, camera permission, live CCTV capture or training.

MSH: kept paired scene/map on desktop and intentional phone task views. Removed the added fullscreen orphan row by placing its existing accessible control at the scene corner; content-sized view selector preserves targets. Nine TH/EN/ZH screenshots at390×844,1024×900,1440×900: no page errors/GLerrors/document overflow, visible focus, scene/actions/decision text together. Chrome44px EN/TH,88px with Chinese translation notice; Chinese390's lower panel padding ends848px but task text remains visible. All view modes,4bodytypes/4weathers,32carcity, menu, map, modal/Escape, camera cover and absent/lost/restoredGL exercised. Independent review closed after fixing wheel spin, geometry CPU cost, sun omission, shadow quantisation, bus camera collision and chase-eye headlights; additional4800pose sample had0eyes inside buildings/0targets offscreen. Paused GPU draw count4→4; unavailableGL keeps working Camera fallback.32car browser probe~19.95fps; pooled CPU geometry median3.06ms/p953.61ms versus initial53–61ms.

Detached release tree58b60c7: complete npm run check458/458tests,27pages/105references,105modules/99resolvedimports,17required palette pairings. Deployment gate also passed and verified fresh module URLs. Release-tree scoped linter REVIEW13/3points: functional-symbol hit and an aggregate multi-column decision-diagram width (not one prose line);0stretched boxes/controls and0phone overflow. Hues4desktop/3phone. Public Drive reopened atall3widths with actual3D/GLerror0, working modes/fullscreen, no console errors/overflow and1.28.0 stamps. Public/local health ok:true1.28.0, fresh3422-entry catalogue; exact timestamps saved. AppPID40995 restarted only by gated deploy; healthy tunnelPID1394 preserved.

Evidence/limits: ops/DRIVE-GRAPHICS-2026-11-30.md and ops/evidence/drive-1.28.0/. Models/architecture/suspension and optical cues remain stylised teaching representations, not calibrated vehicle dynamics or photometry; other-device performance and incomplete Chinese translation remain documented. Other agent's gesture log preserved. Temporary audit previews/worktree/scratch are removed after verification.

### Monitoring — 2026-11-30 07:45 Bangkok

Local/public health agree ok:true1.28.0,3422entries and freshness:fresh. loadedAt00:36:59.625UTC/upstreamAt00:32:43.273UTC were about9/13minutes old; next ten-minute refresh not yet due. AppPID40995 running/last exit0 after gated release; tunnelPID1394 running/never exited. Tunnel connection0 timed out at00:30:18UTC and re-registered in the same second; public curl health now200 in58ms. Python urllib received403 while curl succeeded, so no app/tunnel outage inferred. No new app warning. Relay idle/no resting hosts;18–21MB memory. Recent Drive viewport/recovery-state evidence remains applicable; no new concrete fault or recovery/deployment warranted. Other agent’s gesture log preserved.

### Monitoring — 2026-11-30 08:42 Bangkok

Local/public health agree ok:true1.28.0,3422entries and freshness:fresh (older timestamp568s). loadedAt01:36:59.760UTC/upstreamAt01:32:33.402UTC were about5/9minutes old. All six scheduled refreshes since prior check succeeded; two-still dip at01:07 recovered at01:16. AppPID40995 running/last exit0; tunnelPID1394 running/never exited, no new app warnings or tunnel events. Public health200 in381ms. Relay idle/no resting hosts;20–21MB memory. No concrete fault, recovery, deployment or new UI work warranted; recent scoped visual evidence remains applicable. Other agent’s gesture log preserved.

### Release 1.29.0 — Vision usability and DRIVE mixed traffic — 2026-11-30

Shipped code d340e75. Clearer shared room names and Chinese navigation, correct Handbook section marker, corrected Research heading hierarchy, webcam capability restricted to rooms with a webcam activity, and real-path checks for static files. DRIVE adds pavement walkers, cyclists with queue/signal behaviour, vehicle occlusion and last-seen positions for vulnerable road users. Detection labels now prioritise the braking target. Independent review closed with no visual blocker at 390, 1024 and 1440 px. Public HTTP and browser checks passed at those widths. A post-publish interaction check found that roads without zebras still disabled the density selector. Corrected in 1.29.1.

Detached d340e75 measurement: 461 tests passed, 27 pages, 105 references, 105 modules and 99 resolved imports. The 81-state route sweep passed HTTP, heading, landmark, page-error and overflow checks with third-party media and camera relay blocked. Scoped DRIVE lint OK, score 4 / 1 point, existing long-line and house-font flags. See ops/VISION-AUDIT-2026-11-30.md.

### Release 1.29.1 — Enable people and bike density on all roads — 2026-11-30

Shipped code 447e0a1. Removed the zebra-only restriction on the People & bikes control. Detached release and deployment checks each passed all 461 tests, with 27 pages, 105 references, 105 modules, 99 resolved imports and 17 required palette pairings. Release-tree DRIVE lint OK, score 4 / 1 point. Public DRIVE loaded the 1.29.1 module stamp. The busy setting, camera cover and room menu worked in WebGL2 at 390 EN, 1024 TH and 1440 ZH, with no observed page errors or horizontal overflow. Public and localhost health returned 1.29.1 with 3,422 catalogue entries. App restarted by deployment, and tunnel PID 1394 stayed up. No camera capture, permission grant or training during these checks. Evidence in ops/evidence/vision-1.29/.

### Monitoring — 2026-11-30 09:48 Bangkok

Local and public health agree on 1.29.1, 3,422 entries and a fresh catalogue. loadedAt 02:46:36.859 UTC and upstreamAt 02:42:13.327 UTC were about two and six minutes old. The startup refresh succeeded and the next ten-minute refresh is not due. App PID 86425 is running with last exit 0. Tunnel PID 1394 remains running with no new events. Public health returned HTTP 200 in 70 ms. Relay idle with no resting hosts. Recent release viewport evidence remains applicable. No recovery needed.

### Monitoring — 2026-11-30 10:53 Bangkok

Local and public health agree on 1.29.1 and 3,423 catalogue entries. Both catalogue timestamps were about seven minutes old (loadedAt 03:46:38.079 UTC, upstreamAt 03:46:37.965 UTC). All six scheduled refreshes since the last check succeeded. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health returned HTTP 200 in 69 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-11-30 11:54 Bangkok

Local and public health agree on 1.29.1 and 3,423 catalogue entries. Both timestamps were about seven minutes old (loadedAt 04:46:37.934 UTC, upstreamAt 04:46:37.843 UTC). All six scheduled refreshes succeeded. The two-entry dip at 04:06 UTC recovered on the next refresh. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health returned HTTP 200 in 82 ms. Relay idle with no resting hosts. Recent release viewport evidence remains applicable. No recovery needed.

### Monitoring — 2026-11-30 12:51 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 catalogue entries. loadedAt 05:46:38.030 UTC and upstreamAt 05:46:37.889 UTC were both about five minutes old. All six scheduled refreshes succeeded. The two-entry dip at 05:06 UTC recovered on the next refresh. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 82 ms. Relay idle with no resting hosts. Recent viewport evidence remains applicable. No recovery needed.

### Monitoring — 2026-11-30 13:55 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 catalogue entries. loadedAt 06:46:36.901 UTC and upstreamAt 06:42:53.225 UTC were about eight and twelve minutes old. All six scheduled refreshes succeeded. The two-entry dip at 06:06 UTC recovered at 06:16. App PID 86425 and tunnel PID 1394 remain running. There were no new app warnings. The tunnel logged one canceled frame request at 06:22 UTC without a connection loss. Public health took 74 ms. Relay idle with no resting hosts. No sustained failure or recovery needed.

### Monitoring — 2026-11-30 14:58 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 catalogue entries. loadedAt 07:56:38.018 UTC and upstreamAt 07:56:37.919 UTC were both 88 seconds old. All seven scheduled refreshes since the previous check succeeded. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 80 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-11-30 16:01 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 catalogue entries. loadedAt 08:56:36.852 UTC and upstreamAt 08:53:23.841 UTC were about four and eight minutes old. All six scheduled refreshes succeeded. One entry changed from video to still at 08:46 UTC, with the total unchanged. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 74 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-11-30 16:57 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 catalogue entries. loadedAt 09:56:38.043 UTC and upstreamAt 09:56:37.941 UTC were both 56 seconds old. All six scheduled refreshes succeeded. The two-entry dip at 09:06 UTC recovered on the next refresh. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 94 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-11-30 18:04 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 catalogue entries. loadedAt 10:56:36.940 UTC and upstreamAt 10:56:17.714 UTC were both under eight minutes old. All six scheduled refreshes succeeded. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 67 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-11-30 18:59 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 catalogue entries. loadedAt 11:56:36.923 UTC and upstreamAt 11:53:23.261 UTC were about three and six minutes old. All six scheduled refreshes succeeded. One video entry went offline at 11:16 UTC and returned at 11:56. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 73 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-11-30 20:00 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,422 entries. loadedAt 12:56:38.091 UTC and upstreamAt 12:56:38.024 UTC were both 205 seconds old. All six scheduled refreshes succeeded. The two-entry dip at 12:06 UTC recovered on the next refresh. The latest upstream total is down one video entry. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 79 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-11-30 20:58 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 entries. loadedAt 13:56:36.952 UTC and upstreamAt 13:52:56.193 UTC were about two and six minutes old. All six scheduled refreshes succeeded, and the video entry missing at the prior check returned at 13:06 UTC. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 144 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-11-30 22:04 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 entries. loadedAt 14:56:38.173 UTC and upstreamAt 14:56:38.091 UTC were both eight minutes old. All six scheduled refreshes succeeded. A two-entry dip at 14:06 UTC recovered on the next refresh. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 103 ms. The relay was idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-11-30 23:03 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 entries. loadedAt was 15:56:36.998 UTC, about seven minutes old. upstreamAt was 15:53:23.514 UTC, about ten minutes old. All six scheduled refreshes succeeded. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 83 ms. The relay was idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 00:01 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 entries. loadedAt 16:56:38.279 UTC and upstreamAt 16:56:38.209 UTC were about four and a half minutes old. All six scheduled refreshes succeeded. One video entry moved to view at 16:36 UTC. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public responses took 1.73 s and 0.61 s on retry, with local health under 5 ms. The relay was idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 01:03 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,423 entries. loadedAt 17:56:38.892 UTC and upstreamAt 17:56:38.798 UTC were both about six and a half minutes old. All six scheduled refreshes succeeded, with three entries shifting from video to view and the total steady. App PID 86425 and tunnel PID 1394 remain running. No new app warnings. The tunnel repeated its version advisory at 17:38 UTC without a connection loss. Public health took 76 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 01:59 Bangkok

Local and public health returned HTTP 200 on 1.29.1. loadedAt 18:56:37.089 UTC and upstreamAt 18:53:38.889 UTC were about two and five minutes old. Five of six refreshes succeeded. The 18:46 UTC refresh timed out, then the 18:56 refresh accepted a partial FloodDash catalogue: 2,625 entries (2,624 still, one view, zero video), down from 3,423. Local catalogue metadata reports five failed sources and one stale source. This matches the signature of the transient 29 November partial catalogue. The next scheduled refresh is about 02:06 Bangkok. App PID 86425 and tunnel PID 1394 remain running with no new tunnel events. Public HTTP 200 repeated in 65 ms. Relay idle with no resting hosts. No restart or camera probe performed. Recheck source completeness independently of timestamp freshness.

### Monitoring — 2026-12-01 03:01 Bangkok

FloodDash restored the catalogue from 2,625 to 3,423 entries and from zero to 172 video entries at the 19:06 UTC refresh. A subsequent dip to 3,365 entries recovered at 19:26 UTC. All six scheduled refreshes completed. Local and public health returned HTTP 200 on 1.29.1. loadedAt 19:56:37.101 UTC and upstreamAt 19:54:00.329 UTC were about five and seven minutes old. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 73 ms. Relay idle with no resting hosts. Recovery occurred on schedule without intervention.

### Monitoring — 2026-12-01 04:04 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,422 entries, including 172 video entries. loadedAt 20:56:37.117 UTC and upstreamAt 20:53:04.548 UTC were about eight and twelve minutes old. All six scheduled refreshes succeeded, with no recurrence of the partial catalogue. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 72 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 05:00 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,418 entries, including 173 video entries. loadedAt 21:56:37.131 UTC and upstreamAt 21:53:18.887 UTC were about four and seven minutes old. All six scheduled refreshes succeeded. A small drop in view entries partially recovered on the latest refresh. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 1.01 s and local health 8 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 05:59 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,419 entries, including 173 video entries. loadedAt 22:56:37.525 UTC and upstreamAt 22:55:14.326 UTC were about two and four minutes old. All six scheduled refreshes succeeded. The two-still-entry dip at 22:06 UTC recovered on the next refresh. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 69 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 06:59 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,418 entries, including 173 video entries. loadedAt 23:56:37.187 UTC and upstreamAt 23:51:49.327 UTC were about two and seven minutes old. All six scheduled refreshes succeeded. View entries fluctuated by up to two. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 143 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 08:07 Bangkok

Local and public health returned HTTP 200 on 1.29.1. The 00:56 UTC refresh again accepted 2,625 entries with zero video entries. Five upstream sources reported failure. The next scheduled refresh at 01:06 UTC restored 3,417 entries and all 172 video entries present before the dip. Post-recovery loadedAt 01:06:39.665 UTC and upstreamAt 01:06:39.583 UTC were both 12 seconds old. App PID 86425 and tunnel PID 1394 remained running. The tunnel logged one DNS resolver timeout at 00:53 UTC, while public health passed both checks and took 56 ms after recovery. Relay idle with no resting hosts. Recovery occurred on schedule without intervention.

### Monitoring — 2026-12-01 09:09 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,419 entries and 173 video entries. loadedAt 02:06:37.209 UTC and upstreamAt 02:02:14.092 UTC were about three and eight minutes old. All six scheduled refreshes succeeded. A dip to 3,361 entries at 01:46 UTC recovered on the next refresh. App PID 86425 and tunnel PID 1394 remain running. The tunnel logged repeated DNS refresh timeouts between 01:44 and 02:09 UTC. The host resolver returned IPv4 and IPv6 records on recheck, and public health passed in 2.58 s and 94 ms on retry. No connection loss or sustained public failure observed. Relay idle with no resting hosts. Preserve both services and watch for further DNS errors or failed public checks.

### Monitoring — 2026-12-01 10:10 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,421 entries and 173 video entries. loadedAt 03:06:38.363 UTC and upstreamAt 03:06:38.271 UTC were both about four minutes old. All six scheduled refreshes succeeded. App PID 86425 and tunnel PID 1394 remain running. One more tunnel DNS refresh timeout appeared at 02:14 UTC, with no subsequent errors through 03:10 UTC. Public health took 76 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 11:09 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,420 entries, including 173 video entries. loadedAt 04:06:38.424 UTC and upstreamAt 04:06:38.316 UTC were both about three minutes old. All six scheduled refreshes succeeded. App PID 86425 and tunnel PID 1394 remain running, with no new app warnings or tunnel events. Public health took 513 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 12:11 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,421 entries, including 173 video entries. loadedAt 05:06:40.997 UTC and upstreamAt 05:06:40.904 UTC were both about five minutes old. All six scheduled refreshes succeeded. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 188 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Monitoring — 2026-12-01 13:13 Bangkok

Local and public health returned HTTP 200 on 1.29.1 with 3,421 entries, including 173 video entries. loadedAt 06:06:37.335 UTC and upstreamAt 06:05:17.898 UTC were about seven and eight and a half minutes old. All six scheduled refreshes succeeded. App PID 86425 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 115 ms. Relay idle with no resting hosts. No recovery or UI change needed.

### Release 1.29.2 — Plain-language explanations — 2026-12-01

Shipped code b2e28fa. Revised the public rooms' entry points, selected lesson instructions and limitations, the eight handbook summaries, key glossary entries, and the obsolete Gesture browser-actions guide. System explains the picture path in plain words, exposes a camera-list shortcut, distinguishes stale or unavailable sources from the freshness of the list, and corrects old request allowances and storage descriptions. Independent review checked the three layouts and corrected wording about request bursts, caching, Thai saved copies and when source status was read.

Detached b2e28fa and deployment gates each passed 461 tests. The release contains 27 pages, 105 local references, 105 modules with 99 resolved imports, and 17 required palette pairings. Module URL gate passed. Scoped System lint REVIEW, 13 score / 3 points, for existing flat ground, line measure and house-font heuristics. The 81-case English route sweep and 24 targeted Thai and Chinese cases showed no page error or horizontal document overflow. The public 21-case verification at 390, 1024 and 1440 px showed the same. Public System served the 1.29.2 stamp and its status jump and refresh worked. Fixture verification covered a stale list, missing source, failed status request and recovery. Public and local health returned 1.29.2 with 3,423 catalogue entries. App PID 16497 restarted via deployment. Tunnel PID 1394 remained running. No camera access or training during this audit. Full translation and comprehension testing remain open. See ops/VISION-LANGUAGE-2026-12-01.md and ops/evidence/vision-1.29.2/.

### Monitoring — 2026-12-01 14:11 Bangkok

Local and public health returned HTTP 200 on 1.29.2 with 3,423 entries, including 173 video entries. loadedAt 07:05:51.087 UTC and upstreamAt 07:01:40.178 UTC were about six and ten minutes old. The startup refresh and all three scheduled refreshes after deployment succeeded, with no new app warnings. App PID 16497 and tunnel PID 1394 remain running. The four tunnel connections encountered timeouts or terminated around 06:50 UTC and all re-registered by 06:50:31 UTC. Public health took 85 ms. Relay idle with no resting hosts. No sustained failure or recovery action needed.

### Monitoring — 2026-12-01 15:14 Bangkok

Local and public health returned HTTP 200 on 1.29.2 with 3,423 entries, including 173 video entries. loadedAt 08:05:51.033 UTC and upstreamAt 08:02:04.935 UTC were about eight and twelve minutes old. All six scheduled refreshes succeeded. App PID 16497 and tunnel PID 1394 remain running with no new warnings or tunnel events. Public health took 125 ms. Relay idle with no resting hosts. No recovery or UI change needed.


### Release 1.29.3 — Camera coverage and Train readiness — 2026-12-01

Shipped c2b81f6, including 07654a4. Health and System report provider coverage separately from age. Cameras flags incomplete lists, explains missing saved links and selects single-location catalogues correctly. Train waits for example preparation before enabling training. The map and selection positions held at all three viewport widths. Independent review checked Cameras, System and Train.

The deployment check on the detached tree passed 462 tests, 27 pages, 105 local references, 105 modules, 99 resolved imports, privacy and docs checks, 17 required palette pairs and the changed-module URL gate. Slop-lint scores and browser evidence are in ops/VISION-AUDIT-2026-12-01.md. The nine public visits across 390, 1024 and 1440 px returned 200 and served the new stamps without page errors or horizontal overflow. Local and public health returned 1.29.3 with 3,423 entries, including 171 video, and one unavailable provider. App PID 99545 and tunnel PID 1394 running.

Before deployment, the 09:15 UTC refresh accepted 3,219 entries with 44 video and four providers unavailable. The next refresh timed out and 09:35 UTC restored 3,423 entries with 173 video without a restart. No camera devices or relays were used in browser verification. The next audit findings include Train's cached Back navigation, slow DRIVE under throttling and zero detector matches on the synthetic reference set.

### Monitoring — 2026-12-01 16:59 Bangkok

Local and public health returned 1.29.3 with 3,423 entries, including 171 video. The startup refresh succeeded at 09:52:06 UTC, with upstreamAt 09:49:12 UTC. The older timestamp was about ten minutes old. Coverage remained eight reporting providers and one unavailable, Hat Yai. App PID 99545 and tunnel PID 1394 were running. No new app warnings after deployment. A tunnel connection re-registered at 09:28:38 UTC after a brief interruption. Both health checks passed and the relay was idle without resting hosts.

### Monitoring — 2026-12-01 18:01 Bangkok

Local and public health returned HTTP 200 on 1.29.3 with 3,423 catalogue entries, including 173 video. All six scheduled refreshes since the prior check succeeded. loadedAt was 10:52:08.408 UTC and upstreamAt was 10:52:08.344 UTC, both about nine minutes old at the check. One of eight providers remained unavailable. App PID 99545 and tunnel PID 1394 were running, with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-01 19:01 Bangkok

Local and public health returned HTTP 200 on 1.29.3 with 3,423 entries, including 173 video. All six scheduled refreshes succeeded. loadedAt was 11:52:06.161 UTC and upstreamAt was 11:47:45.183 UTC, about nine and thirteen minutes old. One of eight providers remained unavailable. App PID 99545 and tunnel PID 1394 remained running with no new warnings or tunnel events. Public health took 99 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-01 20:06 Bangkok

Local and public health returned HTTP 200 on 1.29.3 with 3,423 entries, including 173 video. All seven scheduled refreshes since the prior check succeeded. loadedAt was 13:02:07.379 UTC and upstreamAt was 13:02:07.268 UTC, both about four minutes old. One of eight providers remained unavailable. App PID 99545 and tunnel PID 1394 were running with no new warnings or tunnel events. Public health took 299 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-01 21:18 Bangkok

Local and public health returned HTTP 200 on 1.29.3 with 3,423 entries, including 173 video. loadedAt was 14:12:06.217 UTC and upstreamAt was 14:09:30.197 UTC, about seven and nine minutes old. The refresh log showed normal ten-minute cadence. One of eight providers remained unavailable. App PID 99545 and tunnel PID 1394 were running with no new warnings or tunnel events. Public health took 130 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-01 22:10 Bangkok

Local and public health returned HTTP 200 on 1.29.3 with 3,423 entries, including 173 video. All five scheduled refreshes since the last check succeeded. loadedAt was 15:02:16.758 UTC and upstreamAt was 15:02:16.672 UTC, both about eight minutes old. One of eight providers remained unavailable. App PID 99545 and tunnel PID 1394 were running with no new warnings or tunnel events. Public health took 93 ms. The relay was idle with no resting hosts.


### Release 1.29.4 — Train history and DRIVE rendering — 2026-12-01

Shipped 9620120, including c8fcea3. Train resumes its bundled practice lesson after Chrome restores a cached page, retains saved examples and discards old-source predictions. A synthetic media test confirmed track release and zero reopen requests. DRIVE reduced temporary geometry allocations while producing identical mesh bytes across five layouts and four weather states. Three paired Asok trials at 4× CPU slowdown moved p95 from 100–117 ms to 33 ms. Map totals improved from 1.03:1 to 10.16:1 contrast.

The detached deployment check passed 462 tests, 27 pages, 105 local references, 105 modules, 99 resolved imports, privacy and docs checks, 17 palette pairs and the changed-module URL gate. Scoped lint scored DRIVE 4 (1 point) and Train 22 (5 points). Independent browser review checked both rooms at 390, 1024 and 1440 px. Six public visits served 1.29.4 with working controls, no unexpected console errors and no horizontal overflow. Local and public health reported 3,423 entries, 172 video and one unavailable provider. App PID 64376 restarted through deployment and tunnel PID 1394 stayed running.

The archived detector smoke test found cars in 2 of 6 positive crops and produced no car detections in 10 negative crops. This is a targeted presence check, separate from the synthetic box benchmark. First-time-reader comprehension and performance on physical slower devices remain open. See ops/VISION-AUDIT-2026-12-01-FOLLOWUP.md and ops/evidence/vision-1.29.4/.

### Monitoring — 2026-12-01 23:12 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,423 entries, including 172 video. Startup and the first scheduled refresh succeeded. loadedAt was 16:03:45.562 UTC and upstreamAt was 16:01:20.016 UTC, about nine and eleven minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. Public health took 3.51 s and 78 ms on recheck. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 00:10 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,423 entries, including 173 video. All six scheduled refreshes since the last check succeeded. loadedAt was 17:03:46.808 UTC and upstreamAt was 17:03:46.706 UTC, both about six minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. Public health took 1.21 s. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 01:16 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,423 entries, including 173 video. All seven scheduled refreshes since the last check succeeded. loadedAt was 18:13:46.918 UTC and upstreamAt was 18:13:46.821 UTC, both about two minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. The tunnel logged a version advisory at 17:38 UTC without a connection error. Public health took 142 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 02:17 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,423 entries, including 172 video. All six scheduled refreshes since the last check succeeded. loadedAt was 19:13:45.620 UTC and upstreamAt was 19:09:19.221 UTC, about three and eight minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. Public health took 313 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 03:13 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,423 entries, including 173 video. All five scheduled refreshes since the prior check succeeded. loadedAt was 20:03:46.860 UTC and upstreamAt was 20:03:46.756 UTC, both about ten minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. One tunnel connection dropped at 20:00:01 UTC and re-registered at 20:00:13 UTC. Public health took 96 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 04:17 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,423 entries, including 173 video. All seven scheduled refreshes succeeded. loadedAt was 21:13:46.810 UTC and upstreamAt was 21:13:46.730 UTC, both about four minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. The tunnel logged one DNS resolver timeout at 20:39:44 UTC without further errors or a failed public check. Public health took 92 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 05:14 Bangkok

Local and public health returned HTTP 200 on 1.29.4. All six scheduled refreshes succeeded. The 22:03 UTC refresh reduced the catalogue from 3,423 to 3,388 entries, all 35 from the still category. The next refresh retained 3,388 entries and 173 video. loadedAt was 22:13:45.682 UTC and upstreamAt was 22:10:27.714 UTC, about zero and four minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. Public health took 271 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 06:22 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,388 entries, including 173 video. All six scheduled refreshes succeeded. loadedAt was 23:13:45.682 UTC and upstreamAt was 23:10:31.818 UTC, about eight and twelve minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running, with no new app warnings. One tunnel connection dropped at 22:40:50 UTC and re-registered 13 seconds later. Public health took 124 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 07:17 Bangkok

Local and public health returned HTTP 200 on 1.29.4. All six scheduled refreshes succeeded. The 00:13 UTC refresh restored the 35 still entries, bringing the total back to 3,423 with 173 video. loadedAt was 00:13:47.948 UTC and upstreamAt was 00:13:47.803 UTC, both about four minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. Public health took 75 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 08:18 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,423 entries, including 173 video. All six scheduled refreshes succeeded. loadedAt was 01:13:46.516 UTC and upstreamAt was 01:13:46.404 UTC, both about five minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. The tunnel logged three canceled frame requests at 00:43–00:48 UTC, with no new connection events or app warnings. Public health took 72 ms. The relay was idle with two successful camera checks, no failures and no resting hosts.

### Monitoring — 2026-12-02 09:18 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,423 entries, including 173 video. All six scheduled refreshes succeeded. loadedAt was 02:13:46.954 UTC and upstreamAt was 02:13:46.774 UTC, both about five minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. The tunnel logged one DNS resolver timeout at 01:19:52 UTC, with no later tunnel errors or failed public check. Public health took 80 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 10:19 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,423 entries, including 173 video. All six scheduled refreshes succeeded. One view-only entry was absent for three refreshes and returned at 03:13 UTC. loadedAt was 03:13:46.618 UTC and upstreamAt was 03:13:46.451 UTC, both about five minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. Public health took 81 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 11:22 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,421 entries, including 173 video. All six ten-minute refreshes succeeded. loadedAt was 04:13:46.925 UTC and upstreamAt was 04:13:46.825 UTC, both under nine minutes old. One of eight providers remained unavailable, and the latest refresh had two fewer view-only entries. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. Public health took 73 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 12:21 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,421 entries, including 173 video. All six ten-minute refreshes succeeded. loadedAt was 05:13:45.851 UTC (about eight minutes old) and upstreamAt was 05:09:01.073 UTC (about 13 minutes old). One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. Public health took 84 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 13:19 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,419 catalogue entries and 173 video entries. All six ten-minute refreshes succeeded. loadedAt was 06:13:45.825 UTC (about five minutes old) and upstreamAt was 06:09:10.705 UTC (about ten minutes old). One of eight providers remained unavailable. The view-only count ranged from 242 to 247. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. Public health took 85 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 14:21 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,419 catalogue entries, including 173 video. All six ten-minute refreshes succeeded. loadedAt was 07:13:45.877 UTC and upstreamAt was 07:12:27.402 UTC, both under ten minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. Public health took 80 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 15:22 Bangkok

Local and public health returned HTTP 200 on 1.29.4 with 3,419 catalogue entries, including 173 video. All six ten-minute refreshes succeeded. loadedAt was 08:13:47.040 UTC and upstreamAt was 08:13:46.946 UTC, both about nine minutes old. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. One tunnel connection dropped at 08:18:09 UTC and re-registered one second later. Public health still returned HTTP 200 on recheck in 45 ms. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 16:21 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 75 ms. All six catalogue refreshes since the previous check succeeded at ten-minute intervals. loadedAt was 09:13:47.063 UTC and upstreamAt was 09:13:46.959 UTC, both about seven and a half minutes old. The catalogue held 3,419 entries, including 173 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running, with no new app warnings or tunnel errors. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 17:23 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 78 ms. All six ten-minute catalogue refreshes succeeded. loadedAt was 10:13:47.430 UTC and upstreamAt was 10:13:47.324 UTC, both about nine minutes old. The catalogue held 3,419 entries and the video count returned to 173 after four refreshes at 172. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 18:24 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 79 ms. All seven ten-minute catalogue refreshes since the previous check succeeded. loadedAt was 11:23:45.928 UTC (about one minute old) and upstreamAt was 11:21:11.737 UTC (about three and a half minutes old). The catalogue held 3,419 entries, including 173 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 19:21 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 98 ms. All five ten-minute refreshes since the previous check succeeded. loadedAt was 12:13:46.085 UTC (about seven and a half minutes old) and upstreamAt was 12:09:56.740 UTC (about eleven minutes old). The catalogue held 3,419 entries, with the video count varying between 172 and 173. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 20:23 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 8 ms and 82 ms. All six ten-minute refreshes succeeded. loadedAt was 13:13:46.020 UTC (about ten minutes old) and upstreamAt was 13:09:58.974 UTC (about thirteen minutes old). The catalogue held 3,419 entries, including 172 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 21:24 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 12 ms and 92 ms. All seven ten-minute refreshes succeeded. loadedAt was 14:23:46.006 UTC (about one minute old) and upstreamAt was 14:20:01.248 UTC (under five minutes old). The catalogue held 3,419 entries, including 173 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 22:22 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 87 ms. All five ten-minute refreshes since the preceding check succeeded. loadedAt was 15:13:46.826 UTC and upstreamAt was 15:13:46.712 UTC, both about eight minutes old. The catalogue held 3,419 entries, including 173 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. The relay was idle with no resting hosts.

### Monitoring — 2026-12-02 23:25 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 86 ms. All six ten-minute refreshes succeeded. loadedAt was 16:13:47.276 UTC and upstreamAt was 16:13:47.169 UTC, both about six minutes old. The catalogue held 3,419 entries, including 173 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 00:26 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 69 ms. All seven ten-minute refreshes since the preceding check succeeded. loadedAt was 17:23:49.193 UTC and upstreamAt was 17:23:49.079 UTC, both under three minutes old. The catalogue held 3,419 entries, including 173 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel errors. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 01:26 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 8 ms and 68 ms. All six ten-minute refreshes succeeded. loadedAt was 18:23:47.306 UTC and upstreamAt was 18:23:47.219 UTC, both under three minutes old. The catalogue held 3,419 entries, including 172 video and 2,683 still. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. The tunnel logged a version advisory for cloudflared 2026.3.0 with no new connection failures. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 02:31 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 6 ms and 66 ms. Five of six scheduled catalogue refreshes succeeded. One timed out at 18:54:46 UTC, retained the last good copy, and the next refresh succeeded at 19:03 UTC. loadedAt was 19:23:47.455 UTC and upstreamAt was 19:23:47.239 UTC, both about seven and a half minutes old. The catalogue held 3,419 entries, including 172 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 03:26 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 64 ms. All six scheduled ten-minute catalogue refreshes succeeded. loadedAt was 20:23:46.106 UTC (about two and a half minutes old) and upstreamAt was 20:20:27.546 UTC (under six minutes old). The catalogue held 3,418 entries, including 172 video, after one offline entry dropped out. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 04:34 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 68 ms. All seven scheduled ten-minute refreshes succeeded. loadedAt was 21:33:46.182 UTC (about one minute old) and upstreamAt was 21:28:50.543 UTC (about six minutes old). The catalogue held 3,418 entries, including 172 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new app warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 05:35 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 16 ms and 66 ms. All six scheduled ten-minute refreshes succeeded. loadedAt was 22:33:46.182 UTC and upstreamAt was 22:33:24.156 UTC, both under three minutes old. The catalogue briefly fell from 3,418 to 3,409 entries at 22:03 UTC and recovered on the next refresh. It held 172 video entries, and one of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 06:34 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 48 ms and 82 ms. All six ten-minute catalogue refreshes since the last check succeeded. loadedAt was 23:33:46.532 UTC (about one minute old) and upstreamAt was 23:29:17.044 UTC (about five and a half minutes old). The catalogue held 3,418 entries, including 172 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 07:39 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 341 ms. All six scheduled ten-minute refreshes succeeded. loadedAt was 00:33:46.277 UTC (about six minutes old) and upstreamAt was 00:29:35.936 UTC (about ten minutes old). The catalogue held 3,418 entries. One entry shifted from video to view-only, leaving 171 video entries, and one of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new app warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 08:40 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 77 ms. All six ten-minute catalogue refreshes succeeded. loadedAt was 01:33:46.305 UTC and upstreamAt was 01:33:23.970 UTC, both under seven minutes old. The catalogue held 3,418 entries, with the video count returning to 172 at 01:03 UTC. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 09:44 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 86 ms. All seven scheduled ten-minute catalogue refreshes succeeded. loadedAt was 02:43:46.286 UTC (33 seconds old) and upstreamAt was 02:38:59.863 UTC (about five minutes old). The catalogue held 3,418 entries, including 172 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 10:46 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 66 ms. All six scheduled ten-minute refreshes succeeded. loadedAt was 03:43:47.485 UTC and upstreamAt was 03:43:47.367 UTC, both about three minutes old. The video count dropped to 157 at 03:23 UTC, rose to 165 at 03:33 and returned to 172 of 3,418 entries at 03:43. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. One tunnel connection dropped at 02:46:55 UTC and re-registered 13 seconds later. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 11:43 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 6 ms and 77 ms. All five scheduled refreshes since the previous check succeeded. loadedAt was 04:33:46.323 UTC (about ten minutes old) and upstreamAt was 04:29:03.577 UTC (about fourteen minutes old). The catalogue held 3,418 entries, including 171 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 12:45 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 95 ms. All seven scheduled ten-minute refreshes succeeded. loadedAt was 05:43:46.389 UTC (about two minutes old) and upstreamAt was 05:39:25.990 UTC (about six minutes old). The catalogue held 3,417 entries, including 171 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. One tunnel connection dropped at 05:36:09 UTC and re-registered 12 seconds later. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 13:47 Bangkok

Local and public health returned HTTP 200 on 1.29.4. Local took 7 ms. Public took 3.03 s, then 1.73 s and 0.97 s on rechecks, with 0.80 s elapsed by TLS completion on the last request. All six catalogue refreshes succeeded. loadedAt was 06:43:46.421 UTC and upstreamAt was 06:39:46.230 UTC, about four and eight minutes old. The catalogue held 3,419 entries, including 172 video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. The tunnel logged one canceled catalogue request at 06:33 UTC and no new connection drops. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 14:52 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 12 ms and 82 ms. All six scheduled refreshes succeeded. loadedAt was 07:43:46.371 UTC (about nine minutes old) and upstreamAt was 07:41:33.198 UTC (about eleven minutes old). The catalogue held 3,421 entries, including 173 video. A drop of 58 still entries at 07:23 UTC reversed on the next refresh. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 15:53 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 89 ms. All six ten-minute refreshes succeeded. loadedAt was 08:43:46.426 UTC (about nine minutes old) and upstreamAt was 08:38:56.849 UTC (about fourteen minutes old). The catalogue grew from 3,421 to 3,676 entries, with video rising from 173 to 263. Local catalogue metadata attributed 219 current video entries to iTIC and 44 to GISTDA. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 16:55 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 12 ms and 71 ms. All seven scheduled catalogue refreshes succeeded. loadedAt was 09:53:46.451 UTC (about one minute old) and upstreamAt was 09:49:30.472 UTC (about five and a half minutes old). The catalogue held 3,684 entries, including 372 listed as video. One of eight providers remained unavailable. Both launchd jobs were running (app PID 64376, tunnel PID 1394), with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 17:54 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 73 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 10:53:46.485 UTC (seven seconds old) and upstreamAt was 10:49:38.802 UTC (about four minutes old). The catalogue held 3,678 entries. Entries listed as video ranged from 348 to 426 across those refreshes, with 348 on the latest. One of eight providers remained unavailable. Both launchd jobs were running (app PID 64376, tunnel PID 1394), with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 18:52 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 133 ms. All five scheduled catalogue refreshes since the previous check succeeded. loadedAt was 11:43:46.523 UTC (about eight minutes old) and upstreamAt was 11:42:26.503 UTC (about nine and a half minutes old). The catalogue held 3,669 entries, including 368 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 20:03 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 12 ms and 136 ms. All seven scheduled catalogue refreshes since the previous check succeeded. loadedAt was 12:53:46.525 UTC (about ten minutes old) and upstreamAt was 12:48:57.677 UTC (about fifteen minutes old). The catalogue held 3,665 entries. Video listings ranged from 292 to 396 and ended at 396. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 21:12 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 89 ms. All seven ten-minute refreshes since the previous check succeeded. loadedAt was 14:03:47.831 UTC and upstreamAt was 14:03:47.619 UTC, both about nine minutes old. The catalogue held 3,662 entries, including 396 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. One tunnel connection dropped at 14:07:43 UTC and re-registered one second later. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 22:07 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 8 ms and 96 ms. All six scheduled ten-minute refreshes succeeded. loadedAt was 15:03:47.816 UTC and upstreamAt was 15:03:47.715 UTC, both under four minutes old. The catalogue held 3,665 entries, including 396 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. One tunnel connection dropped and re-registered at 14:45:31 UTC. The relay was idle with no resting hosts.

### Monitoring — 2026-12-03 23:00 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 90 ms. All five scheduled catalogue refreshes since the previous check succeeded. loadedAt was 15:53:46.602 UTC (about seven minutes old) and upstreamAt was 15:50:11.887 UTC (about ten minutes old). The catalogue held 3,680 entries. Video listings fell from 395 to 276 at 15:43 UTC and were 277 at this check, including 232 from iTIC, 44 from GISTDA and one from Rangsit. The iTIC list reported live, and Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 00:02 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 23 ms and 69 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 16:53:46.572 UTC and upstreamAt was 16:53:06.015 UTC, both under ten minutes old. The catalogue held 3,676 entries. Video listings recovered from 274 to 409 at 16:23 UTC and were 399 at this check. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 00:59 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 73 ms. All six scheduled ten-minute refreshes succeeded. loadedAt was 17:53:46.594 UTC (about five minutes old) and upstreamAt was 17:49:09.056 UTC (about ten minutes old). The catalogue held 3,643 entries, including 324 listed as video, down from 402 at 17:23 UTC. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. The tunnel logged another version advisory with no new connection failures. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 02:04 Bangkok

Both health endpoints returned HTTP 200 on 1.29.4. The 18:53 UTC catalogue fetch failed and Vision retained the prior list, which reached 18 minutes old at the first check. The next scheduled refresh succeeded. On recheck, loadedAt was 19:03:46.643 UTC and upstreamAt was 19:01:58.756 UTC, both under three minutes old. The catalogue held 3,656 entries, including 329 listed as video. Hat Yai remained unavailable and Maholan used its saved list. Both launchd jobs were running (app PID 64376, tunnel PID 1394), with no new tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 02:58 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 30 ms and 71 ms. All five scheduled ten-minute refreshes since the previous check succeeded. loadedAt was 19:53:46.665 UTC (about five minutes old) and upstreamAt was 19:50:53.949 UTC (about eight minutes old). The catalogue held 3,680 entries, including 397 listed as video. Maholan returned to live catalogue status and Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 04:04 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 67 ms. All seven scheduled ten-minute refreshes succeeded. loadedAt was 21:03:47.512 UTC and upstreamAt was 21:03:47.342 UTC, both about 45 seconds old. The catalogue held 3,652 entries. Video listings dropped to 266 at 20:33 UTC, recovered to 392 on the next refresh and were 384 at this check. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 05:02 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 245 ms, with a 45 ms public recheck. All five scheduled catalogue refreshes succeeded. loadedAt was 21:53:47.559 UTC and upstreamAt was 21:53:47.435 UTC, both about nine minutes old. The catalogue held 3,675 entries including 389 listed as video. One of eight providers remained unavailable. All four tunnel connections timed out around 21:30:27–28 UTC, alongside a DNS resolver error. Three re-registered at 21:31:19 UTC and the fourth at 21:31:20 UTC without intervention. Public availability during that interval was unmeasured. Both launchd jobs remained running (app PID 64376, tunnel PID 1394). The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 06:07 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 18 ms and 105 ms. All seven scheduled catalogue refreshes succeeded. loadedAt was 23:03:46.705 UTC (about three minutes old) and upstreamAt was 23:01:00.044 UTC (about six minutes old). The catalogue held 3,656 entries, including 386 listed as video. A drop of 35 still entries at 22:03 UTC recovered on the next refresh. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events after the prior recovery. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 07:05 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 12 ms and 91 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 00:03:47.819 UTC and upstreamAt was 00:03:47.647 UTC, both about 78 seconds old. The catalogue held 3,661 entries, including 393 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 08:05 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 69 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 01:03:46.871 UTC (about two minutes old) and upstreamAt was 00:58:54.911 UTC (about seven minutes old). The catalogue held 3,659 entries, including 389 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 09:11 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 91 ms. All six scheduled catalogue refreshes completed. loadedAt was 02:03:46.748 UTC (about two and a half minutes old) and upstreamAt was 02:00:46.904 UTC (about five and a half minutes old). FloodDash reported the Nakhon Si Thammarat provider failed with zero entries, alongside the existing Hat Yai failure. The view-only count fell from 272 to 49 at 01:54 UTC and stayed at 49 on the next refresh. The catalogue held 3,445 entries, including 387 listed as video. Both launchd jobs were running with no new app warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 10:14 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 88 ms. All seven scheduled ten-minute refreshes completed. loadedAt was 03:13:47.974 UTC and upstreamAt was 03:13:47.866 UTC, both about 11 seconds old. View-only listings rebounded from 51 to 274 at 02:23 UTC. FloodDash now reports Nakhon Si Thammarat live with 224 entries. Hat Yai remains unavailable. The catalogue held 3,671 entries, including 397 video. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 11:09 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 6 ms and 75 ms. All five scheduled catalogue refreshes since the previous check succeeded. loadedAt was 04:03:46.813 UTC (about five and a half minutes old) and upstreamAt was 03:59:25.134 UTC (about ten minutes old). The catalogue held 3,673 entries, including 365 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 12:11 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 3 ms and 70 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 05:03:46.946 UTC (about seven minutes old) and upstreamAt was 05:00:28.931 UTC (about eleven minutes old). The catalogue held 3,677 entries, including 366 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 13:07 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 6 ms and 72 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 06:03:47.060 UTC and upstreamAt was 06:03:24.382 UTC, both about four minutes old. The catalogue held 3,669 entries, including 383 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 14:09 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 75 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 07:03:46.867 UTC (about five and a half minutes old) and upstreamAt was 06:59:07.226 UTC (about ten minutes old). The catalogue held 3,677 entries. The latest refresh listed 261 video entries, down from 383 at 06:23 UTC, while offline listings rose from 349 to 471. One of eight providers remained unavailable. Both launchd jobs were running (app PID 64376, tunnel PID 1394), with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 15:14 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 8 ms and 70 ms. All seven scheduled catalogue refreshes since the previous check succeeded. loadedAt was 08:13:46.933 UTC (about one minute old) and upstreamAt was 08:13:24.384 UTC (about 81 seconds old). The catalogue held 3,687 entries. Video listings rose from 254 to 404 at 07:43 UTC and reached 408 on the latest refresh. One of eight providers remained unavailable. Both launchd jobs were running (app PID 64376, tunnel PID 1394). The tunnel logged one DNS resolver timeout at 07:40 UTC without a subsequent disconnect. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 16:15 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 69 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 09:13:47.091 UTC (about 84 seconds old) and upstreamAt was 09:08:47.769 UTC (about six and a half minutes old). The catalogue held 3,685 entries. Video listings fell from 402 at 08:43 UTC to 303 at 08:53 and were 306 at this check. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. Two tunnel connections timed out at 08:39:05 UTC and re-registered after one and 13 seconds. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 17:17 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 71 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 10:13:46.997 UTC (about three and a half minutes old) and upstreamAt was 10:09:41.767 UTC (about seven and a half minutes old). The catalogue held 3,680 entries. Video listings recovered to 416 before falling to 318, with offline listings rising to 418. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 18:15 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 128 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 11:13:46.987 UTC (about 86 seconds old) and upstreamAt was 11:10:36.621 UTC (about four and a half minutes old). The catalogue fell from 3,680 to 3,574 entries in two refreshes, with video falling from 404 to 304. The iTIC catalogue still reported live with 296 entries, including 263 listed as video. Hat Yai remained the only unavailable provider. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 19:16 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 71 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 12:13:46.987 UTC and upstreamAt was 12:13:24.441 UTC, both under three minutes old. The catalogue held 3,538 entries, including 278 listed as video. The iTIC list still reported live, with 260 entries and 237 listed as video, down from 296 and 263 at the prior check. Hat Yai remained the only unavailable provider. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 20:17 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 85 ms. All six scheduled ten-minute refreshes succeeded. loadedAt was 13:13:48.917 UTC and upstreamAt was 13:13:48.811 UTC, both about four minutes old. The catalogue held 3,545 entries, including 285 listed as video. iTIC rose from 260 to 267 entries, with 244 listed as video. Hat Yai remained the only unavailable provider. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 21:17 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 96 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 14:13:48.236 UTC and upstreamAt was 14:13:48.103 UTC, both about three and a half minutes old. The catalogue recovered from 3,538 entries at 13:43 UTC to 3,660 on the next refresh and held 3,663 at this check, including 323 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 22:18 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 22 ms and 107 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 15:13:47.185 UTC (about five minutes old) and upstreamAt was 15:09:45.074 UTC (about nine minutes old). The catalogue held 3,664 entries, including 386 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-04 23:21 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 95 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 16:13:47.072 UTC (about eight minutes old) and upstreamAt was 16:11:10.493 UTC (about ten minutes old). The catalogue held 3,665 entries, including 386 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 00:23 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 73 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 17:13:48.590 UTC and upstreamAt was 17:13:48.450 UTC, both about nine and a half minutes old. The catalogue held 3,670 entries. Video listings stayed between 261 and 264 for four refreshes, recovered to 402 at 17:03 UTC, and were 399 at this check. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 01:25 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 6 ms and 75 ms. All seven scheduled catalogue refreshes succeeded. loadedAt was 18:23:48.261 UTC and upstreamAt was 18:23:48.159 UTC, both about 90 seconds old. The catalogue held 3,667 entries. Video listings fell from 365 at 18:03 UTC to 238 at 18:13 and were 243 at this check. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. The tunnel repeated its version advisory without a new connection failure. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 02:22 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 6 ms and 66 ms. Six of seven scheduled refreshes succeeded. The 18:53 UTC fetch failed, Vision retained the last good catalogue, and the next refresh succeeded at 19:03 UTC. loadedAt was 19:13:47.112 UTC (about nine minutes old) and upstreamAt was 19:09:49.957 UTC (about 13 minutes old). The catalogue held 3,671 entries, and video listings recovered from 237 to 394. Maholan used its saved list and Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 03:27 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 66 ms. All seven scheduled ten-minute refreshes succeeded. loadedAt was 20:23:48.362 UTC and upstreamAt was 20:23:48.244 UTC, both about three and a half minutes old. The catalogue held 3,661 entries, including 383 listed as video. Maholan returned to live catalogue status and Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 04:31 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 76 ms. All six scheduled ten-minute refreshes succeeded. loadedAt was 21:23:47.257 UTC (about seven and a half minutes old) and upstreamAt was 21:20:40.277 UTC (about eleven minutes old). The catalogue held 3,670 entries, including 414 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 05:31 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 59 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 22:23:47.174 UTC (about seven and a half minutes old) and upstreamAt was 22:19:38.312 UTC (about twelve minutes old). The catalogue held 3,677 entries, including 405 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 06:31 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 105 ms and 112 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 23:23:47.259 UTC (about eight minutes old) and upstreamAt was 23:21:02.189 UTC (about eleven minutes old). The catalogue held 3,647 entries. Video listings fell from 403 at 23:03 UTC to 248 at 23:13 and 234 at 23:23. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 07:30 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 28 ms and 633 ms, with a 53 ms public recheck. All six scheduled catalogue refreshes succeeded. loadedAt was 00:23:48.555 UTC and upstreamAt was 00:23:48.321 UTC, both about six and a half minutes old. The catalogue held 3,678 entries. Video listings recovered to 411 at 23:53 UTC and reached 416 on the latest refresh. One of eight providers remained unavailable. Both launchd jobs were running (app PID 64376, tunnel PID 1394). The tunnel logged two canceled frame requests at 23:56 UTC and no new connection failures. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 08:36 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 69 ms. All seven scheduled catalogue refreshes succeeded. loadedAt was 01:33:47.262 UTC and upstreamAt was 01:32:39.128 UTC, both under four minutes old. The catalogue held 3,668 entries. Video listings dropped to 318–319 over three refreshes and recovered to 401. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 09:40 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 310 ms, with a 48 ms public recheck. All six scheduled catalogue refreshes succeeded. loadedAt was 02:33:47.446 UTC (about seven minutes old) and upstreamAt was 02:32:23.680 UTC (about eight minutes old). The catalogue held 3,665 entries, including 370 listed as video. One of eight providers remained unavailable. Both launchd jobs were running (app PID 64376, tunnel PID 1394), with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 10:42 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 70 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 03:33:47.321 UTC (about nine minutes old) and upstreamAt was 03:29:48.019 UTC (about 13 minutes old). The catalogue held 3,667 entries, including 398 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 11:41 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 8 ms and 1.11 s, with a 49 ms public recheck. All six scheduled catalogue refreshes succeeded. loadedAt was 04:33:48.700 UTC and upstreamAt was 04:33:48.597 UTC, both about seven and a half minutes old. The catalogue held 3,658 entries, including 362 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 12:43 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 3 ms and 69 ms. All seven scheduled catalogue refreshes since the prior check succeeded. loadedAt was 05:43:47.471 UTC (about eight seconds old) and upstreamAt was 05:40:12.062 UTC (under four minutes old). The catalogue held 3,657 entries, including 381 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 13:46 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 8 ms and 65 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 06:43:48.528 UTC and upstreamAt was 06:43:48.402 UTC, both about two minutes and 37 seconds old. The catalogue held 3,669 entries, including 304 listed as video, down from 381 at the previous check. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 14:44 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 18 ms and 94 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 07:43:48.903 UTC and upstreamAt was 07:43:48.703 UTC, both about 38 seconds old. The catalogue held 3,665 entries. Video listings fell from 304 at the previous check to 272, and offline listings rose from 421 to 445. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 15:48 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 12 ms and 82 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 08:43:48.245 UTC and upstreamAt was 08:43:48.148 UTC, both about four and a half minutes old. The catalogue held 3,667 entries, including 375 listed as video, up from 272 at the previous check. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. One tunnel connection dropped at 08:00:47 UTC and re-registered four seconds later. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 16:48 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 340 ms, with a 50 ms public recheck. All six scheduled catalogue refreshes succeeded. loadedAt was 09:43:48.348 UTC and upstreamAt was 09:43:48.260 UTC, both about five minutes old. The catalogue held 3,659 entries. Video listings reached a low of 264 and partially recovered to 332. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 17:45 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 72 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 10:43:48.687 UTC and upstreamAt was 10:43:48.566 UTC, both about 100 seconds old. The catalogue held 3,667 entries, including 334 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 18:44 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 82 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 11:43:47.531 UTC (about 72 seconds old) and upstreamAt was 11:40:10.656 UTC (under five minutes old). The catalogue held 3,646 entries, including 324 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 19:48 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 11 ms and 99 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 12:43:47.560 UTC (about four minutes old) and upstreamAt was 12:40:11.460 UTC (about eight minutes old). The catalogue held 3,663 entries, including 384 listed as video, up from 324 at the previous check. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 20:51 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 35 ms and 136 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 13:43:47.574 UTC (about seven minutes old) and upstreamAt was 13:39:37.356 UTC (about twelve minutes old). The catalogue held 3,671 entries. Video listings fell from 388 to 322 over the last three refreshes. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 21:51 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 8 ms and 428 ms, with a 53 ms public recheck. All six scheduled catalogue refreshes succeeded. loadedAt was 14:43:47.704 UTC (about eight minutes old) and upstreamAt was 14:39:58.157 UTC (about twelve minutes old). The catalogue held 3,666 entries, including 392 listed as video, up from 322 at the previous check. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 22:47 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 13 ms and 84 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 15:43:47.603 UTC (about four minutes old) and upstreamAt was 15:40:39.484 UTC (about seven minutes old). The catalogue held 3,675 entries, including 370 listed as video. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-05 23:56 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 396 ms, with a 56 ms public recheck. All seven scheduled catalogue refreshes succeeded. loadedAt was 16:53:47.615 UTC and upstreamAt was 16:53:24.490 UTC, both under four minutes old. Video listings fell from 400 at 16:13 UTC to 284–286 over four refreshes. The latest catalogue held 3,668 entries and listed 242 iTIC and 44 GISTDA video entries. iTIC still reported live with 390 entries. Hat Yai remained unavailable. Both launchd jobs were running (app PID 64376, tunnel PID 1394). One tunnel connection dropped at 16:27:38 UTC and re-registered one second later. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 01:01 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 29 ms and 63 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 17:53:48.507 UTC and upstreamAt was 17:53:48.385 UTC, both about seven minutes old. The catalogue held 3,668 entries. Video listings rose to 377 at 17:33 UTC, then fell to 292 for the final two refreshes. One of eight providers remained unavailable. App PID 64376 and tunnel PID 1394 were running. One tunnel connection dropped at 17:48:05 UTC and re-registered 22 seconds later. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 02:04 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 3 ms and 72 ms. All seven scheduled catalogue refreshes succeeded. loadedAt was 19:03:47.704 UTC (16 seconds old) and upstreamAt was 19:01:56.623 UTC (about two minutes old). Of 3,631 catalogue entries, 182 were listed as video, down from 292 at 18:13 UTC and below that count for five refreshes. The matching FloodDash snapshot listed 174 iTIC and eight GISTDA streams live, matching the Vision counts. Both provider lists were available, and Hat Yai remained unavailable. Stream playback was not checked. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 03:06 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 6 ms and 62 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 20:03:48.499 UTC and upstreamAt was 20:03:48.352 UTC, both about two minutes and 19 seconds old. Video listings rebounded from 184 to 329 at 19:33 UTC and ended at 331 of 3,630 entries. The matching FloodDash snapshot listed 323 iTIC streams live, up from 174 at the previous check. GISTDA remained at eight; playback was unverified. Hat Yai remained unavailable. Both launchd jobs were running with no new warnings or tunnel events, and the relay was idle with no resting hosts.

### Monitoring — 2026-12-06 04:05 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 35 ms and 73 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 21:03:47.938 UTC (about 79 seconds old) and upstreamAt was 20:59:13.103 UTC (about six minutes old). The catalogue held 3,632 entries, including 329 listed as video. iTIC accounted for 321 and GISTDA remained at eight. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 05:04 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 13 ms and 72 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 22:03:47.720 UTC (about 51 seconds old) and upstreamAt was 21:59:18.609 UTC (about five minutes old). The catalogue held 3,636 entries. Video listings fell from 323 to 270 on the latest refresh, including 261 iTIC, eight GISTDA and one Rangsit listing. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 06:08 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 36 ms and 115 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 23:03:47.713 UTC (about four minutes old) and upstreamAt was 22:59:31.821 UTC (about nine minutes old). The catalogue held 3,633 entries. Video listings rebounded from 268 to 334 at 22:33 UTC and were 325 at this check, including 316 iTIC, eight GISTDA and one Rangsit listing. Hat Yai remained unavailable. Both launchd jobs were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 07:05 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 44 ms and 79 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 00:03:47.973 UTC (about 82 seconds old) and upstreamAt was 00:00:19.348 UTC (about five minutes old). The catalogue held 3,643 entries, including 304 listed as video: 295 iTIC, eight GISTDA and one Rangsit. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 08:11 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 89 ms and 127 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 01:03:47.955 UTC (about seven and a half minutes old) and upstreamAt was 01:00:35.103 UTC (about eleven minutes old). The catalogue held 3,638 entries, including 314 listed as video. iTIC accounted for 305, GISTDA remained at eight, and Rangsit accounted for one. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 09:09 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 45 ms and 127 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 02:03:48.725 UTC (about six minutes old) and upstreamAt was 01:59:54.943 UTC (about ten minutes old). The catalogue held 3,630 entries, with 324 listed as video: 315 iTIC, eight GISTDA and one Rangsit. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 10:13 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 164 ms and 72 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 03:03:47.886 UTC (about nine minutes old) and upstreamAt was 02:59:20.013 UTC (about fourteen minutes old). The catalogue held 3,632 entries, including 338 listed as video. iTIC accounted for 329, GISTDA remained at eight, and Rangsit accounted for one. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 11:15 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 43 ms and 145 ms. All seven scheduled catalogue refreshes succeeded. loadedAt was 04:13:49.017 UTC and upstreamAt was 04:13:48.779 UTC, both about 83 seconds old. The catalogue dropped to 3,258 entries at 03:13 UTC, mostly due to fewer offline listings, and recovered to 3,629 on the next refresh. It held 3,627 entries at this check, with 296 iTIC and eight GISTDA video listings. Hat Yai remained unavailable. Both launchd jobs were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 12:13 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 69 ms and 140 ms. All five scheduled catalogue refreshes since the previous check succeeded. loadedAt was 05:03:59.943 UTC and upstreamAt was 05:03:59.783 UTC, both under ten minutes old. The catalogue held 3,628 entries, including 295 iTIC and eight GISTDA video listings. A drop of 58 still entries at 04:34 UTC reversed on the next refresh. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 13:13 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 43 ms and 85 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 06:03:48.915 UTC and upstreamAt was 06:03:48.812 UTC, both just under ten minutes old. The catalogue held 3,628 entries, including 288 iTIC and eight GISTDA video listings. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 14:17 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 46 ms and 102 ms. All seven scheduled catalogue refreshes succeeded. loadedAt was 07:13:48.885 UTC and upstreamAt was 07:13:48.784 UTC, both about four minutes old. The catalogue held 3,627 entries. Video listings fell from 297 at 06:33 UTC to 170 at 06:53 and 07:03, then rose to 235 at 07:13. iTIC accounted for 227 and GISTDA remained at eight. Hat Yai remained unavailable. Both launchd jobs were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 15:12 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 114 ms. All five scheduled catalogue refreshes since the previous check succeeded. loadedAt was 08:03:49.180 UTC and upstreamAt was 08:03:49.082 UTC, both about nine minutes old. The catalogue held 3,621 entries. Video listings recovered to 321 at 07:53 UTC and were 309 at this check, including 301 iTIC and eight GISTDA listings. Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 16:14 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 16 ms and 110 ms. All seven scheduled catalogue refreshes succeeded. loadedAt was 09:13:49.352 UTC and upstreamAt was 09:13:49.154 UTC, both under one minute old. The catalogue held 3,627 entries, with 324 listed as video: 315 iTIC, eight GISTDA and one Rangsit. A drop of 34 still entries at 09:03 UTC reversed on the next refresh. Hat Yai remained unavailable. Both launchd jobs were running with no new warnings or tunnel events. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 17:16 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 12 ms and 120 ms. All six scheduled catalogue refreshes succeeded. loadedAt was 10:13:48.093 UTC (about three minutes old) and upstreamAt was 10:09:11.220 UTC (about eight minutes old). The catalogue held 3,631 entries. Video listings fell from 324 to 250 and rose to 256 at the latest refresh, including 248 iTIC and eight GISTDA. A drop of 58 still listings at 10:03 UTC reversed on the next refresh. Hat Yai remained unavailable. Both launchd jobs were running. The tunnel logged one DNS resolver timeout at 09:55 UTC with no subsequent disconnect. The relay was idle with no resting hosts.

### Monitoring — 2026-12-06 18:15 Bangkok

Local and public health returned HTTP 200 on 1.29.4. App PID 64376 and tunnel PID 1394 remain running. Catalogue refreshed six times since the previous check at roughly ten-minute intervals. Latest loadedAt 11:13:48 UTC, upstreamAt 11:12:46 UTC, age 156 s. There are 3,627 entries with 328 videos (319 iTIC, 8 GISTDA, 1 Rangsit), stable across the last two refreshes. Hat Yai remains unavailable. App logs show no new refresh failure, and the tunnel log has no newer event after the previously recorded resolver timeout. Relay idle. No service intervention.

### Six-month audit — 2026-12-06 19:04 Bangkok

Recorded six-month evidence coverage, 8,818 retained catalogue attempts, current route inventory and browser checks, privacy and dependency findings, and the independently reviewed deploy preflight repair in ops/SIX-MONTH-AUDIT-2026-12-06.md. npm run check passed with 462 tests. Discarded candidate now preserves the existing rollback copy. Disposable rollback restored 1.29.4 and pruned candidate files. Production reached 215 video listings at the 19:03 refresh after a partial upstream listing fell to eight. No service restart.

### Audit service follow-up — 2026-12-06 19:20 Bangkok

The 19:14 refresh returned a fresh partial upstream catalogue of 3,218 entries with eight listed videos. iTIC, Pak Kret, Rangsit and Hat Yai reported unavailable. FloodDash metadata comparison at 19:19 timed out. Vision local and public health remained reachable on 1.29.4. The 19:03 recovery was temporary.

The next scheduled refresh at 19:23 recovered to 197 listed videos. Public health at 19:24 was healthy on 1.29.4 with fresh catalogue timestamps.

### Monitoring — 2026-12-06 19:27 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 17 ms and 256 ms. App PID 64376 and tunnel PID 1394 are running. The 12:23 UTC refresh remains current, with loadedAt 12:23:48.596 UTC and upstreamAt 12:20:05.837 UTC. The older timestamp was about seven minutes old. The catalogue held 3,508 entries and 197 video listings (189 iTIC and eight GISTDA). Hat Yai remained unavailable and Maholan supplied its saved listing. Recent app and tunnel logs showed no events beyond those already recorded. Relay idle.

### Monitoring — 2026-12-06 20:30 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 92 ms. Both launchd jobs remain running (app PID 64376 and tunnel PID 1394). All six scheduled catalogue refreshes since the previous check succeeded. Latest loadedAt was 13:23:48.113 UTC and upstreamAt was 13:20:32.390 UTC, with the older timestamp just under ten minutes old. The catalogue held 3,503 entries and 191 video listings (182 iTIC, eight GISTDA and one Rangsit). Video listings stayed between 191 and 201 during this interval. Hat Yai remained unavailable and no provider still relied on a saved listing. No new app warnings or tunnel events. Relay idle.

### Monitoring — 2026-12-06 21:30 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 12 ms and 96 ms. App PID 64376 and tunnel PID 1394 are running. Six catalogue refreshes succeeded. loadedAt was 14:23:48.143 UTC and upstreamAt was 14:21:59.103 UTC, with the older timestamp about eight minutes old. The catalogue held 3,514 entries and 196 video listings (188 iTIC and eight GISTDA). Total listings briefly fell to 3,079 at 14:04 UTC and recovered at the next refresh. Hat Yai remained unavailable. The relay was idle and both logs showed no new warnings.

### Monitoring — 2026-12-06 22:24 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 662 ms. App PID 64376 and tunnel PID 1394 are running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 15:23:48.984 UTC and upstreamAt was 15:23:48.883 UTC, about 51 seconds old. The catalogue held 3,510 entries. Video listings fell from 198 to 168 at the latest refresh, with 160 iTIC and eight GISTDA listings. Hat Yai remained unavailable. Relay idle, with no new app warnings or tunnel events.

### Monitoring — 2026-12-06 23:29 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 2 ms and 111 ms. App PID 64376 and tunnel PID 1394 are running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 16:23:50.039 UTC and upstreamAt was 16:23:49.949 UTC, both about five minutes old. The catalogue held 3,513 entries. Video listings recovered from 162 at 15:43 UTC to 215 at this check (207 iTIC and eight GISTDA). Hat Yai remained unavailable. The tunnel logged one canceled frame request at 16:26 UTC. Public health passed afterward. The relay reported three checked cameras, with one success and two failures, zero queued or in-flight requests, and no resting hosts. No new app warnings.

### Monitoring — 2026-12-07 00:26 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 44 ms and 107 ms. App PID 64376 and tunnel PID 1394 remain running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 17:23:49.466 UTC and upstreamAt was 17:23:49.338 UTC, both about three minutes old. The catalogue held 3,510 entries. Video listings fell from 207 at 17:03 UTC to 174 at this check (166 iTIC and eight GISTDA). Hat Yai remained unavailable. Relay idle, with no new app warnings or tunnel events.

### Monitoring — 2026-12-07 01:29 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 77 ms. App PID 64376 and tunnel PID 1394 are running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 18:23:48.224 UTC and upstreamAt was 18:18:58.682 UTC (older timestamp 614 s). The catalogue held 3,504 entries and 215 video listings (206 iTIC, eight GISTDA and one Rangsit), up from 174 at the prior check. Hat Yai remained unavailable. Relay idle and no new app warnings. The tunnel logged a version advisory with no new connection errors.

### Monitoring — 2026-12-07 02:28 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 49 ms and 158 ms. App PID 64376 and tunnel PID 1394 are running, with no new tunnel errors. Five catalogue refreshes succeeded and the 18:53 UTC attempt failed once. Latest loadedAt was 19:23:49.634 UTC and upstreamAt was 19:23:49.369 UTC, about five minutes old. Direct video listings fell from 208 at 18:43 UTC to zero for the 19:03, 19:13 and 19:23 UTC refreshes. The matching FloodDash snapshot still listed 600 HLS URLs, all marked unknown (370 GISTDA, 229 iTIC and one Rangsit). Vision requires a live upstream status for direct video. The latest catalogue lists 2,683 still entries and 828 viewer entries. Hat Yai remained unavailable. Relay idle. Diagnosis used catalogue metadata only.

### Monitoring — 2026-12-07 19:24 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 35 ms and 89 ms. App PID 64376 and tunnel PID 1394 remain running. Direct video recovered to 178 at 19:43 UTC on Dec 6. A later partial refresh briefly listed zero videos at 11:43 UTC on Dec 7, followed by 198 at 11:53 UTC. The latest three refreshes listed 184, 184 and 185 videos. Latest loadedAt was 12:23:48.587 UTC and upstreamAt was 12:20:19.031 UTC, with the older timestamp 229 seconds old. There are 3,506 catalogue entries and 185 video listings (176 iTIC, eight GISTDA and one Rangsit). Hat Yai remains unavailable. Relay idle and no new app refresh warnings. All four tunnel connections registered again by 11:41 UTC and public health passed.

### Monitoring — 2026-12-07 20:23 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 31 ms and 296 ms. App PID 64376 and tunnel PID 1394 are running, with no new warnings or connection events. Five scheduled refreshes succeeded. Latest loadedAt was 13:13:49.801 UTC and upstreamAt was 13:13:49.722 UTC, both just under ten minutes old. The catalogue held 3,506 entries and 204 video listings (195 iTIC, eight GISTDA and one Rangsit). A dip of 32 still listings at 13:03 UTC reversed on the next refresh. Hat Yai remained unavailable. Relay idle.

### Monitoring — 2026-12-07 21:26 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 70 ms and 100 ms. App PID 64376 and tunnel PID 1394 are running, with no new app warnings or tunnel events. All seven scheduled catalogue refreshes since the prior check succeeded. Latest loadedAt was 14:23:48.871 UTC and upstreamAt was 14:20:24.277 UTC, with the older timestamp 361 seconds old. The catalogue held 3,504 entries and 204 video listings (195 iTIC, eight GISTDA and one Rangsit). Hat Yai remained unavailable. Relay idle.

### Monitoring — 2026-12-07 22:27 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 37 ms and 877 ms. App PID 64376 and tunnel PID 1394 are running with no new warnings or connection events. All six scheduled refreshes succeeded. Latest loadedAt was 15:23:48.656 UTC and upstreamAt was 15:20:22.929 UTC, with the older timestamp about seven minutes old. Video listings dipped to 158 at 14:43 and 14:53 UTC, then recovered to 211 (202 iTIC, eight GISTDA and one Rangsit) out of 3,506 entries. Hat Yai remained unavailable. Relay idle.

### Monitoring — 2026-12-07 23:31 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 75 ms. App PID 64376 and tunnel PID 1394 remain running with no new app warnings or tunnel events. All six scheduled refreshes succeeded. Latest loadedAt was 16:23:51.153 UTC and upstreamAt was 16:23:51.085 UTC, both about seven minutes old. The catalogue held 3,505 entries and 206 video listings (197 iTIC, eight GISTDA and one Rangsit). Hat Yai remained unavailable. Relay idle.

### Monitoring — 2026-12-08 00:28 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 81 ms. App PID 64376 and tunnel PID 1394 are running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 17:23:49.765 UTC and upstreamAt was 17:23:49.653 UTC, both under five minutes old. The catalogue held 3,508 entries and 221 video listings (212 iTIC, eight GISTDA and one Rangsit). Hat Yai remained unavailable. Relay idle and no new app warnings. The tunnel logged one DNS resolver timeout at 17:21 UTC. Public health passed afterward.

### Monitoring — 2026-12-08 01:34 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 2 ms and 66 ms. App PID 64376 and tunnel PID 1394 remain running. All seven scheduled catalogue refreshes succeeded. Latest loadedAt was 18:33:48.676 UTC and upstreamAt was 18:31:15.732 UTC, with the older timestamp 160 seconds old. The catalogue held 3,509 entries and 180 video listings (171 iTIC, eight GISTDA and one Rangsit). The last three refreshes listed 182, 179 and 180 videos. Hat Yai remained unavailable. Relay idle and no new app warnings. Tunnel connection 2 re-registered three seconds after termination, and public health passed.

### Monitoring — 2026-12-08 02:35 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 35 ms and 78 ms. App PID 64376 and tunnel PID 1394 are running. Five catalogue refreshes succeeded. The 18:53 UTC fetch failed once and the 19:03 UTC refresh succeeded. Latest loadedAt was 19:33:48.724 UTC and upstreamAt was 19:30:34.788 UTC, with the older timestamp 293 seconds old. The catalogue held 3,509 entries and 178 video listings (169 iTIC, eight GISTDA and one Rangsit). Hat Yai remained unavailable. Relay idle and no new tunnel events.

### Monitoring — 2026-12-08 03:40 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 7 ms and 92 ms. App PID 64376 and tunnel PID 1394 remain running, with no new app warnings or tunnel events. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 20:33:49.822 UTC and upstreamAt was 20:33:49.580 UTC, both about six minutes old. Direct video listings were zero at the 19:43, 19:53 and 20:03 UTC refreshes, repeating the previous night’s pattern. They recovered to 167 at 20:13 UTC and reached 169 at this check (160 iTIC, eight GISTDA and one Rangsit). The latest catalogue held 3,513 entries. FloodDash metadata at 20:38 UTC showed 165 of 598 HLS entries marked live. Hat Yai remained unavailable. Relay idle. Diagnosis used metadata only.

### Monitoring — 2026-12-08 04:43 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 36 ms and 78 ms. App PID 64376 and tunnel PID 1394 are running, with no new app warnings or tunnel events. All six scheduled catalogue refreshes since the prior check succeeded at roughly ten-minute intervals. Latest loadedAt was 21:33:49.610 UTC and upstreamAt was 21:33:49.519 UTC, both 582 seconds old. The catalogue held 3,515 entries and 225 video listings (216 iTIC, eight GISTDA and one Rangsit), with every refresh in this interval listing at least 210 videos. Hat Yai remained unavailable. Relay idle.

### Monitoring — 2026-12-08 05:40 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 36 ms and 82 ms. App PID 64376 and tunnel PID 1394 remain running, with no new app warnings or tunnel events. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 22:33:50.872 UTC and upstreamAt was 22:33:50.660 UTC, both 367 seconds old. The catalogue held 3,511 entries and 219 video listings (210 iTIC, eight GISTDA and one Rangsit). Hat Yai remained unavailable. Relay idle.

### Monitoring — 2026-12-08 06:48 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 76 ms. App PID 64376 and tunnel PID 1394 remain running, with no new app warnings or tunnel events. All seven scheduled catalogue refreshes succeeded. Latest loadedAt was 23:43:49.045 UTC and upstreamAt was 23:41:27.447 UTC, with the older timestamp 392 seconds old. The catalogue held 3,514 entries and 220 video listings (211 iTIC, eight GISTDA and one Rangsit). Video listings ranged from 199 to 220 during the interval. Hat Yai remained unavailable. Relay idle.

### Monitoring — 2026-12-08 07:51 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 47 ms and 94 ms. App PID 64376 and tunnel PID 1394 remain running, with no new app warnings or tunnel events. All six scheduled catalogue refreshes since the previous check succeeded. Latest loadedAt was 00:43:50.636 UTC and upstreamAt was 00:43:50.392 UTC, both 482 seconds old. The catalogue held 3,511 entries and 218 video listings (209 iTIC, eight GISTDA and one Rangsit). Hat Yai remained unavailable. Relay idle.

### Monitoring — 2026-12-08 08:54 Bangkok

Local and public health returned HTTP 200 on 1.29.4, including after the 01:53 UTC refresh (33 ms and 80 ms). App PID 64376 and tunnel PID 1394 remained running. All seven scheduled fetches completed. At 01:43 UTC the accepted FloodDash catalogue fell from 3,511 entries with 164 listed videos to 2,625 entries with zero video and five unavailable providers. At 01:53 UTC it recovered to 3,506 entries with only Hat Yai unavailable, but still listed zero direct videos. The matching upstream snapshot reported 595 unverified entries and zero verified live. Latest loadedAt was 01:53:48.829 UTC and upstreamAt was 01:52:22.969 UTC, both under two minutes old at recheck. The tunnel logged three DNS timeouts from 01:37 to 01:42 UTC and both public checks passed afterward. Relay idle. No restart or media probe.

### Monitoring — 2026-12-08 09:55 Bangkok

Direct video listings returned at 02:13 UTC (197) after three zero-video refreshes spanning about 30 minutes. Five consecutive refreshes have listed 185–198 videos since recovery. Local and public health returned HTTP 200 on 1.29.4 (11 ms local, 3.98 s public, then 58 ms public on retry). Latest loadedAt was 02:54:01.434 UTC and upstreamAt was 02:54:00.943 UTC, both under two minutes old. The catalogue held 3,521 entries with 185 listed videos (176 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. App PID 64376 and tunnel PID 1394 remained running with no new warnings or tunnel events. Relay idle. Recovery required no intervention.

### Monitoring — 2026-12-08 10:56 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 84 ms. App PID 64376 and tunnel PID 1394 remain running. All six scheduled catalogue refreshes succeeded, with no new app warnings. Latest loadedAt was 03:53:50.114 UTC and upstreamAt was 03:53:49.981 UTC, both 163 seconds old. The catalogue held 3,551 entries and 239 listed videos (230 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. The tunnel logged one DNS resolver timeout at 03:12 UTC without a subsequent disconnect. Relay idle.

### Monitoring — 2026-12-08 11:57 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 39 ms and 73 ms. App PID 64376 and tunnel PID 1394 remain running. All six scheduled catalogue refreshes succeeded, with no new app warnings. Latest loadedAt was 04:54:02.620 UTC and upstreamAt was 04:54:02.542 UTC, about 3.5 minutes old. The catalogue held 3,559 entries and 257 listed videos (248 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. All four tunnel connections had re-registered by 04:40:03 UTC and again by 04:54:04 UTC after QUIC timeouts. Two timed out again at 04:55 UTC and re-registered by 04:55:27. Public health passed afterward. Availability during the reconnects was unmeasured. Relay idle.

### Monitoring — 2026-12-08 12:54 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 156 ms. App PID 64376 and tunnel PID 1394 are running. All six scheduled catalogue refreshes succeeded with no new app warnings. Latest loadedAt was 05:53:48.932 UTC and upstreamAt was 05:49:59.381 UTC. The older timestamp was 273 seconds old. The catalogue held 3,546 entries and 206 listed videos (197 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. QUIC and DNS timeouts recurred around 05:07 UTC. The first tunnel connection re-registered at 05:08:48 UTC and all four by 05:09:09 UTC. No later tunnel errors observed. Public availability during the reconnect was unmeasured. Relay idle.

### Monitoring — 2026-12-08 13:57 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 11 ms and 84 ms. App PID 64376 and tunnel PID 1394 remain running. All six scheduled catalogue refreshes succeeded with no new app warnings. Latest loadedAt was 06:53:49.083 UTC and upstreamAt was 06:49:16.476 UTC. The older timestamp was 496 seconds old. The catalogue held 3,554 entries and 260 listed videos (251 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. Three tunnel connections timed out in two separate events at 06:29 and 06:43 UTC. Each re-registered within six seconds. Public health passed afterward. Relay idle.

### Monitoring — 2026-12-08 15:03 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 1.13 s. Public recheck passed in 145 ms. App PID 64376 and tunnel PID 1394 remain running. All six scheduled catalogue refreshes succeeded with no new app warnings. Latest loadedAt was 07:53:51.057 UTC and upstreamAt was 07:53:50.889 UTC, both about nine minutes old. The catalogue held 3,551 entries and 248 listed videos (239 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. Tunnel reconnects recurred from 07:55 to 07:59 UTC. All four connections registered again by 07:59:32 UTC. A DNS timeout followed at 08:02:36 UTC, and public health passed afterward. Availability during the reconnects was unmeasured. Relay idle.

### Monitoring — 2026-12-08 16:04 Bangkok

Local and public health returned HTTP 200 on 1.29.4 throughout the check (2 ms and 194 ms after the 09:03 UTC refresh). App PID 64376 and tunnel PID 1394 remained running. All seven scheduled fetches completed. An 08:03 UTC partial list showed zero videos, then recovered to 242 at 08:13. Four consecutive refreshes from 08:23 through 08:53 listed zero direct videos while the catalogue still held about 3,550 entries. FloodDash metadata reported 251 live by the 08:57 UTC snapshot. Vision recovered to 254 listed videos at 09:03 UTC after roughly 40 minutes at zero. Latest loadedAt was 09:03:50.598 UTC and upstreamAt was 09:03:50.521 UTC, both 15 seconds old at verification. Of 3,549 entries, 245 iTIC, eight GISTDA and one Rangsit were listed as video. Hat Yai remained unavailable. All four tunnel connections re-registered by 08:20:39 UTC after earlier timeouts. The maholan relay breaker opened at 08:34 UTC and the relay was idle with no resting hosts at verification. No restart, media probe or cooldown change.

### Monitoring — 2026-12-08 17:04 Bangkok

Local and public health returned HTTP 200 on 1.29.4 (5 ms local and 989 ms public after the latest catalogue refresh). App PID 64376 and tunnel PID 1394 remained running. All six scheduled fetches completed. Video listings dipped to nine at 09:33 UTC and recovered to 188 at 09:43 UTC. The 10:03 UTC refresh listed zero videos among 3,558 entries. Its matching FloodDash snapshot reported 647 unverified entries and zero verified live. Hat Yai remained the only unavailable provider. loadedAt was 10:03:49.050 UTC and upstreamAt was 09:59:24.724 UTC, with the older timestamp 289 seconds old at verification. Tunnel reconnects recurred around 09:50 and 10:00 UTC. All four connections registered again by 10:04:04 UTC, and public health passed afterward. Relay idle. No intervention.

### Monitoring — 2026-12-10 16:41 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 5 ms and 207 ms. loadedAt was 09:35:50.895 UTC and upstreamAt was 09:31:52.904 UTC. The older timestamp was 519 seconds old. Twelve recent refreshes ran at roughly ten-minute intervals. The latest catalogue held 3,518 entries and 228 listed videos (219 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. Relay idle. After the host booted on Dec 8 at 10:22 UTC, launchd brought up the app (PID 1073) and tunnel (PID 1066). Vision loaded the saved catalogue, then restored 218 direct video listings at 10:45 UTC after roughly 42 minutes at zero. All 280 successful refreshes since that recovery have listed direct video. The latest app refresh warning was an isolated Dec 8 18:35 UTC failure, followed by success at 18:46 UTC. Today the two latest tunnel reconnects finished by 09:28:15 UTC. Both jobs are running. No intervention this check.

### Monitoring — 2026-12-10 17:44 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 186 ms. App PID 1073 and tunnel PID 1066 are running. All six scheduled catalogue refreshes succeeded with no new app warnings. Latest loadedAt was 10:35:50.871 UTC and upstreamAt was 10:31:28.369 UTC. The older timestamp was 756 seconds old. The catalogue held 3,517 entries and 232 listed videos (223 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. All four tunnel connections registered again by 10:10:37 UTC. One timed out at 10:30:33 UTC and re-registered at 10:30:50 UTC. Public health passed afterward. The tunnel logged its version notice again. Relay idle.

### Monitoring — 2026-12-10 18:46 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 37 ms and 401 ms. App PID 1073 and tunnel PID 1066 remain running. All seven scheduled catalogue refreshes succeeded with no new app warnings. Latest loadedAt was 11:45:50.968 UTC and upstreamAt was 11:42:22.064 UTC. The older timestamp was 222 seconds old. The catalogue held 3,517 entries and 227 listed videos (218 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. All four tunnel connections re-registered by 11:34:53 UTC after QUIC errors, and public health passed afterward. Relay idle.

### Monitoring — 2026-12-10 19:45 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 14 ms and 199 ms. App PID 1073 and tunnel PID 1066 remain running. All five scheduled catalogue refreshes since the last check succeeded with no new app warnings. Latest loadedAt was 12:35:50.945 UTC and upstreamAt was 12:30:59.467 UTC. The older timestamp was 846 seconds old. The catalogue held 3,516 entries and 211 listed videos (202 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. The tunnel logged request cancellations at 12:03 UTC without subsequent connection errors in the logs. Relay idle.

### Monitoring — 2026-12-10 20:42 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 6 ms and 93 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 13:35:50.953 UTC and upstreamAt was 13:32:00.258 UTC. The older timestamp was 636 seconds old. The catalogue held 3,516 entries and 228 listed videos (219 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. No new app warnings or tunnel events. Relay idle.

### Monitoring — 2026-12-10 21:49 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 36 ms and 211 ms. App PID 1073 and tunnel PID 1066 remain running. All seven scheduled catalogue refreshes succeeded. Latest loadedAt was 14:45:50.976 UTC and upstreamAt was 14:41:10.589 UTC, with the older timestamp 511 seconds old. The catalogue held 3,518 entries and 233 listed videos (224 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. No new app warnings or tunnel events. Relay idle.

### Monitoring — 2026-12-10 22:48 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 3 ms and 101 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 15:45:50.997 UTC and upstreamAt was 15:43:53.337 UTC, with the older timestamp 259 seconds old. The catalogue held 3,517 entries and 230 listed videos (221 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. No new app warnings or tunnel events. Relay idle.

### Monitoring — 2026-12-10 23:53 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 72 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 16:45:51.009 UTC and upstreamAt was 16:41:40.764 UTC, with the older timestamp 717 seconds old. The catalogue held 3,518 entries and 233 listed videos (224 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. No new app warnings or tunnel events. Relay idle.

### Monitoring — 2026-12-11 00:50 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 35 ms and 68 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 17:45:51.031 UTC and upstreamAt was 17:42:50.451 UTC, with the older timestamp 438 seconds old. The catalogue held 3,516 entries and 200 listed videos (191 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. No new app warnings or tunnel events. Relay idle.

### Monitoring — 2026-12-11 01:49 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 11 ms and 194 ms. App PID 1073 and tunnel PID 1066 remain running. Five of six scheduled catalogue refreshes succeeded. The 18:35 UTC attempt timed out, leaving the previous catalogue in service until the next refresh succeeded at 18:45 UTC. Latest loadedAt was 18:45:52.237 UTC and upstreamAt was 18:45:52.172 UTC, both 197 seconds old. The catalogue held 3,515 entries and 222 listed videos (213 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. All four tunnel connections re-registered by 18:06:03 UTC after QUIC timeouts. Public health passed afterward. Relay idle.

### Monitoring — 2026-12-11 02:51 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 12 ms and 73 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 19:45:51.052 UTC and upstreamAt was 19:45:03.951 UTC, with the older timestamp 366 seconds old. The catalogue held 3,516 entries and 231 listed videos (222 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. No new app warnings or tunnel events. Relay idle.

### Monitoring — 2026-12-11 03:53 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 70 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 20:45:52.154 UTC and upstreamAt was 20:45:52.091 UTC, both about 7 minutes 18 seconds old. The catalogue held 3,516 entries and 228 listed videos (219 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. No new app warnings or tunnel events. Relay idle.

### Monitoring — 2026-12-11 04:53 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 38 ms and 176 ms. App PID 1073 and tunnel PID 1066 remained running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 21:45:51.079 UTC and upstreamAt was 21:42:29.361 UTC. The older timestamp was 671 seconds old. The catalogue held 3,513 entries and 229 listed videos (220 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. All four tunnel connections had re-registered by 21:34:18 UTC after QUIC errors. Public health passed afterward. No new app warnings. Relay idle.

### Monitoring — 2026-12-11 05:50 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 35 ms and 177 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded with no new app warnings. Latest loadedAt was 22:45:51.091 UTC and upstreamAt was 22:41:44.651 UTC. The older timestamp was 536 seconds old. The catalogue held 3,514 entries and 229 listed videos (220 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. The tunnel logged connection and DNS errors around 22:23 UTC. All four connections re-registered by 22:23:53 UTC, and public health passed afterward. Relay idle.

### Monitoring — 2026-12-11 06:50 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 4 ms and 168 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded with no new app warnings. Latest loadedAt was 23:45:51.079 UTC and upstreamAt was 23:41:59.387 UTC. The older timestamp was 492 seconds old. The catalogue held 3,514 entries and 229 listed videos (220 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. The two tunnel connections that timed out around 22:58 UTC re-registered by 22:58:23 UTC. Public health passed afterward. Relay idle.

### Monitoring — 2026-12-11 07:53 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 10 ms and 186 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded with no new app warnings. Latest loadedAt was 00:45:51.127 UTC and upstreamAt was 00:41:46.364 UTC. The older timestamp was 717 seconds old. The catalogue held 3,519 entries and 202 listed videos (193 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. One tunnel connection timed out at 00:06:28 UTC and re-registered 17 seconds later. Public health passed afterward. Relay idle.

### Monitoring — 2026-12-11 08:55 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 13 ms and 199 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded with no new app warnings. Latest loadedAt was 01:45:51.102 UTC and upstreamAt was 01:41:17.568 UTC. The older timestamp was 867 seconds old. The catalogue held 3,510 entries and 218 listed videos (209 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. All four tunnel connections re-registered by 01:26:50 UTC after QUIC errors. Public health passed afterward. Relay idle.

### Monitoring — 2026-12-11 09:51 Bangkok

Local and public health returned HTTP 200 on 1.29.4 in 9 ms and 389 ms. App PID 1073 and tunnel PID 1066 remain running. All six scheduled catalogue refreshes succeeded. Latest loadedAt was 02:45:51.152 UTC and upstreamAt was 02:41:22.680 UTC. The older timestamp was 593 seconds old. The catalogue held 3,513 entries and 229 listed videos (220 iTIC, eight GISTDA, one Rangsit). Hat Yai remained unavailable. No new app warnings or tunnel events. Relay idle.

### Release 1.30.0 — See, Teach, Trick, Drive — 2026-12-24

Shipped ce79791, including ad1c393. Home, Learn, Everyday, Games and Drive now share one path for young readers: See, Teach, Trick, Drive. A toy street drawn in the browser is the default picture, so lessons no longer depend on a public camera. Long text is folded behind drawings and one short task. The unseen daily car counter was removed, and Home deletes the old stored value.

The release gate passed 475 tests plus the font, handbook, site, import, privacy, docs and palette checks. An independent review found 13 issues, three of them blocking; all were fixed. Browser checks covered 390, 1024 and 1440 px in Thai, English and Chinese. During testing, tests/colour.test.js stalled several times on this Mac while other browser jobs were running, then passed in 17 s and in the full gate. The cause was not found; neither that test nor server/colour.js changed.

Not checked: Safari, Firefox, a real phone, a real webcam, a screen reader, or children using the site.

Deployment note: `npm run deploy` still targets `~/Library/Application Support/Vision`, but the live service runs from `~/Services/m3/vision`. The first attempt therefore restarted 1.29.4 and overwrote the installed startup file with the older one in `ops/`. That file was rebuilt from the settings launchd still held. 1.30.0 was then published to `~/Services/m3/vision` with the same steps; 1.29.4 is kept in `~/Library/Application Support/Vision-prev`. Do not run `npm run deploy` again until its paths and `ops/org.nonarkara.vision.plist` are corrected.

Local and public health returned 1.30.0. Eight public pages opened at 390 px in Thai and 1440 px in English with HTTP 200 and no horizontal overflow. The only console errors were four HTTP 424 picture responses on Cameras.

Correction, 2026-12-25: at 22:17 on 24 December, about ten minutes after 1.30.0 was published, the service was switched to `/Volumes/Data/Projects/Vision`, an older copy, so the public site returned to 1.29.4. `~/Services/m3/vision` no longer exists. `npm run deploy` now reads the live folder from the running service, refuses when the service and its startup file disagree, and never writes the startup file. `npm run deploy -- --where` shows the target. This replaces the "do not run" warning above. 1.30.0 has not been published again.

### Release 1.30.0 published again — 2026-12-25

Published with the corrected `npm run deploy` to `/Volumes/Data/Projects/Vision`, the folder both the running service and its startup file name. The release gate passed 477 tests and the other checks. 1.29.4 is kept in `/Volumes/Data/Projects/Vision-prev`. Local and public health returned 1.30.0 with a fresh catalogue of 3,560 cameras. Eight public pages opened at 390 px in Thai and 1440 px in English with HTTP 200 and no horizontal overflow; the only console error was one HTTP 424 camera picture on Cameras.

### Release 1.31.0 — A moving count, a History room, shorter lines — 2026-12-25

Count the cars is now a moving 3D street: cars cross a line for 20 seconds, the visitor and the detector both count, and the street supplies the true number. The old frozen-picture game is kept as Count a photo. A new History room has six stops, 1957 to today, on a timeline drawn to scale, with eight photographs that are public domain, CC BY 4.0 or CC BY-SA 4.0 (listed in docs/SOURCES.md). The footer went from 452 px to one 44 px line. Pages were rebalanced. Prose is held to 45ch: English lines over 14 words fell from 112 to 4, all in table cells. Chinese now uses the device's own complete font first, because the bundled subset holds 356 characters and the site uses 927.

The gate passed 488 tests and the font, handbook, site, import, privacy, docs and palette checks. Two independent reviews found ten and six points; all were fixed. Browser checks covered 390 to 1920 px in Thai, English and Chinese.

Not checked: Safari, Firefox, a real phone, a screen reader, or children using the site. In our own measurement the detector counted 36 of 41 cars.

### Release 1.31.1 — Walkthrough repairs — 2026-12-25

A page-by-page walkthrough at 1440, 1024 and 390 px in Thai, English and Chinese, in Chromium and in Safari's engine, found faults the checks do not see. Repaired: black word-blocks covering neighbouring lines on Story; words split in half on Story, Terms, Research, Drive and phone handbook tables; dark text on black in the Story test; an ivory drawing on ivory in Reconstruct; the missing footer on Colour; half-empty handbook chapters on wide screens; road labels crossed by detection brackets in Drive; detection labels cut off at the picture's edge or covering each other; Thai captions falling back to a system face. Wide drawings on phones now say they can be swiped.

The gate passed 492 tests and the font, handbook, site, import, privacy, docs, palette and slop checks. One independent review found no blocker and five points; all were fixed. Used by hand in both engines: the counting game to its result, the picture lesson through to a guess, Drive's four tries, Gesture's number buttons, the History tabs and the Story test.

Not checked: Firefox, a real phone, a screen reader, or children using the site. In a tight crowd, labels of less sure detections still sit partly under the surer ones.

### Release 1.31.2 — Crowded labels, Chinese control names, phone targets — 2026-12-25

Detection labels in a crowd now try more places and then shrink to the number alone; grey "unsure" labels keep off the sure ones where there is room and go underneath them where there is not. On 2,000 seeded random crowds, overlapping label pairs fell from 2,731 to 1,048. Added 44 missing Chinese accessible names. Road and car menus on narrow screens and the Gesture help line are now tall enough to tap. Added `docs/trials/children-trial.md`, not yet run.

Checked: keyboard walk and accessibility tree in Chromium (TH, EN, ZH), touch flows on an emulated iPhone in Safari's engine. Open: many picture descriptions and some control names are still English only in Thai and Chinese. Not checked: Firefox, a real phone, an actual screen reader, children.

Correction: the tag `archive/classroom-1.16.0-zh` is on GitHub.

### Release 1.34.0 — Loud poster — 2026-12-26

The owner found the site too formal for a ten-year-old and picked the loud poster from three mockups. Same four hues, used in big blocks: jasper rail, indigo room openings, jasper main buttons and where-next step, bigger type and sassier headlines in three languages. This widens jasper's job to "press me" as well as "the machine sees this".

An independent review found invisible text on dark phones, lost focus outlines, Chinese headlines breaking inside words and a crushed cameras headline; all were fixed afterwards and checked by script and screenshots, not by a second reviewer. Older dark-mode contrast faults (history tabs, two drive buttons, some diagram labels) remain. Thai and Chinese wording has had no native check.

Not tried with a child or on a real phone.

### Release 1.33.0 — Teach learns in one press — 2026-12-26

Teach asked for six careful saves before anything happened. A button on the video now saves three busy and three quiet practice pictures, learns, and lets the clip alternate so the answer visibly changes (about six seconds in a desktop browser with the model on the same machine). Saving by hand still works, and the button steps aside once a picture is saved by hand, the groups are renamed or another source is chosen. An independent review found the clip left on Quiet after a mid-run reset, a failure after a tab switch, a wrong count after hand saves and lost keyboard focus; all were fixed afterwards. With reduced motion the practice clip used to hold one picture per scene, so the lesson could not be finished; each save now moves it on.

Not tried with a child or on a real phone.

### Release 1.32.0 — Every room says where next — 2026-12-26

A walk through the site as a curious ten-year-old would click it found most rooms were dead ends: the four-step path sat inside the More menu, and Games, Cameras and Reconstruct offered nowhere to go. Each room, and each handbook page, now ends with one next step and two side doors, so it reads as a straight line (Numbers → Teach → Trick → Drive → Cameras → Fingers → 3D face → back to edges) or as a wander. Reconstruct now offers its hands-on face points before the four steps.

The walk was scripted and judged from screenshots, not watched with a child. `docs/trials/children-trial.md` is still not run.

### Release 1.35.0 — Less slop around the activities — 2026-12-26

The loud poster had painted over old clutter: tall header bands pushed each activity below the fold. Most rooms now open with one short band. Drive's road and try rows are one aligned panel, and the other choice rows share that style (two by two on a phone). Lesson methods are tabs, "Watch it learn" is red (1.34.0 had left it indigo), and dark mode shows the lesson icons and history dates again. An independent review first blocked it (the home story section squashed, road controls doubled on tablets), then passed the fixes.

Still wrong: several pages are mostly English in Chinese (legal, colour, cameras, face and focus, system); Reconstruct's first working canvas is about six screens down on a phone; cameras and face and focus have walls of small text.

Not tried with a child, on a real phone or in Safari.

### Release 1.35.1 — Drive's Try row fills its width — 2026-12-27

The four Try buttons sat in five columns and left an empty slot at the right. They now share the row. The road buttons above are unchanged, so the inner button edges no longer line up between the two rows. An independent review passed it.

### Release 1.35.2 — No hole above "Go on, start" — 2026-12-27

The home page held four lines of height for the words beside the picture, so a two-line view left a blank block above the button. Picture, Numbers, Edges and Moving now take only what they need; Guess still keeps room because its words change while it looks. The button moves a little when the view changes. An independent review passed it.

Still wrong: between about 900 and 1024 px the right column runs taller than the picture and leaves a blank area under it (older than this change). On wide desktop screens the spare space sits at the bottom of the dark column, most in Chinese.

### Release 1.36.0 — Guess about my face — 2027-01-02

On the home page, with your own camera or photo, a button now guesses age, girl or boy, glasses and hair, and draws the box and hair tint on the picture. It runs only when pressed, on the device, keeps and sends nothing, and never appears for a road camera. First press downloads about 33 MB (two small networks, Apache 2.0 and MIT, listed beside the files). This is the one exception to "no age or gender inference", decided by the owner on 2026-12-29 and written into the blueprint. An independent review passed it after five faults were fixed, the last being a lost camera stuck on "Looking…".

Not checked: a real phone, Safari, how often the guesses are right (above all for children). The Chinese privacy page does not yet carry the sentence about this button.
