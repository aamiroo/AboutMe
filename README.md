# aamiroo portfolio

Plain HTML, CSS and JavaScript. GitHub Pages serves the `docs/` folder. No build step.

## Features
- Bilingual English/Persian content with RTL support and light/dark themes.
- A custom 3D developer mascot with a subtle floating animation (disabled for reduced-motion preferences).
- Six featured projects in the original staggered two-column layout, shown in a seamless, slow vertical loop inside the projects section. Mouse-wheel and keyboard input can nudge the loop; there are no play/pause controls. Reduced-motion preferences disable the automatic movement.

## Editing
- Text: `docs/index.html`. English is the element content, Persian is its `data-fa` attribute.
- Colours: the variables at the top of `docs/css/style.css`.
- CV: edit `cv.typ`, then `typst compile cv.typ docs/assets/cv.pdf`.
- Preview: `python3 -m http.server -d docs`

Fonts (Inter Tight, JetBrains Mono, Vazirmatn; SIL Open Font License) are self-hosted.
