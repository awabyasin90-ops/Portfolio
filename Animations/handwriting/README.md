# Red handwritten identity

## Approved behavior

Approved: separated, unjoined letters drawn one by one. Titles: Design → Developer → Innovation. Home roles autoplay on entering the viewport: capitals 230 ms, lowercase 170 ms, 20 ms letter gap. The sweeping underline follows for 350 ms, then the finished word holds for 900 ms and fades for 250 ms. Each word takes about 2.85–3.61 seconds before automatically advancing. There is no public play/pause button. Handwriting starts automatically and loops while visible, without a click. The closing signature keeps the approved slower pace: capitals 410 ms, lowercase 300 ms, 38 ms letter gap, 100 ms space pause and a 650 ms underline. Closing name Awab Yasin finishes with a hand-drawn smile. Re-entry redraws the closing. Per the owner’s latest choice, handwriting always autoplays; the rest of the site retains its reduced-motion handling.

## Source files

app/static/handwriting.js

## Review

Open the private /lab after signing in. No screenshots retained. Use the shared component when adding project content; do not duplicate motion code.
