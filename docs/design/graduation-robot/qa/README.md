# Multi-view visual review

![Finished robot photographs beside uncalibrated model views](qualitative-front-side-rear.jpg)

This board places finished-build photos 58, 66 and 63 beside the current model's left, front and rear views. The cameras and focal lengths are **not calibrated**, so it is a qualitative check rather than a pixel-error score.

| View | Corrected against the photograph | Still estimated or visibly simplified |
| --- | --- | --- |
| Left side | One long roof window, roof-to-side-rail seam, covered lower battery bay, front bumper direction, four-wheel stance | Side cutout, bracket profile, LiDAR cable, roof panel thickness |
| Front | Open upper compartment, top nose hole, rectangular front aperture, two front mecanum wheels | Exact nose chamfers, internal wires, camera mounting and hole pattern |
| Rear | Open rear shell, raised transparent Pi shelf, four standoffs, blue USB loop, center USB-C panel port | PCB port shapes, cable routing, lower electronics, connector fit |

The first comparison corrected a major mismatch: the first model exposed the batteries through a side gap; the real finished robot has an outer rail covering that bay. The front aperture and nose-top circular hole were also added, and the rear USB loop was dropped into the photographed rear compartment. The [new side-view capture](model-left-wheel-revision.png) records a further wheel correction against loose-wheel photo 55 and finished side photo 58: broad barrel rollers with pale ends and swept silver hub faces replace the thin rollers and straight spoke faces in the board above. The wheel geometry remains a reconstruction, not a scanned or measured part.

The [new front](model-front-component-revision.png), [rear](model-rear-component-revision.png) and [top](model-top-component-revision.png) captures also show the RPLIDAR C1 dimension correction, rear-facing Raspberry Pi USB/Ethernet blocks, Arduino connectors, shield terminals and finned gold heat sinks. Compare these with photos 66, 63 and 5 respectively. The internal chip layouts, hidden ports and cable mounts are still estimated; the photos do not establish their exact dimensions.

The [selected BMS underside view](model-bms-selected.png) checks that choosing a small lower-board part moves the camera underneath the installed robot, ghosts the obscuring shell and neighboring power parts, and outlines the chosen board in place. Its board outline and cable terminations still need direct measurements; the selection view is a location check, not proof of mechanical fit.

The [left roof window revision](model-left-roof-window-revision.png) follows a [normalized side-face measurement](side-window-fit.md) of finished photo 58. The prior opening was too high, long and rearward. This revision puts its front and rear edges at roughly 0.108 and 0.628 of the model cover's visible length, compared with 0.105 and 0.639 in the photo. The cameras are not calibrated, so this is a local proportion check rather than a whole-model accuracy figure.

The [wheel hub revision](model-left-hub-revision.png) follows a [side-photo proportion check](wheel-hub-fit.md). Its brighter silver face now occupies about 55% of the wheel's visible width, close to the approximate 56% in finished photo 58. Roller count and mechanical details remain unmeasured.

The [front bumper revision](model-front-bumper-revision.png) follows a [photo 66 proportion check](front-bumper-fit.md): the rectangular aperture now occupies about 34% of the visible face width and 21% of its height, close to about 34% and 20% in the photo. The top opening was enlarged and four small neighboring fixing marks added. Their depths and hidden fasteners are not measured.

The BMS and blue voltage board were corrected to run front–rear in the lower bay after comparing their silhouettes with exposed underside photo 22. The [selected voltage-board view](model-voltage-selected.png) checks its location between the forward motors. The boost board gained the two visible capacitor caps and blue terminals. This is more faithful to the photographed component layout, though hidden board thickness and mating points are still unmeasured.

These corrections do not establish 99% accuracy. Before assigning a percentage, annotate original-resolution landmarks, fit a camera for each view, calculate reprojection and silhouette error, and measure the hidden mechanical interfaces.

The model snapshots are captured from the public viewer using the `?assembly=complete` state and its six camera presets. Re-run this comparison whenever a part transform, side wall, roof, wheel or bumper changes.
