# Portfolio — Interactive Digital Engineering Laboratory

Updated: 27 December 2026
Stage: Design discussion and reference selection. No application code yet.
Primary project folder: `/Users/mazeny/Desktop/Portfolio`

## Purpose

Demonstrate the owner's engineering thinking and ability to turn ideas into complete, functioning systems. Visitors should understand the problem, the reasoning behind decisions, what was built, and what the evidence shows.

Areas of work:

- Multidisciplinary Engineering & Making: hardware, software, mathematics, and physical fabrication.
- Research & Development: concepts, experiments, validation, and publications where available.
- Robotics & Mechatronics: autonomous systems, sensors, actuators, embedded systems, and controls.
- Software & Computational Engineering: Python, C++, numerical methods, simulations, engineering tools, and AI integration.

Audiences: employers, researchers, clients, engineering collaborators, and the open-source community. No existing work has yet been identified as open source; do not describe projects as open source merely because they appear in this portfolio.

## Engineering journey

For each relevant project, communicate:

1. Idea, problem, requirements, and constraints.
2. Research, mathematical foundations, and engineering reasoning.
3. Design alternatives, tradeoffs, and system architecture.
4. Simulation and computational analysis where applicable.
5. Fabrication, prototyping, and assembly.
6. Hardware integration, wiring, and electrical connections.
7. Software, algorithms, and control implementation.
8. Testing, experimental validation, failures, and improvements.
9. Technical documentation and research outputs where available.

Show the owner's specific contributions within team projects. Distinguish design targets, calculated predictions, simulation results, and measured results. A project need not include every stage or interaction.

## Reference register

The twelve references below are selected by the user. Their names and IDs are stable handles for later design discussions. Selection records the desired pattern; it does not mean every feature belongs in every project or in the initial release.

Evidence basis: the user's original six comments and two subsequent Romir Vyas comments, selected webpage passages, and attached annotated screenshots. The selected features are recorded from those supplied materials. Static screenshots establish appearance; motion descriptions come from the user's observations and supplied page text. Source URLs are retained for attribution and future reference. The supplied screenshot attachments remain in the conversation; they have not been exported into this folder.

### R01 — Scroll Mechanics

