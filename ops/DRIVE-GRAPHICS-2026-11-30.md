# Drive graphics — 1.28.0, 30 November 2026

Task: choose a vehicle and road, watch how it moves and understand what makes it brake. The live scene wins, controls/selection come second, its decision comes third. Grid: paired scene/map on wide screens, intentional Driver/Map task views on phones. Existing lessons, policies, reward choices, fleet diagnostics, optional image labelling and keyboard operation remain.

## Found / changed

The former windshield was a flat polygon street with simplified vehicle profiles. Replaced the main view with native WebGL2: depth-tested procedural geometry, lit paint/glass/tyres, filtered directional shadows, asphalt grain, raised kerbs, windowed shop fronts and street furniture. No new asset downloads, rendering library, telemetry, permissions or network dependency. The prior Canvas painter is retained for unavailable/lost WebGL, with an accurately labelled disabled Camera selector; context restoration rebuilds GPU resources.

Sedans, open-bed pickups, cargo lorries and buses retain simulation dimensions. Wheels roll from distance travelled and turn from route curvature; sprung body pitch/roll are illustrative cues from acceleration and turning. Brake lamps follow braking, night tail lamps remain lit, and headlights originate at the physical bumper with their own heading, not at the observing camera. Driver eyes use the right-hand seat and each body's cab height/position. Traffic decisions, detection rules, collision mathematics and training are unchanged.

Added native Follow car / Driver / Camera view choices. Follow eyes sample the road behind the vehicle, aim toward it and avoid building occlusion; this repairs the bus-camera-inside-wall case. Full pitch rotation is shared by GPU and detection overlays. Existing detection tracks alone produce brackets/confidence/distance; camera cover still prevents new detections. Night/rain/sun remain visibly distinct; rain has moving wipers in windscreen views, while reduced motion/paused simulation holds still.

The added view choice initially stranded fullscreen on a second desktop row. Moved the existing accessible fullscreen action to the scene corner and used a content-sized native view selector. Repaired that48px expansion rather than squeezing labels. Vehicle type now appears in the existing vehicle chooser. The top map gained shaped bodies, glazing, wheel axes, pickup beds and lamps without changing map footprints or selection.

## Verified

Raw evidence is in `ops/evidence/drive-1.28.0/`: before/final screenshots, all four bodies, three view modes, four weather states,32-car city, map/menu/fullscreen, camera cover, unavailable/lost/restored graphics and geometry/performance JSON.

All nine TH/EN/ZH viewport cases: WebGL2, GLerror0, visible keyboard focus, no page/console errors and no document horizontal overflow. EN/TH chrome44px (5.2% at390×844;4.9% at1024×900/1440×900). Chinese's translation notice adds44px:88px total (10.4%/9.8%). Primary scene, controls and decision text remain together. Chinese390 panel bottom848 includes lower padding; its decision/readout text remains visible by844. No text shrink, clipped task information or nested scroll repair.

| Viewport | Scene bottom EN/TH/ZH | Controls bottom EN/TH/ZH | Decision panel bottom EN/TH/ZH |
| --- | --- | --- | --- |
| 390×844 | 589/594/614 | 699/704/724 | 814/830/848 |
| 1024×900 | 530/535/580 | 640/597/690 | 755/723/813 |
| 1440×900 | 659/663/709 | 721/725/771 | 836/851/895 |

Independent reviewer cctv_review closed the review after fixing geometry rebuilding, wheel rotation direction, missing sun cue, shadow quantisation, bus framing and headlamp source/heading. It independently ran7/7 render tests and sampled4,800 follow poses across all bodies/roads:0eyes inside buildings and0selected targets offscreen. Existing physics regression suites remain in the full release gate.

Immutable body/wheel meshes are cached and frame vertices reuse typed CPU/GPU storage. Paused draw count stays4→4 over the idle probe. The32-car browser probe measured about19.95fps against the24fps painter cap; this is one headless Chrome/Mac measurement, not a guarantee for every device. CPU geometry timing is retained separately. Geometry setup no longer rebuilds every triangle/normal on each frame (initial32-car baseline53–61ms/frame).

Scoped linter REVIEW13/3points: functional symbols and a long-lines hit. The latter is the aggregate of separate columns in the existing decision diagram (`.chapter-body`,y2359;46.2em aggregate), not a single prose line. Both widths report0stretched controls/boxes and0phone overflow. Colour census carries4house hues desktop and3phone. These are scoped findings, not a whole-site visual clearance.

## Remaining

Models and architecture are stylised. Body lean, lights and weather explain the teaching state; they are not calibrated suspension, photometric or autonomous-driving validation. Roads, most placement and signal policies retain their existing teaching assumptions. Performance on other devices remains to be measured; usable Canvas fallback remains available. Chinese translation outside the changed controls is incomplete. Exact release-tree gate/linter measurements and post-publication checks are recorded in AWAY-STATUS.
