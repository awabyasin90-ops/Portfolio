# Multi-view visual review

![Finished robot photographs beside uncalibrated model views](qualitative-front-side-rear.jpg)

This board places finished-build photos 58, 66 and 63 beside the current model's left, front and rear views. The cameras and focal lengths are **not calibrated**, so it is a qualitative check rather than a pixel-error score.

| View | Corrected against the photograph | Still estimated or visibly simplified |
| --- | --- | --- |
| Left side | One long roof window, roof-to-side-rail seam, covered lower battery bay, front bumper direction, four-wheel stance | Side cutout, bracket profile, LiDAR cable, roof panel thickness |
| Front | Open upper compartment, top nose hole, rectangular front aperture, two front mecanum wheels | Exact nose chamfers, internal wires, camera mounting and hole pattern |
| Rear | Open rear shell, raised transparent Pi shelf, four standoffs, blue USB loop, center USB-C panel port | PCB port shapes, cable routing, lower electronics, connector fit |

The latest comparison corrected a major mismatch: the first model exposed the batteries through a side gap; the real finished robot has an outer rail covering that bay. The front aperture and nose-top circular hole were also added, and the rear USB loop was dropped into the photographed rear compartment. These corrections do not establish 99% accuracy. Before assigning a percentage, annotate original-resolution landmarks, fit a camera for each view, calculate reprojection and silhouette error, and measure the hidden mechanical interfaces.

The model snapshots are captured from the public viewer using the `?assembly=complete` state and its six camera presets. Re-run this comparison whenever a part transform, side wall, roof, wheel or bumper changes.
