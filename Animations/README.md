# Portfolio — Animation & Interaction References

Updated: 27 December 2026
Status: User-selected references for design discussion. No animations or application code implemented.
Location: Desktop/Portfolio/Animations

This catalog groups the original nine browser comments into A01–A07 and subsequent selections into A08–A10. The comment numbers below follow the user's numbered list, not the markers embedded in screenshots, which restart on different pages. Use A01–A10 as stable names in later discussions.

Evidence: user descriptions, supplied page excerpts, annotated screenshots, and four attached images. No websites were reopened for this summary. Screenshots establish appearance, not exact motion timing, easing, or interaction behavior. Those details remain to be specified before implementation.

## Quick index

| ID | Name | User comments | Intended use |
| --- | --- | --- | --- |
| A01 | Interactive Device Demo | 1, 2 | A realistic device or control panel visitors can operate. |
| A02 | Handwritten Closing Animation | 3 | A distinctive hand-drawn ending or signature. |
| A03 | Animated Theme Switch | 4, 5 | A deliberate transition when changing light/dark colors. |
| A04 | Project Time Counter | 6 | Animated display of time spent on each project, set by the owner. |
| A05 | Idea-to-System Film | 7 | A visual journey from research and concept to a working system. |
| A06 | Engineering Field Notes | 8 | A personal notebook section with expressive handwritten identity. |
| A07 | Animated Decision Journal | 9 | Explanations of alternatives and iterations with animated examples. |
| A08 | Yellow Text Highlight | Subsequent white-mode request | Bright yellow behind highlighted text, with black lettering in white mode. |
| A09 | Looping Role Title | Ashish portfolio comment 1 | A cycling animated role/title in the homepage introduction. |
| A10 | Scroll Slide-In Reveals | Subsequent homepage request | Content slides into its resting position as the visitor scrolls down. |

## A01 — Interactive Device Demo

