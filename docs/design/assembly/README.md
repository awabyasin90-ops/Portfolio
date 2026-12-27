# Assembly & simulation — explore, then operate

Status: implemented foundation, 28 December 2026. User approvals in the conversation supersede the historical reference brief.

## Agreed design

Project viewers first let visitors orbit, zoom and separate CAD components, then offer optional manual motion controls. Model view loads only on a project that has a GLB. Lab uses labelled generic geometry.

## Content and behavior

Explosion is a visual inspection aid. Motion sandbox integrates ideal differential-drive kinematics from speed and turn-rate inputs. It does not claim collision, friction, sensing, drivetrain or real-world validation.

## References

R03 live sandbox, R05 exploded story, R06 explorer; see ../../reference-brief.md.

Reference sites are inspiration. Their text, identity, assets and project results are not portfolio content. Screenshots are not stored as assets.

## Implementation

app/static/experiments.js; app/static/experiments.css

## Boundaries and next content

Original CAD and actual system dynamics are not supplied. Project-specific simulation, narrated stages, component selection and measured comparison remain future content-driven work.
