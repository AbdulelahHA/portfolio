# Abdulelah Alsalamah, portfolio

Plain HTML, CSS and JavaScript. No build step: open index.html, or serve the folder.

## The page, in order
One page, seven screens, the same order on a phone and on a desktop:

1. **About** — the name at full size with my photograph set into it, the headline, the co-op line, the three target roles, how much there is to look at, and the CV.
2. **What I do** — one line about the work, where I study, and the personality magnets.
3. **What I build with** — a crowd of tool names with the heading reading through it, then the same tools as a list, tinted with the project each came from. Click one to open that project.
4. **Projects** — Ma'al, IS454 PLM, AFC2027, WC26, Campus Events. A stack of cards on a desktop with Ma'al in front; one card per screen, swiped sideways, on a phone. Each project opens its own page with a Business view and a Tech view.
5. **Education** — the degree leads, with DX under it (it opens a card on what digital transformation is and why I took the track), then the certificate wall.
6. **Contact** — a black page. The CV sits on a clipboard, folded to a short brief with a pen ticking it off; one button opens the whole thing. The ways to reach me are underneath. A project or a certificate written on the paper opens it.
7. **Colophon** — how the site is made.

Moving through it: a scroll-progress figure in the header and a dot per screen on a desktop, a bottom bar with four stops on a phone.

## Files
- `index.html`: the page structure, shared by phone and desktop.
- `app.js`: the content (English and Arabic) and all behaviour, shared by phone and desktop.
- `base.css`: design tokens, colours, fonts and every component. Edit this for anything that should look the same everywhere.
- `desktop.css`: hover effects, the page-to-page animations, and the page-by-page snap. Every page is exactly one screen. Loaded on screens wider than 900px and wherever there is a mouse.
- `mobile.css`: the phone layout, scrolled like a feed. Every panel is exactly one screen tall and snaps one swipe at a time (certificates, projects, the CV and each project page are split into screen-sized panels, built in `app.js`); 16px text, 44px touch targets, a bottom bar. Loaded on screens up to 900px wide and on touch devices.
- `media/me.jpg`: the photograph in the opening. **Not in the repository yet** — drop a portrait there and it appears; until then the frame shows an initial. A tall crop works best (roughly 3:4), at least 600px wide.
- `media/certs/`: the certificate images.
- `media/cv.pdf`: the CV. The contact page also shows it as a sheet of paper you can read and click.

The three stylesheets are loaded in that order, so `mobile.css` can override `base.css` on small screens.

## Credits
- Type: Ubuntu, JetBrains Mono, Caveat (the CV's handwriting) and IBM Plex Sans Arabic, all Google Fonts.
- The Arabic copy is written in a light Najdi (Riyadh) accent, not translated.
