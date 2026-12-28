# Mecanum wheel hub proportion check

Compare the [finished side photo 58](</Users/mazeny/Desktop/images/PHOTO-2026-12-21-01-02-14 12.jpg>) with the [previous](model-left-roof-window-revision.png) and [revised](model-left-hub-revision.png) left model views. The front near-side wheel is used throughout. These are image measurements, not physical wheel dimensions.

| Image | Approximate outer wheel width | Bright silver hub-face width | Hub / wheel width |
| --- | ---: | ---: | ---: |
| Photo 58 | 330 px | 185 px | 0.56 |
| Previous model | 130 px | 65 px | 0.50 |
| Revised model | 130 px | 72 px | 0.55 |

The hub-face widths come from the largest connected bright component (grayscale threshold 125) inside a crop around that wheel. Outer widths are manually estimated because the dark roller silhouette overlaps the chassis and background. The threshold depends on lighting, and the cameras are not calibrated; a difference of a few percent is not meaningful. The revision increases the modeled silver face radius from 21.5 to 23.5 mm while preserving the 80 mm nominal wheel diameter and its handed rollers. Photo 55 remains the main reference for barrel shape and pale roller ends. This is a local appearance check, not evidence that the entire wheel or robot matches by 99%.
