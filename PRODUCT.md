# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Static HTML, CSS and JavaScript, no build tools, frameworks or CSS libraries (school web development class, graded in phases). Exception confirmed by the owner: GSAP may be used for animation in the University Guide, loaded from the local `gsap-public/` folder. Third-party widgets (the former ChatBot widget) are not wanted.

## Users
Grade 12 students in Kosovo deciding what to do after school, mostly on phones; secondarily the parents and teachers helping them.

## Product Purpose
NextStep is a guidance space for the year after Grade 12: roadmap, opportunities, free courses, jobs, a personality quiz, a toolkit and a profile. The University Guide is an add-on section that lets a student browse and compare universities in Kosovo, open a page per university with a photo, basic facts and the official website, and know what to ask before applying.

## Positioning
Built for Kosovo students specifically: local universities side by side, linked to the rest of their NextStep plan (quiz result, roadmap), instead of scattered official sites.

## Capabilities and Constraints
- Guide pages: Home, Universities list (search + filters), one detail page per university, About us, Contact (client-side validation only, nothing is sent).
- Teacher requirements: semantic HTML5, one h1 per page, alt on every image, labels on every field, same nav on every page with the current page marked, W3C-valid HTML, one shared external stylesheet with CSS variables and section comments, no inline styles, mobile-first responsive with a hamburger menu, external commented JS a student can explain, PLANNING.md, wireframes.drawio and TESTING.md kept in sync with the site.
- Visible content language: English.

## Brand Commitments
- Name "NextStep", lowercase wordmark "nextstep" with the 🌱 sprout icon.
- The University Guide must look like part of the NextStep app (owner's instruction): same sidebar navigation, cards, colours and type as `index.html`.

## Evidence on Hand
- University names, short descriptions and official links already in `index.html` (Prishtina, AAB, UBT).
- Mascot `finalblob.gif`.
- No fees, programme lists, rankings, testimonials or statistics have been collected; they must not be invented. Unconfirmed details appear as marked placeholders.
- Photos: freely licensed Wikimedia Commons photos with credits; where none exists, photos from the university's official website with a credit (class-project use).

## Product Principles
- Real facts only; say clearly what is not confirmed yet.
- Feels like one app: a student should not notice they left NextStep.
- Simple enough that the student author can explain every line to the teacher.
- Works on a phone first.