Source: [History of Software Design](https://historyofsoftware.org/), phone / Slide to Unlock example.

User selection: Comments 1 and 2 both refer to the phone and its animation.

What matters: A convincing physical object contains an interface that feels alive and responds to the visitor. The supplied reference shows an early phone with a slide-to-unlock control and a power-button label.

Portfolio interpretation: Use an original device, robot controller, embedded display, or control panel from a relevant project. Let a purposeful action reveal a system state or demonstrate operation. A phone itself is optional; the selected idea is the tangible, interactive presentation.

To define later: Which device, input gesture, state transitions, reset behavior, and explanatory feedback? Exact motion has not been captured. Related reference: R03 Live Engineering Sandbox.

## A02 — Handwritten Closing Animation

Source: [History of Software Design](https://historyofsoftware.org/), ending.

User selection: Comment 3 describes the ending as creative, unusual, and animated with a hand.

What matters: A human, hand-drawn finish instead of a generic closing section. The screenshot shows loose white handwriting on a vivid blue field. It does not show a literal hand, so whether the desired effect includes a visible drawing hand or simply animated pen strokes remains open.

Portfolio interpretation: An original handwritten phrase, signature, small sketch, or friendly ending connected to making and engineering. Proposed behavior: strokes appear progressively, then settle into a readable final state.

To define later: Wording, stroke style, trigger, replay, and whether to include a visible hand. Blue is a reference cue, not an approved site-wide palette.

## A03 — Animated Theme Switch

Source: [Rauno Freiberg — Craft](https://rauno.me/craft), “Theme Motion”, January 2022.

User selection: Comments 4 and 5 request this style of color switching later.

What matters: Changing colors should feel like a designed transition. The two supplied screenshots show light and dark states of the same interface and a theme control.

Portfolio interpretation: A visible theme control changes page surfaces, text, borders, diagrams, and controls coherently. Preserve the reader's position and the current project state. Keep CAD and result figures legible in both themes.

To define later: Transition shape, direction, duration, icon movement, and final palettes. The screenshots do not establish whether the effect is a wipe, ripple, fade, or another transition; do not assume one has been approved. Provide an immediate or minimal-motion version for reduced-motion preferences.

## A04 — Project Time Counter

Source: [Rauno Freiberg — Craft](https://rauno.me/craft), “Countdown”, June 2021.

User selection: Comment 6 wants a similar counting display for time spent on each project, with values selected by the owner.

What matters: A compact, animated numerical presentation makes project effort visible.

Portfolio interpretation: Show an owner-entered duration such as hours invested or a project date span. Animate the digits into the chosen value. A completed project's total should settle, rather than implying that work time is still accumulating.

Accuracy: Calendar duration and active work hours are different measures. Label the chosen one; identify estimates as estimates. This request does not authorize automatic time tracking. The reference is a countdown, while the intended portfolio content is time spent.

To define later: Units, per-project values, animation style, and placement. No invented durations.

## A05 — Idea-to-System Film

Source: [Rauno Freiberg — Craft](https://rauno.me/craft), the visual/video tile indicated by Comment 7.

Evidence limit: The selection covers a whole column with several projects. The screenshot contains a cinematic product image but does not identify the exact clip title. Preserve the user's intended storytelling direction without assigning an unsupported title.

User selection: Create a video showing the journey from the idea and research through system design, simulation, assembly, hardware, software, and completion.

Proposed storyboard:

1. Problem and initial idea — what needs to be solved.
2. Research and concept development — sketches, evidence, equations, and alternatives.
3. System design — architecture, CAD, and interfaces.
4. Simulation — predictions and computational analysis, where applicable.
5. Fabrication and assembly — parts becoming a physical system.
6. Hardware integration — electronics, wiring, sensors, and actuators.
7. Software and control — algorithms, interfaces, and system behavior.
8. Testing and completed system — a working demonstration, measured outcomes, and lessons learned.

Portfolio interpretation: An original project film using the owner's real drawings, CAD, footage, code views, and results. Show stage labels and concise explanations of key decisions. Skip irrelevant stages and reflect real iteration rather than implying every project followed a perfectly linear process.

To define later: Flagship project, footage available, duration, and whether playback is conventional video or tied to scroll. No film generated yet; no soundtrack selected. Related: R04 Animated Logic Map and R05 Guided Exploded Story.

## A06 — Engineering Field Notes

Source: [Rauno's Field Notes](https://rauno.me/notes).

User selection: Comment 8 likes the notes and their presentation very strongly and asks for the same approach.

What matters: A personal notebook identity with generous white space, prominent handwritten numbering, and expressive handwritten titles. The supplied images show red handwriting on white, including a large note number and handwritten heading.

Portfolio interpretation: An Engineering Field Notes collection containing the owner's experiments, design observations, calculations, sketches, and unresolved questions. Keep the close visual reference for the notebook presentation, while using the owner's identity and original project content. Proposed entrances for handwritten headings can share A02's stroke language.

Visual reference: the handwritten field-notes heading supplied in the conversation. No local image asset is retained.

To define later: Collection name, note index, numbering/date treatment, red accent usage, and how notes connect to full project case studies. A notebook can be more expressive than the main technical reading layout.

## A07 — Animated Decision Journal

Source: [Rauno's Field Notes #1](https://rauno.me/notes/1).

User selection: Comment 9 likes all the animation examples and the manual/handwritten writing.

What matters: A problem is explained, possible solutions are tried, drawbacks are discussed, and the design improves through visible iterations. The supplied text discusses scroll navigation, a minimap, stacked messages, blur, selection emphasis, and motion experiments. Some effects are explicitly rejected by the author; liking the article does not make every discarded experiment a requirement for our interface.

Portfolio interpretation: For a meaningful engineering decision, show the problem, constraints, alternatives, short animated demonstrations, observations, and the final choice. Pair mathematical or practical reasons with visual evidence. Use handwritten headings, annotations, arrows, or a small closing signature as a personal layer.

Suggested note structure: Problem → constraints → approach A → observation → approach B → comparison → chosen solution → validation → remaining limitations.

Keep as references: Animated transitions, contextual highlighting, expanding/collapsing examples, and the handwritten closing visible in the screenshot. Exact effects should be selected per note. A chat minimap itself is not required unless there is a useful corresponding navigation need.

To define later: First engineering decision to document, available prototype evidence, which examples should be live versus recorded, and the handwritten style. Related: R04 Animated Logic Map.

## A08 — Yellow Text Highlight

Source: [Rauno’s Field Notes #1](https://rauno.me/notes/1), as identified by the supplied page context and screenshots.

User selection: Explicitly wants this highlighting in white mode.

Confirmed appearance: Bright yellow, flat rectangular highlighting behind black text on a white page. The background follows the highlighted text across wrapped lines; the gray section heading remains outside the highlight. The two screenshots show the plain and highlighted states.

Portfolio application: Use this treatment for highlighted passages in light-mode engineering notes and project explanations. This confirms the highlight color treatment, not a yellow page background or site-wide yellow palette.

Still to define: Whether highlighting follows text selection, hover, scrolling, or editorial emphasis. The still images do not establish a trigger or animation, so none is assumed. Dark-mode styling remains open.

Visual references: the plain and highlighted text screenshots supplied in the conversation. No local image assets are retained.

## A09 — Looping Role Title

Source: [Ashish Agrahari’s portfolio](https://ashisha26.github.io/).

User selection: Comment 1 requests the same kind of looping title animation later. The selected text contains a partial role followed by a cursor, while the screenshot shows a different role with a cursor. Together with the user's description, this suggests a typewriter-style cycling role line.

Desired homepage behavior: Keep the owner's name stable while a nearby role/title changes repeatedly. Proposed interpretation: type a role, pause so it can be read, erase it, then introduce the next role and repeat. Exact source timing and erase behavior have not been independently verified.

Possible original wording for discussion: Multidisciplinary Engineer; Robotics & Mechatronics; Research & Development; Software & Computational Engineering. These are proposals based on the portfolio vision, not finalized job titles or credentials.

To define later: Final words, typing/erasing pace, pause duration, cursor style, and placement. Reserve enough space to avoid shifting the page when text changes. Provide a readable static alternative for reduced motion. This selection does not approve the source's background, colors, or whole homepage layout.

## A10 — Scroll Slide-In Reveals

Source context: [Ashish Agrahari’s portfolio](https://ashisha26.github.io/) is the identified reference in this message. The user refers to two websites, but the second URL is not supplied; its identity remains pending.

User selection: As the visitor moves down the main page, elements should slide into their positions.

Desired homepage behavior: Sections, project previews, images, or text enter smoothly when they reach the viewport and settle into their normal layout positions. This is a content entrance effect, distinct from R01's moving mechanisms and R05's scroll-controlled disassembly.

Proposed treatment: Modest travel distance, coordinated timing within each section, and stable readable content after entry. Determine direction, optional fade, staggering, and whether animation happens once or repeats during design discussion. Do not assume the user selected any specific values.

Usability: Preserve normal page scrolling, keep content accessible if motion is disabled, and avoid delays that hold up reading. No implementation yet.

## Additional attached visual reference

Bold yellow manifesto image supplied in the conversation: large black typography, repeated short statements, and a vivid yellow background. Recorded as supplied visual context. The user did not provide a separate instruction for this image, so a yellow palette or manifesto section is not yet a confirmed requirement.

## Shared direction and boundaries

- Confirmed preference: creative, tactile, expressive interactions alongside serious engineering work.
- Preserve clear text, intuitive controls, and access to project evidence.
- Use animation to communicate state, process, or personality; decide placement before building.
- Support touch, keyboard access where relevant, pause/replay where useful, and reduced motion.
- These are selected references, not a finalized implementation plan or approval of an entire source site's layout.
- The existing Python/C++ preference remains recorded; implementation methods will be decided after design discussion.
- This folder contains written reference notes and source links only. Saved screenshot assets were removed at the user’s request. It does not contain working animations, downloaded reference videos, or application code. The supplied images remain available in the conversation.

## Files

- `Animation-References.md` — catalog, mappings, and proposed uses.

Use IDs in later instructions, for example: “Use A03 for the theme control, A05 for the robot's project film, and A06/A07 for engineering notes.”


## Implemented collection — 28 December 2026

- [Red handwritten identity](handwriting/README.md)
- [Light / dark appearance](theme/README.md)
- [Cursor and hover feedback](hover/README.md)
- [Scroll reveals](scroll/README.md)
- [Interactive device study](device/README.md)
- [Time invested](counter/README.md)
- [Idea-to-system motion](journey/README.md)
- [Field notes and marker highlights](notes/README.md)

The older entries above record inspiration. The linked documents record current implementation and boundaries.
