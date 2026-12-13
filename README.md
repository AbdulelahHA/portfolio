# Abdulelah Alsalamah, portfolio

Plain HTML, CSS and JavaScript. No build step: open index.html, or serve the folder.

## The page, in order
One page, seven screens, the same order on a phone and on a desktop:

1. **About** — the headline, the co-op line, the three target roles, how much there is to look at, and the CV.
2. **What I do** — one line about the work, where I study, and the personality magnets.
3. **What I build with** — every tool from the projects below, tinted with the project it belongs to. Click one to open that project.
4. **Projects** — Ma'al, IS454 PLM, AFC2027, WC26. A stack of cards on a desktop with Ma'al in front; one card per screen, swiped sideways, on a phone. Each project opens its own page with a Business view and a Tech view.
5. **Education** — the degree, and the certificate wall underneath.
6. **Contact** — the CV as a sheet of paper written in pen (a project or a certificate on it opens), with the ways to reach me underneath.
7. **Colophon** — how the site is made.

Moving through it: a scroll-progress figure in the header and a dot per screen on a desktop, a bottom bar with four stops on a phone.

## Files
- `index.html`: the page structure, shared by phone and desktop.
- `app.js`: the content (English and Arabic) and all behaviour, shared by phone and desktop.
- `base.css`: design tokens, colours, fonts and every component. Edit this for anything that should look the same everywhere.
- `desktop.css`: hover effects, the page-to-page animations, and the page-by-page snap. Every page is exactly one screen. Loaded on screens wider than 900px and wherever there is a mouse.
- `mobile.css`: the phone layout, scrolled like a feed. Every panel is exactly one screen tall and snaps one swipe at a time (certificates, projects, the CV and each project page are split into screen-sized panels, built in `app.js`); 16px text, 44px touch targets, a bottom bar. Loaded on screens up to 900px wide and on touch devices.
- `media/certs/`: the certificate images.
- `media/cv.pdf`: the CV. The contact page also shows it as a sheet of paper you can read and click.

The three stylesheets are loaded in that order, so `mobile.css` can override `base.css` on small screens.

## Credits
- Type: Ubuntu, JetBrains Mono, Caveat (the CV's handwriting) and Readex Pro (Arabic), all Google Fonts.
- The Arabic copy is written in a light Najdi (Riyadh) accent, not translated.
