# Finished front bumper proportion check

Compare the [finished front photo 66](</Users/mazeny/Desktop/images/PHOTO-2026-12-21-01-02-14 2.jpg>) with the [previous](model-front-component-revision.png) and [revised](model-front-bumper-revision.png) model captures. The compact photo in the [part folder](../references/front-nose/reference.jpg) is 825 × 1100 pixels; the original is 1200 × 1600 pixels. All pixel measurements below refer to the compact photo so the original image remains untouched.

| View | Approximate front-face width at opening | Dark aperture width | Aperture / face width | Approximate face height | Dark aperture height | Aperture / face height |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Finished photo 66 | 340 px | 114 px | 0.34 | 199 px | 40 px | 0.20 |
| Previous 3D capture | 218 px | about 58 px | 0.27 | 99 px | about 16 px | 0.16 |
| Revised 3D capture | 218 px | 75 px | 0.34 | 99 px | 21 px | 0.21 |

The aperture bounds use the largest dark connected rectangle inside a manually chosen face crop (grayscale threshold 80 in the compact photo and 60 in the render). Face extents are manually marked because the photograph shows a sloped, chamfered piece. A few pixels of uncertainty remain. The photo also shows a larger circular opening in the forward top plate and four small holes around the face aperture. The revised model increases the top opening and adds those four marks in approximately the photographed positions.

The camera angles and lens parameters differ, so these local ratios cannot validate bumper depth or placement on the chassis. The model's aperture is dark backing rather than a measured through-cut; the actual sensor or display, if any, is not identified from this photo. The original `front.3mf` does not fit the final assembled shape and remains reference evidence. This check is not a 99% whole-robot score.
