# Vision catalogue and beginner journey audit

The 1.29.2 operations log recorded fresh catalogues with 2,625 entries and no video during provider failures. Subsequent refreshes restored roughly 3,420 entries and 173 videos. The total-count guard accepted the partial lists.

## Found and repaired

- Health reported freshness and camera counts without provider coverage. The health and catalogue responses now report how many providers supplied status, failed to supply a list or supplied a saved list. System shows coverage beside age. Cameras shows missing or saved lists where people read the map count. The upstream snapshot determines membership. An open map gets a new list on reload.
- A saved link to an absent camera silently opened an unrelated default camera if the visitor reached the bench. The map now explains the absence. Links to view-only cameras identify the camera and offer the owner's link when available.
- Independent review found a blank map when the catalogue had one location. The projection now centres a single location and the marker can be selected.

## Verification

A store fixture replayed 3,423 entries with 173 videos, a fresh partial list of 2,625 with zero video, and recovery. It checks that an intentional removal takes effect. Existing tests cover disk startup, unreachable upstream and an empty reply.

| English viewport | Global rail | Map caption | Map and selection |
| --- | ---: | ---: | --- |
| 390 × 844 | 44 px (5.2%) | 90 px | Map y292–600, selection y644–713 |
| 1024 × 900 | 44 px (4.9%) | 54 px | Map y142–646, selection y690–737 |
| 1440 × 900 | 44 px (4.9%) | 54 px | Map y142–646, selection y690–737 |

The map leads, followed by the provider note and count, then the saved-link message. The caption, map and selection dimensions match the baseline. The browser selected the single map marker and found the wanted camera after a reload on recovery at all three widths. The lens and census paths were outside this browser test. System keeps the list shortcut and picture path as the initial hierarchy. The provider coverage detail wraps inside the mobile status table. See evidence/vision-1.29.3/.

The beginner walkthrough went from Home to Learn and chose a synthetic 24 × 16 photo. The lesson reported 1,152 colour values. The keyboard Home key reduced the brightness grid to 6 × 4. Next chapter opened Colour and the red-channel control selected that view. This passed at all three widths with zero writes and zero relay requests.

## Remaining

First-time-reader comprehension, slower physical-device DRIVE timings, the remaining room journeys and browser history recovery still need work. The detailed results below cover the synthetic Train journey, the model reference check and a two-tab source swap.

## Model reference result

Chrome completed 100 of 100 frames on vision-synthetic-road-v1. At score threshold 0.30 and overlap threshold 0.50, it matched 0 annotations, produced 35 unmatched guesses and missed all 336 labels. Median inference time was 44.6 ms and p95 was 53.3 ms in this local headless run. The guesses fell into only two classes, neither of which appears among the annotated classes. The run confirms the detector executes but gives this drawing set a zero precision and recall baseline. It provides no estimate for real-road accuracy. A future reference set needs a known positive control and a separately labelled, representative evaluation set.

## DRIVE busy scene

The deterministic DRIVE and catalogue subset passed 45 tests. Covered-camera behavior, mixed traffic, the bus occluding a pedestrian and expiry at the last observed position passed. In one six-second headless Chrome sample with 4× CPU slowdown, Asok with 32 cars and Many people and bikes delivered 21 animation callbacks. Median interval was 300 ms and p95 was 333 ms. This is an emulated heavy workload on this host. It warrants a repeat on physical hardware before deciding which rendering or simulation work to reduce.

Release-tree slop-lint scored Cameras OK (9 score, 2 points for stretch-to-fill and default-font) and System REVIEW (13 score, 3 points for void, long lines and default-font). The screenshot review covered the altered caption and status table at all three widths.

The Cameras and System fixture walkthrough also passed in Thai and Simplified Chinese at all three widths. No document overflow or script error was observed. The Chinese fallback notice adds 44 px above the 44 px global rail. The selection message was visible within the first screen, including at 390 px.

## Train and browser resource handling

The drawn-road demo could unlock Train and try it while still preparing examples. Training at that point could use only the examples ready at the time, while the demo continued to change the set. The button and readiness text now follow the preparation state. Cancelling a replacement or finishing preparation restores the button state using the set actually present. The browser observed that the button stayed disabled throughout preparation before running the existing bounded lesson.

Two Learn tabs were given separate canvas-generated streams through a browser fixture. In one tab a generated photo replaced the stream and its track ended, while the other tab's track stayed live. The browser made no write or relay request. The fixture used no camera device or permission grant. It did not cover every leave-and-return path or every GPU resource.

During the audit, production still on 1.29.2 accepted a partial list of 3,219 entries with 44 videos at 09:15 UTC. Four providers reported failure. The next scheduled request timed out. At 09:35 UTC the catalogue returned to 3,423 entries and 173 videos without an app restart.

On the release candidate the browser waited for a fresh rendered prediction after each new drawing. One bounded run labelled the busy example Busy road at 98% and the empty example Empty road at 81%. An earlier assertion could read the old prediction immediately after the picture switch. Train currently leaves that result visible until the new inference returns. That is a distinct feedback issue from example preparation. The three Train screenshots include the populated controls and prediction; the independent reviewer verified the source, training control and result hierarchy. The phone toast can temporarily cover the readout.

## Data retained

| Data | Where and for how long | What was checked |
| --- | --- | --- |
| Webcam frames and selected photos | Browser source objects for the activity. Camera tracks and bitmap resources are closed when the source changes. | Two tabs, one source swap, zero writes. |
| Training examples | Browser memory for the lesson. The manual download occurs only when requested. | Synthetic preparation, training and two new drawings. |
| Language and Learn progress | Browser local storage until cleared. Last selected camera ID and machine-view setting use session storage. | Persisted fields traced to code. |
| Public camera catalogue | Last accepted upstream catalogue kept in memory and replaced on disk by rename. It includes source metadata and camera URLs. | Partial refresh, recovery, disk fallback and intentional removal fixtures. |
| Relayed stills | Bounded in-memory cache. Server requests occur only through the catalogue relay map. | Relay and request limits covered by the repository tests. Live owner requests left outside the audit. |
| Colour study | Aggregate counts per permitted assignment and feeling, plus the shared assignment, saved to disk. Server write routes rate-limit requests. The answer route validates the permitted fields. | Record shape and save path checked against server code. Aggregate retention and operational log rotation need a documented review. |

A second Train path reproduced a browser history fault. The practice lesson switched to the quiet scene, then navigation went to System and Back restored the Train page from Chrome's back-forward cache. The scene controls could no longer switch to Busy. The lesson's pagehide handler stops its loop and closes its source, and it has no corresponding restore after a cached return. The fixture served generated replacement tiles. Teach, Gesture and Reconstruct need a lifecycle review of their own pagehide handlers. Acceptance for the Train repair is a working practice source after Back, no resumed webcam without a fresh visitor action, and no duplicate work after repeated trips.

Train on the release tree scored REVIEW (22 score, 5 points for emoji-icons, void, type-chaos and default-font). These heuristics also flag the instrument's symbols, the bilingual type and the paper ground. The audit found the first concrete task cost in the training control's readiness state, confirmed its fix visually and left the browser history fault documented above.

The nine public checks on 1.29.3 also passed with console monitoring. They excluded the known blocked analytics injection and network errors caused by deliberately blocked requests. Local and public health agreed on 3,423 entries and 171 videos at deployment verification, with Hat Yai reporting its list unavailable.
