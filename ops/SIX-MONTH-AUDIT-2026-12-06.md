# Vision six-month audit

Approved window: 6 June to 6 December 2026, through 18:15 Bangkok time. Execution checks began after the cutoff on 6 December. Baseline: commit 32d2e33, Vision 1.29.4, Node 22.22.2. The public and local health endpoints agreed on version, catalogue state and uptime when checked. The original workspace has independent, uncommitted updates to the operations log and a prior Gesture evidence log.

## Historical coverage

| Bangkok period | Git commits across local refs by author date | Retained catalogue attempts | Disposition |
|---|---:|---:|---|
| 6–30 June | 0 | 0 | Unverified. No dated Vision operation or release evidence found in this checkout. |
| July | 0 | 0 | Unverified. |
| August | 0 | 0 | Unverified. |
| September | 0 | 0 | Unverified. |
| October | 150 | 3,664 | Partial. First log event 4 Oct at 23:36, first Git commit 5 Oct at 06:58. |
| November | 22 | 4,323 | Retained refresh events and release evidence available. |
| 1–6 December | 9 | 831 | Partial. Last included refresh on 6 Dec at 18:13. |

The checkout is non-shallow. Local refs include the archival classroom tag, and the first commit imports Vision at 1.1.4. Repository logs, runtime logs, dated ops records and the earlier CCTV audit provide the evidence above. FloodDash and existing specimen footage have separate provenance. Use their dates only for claims about those sources.

- October established the camera classroom and handbook. The 14 October incident record describes a partial upstream list admitted for approximately 29 minutes. Current catalogue logic rejects certain severe partial collapses and preserves the last good copy. Releases in late October added catalogue/relay safeguards, first-use Gesture, and layout and teaching repairs.
- November added the DRIVE traffic study, Train research material, improved catalogue stale/coverage reporting in 1.27.4, and made the DRIVE road scenes three-dimensional and populated with road users in 1.28–1.29.1.
- December 1.29.2 clarified explanations. 1.29.3 addressed Train preparation and camera coverage. 1.29.4 repaired cached Back in Train, stale answers on scene change, DRIVE map contrast and excessive moving-mesh work. The follow-up records matched browser evidence and the performance comparison.

## Reliability

8,571 successful and 247 failed retained refresh events through the cutoff (97.199% of 8,818 logged attempts). Attempt counts do not estimate public uptime or live playback. There are three gaps between logged attempts greater than 30 min, all in October: 21 Oct 02:24–10:47, 23 Oct 06:06–13:38, and 24 Oct 16:15–25 Oct 23:10 Bangkok. There were zero duplicate timestamps among these rows. A gap alone cannot establish continued failure. Of the failures, 134 report timeout and 108 report a generic fetch failure. The lowest accepted catalogue count, 131, includes the historical collapse. See [cutoff log analysis](evidence/six-month-2026-12-06/catalogue.json) for input digests and UTC daily denominators.

The 1 December record shows partial provider coverage at 09:15 UTC, a timeout on the next attempt, and recovery at 09:35 without a restart. The 6 December observation after cutoff returned fresh on local and public endpoints, with 3,538 listings and 241 listed as video. The app and tunnel were running. The one unavailable provider remained Hat Yai in the monitoring record. Catalogue inventory, reported operator status and actual playback are different observations. No playback was inferred from these counts.

## Privacy and dependencies

