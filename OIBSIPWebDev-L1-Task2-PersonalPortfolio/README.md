# Riya Dada Ahire — Portfolio

A creative, animated personal portfolio for **Riya Dada Ahire**, a third-year Computer Technology student at Government Polytechnic Nashik and Vice President of the AI Innovation Club.

Built with plain HTML, CSS and vanilla JavaScript — no build step, no dependencies. Open `index.html` and it runs.

## Features

- Techfest-style hero: letter-by-letter title, parallax fade, portrait with orbiting skill chips
- Interactive particle-network canvas background (your original), reacts to the cursor
- Graphical navigating arrow: progress ring + next-section jump, plus side dot navigation
- Scroll effects: word-by-word text reveal, pinned horizontal skills scroll, alternating timeline, stacking role cards, velocity-skewed marquee, parallax numbers
- Custom cursor with a magnetic halo and magnetic buttons
- Scroll progress bar and sticky glass navbar with active-section highlighting
- Light / dark theme toggle (saved in `localStorage`)
- Scroll-reveal animations, animated counters, skill meters and a drawing timeline
- Interactive glass cards with a spotlight glow and 3D tilt
- Fully responsive with a mobile slide-down menu
- Respects `prefers-reduced-motion` and `prefers-color-scheme`
- SEO + Open Graph meta tags and an SVG favicon

## Folder structure

```
riya-portfolio/
├── index.html          # All page content
├── css/
│   └── style.css       # Theme, layout and animations
├── js/
│   └── main.js         # Loader, cursor, typing, reveal, tilt, theme
├── assets/
│   └── favicon.svg     # Site icon
├── README.md
├── LICENSE
└── .gitignore
```

## Run locally

Just open `index.html` in a browser. For a local server:

```bash
# Python
python -m http.server 8000

# then visit http://localhost:8000
```

## Customise

| What | Where |
|------|-------|
| Name, bio, links | `index.html` |
| Colours and spacing | `:root` variables in `css/style.css` |
| Skill percentages | `--w` values in `index.html` |
| Typing phrases | `phrases` array in `js/main.js` |

### Your photo

Your portrait is already at `assets/photo.jpg` (extracted from your original file). To swap it, just replace that file.


## Deploy

- **GitHub Pages:** push to GitHub → Settings → Pages → deploy from `main` branch root.
- **Netlify / Vercel:** drag the folder in, or connect the repo. No build command needed.

## Push to GitHub

```bash
cd riya-portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

---

© 2026 Riya Dada Ahire · Nashik, Maharashtra, India
