# Red handwritten identity

## Approved behavior

Approved: separated, unjoined letters drawn one by one. Titles: Design → Developer → Innovation. Home roles use the restored slower rhythm: capitals 410 ms, lowercase 300 ms, 38 ms letter gap, 650 ms sweeping underline and a 7.1-second word cycle. There is no public play/pause button. Handwriting starts automatically and loops while visible, without a click. The closing signature keeps the approved slower pace: capitals 410 ms, lowercase 300 ms, 38 ms letter gap, 100 ms space pause and a 650 ms underline. Closing name Awab Yasin finishes with a hand-drawn smile. Re-entry redraws the closing. Per the owner’s latest choice, handwriting always autoplays; the rest of the site retains its reduced-motion handling.

## Source files

app/static/handwriting.js

## Review

Open the private /lab after signing in. No screenshots retained. Use the shared component when adding project content; do not duplicate motion code.

Contact success draws “Submitted” once at the same normal pace as the other handwriting (about 4 seconds including its underline), only after a successful service response. A red smile then draws in 560 ms. Its eyes follow the pointer; clicking, tapping, Enter or Space makes it wink. Re-entry restarts the word before the smile. Home, footer and Submitted share the same per-letter timing. It never appears on an error or when merely opening an email draft.