| Surface | Implementation and disposition |
|---|---|
| Browser camera, local photo/video, inference and teaching samples | Source modules and model runners use browser media objects and local model assets. Earlier synthetic tests confirmed independent tracks in two tabs and local source replacement. Exercise page lifecycle again for core journeys. |
| Browser preferences and progress | Language and learning state persist locally, with recent camera and view preferences using session storage. The privacy gate checks keys against /legal. |
| Catalogue and relay | Catalogue metadata reaches browsers and the last accepted upstream metadata persists to the runtime data directory. The still relay uses the server's catalogue map and bounded memory cache. Refresh/cooldown behavior is fixture-testable. |
| Colour study | Server stores aggregate counts and shared assignment on disk. Browser answer consent and closed-enum inputs are separate controls. The state file is outside public static serving. No dated retention or deletion policy for the aggregate was found in the reviewed project docs. |
| Host logs and backup | App and tunnel log files retained from October. Logs and data files are readable by other users permitted through the enclosing directory. Runtime backup holds server/public and version metadata, with unchanged data stores outside its scope. Establish file permissions, retention and ownership explicitly before changing policy. |
| External requests | Public CSP allows selected video owners and an Instagram frame on the 3D page. /system headers had self-only script, denied camera/mic, no sniffing and HSTS. Body inspection at the time of this audit did not find the previously observed Cloudflare analytics injection on /system. |
| Vendored browser code | TensorFlow.js 4.22.0, hls.js 1.5.20, MediaPipe 0.10.32, PDF.js 6.5.438. No server npm runtime dependencies declared. hls.js maintainer policy lists 1.6 or newer as supported. Plan a separate compatibility check of a supported version using local HLS media in Chromium and Safari. [hls.js policy](https://github.com/video-dev/hls.js/security) |
| Advisory scope | The reviewed PDF.js advisory lists 6.2.108 as patched, earlier than the vendored 6.5.438. MediaPipe's general privacy notice mentions utilization metrics. Actual traffic needs checking for the deployed browser build with synthetic input and CSP intact. [PDF.js advisory](https://github.com/mozilla/pdf.js/security/advisories/GHSA-hq66-cqwq-w95j) · [MediaPipe notice](https://github.com/google-ai-edge/mediapipe#privacy-notice) |

## Findings register

| ID | Priority and affected people | Disposition and acceptance |
|---|---|---|
| V6-01 | High for operators during rollback | Confirmed in disposable trees. The stamp gate rejects a candidate after the existing backup was overwritten by the current version. Preflight must leave both installed and backup versions intact. For a passed gate followed by an unhealthy release, verify previous version, orphan pruning and preservation of data. |
| V6-02 | Normal for visitors using live streams | hls.js 1.5.20 is outside the maintainer policy's supported range. Verify an upgrade against fixture playback, failure/retry and source replacement with native and JavaScript HLS paths before shipping it. |
| V6-03 | Owner decision for production retention | Define a retention target for logs and Colour aggregates, and validate rotation, access and recovery against that decision. Preserve current records pending that policy. |
| V6-04 | Evidence gap affecting claims about teaching | First-time-reader comprehension requires observed unaided participants. Use the existing December protocol. |
| V6-05 | Evidence gap affecting claims about mobile performance | Need physical budget Android and Safari, with three documented runs of the same Asok workload. |
| V6-06 | Evidence gap affecting model claims | Representative accuracy requires held-out, appropriately licensed observations with image-level or box labels for the specific task. Include positive controls and split by source/scene before choosing thresholds. |

## Surface inventory and intended visitor checks

The 27 clean routes in server/http.js match the sitemap. The handler also serves a branded 404 and the static assets. A room’s automated coverage below is supplementary to its browser journey.

| Surface | Visitor task | Implementation or baseline evidence |
|---|---|---|
| Home | Change lenses and follow the next lesson | Landing specimen and shared lenses. lens-line and learning-path tests. Prior home composition evidence in glance-grid-1.26.2. |
| Learn | Try a picture operation and continue by chapter | Chapter instruments, local progress and source controller. learn-course, lesson-guide and image-operation tests. |
| Cameras | Filter, choose a listing and read its availability | Catalogue, map, bench and bounded census. catalogue, probe and camera-timeout tests; CCTV 1.27.4 covered 3 widths and EN/TH/ZH with fixture state changes. |
| Train, including all three method deep links | Give answers, find groups, or reward an action on the practice clip | video-lesson, video-learning, three-ways, teach, training layers. Public archive and generated practice evidence in 1.29.4, three viewport widths. |
| Gesture | Play a hand example and understand camera opt-in | Finger instrument, explicit action gate. gesture-setup, finger-lifecycle, finger-drawing and finger-sound tests. |
| DRIVE | Switch roads and car view, cover the simulated camera, inspect moving road users | Street, city, simulation, renderer and optional label gate. drive, drive-city, drive-render, street and gate tests. |
| Focus | Review consent, time box, and local session export | Face Landmarker worker, local session and focus tests. Source release on visibility change. |
| Reconstruct | Review consent and manipulate the 3D view | Reconstruct module, local point cloud and worker, optional Instagram frame. reconstruct tests cover geometry. Cached return needs active-state evidence. |
| Games | Understand the count challenge and how the score is obtained | Count, fewest-pixels and fool-the-machine panels. pick, learner and detector handling tests cover shared functions. |
| Everyday | Try an example and explain a failure | Reusable viewing modes and thresholds. Battery of measurement and lens tests covers shared operations. |
| Colour | Deal a plate, choose a feeling and submit with consent | colour-page, colour, colour-law and palette tests. Production writes excluded. |
| Research | Switch between experiment and manuscript views | research-page, research-section-links, paper reader and local PDF. |
| System | Explain status and why an old catalogue can still be served | Live health and reference benchmark. Expected coverage/freshness behavior in catalog-freshness and index tests. |
| Legal | Find storage details and camera-owner takedown channel | Language and privacy gates trace data/storage claims. Legal compliance remains an owner/legal judgment. |
| Story | Run the blink drill and see the result | Story and blink tests, public camera wall separate from the drill. |
| Handbook index, chapters 01–08, glossary, reading and actions | Find a chapter, use anchors and run its lesson | Generated from docs. Handbook freshness, examples, glossary anchors and docs gates. |
| 404 | Identify the missing page and recover to a room | HTTP page handler, site and request tests. |

The six API routes are GET cameras, frame, colour and health, POST colour and colour/share. The handler also maps HEAD to GET. Local disk catalogue updates run on the ten-minute catalogue timer, relay housekeeping every 15 seconds, Colour persists aggregates, and the browser runs the inference/animation loops described above. The deployed services are the Node app and tunnel. External operational dependencies are FloodDash, listed camera owners and the delivery edge. Model assets include SSDLite MobileNetV2, MobileNetV2 image embeddings, Hand Landmarker and Face Landmarker. The browser also reads PDF.js, hls.js and TF.js from local vendor files.

## Prior evidence reviewed in this audit

Reopened the 1.29.4 Train and DRIVE screenshots at 390×844, 1024×900 and 1440×900. The fixed rail is 44 px, 5.2% of the phone height or 4.9% on tablet and desktop. The learner reads image and answer first, then chooses a method and saves an example. The 390 px view starts the save options near the bottom, with full buttons requiring a short scroll. At 1024 and 1440 the image and save controls sit together. DRIVE prioritizes the road choice, car view, then diagnostic controls or map. The 390 px toggle keeps the map adjacent in navigation. The tablet and desktop place the map beside the driver. No clipping appears in those screenshots beyond the viewport ending within longer content, and the earlier interaction record confirms the controls. Earlier multilingual evidence documents the 44 px Chinese fallback notice plus some English text in Train. This prior evidence supports the captured states. Keyboard focus, opened menus and other languages require the matching interaction record or a new capture.

The original reference benchmark used 100 synthetic held-out frames, score ≥0.30 and overlap ≥0.50. It matched 0 of 336 annotations and logged 35 unmatched predictions on that drawing set. The separate car-presence archive check correctly reported a car in 2 of 6 positive crops and reported none in all 10 negatives. The reference pack checks runtime stability and measurement plumbing. Accuracy on real roads remains unverified. Adjacent images and selected scenes limit what the archive crops can establish, and simulated DRIVE boxes reflect simulation rules.

The prior fourfold CPU-throttled DRIVE run (Asok, 32 cars, many street users, WebGL2) documented three 4.5-second baseline and repaired runs. Post-fix median frame interval was 16.7 ms and p95 was 33.4 ms for all three. This remains fixture/hardware-specific. DRIVE test coverage includes a bus occluding a pedestrian, covered camera, and expiring the last observed track. Real mobile hardware performance remains unverified.

## Verified deployment repair

V6-01 is fixed in scripts/deploy-local.mjs. The real stamp check compares against the installed public tree before backup rotation. The fixture began with installed 1.29.4, backup 1.29.3 and candidate 1.29.5. A changed module kept its old import stamp and the actual checker rejected it. The original deployment script overwrote the backup with 1.29.4. The repaired script preserved 1.29.3. Neither rejection invoked launchctl. Broad copy or restart failures outside the health-check rollback path remain a release-resilience gap.

A second fixture corrected the import stamp and made the disposable 1.29.5 candidate fail health. Mocked launchd calls showed the two expected restarts. The normal restore path returned 1.29.4, removed the candidate-only file and preserved the data marker. An independent Sol reviewer inspected the ordering and first-deployment path. No production deployment was needed because the repair applies to the next invocation of the deploy script.

Evidence: [stamp rejection](evidence/six-month-2026-12-06/rollback-preflight.json) · [unhealthy candidate restoration](evidence/six-month-2026-12-06/rollback-restored.json) · [verification log](evidence/six-month-2026-12-06/check.log).

The standard check exited 0. It verified generated handbook and font assets, 462 passing tests, 27 rendered HTTP pages, 105 local references, 105 browser modules with 99 resolved imports, privacy policy and nine storage keys, documentation links and palette rules. The site's check process intentionally does not start the upstream timer, so its empty-catalogue notice is separate from production health.

## Additional backlog

| ID | Evidence and priority | Next action and acceptance |
|---|---|---|
| V6-07 | Normal release resilience. Copy/prune and launch errors can throw before the automatic unhealthy-release rollback path. | Add a disposable-tree test for both failures. Ensure installed tree and boot state recover or the script reports the exact recovery step. |
| V6-08 | Browser follow-up. Reconstruct's pagehide clears points and mesh while its frame and angle bookkeeping remains populated. The clear button resets the full set. | Use a synthetic result fixture and two cached returns. Verify the point cloud, frame count, pose and observed-angle indicators return to initial state together, with camera and worker closed. |
| V6-09 | Coverage. Prior browser evidence reaches Train, Cameras, System and DRIVE at all three viewport sizes. Some view states and active-resource lifecycles in the other rooms remain unverified. | Complete the task matrix on a settled browser, including keyboard, focus and failure/retry states. Prioritize Gesture, Focus and Reconstruct with synthetic tracks and bounded worker instrumentation. |

## Browser execution and open verification

The 30 November inspection at d340e75 recorded 81 route/width observations across all 27 routes. The 1 December language and follow-up audits added current-release evidence for changed areas. Treat these records as prior observations, including their documented limitations. The new local run used six synthetic catalogue entries, a media request guard, and bundled footage for Train. It was slowed by the external volume, so settled Train captures used a loopback fixture server reading byte-matched release assets from the deployed static tree. This fixture had its own storage and upstream. It exercised neither production writes nor camera-owner connections.

- The new Cameras filter journey went from six entries to zero and back to six, with zero camera permission calls. Guest users could open Gesture tips, deal a Colour plate locally, open the Research paper tab and Handbook contents, and refresh System status. Focus displayed “Camera off · Not started”. Games and Learn showed their initial tasks. The HTTP checker verified 404 routing in the browser probe, though that probe timed out before confirming the heading. Story's drill start and Everyday's demo click were observed without a confirmed final state. Full interaction results, including incomplete states, are in [fixture journey evidence](evidence/six-month-2026-12-06/fixture-journeys.json).
- The new Train captures confirm the “Find patterns” deep link opens with the practice clip and collection button enabled. At 390×844 the 44 px rail occupies 5.2% of the viewport and the collection button ends at y820. At 1024×900 and 1440×900 the rail occupies 4.9% and the button ends at y514 and y464 respectively, alongside the clip. The practice scene dominates, the selected method explains the action, and the collection control follows before the comparison section. Each shot preserves the method choices, readable explanation and full-screen control, with zero document overflow. This verifies the initial state at all three widths. A separate English run verified completed grouping. Multilingual expanded states remain unverified in this pass. [390 px](evidence/six-month-2026-12-06/train-priority-390.jpg) · [1024 px](evidence/six-month-2026-12-06/train-priority-1024.jpg) · [1440 px](evidence/six-month-2026-12-06/train-priority-1440.jpg) · [geometry](evidence/six-month-2026-12-06/train-unsupervised-geometry.json).
- The remaining current browser states include the full supervised teach-and-holdout sequence, two-tab resource checks beyond the prior Learn fixture, and active Gesture, Focus and Reconstruct teardown. The slow or incomplete trials do not establish a regression. The palette certificate passed. A fresh scoped screen check is recorded below.

## Post-cutoff service observation

On 6 December at 18:43 Bangkok, Vision adopted a partial FloodDash listing of 2,996 entries with eight listed videos, down from 217 videos at 18:33. iTIC, NST, Pak Kret and Hat Yai reported unavailable. The 18:53 refresh failed and Vision kept the last list. The 18:54 upstream snapshot again reported iTIC, NST and Pak Kret live. Vision's 19:03 scheduled refresh recovered to 3,512 entries, 215 listed videos and one unavailable provider, Hat Yai. Vision remained reachable. No service restart, camera access or cooldown changes were required.

## Fresh detector and performance results

The current System reference check completed all 100 frames in headless Chromium. It reproduced zero matches, 35 extra detections and 336 missed labels with 0% precision and recall on the synthetic pack. p95 inference was 59 ms in this run. Keep this drawing pack as a repeatable runtime check. Use the distinct existing car-presence sample and the separately scoped held-out dataset for accuracy questions. [Measured reference output](evidence/six-month-2026-12-06/reference-result.txt) · [rendered status](evidence/six-month-2026-12-06/reference-result.jpg).

A new DRIVE timing attempt during concurrent checkout and verification produced 37–44 callbacks per 4.5-second sample at fourfold CPU throttling. Median intervals were 113–117 ms and p95 intervals were 133–167 ms. The harness did not independently verify the renderer and selected scene settings in that run, and the host was under competing I/O load. These samples are excluded from any comparison to the 1.29.4 paired performance results. Repeat with the idle host and record the actual renderer, scenario and physical device before judging regression.

The November Train release evidence completes all three earlier lesson journeys. It records six supervised samples, duplicate rejection and a held-out answer, a one-step action and reward, and 24 unsupervised frames producing groups of 10 and 14 with scene choices restored. The corresponding Research journey rendered the PDF, navigated pages, exercised zoom and focus return, and switched tabs by keyboard. December changed Train preparation and lifecycle, so the November runs remain prior evidence for those changed steps. [November Train and Research verification](TEACH-PREPRINT-2026-11-06.md).

## Recommended order for the remaining work

1. The release maintainer should close V6-07 with a copy/restart failure rehearsal. V6-01 has already removed the preflight backup-loss path.
2. The browser maintainer should verify V6-08 and V6-09 using synthetic input. First reproduce inconsistent Reconstruct counters through cached Back, then check one full journey for each changed Train method and the camera-based rooms. Capture real language and viewport states for any repaired interface.
3. The playback maintainer should handle V6-02 as a dependency change. Validate the pinned supported bundle, license, cache stamp and native/browser-player fixture matrix before release.
4. The owner should choose V6-03 retention and operator access policy. Test any resulting rotation or backup changes against disposable files.
5. V6-04 to V6-06 need participants, a physical budget phone or a separately sourced labelled evaluation set. These are separate evidence dependencies with acceptance criteria in the findings register.

The full check completed against the pinned workspace source while the detached checkout was still materializing on the external volume. Browser and release rehearsal writes used disposable stores. The duplicate gate on the detached checkout was still reading the external volume when cleanup began. It emitted missing-test-file errors as the disposable tree was removed. The recorded passing gate is the workspace run. Earlier browser-action retries reached model-loading or timed out before asserting completion. Their [record](evidence/six-month-2026-12-06/train-action-attempts.json) preserves those limits. The subsequent isolated browser run below completed the bounded first action in each method.

## Scoped visual instruments

The shared tools were found under the original project directory in the user's home. The audit ran local fixture copies with third-party and relay requests blocked. Thai first screens at 390×844 and 1440×900 had no horizontal overflow for Train or DRIVE. Train's lint score was 22 and DRIVE's was 13, both REVIEW. The flagged house font and functional symbols are expected. Train also hit paper-ground flat area and multilingual type sizing. DRIVE hit a line-length rule. The fresh hue instrument counted three hues for Train at both widths, four for DRIVE desktop, and three for DRIVE phone. These checks cover the two sampled rooms. They do not certify all visual or language states. [Lint output](evidence/six-month-2026-12-06/slop-lint.jsonl) · [Hue census](evidence/six-month-2026-12-06/hue-share.txt).

## Train method actions on 1.29.4

The fixture used a 390×844 English browser session. The supervised method saved one Busy road example and showed the count at 1/3. Unsupervised collection ran to completion and returned 13 and 11 frames in its two groups. Reinforcement recorded one rated choice. There were no browser exceptions in these paths, and the completed unsupervised and reinforcement checks each recorded zero media permission calls. The first Back attempt waited for DOMContentLoaded and timed out. That wait does not establish whether a cached page restored. [Method results](evidence/six-month-2026-12-06/train-methods.json).

The local history counts use the refs present in the audit checkout. The remote main has since advanced to 36c24d0. The audit and its production comparisons stay pinned to the served 1.29.4 release, so the later repository tip has no freshness or readiness claim here.

At 19:14 Bangkok the upstream coverage loss recurred. Vision adopted a fresh catalogue of 3,218 entries with eight listed videos. iTIC, Pak Kret, Rangsit and Hat Yai reported unavailable. NST reported live again. An independent read of the local FloodDash catalogue at 19:19 timed out. Vision's public health still returned ok on 1.29.4, with the app serving the latest accepted list. Keep this separate from the earlier 19:03 recovery.

The corrected Back check waited for the restored URL and practice controls. Chrome reported a cached return on both trips. After the first return the Quiet scene was selectable, and after the second the Busy scene was selectable. The saved Busy example remained at 1/3 across both trips, with zero media permission calls and no page exceptions. [Cached return evidence](evidence/six-month-2026-12-06/train-back.json).

The 19:23 scheduled refresh restored the listed-video count to 197. The public response at 19:24 was healthy on 1.29.4 with a fresh catalogue. These are directory counts. The recurring provider coverage loss remains an upstream reliability item.
