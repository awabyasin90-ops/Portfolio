# Finished left-side window registration

The original-resolution [finished side photograph](</Users/mazeny/Desktop/images/PHOTO-2026-12-21-01-02-14 12.jpg>) is the placement authority. The [previous model capture](model-left-wheel-revision.png) showed a window that was too high, too long and too far toward the rear. The [revised capture](model-left-roof-window-revision.png) moves it down and forward and shortens it. The same model view was used before and after.

The approximate pixel landmarks below were read on the visible left-side roof face. Normalized coordinates use `(window pixel - cover front/top pixel) / cover width/height`; this removes image size but does **not** calibrate perspective. The photograph's edges are mildly oblique, and the render uses a different camera.

| View (pixels) | Cover front–rear | Window front–rear | Window front / rear as fraction of cover | Cover top–bottom | Window top–bottom | Window top / bottom as fraction of cover |
| --- | --- | --- | --- | --- | --- | --- |
| Original photo 58, 1200 × 1600 | x ≈ 351–1063 | x ≈ 426–806 | 0.105 / 0.639 | y ≈ 477–945 | y ≈ 743–813 | 0.568 / 0.718 |
| Previous 3D capture, 580 × 435 | x ≈ 190–459 | x ≈ 237–401 | 0.175 / 0.784 | y ≈ 119–246 | y ≈ 166–191 | 0.370 / 0.567 |
| Revised 3D capture, 580 × 435 | x ≈ 190–459 | x ≈ 219–359 | 0.108 / 0.628 | y ≈ 119–246 | y ≈ 192–207 | 0.575 / 0.693 |

The corrected horizontal placement is close to the visible photo ratios. The lower edge still differs by roughly 2.5% of the cover's image height, within the uncertainty of manually identifying the dark opening. This check says nothing about the cover's opposite side, rear opening, wall thickness, hidden mounts or absolute dimensions. It is not a 99% whole-robot score. A camera-calibrated multi-view silhouette and landmark test remains required for that claim.