**Source:** [Jerry Li — Hybrid Detachable UAV-UGV, belt drivetrain](https://www.jerryli.design/projects/hybrid-vehicle)

**User selection:** Comment 1. Likes scrolling down to make the wheels move within an easy interface.

**Desired experience:** A mechanism stays visible while scrolling advances its explanation and demonstrates its operation. For a suitable robot, wheels, belts, pulleys, gears, or actuators move in sync with the current explanation.

**Visual cues from the screenshot:** A large cutaway rover, visible drivetrain, short explanatory text below, and a compact side panel showing direction and relative wheel speeds.

**Engineering purpose:** Explain how motion and power pass through the system. The movement should help visitors understand the mechanism and its design choices.

**Application to our portfolio:** Use the owner's own CAD and actual transmission relationships. Pair each stage with a concise explanation of what changes and why. Any illustrative motion or idealized assumptions should be labelled.

**Design questions for later:** Which mechanisms deserve this treatment? How should scroll progression, pause, replay, and touch controls behave?

### R02 — Project Research Poster

**Source:** [Jerry Li — Hybrid Detachable UAV-UGV, research-poster presentation](https://www.jerryli.design/projects/hybrid-vehicle)

**User selection:** Comment 2. Wants posters for projects like the example.

**Desired experience:** An attractive technical poster is previewed alongside project evidence and can be opened at readable size or downloaded as a PDF.

**Visual cues from the screenshot:** Physical demonstration videos next to a structured poster with diagrams, methods, results, conclusions, and references.

**Engineering purpose:** Give employers, researchers, and collaborators a portable summary of the problem, contribution, approach, and supporting evidence.

**Application to our portfolio:** Prepare original posters from the owner's project material. Potential sections: problem, requirements, architecture, design rationale, methods, results, limitations, next steps, credits, and references. Include authorship, project date/version, and a project link.

**Accuracy rule:** A portfolio poster is not automatically a published or peer-reviewed paper. Only attach publication, conference, or acceptance claims when established for the owner's work.

**Design questions for later:** Which projects get posters first? What print size, visual template, and amount of technical detail should they use?

### R03 — Live Engineering Sandbox

**Source:** [Jerry Li — LinqBot, hand-controlled demonstration](https://www.jerryli.design/projects/linqbot)

**User selection:** Comment 3. Loves the idea of trying a simulation and wants comparable experiences where relevant.

**Desired experience:** Visitors manipulate an input and see a system respond. The supplied example describes a webcam-controlled virtual gripper using hand gestures, with a concrete task to attempt.

**Visual cues from the screenshot:** A named task, prominent start control, simulation viewport, and a compact panel showing the current control state.

**Engineering purpose:** Demonstrate the relationship between sensing, algorithms, control decisions, and physical behavior. Give visitors something meaningful to test.

**Application to our portfolio:** Choose demos that fit actual projects: joint targets, controller tuning, sensor inputs, trajectories, numerical parameters, or gesture control when relevant. Connect the demonstration to documented project algorithms where feasible; explain any simplified model.

**Proposed usability requirements:** Start on demand, show loading feedback, provide reset, and explain controls. If using a camera, require an explicit visitor action and provide a non-camera alternative. Decide and verify the actual data handling before making privacy claims.

**Design questions for later:** Which demo best proves the owner's work? What inputs, outputs, assumptions, and success conditions should it expose?

### R04 — Animated Logic Map

**Source:** [Jerry Li — Morph, shape-selection pipeline](https://www.jerryli.design/projects/morph)

**User selection:** Comment 4. Likes the moving diagram and its highlights.

**Desired experience:** A process or architecture diagram highlights the active step, its connections, and the information moving through it. The accompanying explanation follows that stage.

**Visual cues from the screenshot:** Connected stage boxes, distinct rejection branches, an orange active-stage highlight, subdued inactive stages, and a progress/count panel.

**Engineering purpose:** Reveal how the owner structures a problem, orders checks, chooses between alternatives, and connects subsystems.

**Application to our portfolio:** Use for research workflows, algorithm pipelines, sensor-to-controller-to-actuator paths, software architecture, validation sequences, or design decision maps. Include rejection and feedback paths when meaningful.

**Accuracy rule:** Any counts, timing, or performance values must belong to the owner's work. Clearly identify an illustrative walkthrough versus a live calculation or recorded experiment.

**Design questions for later:** Should progression follow scrolling, manual steps, or an optional playback control? Which diagrams need branching or clickable detail?

### R05 — Guided Exploded Story

**Source:** [Conceptzilla — Satellite Landing Page Animation](https://dribbble.com/shots/16467758-Satellite-Landing-Page-Animation)

**User selection:** Comment 5. Wants robots and other designs to separate into components as the visitor scrolls, with explanations at the sides.

**Desired experience:** A guided assembly/disassembly sequence reveals the system in deliberate stages. The view frames the relevant subsystem while side text explains its function and the reason for the design.

**Visual cues from the screenshot:** A dark background, prominent isolated 3D object, generous space, and strong text beside the model.

**Engineering purpose:** Let visitors connect the overall object to its internal modules and understand how the parts fit together.

**Application to our portfolio:** Use original robot or product assemblies, meaningful grouping of components, readable callouts, and a reversible assembly sequence. Wiring, sensing, or software relationships may appear as additional layers when useful.

**Evidence limit:** The reference is presented as a design animation. It is visual inspiration, not proof that its original site provides live component picking, real-time physics, or a working scroll-controlled 3D viewer.

**Design questions for later:** Which flagship project should receive this treatment? What assembly stages, camera angles, and component explanations are essential?

### R06 — Free 3D Explorer

**Source:** [Bartosz Ciechanowski — Mechanical Watch](https://ciechanow.ski/mechanical-watch/)

**User selection:** Comment 6. Wants an interactive project model that separates outward, like the watch.

**Desired experience:** Visitors freely inspect the model, rotate their viewpoint, and use a slider to control how far its parts separate. Zoom and component selection are also desired in the broader portfolio vision; they are not established by this screenshot alone.

**Visual cues from the screenshot:** A clear isolated model, separated layers, colored internal components, a single prominent slider, and a pause control.

**Engineering purpose:** Support self-directed inspection of spatial relationships, component placement, packaging, and interfaces.

**Application to our portfolio:** Offer assembled and exploded states, a reset view, and focused component explanations. Preserve component identity as the model separates so annotations remain understandable.

**Relationship to R05:** R05 is a guided story driven by the page's progression. R06 gives the visitor direct control. They may share the same prepared model while presenting distinct interaction modes.

**Design questions for later:** How should visitors switch between guided and free exploration? Which parts need individual picking, annotations, hiding, or isolation?

### R07 — Embedded Drawing Viewer

**Source:** [Romir Vyas — Personal projects](https://romirvyas.com/personal.html)

**User selection:** Follow-up Comment 1. Likes the PDF drawing displayed inside the project page with an option to open it full screen.

**Desired experience:** Visitors can inspect a technical drawing or document in context, then open a larger view when they need to read dimensions, tolerances, and notes.

**Visual cues:** A large bordered document viewer, a readable drawing sheet, and an adjacent full-screen link.

**Application:** Embed relevant original engineering drawings, schematics, reports, and posters. Provide an open/download fallback and a layout that remains usable on small screens. R02 concerns the poster artifact; R07 concerns how documents are presented and read.

### R08 — CAD Render Showcase

**Source:** [Romir Vyas — Personal projects](https://romirvyas.com/personal.html)

**User selection:** Follow-up Comment 2. Likes the displayed 3D designs.

**Desired experience:** Give a finished design a large, uncluttered presentation so its geometry, materials, and details can be appreciated.

**Visual cues:** An isolated bike-saddle render, restrained dark background, soft shadow, generous space, and a concise project label.

**Application:** Present the owner's CAD with carefully chosen views and lighting. Use complementary views or close-ups where useful. The supplied screenshot establishes a render presentation; it does not establish an interactive 3D viewer. Interactive inspection remains R06.

**Selection boundary:** The user selected these two elements only. The wider homepage style and layouts of the recent five-profile shortlist were not accepted as the portfolio's design direction.

### R09 — Designed-by Credit

**Source:** [Ashish Agrahari — footer](https://ashisha26.github.io/#).

**User selection:** Footer Comment 1 requests a “Designed by” credit at the end of the portfolio.

**Desired experience:** A small, understated authorship line closes the page. Proposed wording: “Designed by [owner’s chosen display name]”. The final name and any link destination remain to be supplied or confirmed.

**Selection boundary:** The selected feature is the credit itself. The screenshot's large empty area, background, and back-to-top button are not additional approved requirements.

### R10 — Simple Professional Footer

**Source:** [François Marty — Projects footer](https://francoismarty.com/en/projects/).

**User selection:** Footer Comment 2 likes the simple ending, links, and “All rights reserved” line.

**Desired experience:** A quiet, readable footer with the owner's name, a short engineering introduction, simple navigation, contact and professional links, and a copyright line. The reference places the identity on one side and links on the other, separated from the page by a thin rule.

**Application:** Use the owner's original introduction and actual contact details. Candidate navigation: Home, Projects, Experience, About, Contact; final sections remain to be agreed. Include GitHub as requested in the wider vision, alongside LinkedIn if supplied. Proposed closing text: “© [year] [owner’s chosen display name]. All rights reserved.” Combine R09's credit with this footer rather than repeating two separate endings.

**Selection boundary:** Footer structure and simplicity are selected. The adjacent contact card and the source site's whole palette are not automatically approved. No screenshot assets retained.

### R11 — Project Preview to Full Case Study

**Source:** [François Marty — Projects](https://francoismarty.com/en/projects/).

**User selection:** Project showcase Comment 1 likes the visual project presentation and the “View full project” action. The user explicitly requests this approach for all projects.

**Confirmed structure:** Each project has a visual preview with a strong image or render, project name, short purpose statement, concise summary, relevant technology/domain tags, and a clear “View full project” link to its own detailed page. A flagship can have a larger featured treatment, with other projects presented as a collection.

**Visual reference:** Spacious cards, prominent imagery, rounded containers, and clear text hierarchy. The blue overlays in the supplied screenshots are browser selection highlights, not a chosen image tint.

**Scope:** The preview-to-detail pattern is now selected, replacing the earlier tentative recommendation for project presentation. Exact sizing, grid, colors, and typography remain to be designed.

### R12 — Complete Engineering Case Study

**Source:** [François Marty — SCUREDGE](https://francoismarty.com/en/projects/scuredge/).

**User selection:** Project showcase Comment 2 likes the full work showcase and requests this style of presentation for every project.

**Confirmed direction:** Give each project a dedicated, coherent case study explaining the purpose, the owner's work, development decisions, system integration, and evidence. Use a consistent structure with depth proportional to the project; include only relevant stages and substantiated claims.

**Reusable content outline:**

1. Introduction: project name, purpose, current status, hero image, relevant tags, ownership/contribution, and duration where known.
2. Problem and motivation: intended users, requirements, constraints, and why the project exists.
3. Research and reasoning: foundations, calculations, alternatives, and why particular solutions were chosen.
4. Visual system walkthrough: overall design, access/maintenance where relevant, internal organization, and whole-system relationships, with numbered views and explanations.
5. Design and build: sketches, CAD, iterations, materials, fabrication, assembly, and difficult tradeoffs.
6. Architecture and integration: relevant mechanical, electronic, sensing, power, software, and control subsystems and their connections.
7. Simulation and experiments: purpose, assumptions, methods, predictions, physical tests, and comparison where available.
8. Results and validation: what works, supporting measurements/demonstrations, limitations, and unresolved issues.
9. User/operator experience: interfaces, monitoring, controls, or actual usage where relevant.
10. Reflection and next iteration: demonstrated capabilities, lessons learned, and concrete improvements.
11. Media and documentation: captioned final-build photos, internal views, prototyping evidence, videos, drawings, posters, reports, and appropriate code/repository links.
12. Closing: contact invitation and the agreed footer.

**Integration with previous selections:** R11 is the entry point. Within R12, add R01/R05/R06 mechanism and 3D experiences, R03 live demos, R04 diagrams, R02/R07 documents, A04 time displays, A05 project films, and A06/A07 engineering notes when they help explain that specific project. The selected structure does not require every interactive feature on every page.

**Content boundaries:** Use the owner's own project material and wording. The source's robot name, hardware specifications, achievements, solo authorship, and development duration are reference content, not facts about the user's projects. No screenshot assets saved and no application code written.

## Shared design direction

### Animation and interaction collection

The user's subsequent nine browser comments are recorded separately in [Animations/Animation-References.md](Animations/Animation-References.md), initially grouped as seven stable patterns, with subsequent selections A08–A10:

- A01 Interactive Device Demo — comments 1 and 2.
- A02 Handwritten Closing Animation — comment 3.
- A03 Animated Theme Switch — comments 4 and 5.
- A04 Project Time Counter — comment 6; owner-entered time spent, distinct from a countdown.
- A05 Idea-to-System Film — comment 7; the engineering journey as an original project video.
- A06 Engineering Field Notes — comment 8; expressive notebook presentation.
- A07 Animated Decision Journal — comment 9; alternatives, iterations, demonstrations, and handwritten details.
- A08 Yellow Text Highlight — subsequent request; bright yellow behind black text specifically in white mode. Trigger and dark-mode appearance remain open.
- A09 Looping Role Title — animated cycling title in the homepage introduction, inspired by Ashish Agrahari.
- A10 Scroll Slide-In Reveals — homepage content slides into position as visitors scroll; second referenced website still unidentified.

Screenshot assets are not retained locally, at the user’s request. The written descriptions and source links are retained; supplied images remain in the conversation. The new collection records a preference for creative, tactile motion and handwritten personality. Exact motion, timing, palettes, and placements are still open; no animations have been implemented.

Confirmed intent:

- The portfolio is an interactive engineering laboratory with substantial project case studies.
- All projects use R11 visual previews leading to R12 dedicated engineering case studies; relevant sections and depth adapt to each project.
- The signature is the engineering journey and decision-making, supported by evidence.
- The twelve reference patterns above are wanted where they serve the project.
- Models, diagrams, mathematical explanations, hardware connections, software, tests, and documentation should tell a connected story.
- The interface should remain easy to understand.
- The desired eventual outcome includes publication and a GitHub link.
- Prefer Python and C++ as far as practical. The exact meaning of the language constraint and any browser-layer exceptions remain unresolved.
- Continue discussing and agreeing the design before writing application code.
- Do not open websites or conduct additional browsing unless the user asks. Work from supplied references and keep conversation replies concise.

Proposed design principles, awaiting discussion:

- Provide a quick project summary before optional technical depth.
- Give every animation an explanatory purpose.
- Use progressive disclosure so details do not compete for attention.
- Keep navigation, project summaries, and documentation available without completing an animation.
- Provide readable mobile layouts, keyboard controls where applicable, and reduced-motion alternatives.
- Load substantial 3D scenes and simulations when needed.

## Decisions still open

| Topic | Starting recommendation — not yet selected |
| --- | --- |
| Overall appearance | Dark charcoal project showcases; high-contrast technical figures and readable research/document views. |
| Homepage | One real flagship project as the main visual, followed by a browsable project collection. |
| Project experience | Confirmed: R11 preview → dedicated R12 case study. Detailed layout and project-specific interactions remain open. |
| Audience priority | Make quick assessment easy for employers and clients while preserving deeper material for researchers and collaborators. |
| Initial release | Choose scope after reviewing the owner's project inventory and available CAD, code, photos, tests, and documents. |
| Navigation and identity | Decide name, introduction, categories, research section, contact routes, and resume placement. |
| Language and hosting | Resolve Python/C++ authoring preferences, browser runtime needs, hosting, and GitHub publication boundaries after design discussion. |
| Source publication | Decide separately what portfolio source, project code, CAD, and data may become public. |

## Decision log

- 2026-12-27: Confirmed R11 project previews with “View full project” links and R12 dedicated engineering case studies as the presentation pattern for all projects. Full visual styling remains open.

- 2026-12-27: Added R09 Designed-by Credit and R10 Simple Professional Footer from the two new footer annotations. Preserved descriptions and links only.

- 2026-12-27: Added A09 Looping Role Title and A10 Scroll Slide-In Reveals for the homepage. Saved text and source link only; second website URL remains pending.

- 2026-12-27: Removed local screenshot assets from the reference folder and output copy at the user’s request; retained written references and source URLs.

- 2026-12-27: Added A08 Yellow Text Highlight for white mode and saved the plain/highlighted reference pair.

- 2026-12-27: Created the separate Animations reference folder; mapped all nine new comments to A01–A07 and preserved both attached PNGs. Design discussion continues before implementation.

- 2026-12-27: Recorded the Interactive Digital Engineering Laboratory vision and audiences.
- 2026-12-27: Registered the six user-selected patterns as R01–R06.
- 2026-12-27: Added R07 Embedded Drawing Viewer and R08 CAD Render Showcase from Romir Vyas. The user disliked the broader visual direction of the five experienced-engineer examples and requested a stronger visual shortlist. No homepage style selected.
- 2026-12-27: Established Desktop/Portfolio as the requested project folder.
- 2026-12-27: Design discussion remains active; no framework, final color scheme, homepage layout, release scope, or source-publication plan has been approved.

Use the reference IDs when adding future decisions, for example: “Use R05 for the flagship robot and R04 for its control pipeline.”
