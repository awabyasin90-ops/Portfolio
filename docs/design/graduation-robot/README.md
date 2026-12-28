# Graduation robot interactive showcase

The public [3D explorer](../../../app/static/graduation/component-and-motion-explorer.html) uses the finished robot photographs as its visual authority. The sloped bumper is the front; the open electronics compartment is the rear. The [per-part reference folders](references/README.md) contain a compact image and a check note for every represented physical group. Original-resolution photographs remain in `/Users/mazeny/Desktop/images`; the detailed thesis and CAD review are in the sibling `Project-Evidence` directory.

## What is deployed

- A layered assembly replay from printed drive base through motors, wheels, lower battery system, Arduino stack, clear Pi shelf, front bumper, final cover and LiDAR.
- Selectable parts linked to original build photos. Small hidden boards automatically use an underside view and a location outline; hidden dimensions and fastener sizes are marked as estimated.
- Six scroll-selected mecanum drive modes on the same assembled robot, with independent four-wheel commands and an illustrative top-view path.
- A [machine-readable assembly manifest](../../../app/static/graduation/assembly-manifest.json) identifying geometry provenance for each modeled piece.

The model mixes three candidate printed-part CAD meshes with photo-reconstructed components. The roof's long-window side and the sloped front were corrected from the finished photos. The available `front.3mf` layout conflicts with the assembled nose, so it is retained as evidence rather than presented as a fitted part. The lower side rail was added after a side-view check showed the original preview exposed the battery bay incorrectly. The [supplied third-party component links and their fit checks](external-component-reference-audit.md) are recorded separately: the linked paid or non-downloadable meshes are not bundled, while original component geometry uses the finished photos and official mechanical dimensions. The final view still needs physical measurements and calibrated camera fitting before it can be called an exact digital twin.

## Photo check before each revision

1. Open the relevant [part folder](references/README.md) and its original-resolution photograph, then compare the rendered front, rear, side, top and three-quarter views.
2. Keep the bumper forward and all four wheel axes consistent across views. Compare the roof window, roof-to-side-rail seam, rear Pi shelf and front nose apertures against the final assembled photos 58, 63 and 66.
3. When a part is hidden in the finished build, use the exposed photos 5, 22, 35 and 74 plus the graduation thesis. Mark the transform as estimated; do not claim a precise mount from a circuit diagram alone.
4. Update the [build script](build-preview.py), regenerate the GLB and manifest, replay assembly in both directions, then inspect the six movement modes and the static site export.

**Visual target:** Work toward 99% agreement with the reference photographs. No numerical 99% score is claimed. A defensible score requires camera calibration, landmark annotations, silhouette comparison on multiple finished views and physical measurements for hidden mating surfaces. The current review is qualitative and the uncertain items are listed in each part folder.

## Build and publication

Run `uv run --with numpy --with trimesh --with lxml --with networkx docs/design/graduation-robot/build-preview.py` from the `site` repository on the computer with the original Creality meshes and roof file. The generated GLB is checked into `app/static/graduation/placement-assets`; GitHub Pages serves it without needing Python or the source CAD. The original source meshes remain outside the public repository. The [published project record](../../../public/content.json) links the showcase from the portfolio.
