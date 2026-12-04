# Vision follow-up audit

## Train

Chrome restored the old page from its back-forward cache after Train → System → Back. The practice controls disappeared because the page had already stopped its lesson and closed its source. The repair stops both loops and releases the source on navigation, then restores the bundled practice clip and selected practice scene on a cached return. It keeps existing in-memory examples. A webcam, public stream or private file is never reopened by the restore handler. The old inference timer chain cannot schedule a second loop after a rapid return.

Changing the source in advanced training now clears the previous answer while the next prediction runs. Late inference for a replaced source is discarded. Changing scenes in the main lesson also clears its previous answer and invalidates an in-flight prediction for the old scene.

The old behavior was reproduced at 390 × 844, 1024 × 900 and 1440 × 900. The fixed browser test completed two cached Back trips at each width and changed the practice scene after each return. Generated fixture images produced 48 image requests per run, consistent with one 16-image clip on entry and one per return. The same interactions passed with the existing public archive footage. Both runs made zero webcam or relay requests. Independent review found no regression in the controls or layout.

## DRIVE

Under fourfold CPU throttling in headless Chrome, the profile spent most of its time building moving-mesh triangles. The fix computes face normals and cylinder points without allocating short-lived arrays or recomputing sine and cosine for each coordinate. The same five layouts, four weather states, moving meshes and selected-car exclusions returned identical geometry bytes before and after. The simulation and rendering detail were preserved.

Three 4.5-second samples used Asok, 32 cars, Many people and bikes, WebGL2, and a 1440 × 900 viewport.

| Metric | Before | After |
| --- | --- | --- |
| Median animation interval | 100 ms in all three samples | 16.7 ms in all three samples |
| p95 animation interval | 116.7, 100.1, 116.7 ms | 33.4 ms in all three samples |
| Frame intervals observed | 45, 47, 45 | 196, 196, 183 |

The earlier audit's 333 ms p95 came from another run under different host load. The table uses the paired runs. Slow physical phones, Safari and mobile GPU limits are still unmeasured.

Independent review found the map totals inherited dark ink from the label on the same strip. They now use the strip's gray foreground on its dark background.

## Visual verification

The global rail is 44 px high at each width. The release evidence uses the site's bundled public practice images and the procedural DRIVE scene. No new footage was captured. The Train lesson's focal point is its picture and answer, followed by the lesson choices and save controls. At 390 px, the first save buttons begin at the bottom of the screen and the full buttons require a short scroll. From 1024 px, the picture and save actions fit side by side. DRIVE keeps the road selection and scene first, with the car controls underneath. The map shares the screen at 1024 and 1440 px. At 390 px the Map & traffic control switches to it. There was no horizontal document overflow. The performance work changed no layout geometry.

## Detector

The original fixed synthetic box-matching check remains the historical baseline. It matched zero of 336 annotations. The new real-image smoke test reused all 16 hand-labeled, already-bundled Drive gate crops. It counts a car as present when SSDLite MobileNetV2 emits at least one COCO car detection at a score of 0.30 or higher.

| | Reported a car | Reported no car |
| --- | ---: | ---: |
| Labeled car present | 2 | 4 |
| Labeled car absent | 0 | 10 |

The browser used the WebGL backend. The crops come from existing iTIC public imagery. They are selected, sometimes adjacent views, with image-level labels for car presence. This measures presence on these crops. Box localization, the full range of object classes and representative road accuracy remain unmeasured. The raw results list tile IDs, camera IDs and detections.

## Checks that require participants or hardware

A first-time reader should be able to start a lesson with the camera off, choose the matching view, save a picture and explain the difference between saving an example and testing it. Observe the first unaided attempt and record where the reader pauses, mislabels a picture or asks for help. The browser and independent reviews verified the controls and the sequence. First-time-reader comprehension still requires participants.

On a physical budget phone, repeat the Asok scenario above and record viewport, browser, renderer, median and p95 animation intervals while switching car, covering its camera and opening Map & traffic. Check the controls during motion as well as after Pause.

The DRIVE map totals improved from 1.03:1 to 10.16:1 measured contrast. Top and height of the totals and map matched before and after at each viewport. At 390 px, Map & traffic put the totals at y359–404 and the map at y412–663. At 1024 px they were y219–264 and y271–571. At 1440 px they were y228–250 and y258–682. The same 44 px rail appeared in all six comparisons. Screenshots accompany this record in the 1.29.4 evidence directory.

A separate desktop run saved one Quiet road picture, returned through Chrome's cache twice and verified that its saved count remained 1/3 after each return. No webcam or relay opened. The screenshot shows the retained example count.

Release-tree slop-lint scored DRIVE OK (4 score, 1 point for long lines and default-font) and Train REVIEW (22 score, 5 points for emoji-icons, void, type-chaos and default-font). Independent review inspected both rooms at all three widths after the contrast repair and confirmed the original controls and hierarchy remained available.

Thai and Simplified Chinese passed Train scene selection and DRIVE map checks at all three widths. The Chinese translation notice occupies 44 px above the rail. The captured mobile views retain the visible scene and next action. Some Train text still falls back to English.

One separate test stood in for the webcam with a canvas-generated stream. Navigating away stopped the synthetic track. Chrome restored the cached lesson with the practice controls active, the webcam button inactive and exactly one media request from the original click. No device or camera permission was used.
