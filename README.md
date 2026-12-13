# Abdulelah Alsalamah, portfolio

Plain HTML, CSS and JavaScript. No build step: open index.html, or serve the folder.

## Files
- `index.html`: the page structure, shared by phone and desktop.
- `app.js`: the content (English and Arabic) and all behaviour, shared by phone and desktop.
- `base.css`: design tokens, colours, fonts and every component. Edit this for anything that should look the same everywhere.
- `desktop.css`: hover effects, the page-to-page animations and the gentle snap between pages. Loaded on screens wider than 900px and wherever there is a mouse.
- `mobile.css`: the phone layout, scrolled like a feed. Every panel is exactly one screen tall and snaps one swipe at a time (certificates, projects and each project page are split into screen-sized panels, built in `app.js`); 16px text, 44px touch targets, a bottom bar for the four pages. Loaded on screens up to 900px wide and on touch devices.
- `media/certs/`: the certificate images.
- `media/cv.pdf`: the CV. The contact page also shows it as an interactive page (a project opens its page, a certificate opens in the viewer).

The three stylesheets are loaded in that order, so `mobile.css` can override `base.css` on small screens.

## Credits
- Type: Ubuntu, JetBrains Mono and Readex Pro (Google Fonts).
- The Arabic copy is written in a light Najdi (Riyadh) accent.
