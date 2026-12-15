# Manara Academy

Tawjihi, IGCSE, SAT, kids English and coding in Tla’ Al-Ali — in the group that actually fits.

**Live demo:** [English](https://naderdweik.github.io/manara-academy/) · [العربية](https://naderdweik.github.io/manara-academy/ar/)

> **Concept project.** Manara Academy is a fictional business, not a real client. This site was designed and built as a portfolio piece by Nibnee.

![Manara Academy, English version](screenshots/en.webp)

<details>
<summary>Arabic version</summary>

![Manara Academy, Arabic version](screenshots/ar.webp)

</details>

## The brief (fictional)

Parents kept calling to ask “which level is my child?”, which teacher, what schedule and how much. Registration was on paper, so groups ended up over- or under-filled.

## The solution

A bright, bilingual “smart notebook” site built around a placement quiz: seven questions with instant feedback recommend a level and a group with free seats, which flows straight into an online enrolment form with a live fee summary.

## Features

- Placement quiz with instant feedback and a recommended group
- Course catalog filtered by stage, subject and mode, with live seats
- Weekly timetable view
- Teacher profiles with illustrated portraits
- Enrolment form with sibling discount, payment plans and live fee summary
- Free trial lesson booking and parent FAQ
- Parent portal with saved enrolments, progress bars, attendance and upcoming sessions
- Catalog search, plus a friendly 404 page

## Pages

Home · Courses · Placement quiz · Teachers · Enrol · Parent portal

## Built with

- [Astro](https://astro.build) and TypeScript
- [GSAP](https://gsap.com) for animation
- English (`/`) and right-to-left Arabic (`/ar`)

## Run it locally

Needs Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static build in dist/
```

## Code layout

- `src/site/`: the website itself: page sections, content in both languages, and artwork
- `src/layouts/Shell.astro`: HTML shell, photo credits and language switch
- `src/pages/`: the English and Arabic routes

Photos are from [Unsplash](https://unsplash.com), loaded from its CDN, with photographers credited in the site footer.
