# Evidence-led project showcase

The project pages lead with a short claim and original visual evidence. Long engineering notes remain available in a disclosure below the media. The layout takes direction from the reference portfolios' calm scale and pacing; it does not copy their text, imagery, or page structure.

## Graduation robot evidence

| Published visual | Original evidence | Claim supported |
| --- | --- | --- |
| Finished robot hero | Build photo 42 | Exterior appearance and front-bumper direction. |
| Parts, power, controller, Pi shelf, wheels | Build photos 21, 74, 5, 35, 55 | Physical layer order and visible placement. Hidden fasteners and exact fits remain estimated in the 3D replay. |
| Mapping clip | `Screen Recording 2026-05-19 at 8.28.18 PM.mov`, first 18 seconds | Foxglove indoor map and route interface. The displayed mode is **manual**, so this is not proof of autonomous navigation. |
| Target detection clip | `Screen Recording 2026-06-02 at 12.00.45 PM.mov`, 4–28 seconds | A live controlled camera test with target/sign labels. |
| Annotated dataset and test montage | Roboflow annotation screenshot and detection-results screenshot | Data preparation and selected controlled results, without an accuracy or field-reliability claim. |
| Fire alert clip | `Screen Recording 2026-06-06 at 8.53.25 PM.mov`, 26–62 seconds | A controlled fire-image test, cooldown and Telegram bot notification. |

The 3D robot uses the existing photo-guided reconstruction. Its component positions were reviewed against the original build photographs. The 16 motion choices pair forward/backward, left/right strafe, four diagonal directions, forward/reverse turns, rotations, and pivots. Orange arrows represent commanded wheel direction and the dashed path is illustrative. This is a visual explanation, not measured robot dynamics. The geometry has not been proven to match the physical build by 99%; the remaining dimensional and camera-fit limits are recorded in [the robot QA notes](graduation-robot/qa/README.md).

## TeknoSudan evidence

The visual story uses the team's architecture and ROS interface diagrams from the TeknoSudan source folder, followed by an interactive explanation of data flow, command handoffs, and safety overrides. It is presented as **software and systems design**. The available ROS workspace includes incomplete node entry points, so the page does not present its proposed behavior as a tested autonomous vehicle. Other teams' reports were excluded from the showcase. See the [source review](teknosudan/source-review.md).

The full-size source diagrams can be opened from their story panels. User-supplied original robot photos and recordings are kept as separate, curated media files; the LinkedIn screen recording was used to select the story beats, not republished as project evidence.
