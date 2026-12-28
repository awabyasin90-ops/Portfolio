# Awab Yasin — Engineering, connected.

A grayscale engineering portfolio with red handwritten identity, a collapsible sidebar, project case studies, a private Python content studio and a GitHub Pages public build.

- [Section-by-section design references](docs/README.md)
- [Animation references and approved behavior](Animations/README.md)
- [Run, edit and publish](docs/operations/README.md)

## Quick start

```sh
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
npm ci && npm run build
python -m uvicorn app.main:app --host 127.0.0.1 --port 8770
```

Public preview: http://127.0.0.1:8770
Private studio: http://127.0.0.1:8770/admin
First-run password: `.local/admin-password.txt` (never committed).

Projects and courses start empty. No reference-site project claims or screenshots are published. The portrait and professional description are user-supplied. The old portfolio is not modified.

## What is ready

Home → About → Projects → Skills → Courses → Contact; light/dark themes; approved separated handwriting; footer signature replay; keyboard/touch navigation; flat hover highlights; original project case-study template; optional GLB inspection and illustrative motion demo; media uploads; draft/preview/publish; revision recovery; consistent Formspree contact on the preview and GitHub Pages, handwritten submission confirmation, optional private Python inbox and queued Gmail confirmations (used only without a Formspree ID); GitHub Pages workflow.

## Content-dependent work

Real CAD, research posters, drawings, films, project findings, and verified courses must be added by the owner. The generic lab simulation is an interface study, not validation of a robot. Project-specific physics, guided CAD story stages, real system diagrams and Arabic/Turkish translations require further material.
