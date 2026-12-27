# Light / dark appearance

## Approved behavior

Neutral grayscale base. Light paper #f7f7f5, surface #ffffff, ink #242424, red #d72d43. Dark paper #1e1e1e, surface #272727, ink #f1f1ed, red #ff626f. An 850 ms circular reveal expands from the actual theme-toggle position using a captured old/new appearance. The icon turns with the change. A color-transition fallback supports browsers without View Transitions; reduced motion switches immediately. Persist choice locally. No purple/lavender palette.

## Source files

app/static/style.css; app/static/app.js

## Review

Open the private /lab after signing in. No screenshots retained. Use the shared component when adding project content; do not duplicate motion code.

Reference: [Rauno — Theme Motion](https://rauno.me/craft). Original implementation adapted to this portfolio’s grayscale palette.
