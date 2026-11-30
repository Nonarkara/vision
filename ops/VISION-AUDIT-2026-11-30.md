# Vision site audit and DRIVE mixed traffic

The task in DRIVE is to choose a road and vehicle, see what the camera believes, and understand why the vehicle changes speed. The scene takes priority, followed by controls and the decision. Wide screens put the map alongside the scene. Phones offer separate scene and traffic views.

**Found.** Shared navigation used general verbs that did not identify the destination. Handbook chapters marked a link to the index as the current page. Research exposed two top-level headings. Pages without a webcam activity still allowed the browser camera capability. Static serving checked the request path but did not check the resolved file's physical location. DRIVE’s crowd made detection labels overlap at phone width and in the map. The density control was disabled on roads without pedestrian crossings even though the new street activity works on those roads.

**Changed.** Shared navigation names the destinations in English and Simplified Chinese and marks the Handbook as the current section. Research treats the paper as a section of the room. Only the rooms with a user-initiated webcam activity now allow the camera capability. Static serving checks the real path against the public root, excludes private originals and rejects dotfiles. No camera permission was granted during verification.

DRIVE puts pedestrians on pavement segments and sends cyclists along the road. Cyclists pedal, slow for traffic and signals, and become detection and planning targets. Vehicle occlusion can interrupt a person, dog or bicycle detection. The short tracker memory retains the last observation rather than following the hidden subject’s true position. The camera view gives the braking target priority when arranging labels, and the map labels that target while retaining other detection brackets. People & bikes adjusts activity on all layouts. Collision outcomes remain illustrative, with bicycle collisions counted in crashes.

**Verified.** The browser sweep opened all 27 routes at 390, 1024 and 1440 px. All 81 runs returned 200 with one top-level heading, a main landmark and no horizontal document overflow or observed page errors in the corrected audit run. Third-party traffic, camera relay requests and lesson video were blocked in the browser audit. First-screen captures of the shared rail, Home, Research, Handbook and DRIVE were inspected. The independent reviewer checked the three DRIVE widths and found no blocking layout issue. Busy-scene checks exercised the density control, camera cover and navigation menus in English, Thai and Simplified Chinese. The 32-car, Many bench produced moving geometry in a median of 16 ms on Two Lanes and 24 ms on Asok on this host.

| DRIVE viewport | Rail | First-screen task and preservation |
| --- | ---: | --- |
| 390×844 | 44 px / 5.2% | Road and car selection, scene, camera controls and braking explanation share the first screen. Traffic settings remain in the Map & traffic view. |
| 1024×900 | 44 px / 4.9% | Scene and map share the first screen. The target label remains legible. The unit in a distance readout can wrap. |
| 1440×900 | 44 px / 4.9% | Scene and map sit together, with vehicle controls and decision visible. Space below leads into traffic and signal settings. |

These rail measurements are for the English first screens. The Chinese fallback notice adds 44 px, for 88 px of combined chrome. Remaining gaps include incomplete Chinese translations, unverified live camera and lesson-media states, and performance on lower-powered devices. The traffic simulation shows detection and planning concepts using approximate visibility and behaviour. It does not measure a neural detector or validate a driving system. Evidence is in `ops/evidence/vision-1.29/`.
