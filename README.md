# NextStep and the University Guide

NextStep is a guidance website for Grade 12 students in Kosovo: a dashboard with a roadmap, opportunities, free courses, jobs and a personality quiz. The **University Guide** is an add-on section where students compare 14 universities in Kosovo. Each university has a real photo, its basic facts, what you can study there and a link to its official website.

Made for a web development class. The guide uses plain HTML, CSS and JavaScript, with no frameworks, CSS libraries or build tools. GSAP is used only for animations.

## How to open it

**Easiest:** double-click `university-guide/index.html` (or `index.html` for the NextStep dashboard).

**With a local server** (closer to a real website):

```
python -m http.server 5517
```

Run it in this folder, then open <http://127.0.0.1:5517/university-guide/>.

## Pages

| Page | File |
|---|---|
| NextStep dashboard | `index.html` |
| NextStep quiz | `quiz.html` |
| Guide: Home | `university-guide/index.html` |
| Guide: Universities list (search and filters) | `university-guide/universities.html` |
| Guide: one page per university (14) | `university-guide/university-*.html` |
| Guide: About us | `university-guide/about.html` |
| Guide: Contact (form with validation, nothing is sent) | `university-guide/contact.html` |

## Folder structure

```
NextStep/
├── index.html            NextStep dashboard
├── quiz.html             NextStep personality quiz
├── finalblob.gif         NextStep mascot
├── gsap-public/minified/ GSAP animation library (only the files we use)
├── university-guide/
│   ├── *.html            guide pages
│   ├── css/style.css     one shared stylesheet for the guide
│   ├── js/main.js        menu button + back-to-top (every page)
│   ├── js/animations.js  GSAP animations (scroll guide, photos)
│   ├── js/universities.js search and filters on the list page
│   ├── js/contact.js     contact form validation
│   └── images/           favicon + one photo per university
├── PLANNING.md           Phase I: name, purpose, audience, idea and content
├── wireframes.drawio     Phase I: wireframes (open at app.diagrams.net)
├── TESTING.md            Phase VI: what was tested and fixed
└── PRODUCT.md            short product notes used when designing
```

## How it works

- **Same menu everywhere:** the sidebar menu is identical on every guide page, and `aria-current` marks the page you are on. On screens narrower than 960px it becomes a "Menu" (hamburger) button (`js/main.js`).
- **Search and filters:** each university card has `data-` attributes (type, city, fields). `js/universities.js` compares them with the search box and dropdowns and hides the cards that don't match.
- **Animations:** they are only extras. If GSAP doesn't load, every page still works, and nothing moves for people who turn on "reduce motion" in their system settings.
- **Styling:** colours, spacing and corner sizes are CSS variables at the top of `css/style.css`, copied from the NextStep dashboard so both look the same.

## Adding a university

1. Put a photo in `university-guide/images/universities/` (for example `newuni.jpg`).
2. Copy an existing detail page (for example `university-riinvest.html`) to `university-newuni.html` and change the text, photo, credit and sources.
3. In `universities.html`, copy one `<li class="uni-item">` card, change its `data-` attributes, text and link, and update the "14" counts.
4. Update the previous/next links on the neighbouring detail pages.

## Content and sources

- Facts come from each university's official website, Wikipedia (English and Albanian) and Kosovo Accreditation Agency reports. Every detail page lists its sources (checked December 2026).
- Fees, application dates and admission requirements are **not** filled in. They appear as "not confirmed yet" boxes because they change every year.

### Photo credits

- **From Wikimedia Commons (free licences):**
  - Prishtina and Gjakova: Bdx, CC0
  - Prizren: Tarikhanprizren, CC BY-SA 4.0
  - AAB: fallbackintoreality, CC BY-SA 4.0
  - UBT: UkeSejfijaj, CC BY-SA 4.0
  - Universum: CC BY-SA 4.0
- **From the universities' own websites, credited on each page (class-project use only):** Peja, Mitrovica, Gjilan, Ferizaj, RIT Kosovo, Riinvest, Iliria, Heimerer. Ask the university for permission before publishing these.

## Credits

- Animation library: [GSAP](https://gsap.com/)
- Mascot and NextStep design: the NextStep project
